***isFirstRender.md***

```js
import React from "react";
import { useRef } from "react";

export function useIsFirstRender(): boolean {
  const isFirstRender = useRef(true);
  if (isFirstRender.current) {
    isFirstRender.current = false;
    return true
  }
  return false;
}


/****** */

export function useIsFirstRender(): boolean {
  const isFirst = React.useRef(true);
  React.useEffect(() => {
    isFirst.current = false
  }, []);
  return isFirst.current;
}


function App() {
    const isFirstRender = useIsFirstRender()
    // only true for the first render
    ...
  }

```

These two implementations of `useIsFirstRender` look almost identical on the surface, but they behave very differently in **React Strict Mode**, **Concurrent Rendering**, and **re-renders triggered during mount**.

Here is a crisp breakdown for `isFirstRender.md` comparing both approaches and showing which one to use in production.

---

### **1. Side-by-Side Comparison**

| Feature                                       | Approach A (Mutate Ref in Render)                                  | Approach B (Mutate Ref in `useEffect`)                 |
| --------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------ |
| **First render return value**                 | `true`                                                             | `true`                                                 |
| **Subsequent render return value**            | `false`                                                            | `false`                                                |
| **React Strict Mode (dev)**                   | **Breaks** — returns `true` on pass 1, then **`false`** on pass 2  | **Works** — returns `true` on both render passes       |
| **Concurrent Rendering safe?**                | No — mutating `ref.current` during render is an impure side effect | Yes — mutation happens after commit inside `useEffect` |
| **Parent/sibling re-renders *before* commit** | Flips to `false` prematurely                                       | Stays `true` until after the first commit              |

---

### **2. Why Approach A Breaks in Practice**

In Approach A:

```ts
export function useIsFirstRender(): boolean {
  const isFirstRender = useRef(true);
  if (isFirstRender.current) {
    isFirstRender.current = false; // Impure mutation during render!
    return true;
  }
  return false;
}

```

* **React Strict Mode double-render:** In development, React invokes your component body twice before committing. On the first call, `isFirstRender.current` flips to `false`. On the second call (still part of the *first* mount!), the hook returns `false`, causing dev-mode bugs.
* **Concurrent React (18/19):** React may start rendering a component, pause or discard the render, and restart it. Mutating a ref during render breaks render purity and can cause inconsistent UI.

---

### **3. Why Approach B Is Usually Preferred (and Its One Caveat)**

```ts
import { useEffect, useRef } from 'react';

export function useIsFirstRender(): boolean {
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    isFirstRenderRef.current = false;
  }, []);

  return isFirstRenderRef.current;
}

```

