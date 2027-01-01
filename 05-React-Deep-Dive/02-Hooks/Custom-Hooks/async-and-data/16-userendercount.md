# Implementation

`useRenderCount` is a lightweight custom React hook that tracks and returns how many times a component has rendered. Unlike `useDebugInformation` (which diffs props, state, and context), `useRenderCount` focuses strictly on counting render cycles—making it ideal for quickly verifying memoization (`React.memo`, `useMemo`, `useCallback`) or spotting unexpected re-render loops.

### Implementation

Because updating a ref does not trigger a re-render, `useRef` is used to persist the counter across renders without causing an infinite render loop:

```javascript
import { useRef, useEffect } from "react";

export function useRenderCount() {
  const count = useRef(1);

  useEffect(() => {
    count.current += 1;
  });

  return count.current;
}
```

### Usage Example

```js
import { useState } from "react";
import { useRenderCount } from "./useRenderCount";

function SearchBox() {
  const [query, setQuery] = useState("");
  const renderCount = useRenderCount();

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type to trigger renders..."
      />
      <p>Component rendered {renderCount} time(s)</p>
    </div>
  );
}
```

### Key Nuances & Edge Cases

- **Incrementing in `useEffect` vs. during render:**
- Incrementing inside `useEffect` (shown above) is **React 18+ Concurrent Mode and Strict Mode safe**, because effects only commit once per committed render rather than running during discarded render passes.
- Incrementing directly in the render body (`count.current++`) will double-count in `<StrictMode>` during development and can drift during concurrent rendering transitions.

- **Initial count (`1` vs `0`):** Starting `useRef(1)` means the component displays `1` on its initial mount (since the initial mount is the first render), and `useEffect` prepares `2` for the subsequent render.
- **Integrating with `useDebugValue`:** Adding `useDebugValue(count.current)` inside `useRenderCount` lets you inspect the render count directly in React DevTools without rendering it in the DOM.

| Hook                      | What It Tracks                                       | Best Use Case                                                     |
| ------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------- |
| **`useRenderCount`**      | Total render count only                              | Verifying `React.memo` effectiveness or counting render frequency |
| **`useDebugInformation`** | Render count + prop/state/context diffs + timestamps | Pinpointing _why_ a component re-rendered                         |
| **`useDebugValue`**       | Custom hook internal state labels                    | Surfacing hook state inside React DevTools                        |

Explain in detail how React Strict Mode double-rendering affects useRef, render counters, and effects in development.

In development, `<StrictMode>` intentionally double-invokes component render bodies and re-runs mount effects (`useEffect` / `useLayoutEffect`) to expose impure rendering logic and missing effect cleanups. Because `useRef` persists the exact same mutable container across both passes, mutating a ref during render or inside an unguarded effect produces skewed counts in development.

### What `<StrictMode>` Actually Double-Invokes

When a component mounts or updates inside `<StrictMode>` (React 18+ and React 19), React executes two distinct stress-tests in development only:

1. **Double Render Phase:** React calls your component function (and any custom hooks inside it) **twice** in a row before committing anything to the DOM.

- **Pass 1:** Executes component body, initializes `useRef(initialValue)` on mount, and discards any JSX/side effects from this dry run.
- **Pass 2:** Executes component body again **reusing the exact same `useRef` object created in Pass 1**, then commits this pass to the DOM.

1. **Double Effect Mount Cycle:** Immediately after the initial DOM commit, React simulates an unmount and remount by running:
   `Effect setup` $\rightarrow$ `Effect cleanup` $\rightarrow$ `Effect setup` again.

---

### How Each `useRenderCount` Pattern Behaves Under `<StrictMode>`

#### 1. Mutating `useRef` Directly in the Render Body (Broken)

```javascript
export function useRenderCountBroken() {
  const count = useRef(0);
  count.current += 1; // ❌ Mutates the shared ref twice per render!
  return count.current;
}
```

- **Initial mount:** Pass 1 sets `count.current = 1`. Pass 2 reuses the same ref and increments it to **`2`**. Your UI immediately renders `2` on mount.
- **Every subsequent update:** Pass 1 increments to `3`, Pass 2 increments to **`4`**. The counter jumps by **+2 on every single render**.

#### 2. Incrementing Inside `useEffect` Without a Cleanup/Mount Guard

```javascript
export function useRenderCountEffect() {
  const count = useRef(1);

  useEffect(() => {
    count.current += 1; // ⚠️ Runs twice on mount in Strict Mode, once on updates
  });

  return count.current;
}
```

- **Initial mount:**

1. Render Pass 1 & Pass 2 both read `count.current` as **`1`** (so the first committed screen accurately displays `1`).
2. After commit, Strict Mode runs `useEffect` (`count.current` becomes `2`), runs cleanup (none), and re-runs `useEffect` (`count.current` becomes **`3`**).

- **Second render (first state update):**
- Strict Mode only double-runs effects on **initial mount**, not on subsequent updates.
- When the second render runs, `count.current` reads **`3`** instead of `2`—skipping `2` completely, though incrementing normally by `+1` (`3` $\rightarrow$ `4` $\rightarrow$ `5`) from that point onward.

#### 3. Strict-Mode-Accurate `useRenderCount`

To avoid the initial-mount `+2` jump in `useEffect` while staying pure during the render phase, track whether the initial Strict Mode double-effect cycle has already occurred:

```javascript
import { useRef, useEffect } from "react";

export function useRenderCountStrict() {
  const count = useRef(1);
  const isStrictDoubleMount = useRef(false);

  useEffect(() => {
    if (
      process.env.NODE_ENV === "development" &&
      !isStrictDoubleMount.current
    ) {
      isStrictDoubleMount.current = true;
      return; // Skip the first simulated mount effect in Strict Mode
    }
    count.current += 1;
  });

  return count.current;
}
```