* **Pure during render:** The ref is only flipped *after* the component commits to the DOM.
* **Strict Mode caveat:** In dev Strict Mode, React runs `mount → effect → cleanup → effect` on the first mount. Even though `isFirstRenderRef.current` becomes `false` after the effect, returning `isFirstRenderRef.current` during a normal mount still returns `true` on the initial paint. If you ever use it inside *another* `useEffect` in the same component, remember that **effects run in declaration order**—so call `useIsFirstRender()` *before* any `useEffect` that reads it (or use `useEffect`'s own ref pattern to skip the initial effect run).

---

### **4. Bonus: `useUpdateEffect` (When You Only Want to Skip an Effect on Mount)**

Most of the time, developers write `useIsFirstRender` purely to avoid running a `useEffect` on mount. Extracting that into a dedicated `useUpdateEffect` keeps components cleaner:

```ts
import { useEffect, useRef, type DependencyList, type EffectCallback } from 'react';

export function useUpdateEffect(
  effect: EffectCallback,
  deps?: DependencyList
): void {
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    return effect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

```

Compare useIsFirstRender and usePreviousState with practical examples showing when to use each hook in React 18/19.

**`useIsFirstRender`** answers *"is this the component's initial mount?"*, whereas **`usePreviousState`** answers *"what was this specific value during the previous committed render?"*. Both rely on `useRef` updated inside `useEffect` (so the ref reflects the *past* commit while rendering), making them complementary rather than interchangeable.

---

### **1. Side-by-Side Comparison**

| Feature                          | `useIsFirstRender()`                                                        | `usePreviousState(value)`                                                    |
| -------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Question Answered**            | Is the component rendering for the very first time?                         | What was `value` during the previous render?                                 |
| **Return Value on Mount**        | `true`                                                                      | `undefined` (or an optional initial fallback)                                |
| **Return Value After Re-render** | `false` (permanently for the component's lifetime)                          | The `value` from the previous committed render                               |
| **Depends on a Value?**          | No (`useEffect(..., [])`)                                                   | Yes (`useEffect(..., [value])`)                                              |
| **Primary Use Cases**            | Skipping mount logic, one-time analytics, initial animations                | Diffing values, showing trend indicators (↑/↓), conditional side effects     |
| **Strict Mode (Dev) Behavior**   | Returns `true` on initial mount; flips to `false` after first effect commit | Stores `value` after commit; can momentarily mirror `value` on double-invoke |

---

### **2. Implementations (React 18/19 Safe)**

Both hooks mutate `ref.current` inside `useEffect` rather than during render, keeping the render phase pure and safe for concurrent rendering.

```typescript
import { useEffect, useRef } from 'react';

export function useIsFirstRender(): boolean {
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    isFirstRenderRef.current = false;
  }, []);

  return isFirstRenderRef.current;
}

export function usePreviousState<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

```

---

### **3. Practical Examples**

#### **When to use `useIsFirstRender`: Skipping Mount-Only Side Effects or Logging**

Use it when you care about the **component lifecycle**, regardless of which prop or state changed.

```tsx
import { useEffect } from 'react';
import { useIsFirstRender } from './useIsFirstRender';

function SearchResults({ query, filters }: { query: string; filters: string[] }) {
  const isFirstRender = useIsFirstRender();

  useEffect(() => {
    // Skip firing a "search updated" event on initial page load
    if (isFirstRender) return;

    console.log('User modified search:', { query, filters });
  }, [query, filters, isFirstRender]);

  return <div>Results for: {query}</div>;
}

```

#### **When to use `usePreviousState`: Comparing Old vs. New Values**

Use it when your UI or effect needs the **actual previous value** to calculate a delta, direction, or specific transition.

```tsx
import { usePreviousState } from './usePreviousState';

function PriceTicker({ price }: { price: number }) {
  const previousPrice = usePreviousState(price);

  const direction =
    previousPrice === undefined || price === previousPrice
      ? 'flat'
      : price > previousPrice
        ? 'up'
        : 'down';

  return (
    <div>
      <span>${price.toFixed(2)}</span>
      {direction === 'up' && <span style={{ color: 'green' }}> ▲ (was ${previousPrice?.toFixed(2)})</span>}
      {direction === 'down' && <span style={{ color: 'red' }}> ▼ (was ${previousPrice?.toFixed(2)})</span>}
    </div>
  );
}

```

---

### **4. Subtle Rule of Thumb**

* Reaching for **`useIsFirstRender`** just to skip a `useEffect` on mount? Prefer extracting **`useUpdateEffect`** so the guard lives with the effect instead of risking declaration-order bugs.
* Reaching for **`usePreviousState`** to trigger an API call or derive state? Keep in mind that **event handlers** are often cleaner in React 18/19 when you already know both the old and new values at the moment the user clicks or types.

You are building a PriceTicker component that must show a green up-arrow when the price increases and display the old price next to it. Which hook best fits this requirement?
 A
useId
 B
useIsFirstRender
 C
useUpdateEffect
 D
usePreviousState. Correct answer

Why do React 18 and 19 implementations of useIsFirstRender and usePreviousState update ref.current inside useEffect instead of mutating it directly in the render body?
 A
Ref mutations are ignored by React unless executed inside useEffect
 B
Updating a ref during render automatically triggers an infinite re-render loop
 C
useRef returns a frozen object during the render phase and only unlocks inside useEffect
 D
It keeps the render phase pure so Strict Mode double-renders and concurrent retries do not flip the ref prematurely Answer

A component renders for the very first time with count = 10 and calls const isFirst = useIsFirstRender() and const prevCount = usePreviousState(count). What are their return values on that initial mount?
isFirst is false and prevCount is 10
Your answer
Incorrect
isFirst is true and prevCount is undefined
Correct answer
Correct
 C
isFirst is true and prevCount is 10
 D
isFirst is false and prevCount is undefined
Not quite.Both refs update inside useEffect after the first commit, so neither holds its post-mount value during the initial render.