- **Initial mount:** Renders `1` $\rightarrow$ first effect sets `isStrictDoubleMount.current = true` and returns $\rightarrow$ simulated remount effect increments `count.current` to `2` (ready for render #2).
- **Second render:** Renders **`2`** $\rightarrow$ effect runs once and increments `count.current` to `3`.
- **Production build (`NODE_ENV !== 'development'`):** The guard evaluates to `false`, so every committed render increments `count.current` by `1` cleanly.

---

### Side-by-Side Comparison Across Renders

| Render Event               | Render Body (`count.current++`)      | Plain `useEffect` (`count.current++`) | Guarded `useEffect` |
| -------------------------- | ------------------------------------ | ------------------------------------- | ------------------- |
| **Mount (Displayed)**      | `2` (Wrong)                          | `1` (Accurate)                        | `1` (Accurate)      |
| **2nd Render (Displayed)** | `4` (Wrong)                          | `3` (Skipped 2)                       | `2` (Accurate)      |
| **3rd Render (Displayed)** | `6` (Wrong)                          | `4` (Off by +1)                       | `3` (Accurate)      |
| **Concurrent Mode safe?**  | No (aborted renders still increment) | Yes (only committed renders run)      | Yes                 |

### Rule of Thumb for `useRef` in `<StrictMode>`

- **Reading `ref.current` during render** is safe as long as you do not mutate it during the render phase.
- **Mutating `ref.current` during render** (except for lazy one-time initialization like `if (ref.current === null) ref.current = createExpensiveInstance()`) violates React's purity rules and will always double-fire in `<StrictMode>`.
- **Mutating `ref.current` inside `useEffect**` runs once per committed update, plus one extra simulated cycle on initial mount—always account for that extra mount cycle if exact counts or subscription setups matter.

Explain the safe lazy initialization pattern for useRef in React Strict Mode and why it avoids double-instantiation.

The safe lazy initialization pattern for `useRef` avoids calling an expensive constructor or factory function on every render by initializing the ref to `null` (or a sentinel symbol) and instantiating the value inside a conditional `if (ref.current === null)` check. Even in `<StrictMode>`, where React invokes the component body twice on mount, the instance is created **only once** because both render passes share the exact same underlying `ref` container object.

### The Problem: Eager Initialization

Passing a function call directly into `useRef(...)` causes JavaScript to evaluate that expression on **every single render** (and twice per render in Strict Mode), even though React discards the result after the initial mount:

```js
function VideoPlayer() {
  // ❌ Bad: new HeavyPlayer() runs on EVERY render, and twice on mount in Strict Mode!
  const playerRef = useRef(new HeavyPlayer());

  return <div />;
}
```

### The Safe Lazy Initialization Pattern

Instead of passing the instance directly, initialize the ref with `null` and populate `ref.current` lazily on first access:

```js
import { useRef } from "react";

function VideoPlayer() {
  const playerRef = useRef(null);

  if (playerRef.current === null) {
    playerRef.current = new HeavyPlayer();
  }

  return <div />;
}
```

### Why It Avoids Double-Instantiation in `<StrictMode>`

During a Strict Mode double-render on initial mount, React executes your component function twice in sequence while preserving the Fiber's hook state between passes:

1. **Mount Render — Pass 1:**

- `useRef(null)` allocates a single `{ current: null }` object on the component's Fiber node.
- `playerRef.current === null` evaluates to `true`.
- `new HeavyPlayer()` executes once and assigns the instance to `playerRef.current`.

1. **Mount Render — Pass 2 (Strict Mode replay):**

- React calls `VideoPlayer()` a second time, returning the **exact same `{ current: HeavyPlayer }` ref object** created in Pass 1.
- `playerRef.current === null` evaluates to `false`.
- `new HeavyPlayer()` is skipped completely.

1. **Subsequent Re-renders:**

- `playerRef.current` remains populated, so the constructor never runs again.

### Handling Nullable Values with a Sentinel Symbol

If your lazily initialized value can legitimately evaluate to `null` or `undefined` (for example, a DOM lookup or a nullable cache entry), checking `=== null` would re-run the initializer every render. Use a module-scoped `Symbol` sentinel instead:

```js
import { useRef } from "react";

const UNINITIALIZED = Symbol("uninitialized");

function useLazyRef(initializer) {
  const ref = useRef(UNINITIALIZED);

  if (ref.current === UNINITIALIZED) {
    ref.current = initializer();
  }

  return ref;
}

// Usage: safe even if initializer() returns null or undefined
function ConfigConsumer() {
  const configRef = useLazyRef(() => readOptionalLocalStorageConfig());
  return <div>{configRef.current?.theme ?? "default"}</div>;
}
```

### Important Caveat: Side-Effectful Constructors

While lazy ref initialization is the official React-recommended exception to the "do not write to `ref.current` during render" rule, the initializer itself must still be **free of external side effects**:

- **Safe inside `useLazyRef`:** Creating pure in-memory objects (`new Map()`, `new IntersectionObserver(...)`, `new AbortController()`, `new ResizeObserver(...)`, `new RegExp(...)`) that do not mutate the DOM, start network requests, or subscribe to global events until `useEffect` runs.
- **Unsafe inside `useLazyRef`:** Starting timers (`setInterval`), attaching `window.addEventListener`, or mutating external singletons—because if Concurrent Rendering aborts an uncommitted render pass after Pass 1, `useEffect` cleanup will never run to tear down those external subscriptions.

...) initializer" query="Compare lazy initialization with useRef versus passing an initializer function to useState(() => ...) in React."/>
