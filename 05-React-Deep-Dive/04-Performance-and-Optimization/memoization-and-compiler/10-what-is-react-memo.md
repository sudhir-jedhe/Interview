# What Is React Memo

What is React.memo()?
• How does shallow comparison work?
• What types of values are compared?
• Why do functions and objects often cause unnecessary re-renders?
• Why does an inline function break memoization?
• Why does an inline object break memoization?
• When should React.memo() be used?
• When should you avoid React.memo()?
• What is the difference between React.memo(), useMemo(), and useCallback()?
• Does React.memo() improve performance in every application?
• Can a memoized component still re-render?
• What happens when Context changes?
• What happens when the component's own state changes?
• Why can React.memo() sometimes make an application slower?

Here is a detailed guide to **`React.memo()`**, how it works under the hood, and how it interacts with props, state, contexts, and performance.

---

## 1. What is `React.memo()`?

`React.memo()` is a **Higher-Order Component (HOC)** used to optimize functional React components.

When a parent component re-renders, React's default behavior is to recursively re-render all of its child components. Wrapping a child component in `React.memo()` tells React to skip re-rendering that child **if its props have not changed** since the last render.

```js
import React from "react";

const ExpensiveChild = React.memo(function ExpensiveChild({ title }) {
  console.log("Child rendered!");
  return <h1>{title}</h1>;
});
```

---

## 2. How Shallow Comparison Works & What Values Are Compared

By default, `React.memo()` uses a **shallow comparison** (equivalent to `Object.is`) to check if props have changed.

It loops over the keys of the `prevProps` and `nextProps` objects and checks if their values are identical using reference or value equality:

```javascript
// Simplified mental model of shallow comparison
function shallowEqual(prevProps, nextProps) {
  const keys1 = Object.keys(prevProps);
  const keys2 = Object.keys(nextProps);

  if (keys1.length !== keys2.length) return false;

  for (let key of keys1) {
    if (!Object.is(prevProps[key], nextProps[key])) {
      return false; // Props are different! Re-render required.
    }
  }

  return true; // Props are identical! Skip re-render.
}
```

### What Types of Values Are Compared?

- **Primitive Values** (`string`, `number`, `boolean`, `null`, `undefined`, `symbol`): Compared **by value**. If `5 === 5` or `'hello' === 'hello'`, shallow equality returns `true`.
- **Reference Types** (`Object`, `Array`, `Function`): Compared **by memory address (reference)**. Even if two objects look identical in structure (`{ a: 1 }` and `{ a: 1 }`), they occupy different places in memory and fail reference equality (`{} !== {}`).

---

## 3. Why Functions & Objects Cause Unnecessary Re-Renders

In JavaScript, functions and objects created inside a component are **re-instantiated with new memory addresses on every single render pass**.

If you pass an object or function to a `React.memo()` component, the shallow comparison checks `prevProps.obj === nextProps.obj`. Because the memory reference changed, `Object.is()` evaluates to `false`, causing the memoized component to re-render anyway.

### Why an Inline Function Breaks Memoization

An inline arrow function `() => ...` creates a new function reference every time the parent renders:

```js
// ❌ BREAKS MEMOIZATION
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      {/* New function reference on EVERY render! */}
      <MemoizedButton onClick={() => console.log("Clicked")} />
    </div>
  );
}
```

### Why an Inline Object Breaks Memoization

An inline object literal `{}` or array literal `[]` creates a new object in memory every time the parent renders:

```js
// ❌ BREAKS MEMOIZATION
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      {/* New object reference on EVERY render! */}
      <MemoizedCard style={{ color: "red" }} />
    </div>
  );
}
```

---

## 4. Fixing Broken Memoization (`useCallback` and `useMemo`)

To prevent inline functions and objects from breaking `React.memo()`, preserve their memory references across renders using `useCallback` and `useMemo`.

```js
import React, { useState, useCallback, useMemo } from "react";

const MemoizedChild = React.memo(({ style, onClick }) => {
  console.log("Child Rendered");
  return (
    <button style={style} onClick={onClick}>
      Click Me
    </button>
  );
});

function Parent() {
  const [count, setCount] = useState(0);

  // ✅ Stable function reference across renders
  const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []);

  // ✅ Stable object reference across renders
  const styleConfig = useMemo(
    () => ({
      color: "red",
      fontSize: "16px",
    }),
    [],
  );

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      {/* Props are now reference-equal between renders! */}
      <MemoizedChild style={styleConfig} onClick={handleClick} />
    </div>
  );
}
```

---

## 5. Can a Memoized Component Still Re-Render?

**Yes.** `React.memo()` **only** prevents re-renders triggered by the parent passing unchanged props. A memoized component will still re-render in the following scenarios:

### Case A: When the Component's Own State Changes

If a memoized component has local state (`useState` / `useReducer`), updating that state triggers a re-render regardless of prop equality.

```js
const MemoizedCounter = React.memo(function MemoizedCounter() {
  // Changing local state forces a re-render!
  const [localCount, setLocalCount] = useState(0);

  return (
    <button onClick={() => setLocalCount(localCount + 1)}>
      Local: {localCount}
    </button>
  );
});
```

### Case B: What Happens When Context Changes?

If a component consumes a React Context using `useContext()`, and that context value updates, **the component will re-render**, completely bypassing `React.memo()`.

```js
const ThemeContext = React.createContext("light");

const MemoizedThemedCard = React.memo(function MemoizedThemedCard() {
  // When ThemeContext value changes, this component re-renders!
  const theme = useContext(ThemeContext);

  return <div className={theme}>Card Content</div>;
});
```

---

## 6. Differences Between `React.memo()`, `useMemo()`, and `useCallback()`

| Hook / API          | Target                      | What it Caches / Memoizes           | Primary Purpose                                                       |
| ------------------- | --------------------------- | ----------------------------------- | --------------------------------------------------------------------- |
| **`React.memo()`**  | Entire Component            | Component's render result           | Prevents a component from re-rendering when props don't change        |
| **`useMemo()`**     | Value inside a component    | The returned value of a calculation | Avoids running expensive computations on every render                 |
| **`useCallback()`** | Function inside a component | The function definition itself      | Maintains reference equality for callbacks passed to child components |

---

## 7. When to Use vs. When to Avoid `React.memo()`

### When SHOULD `React.memo()` Be Used?

1. **Pure Display Components:** Components that render often with the same props (e.g., items in a long list, chart displays, badges).
2. **Heavy / Computationally Expensive Renders:** Components with large DOM trees, complex SVG generations, or heavy rendering logic.
3. **Components at the Top of Large Subtrees:** Stopping a re-render near the root of a subtree prevents re-rendering hundreds of downstream children.

### When SHOULD You Avoid `React.memo()`?

1. **Cheap / Simple Components:** Wrapping a component that renders a basic `<div>` or `<p>` adds unneeded memory and equality-checking overhead.
2. **Components Whose Props Always Change:** If a component receives dynamic props (like `children`, or unstable callbacks), `React.memo()` runs the prop comparison logic, fails every time, and runs the render anyway.
3. **Premature Optimization:** Adding `React.memo()` everywhere before identifying actual performance bottlenecks.

---

## 8. Why Can `React.memo()` Sometimes Make an Application Slower?

`React.memo()` is **not free**. Every time a parent component renders, `React.memo()` forces the browser to run code to compare the old props against the new props.

If a component's props change on almost every render (or if props contain unstable inline objects/functions), you incur a double performance penalty:

$$\text{Total Cost} = \text{Cost of Prop Equality Check} + \text{Cost of Full Re-render}$$

```text
                Parent Renders
                      │
                      ▼
         [ Runs Prop Comparison ] ──► Consumes CPU / Time
                      │
                      ▼
         Result: Props are DIFFERENT!
                      │
                      ▼
         [ Runs Full Component Render ]

```

Because the prop check failed, the CPU time spent iterating through the props object was entirely wasted work. If applied indiscriminately across an entire application, these unnecessary comparisons accumulate, increasing memory consumption and slowing down rendering loops.

React.memo() performs a shallow comparison of props.
• Primitive values are compared by value.
• Objects, arrays, and functions are compared by reference.
• New object = New reference = Re-render.
• New array = New reference = Re-render.
• New function = New reference = Re-render.
• Parent re-render does not always mean child re-render.
• React.memo() cannot stop re-renders caused by state updates.
• React.memo() cannot stop re-renders caused by Context updates.
• useCallback() helps keep function references stable.
• useMemo() helps keep object and array references stable.
• React.memo() is an optimization, not a guarantee.
• Measure performance before optimizing.

That is a fantastic, crystal-clear bulleted summary of how `React.memo()` works in practice.

Here is how those core concepts tie together into a cohesive mental model for React optimization:

---

### The Fundamental React Memoization Rule

```text
React.memo(Component)
  │
  ├─► State change inside child? ───────► Re-render (Unstoppable)
  ├─► Context change consumed by child? ► Re-render (Unstoppable)
  │
  └─► Parent re-renders?
        │
        ├─► Props changed? (Shallow check) ──► Re-render
        └─► Props identical? ───────────────► Skip Render!

```

---

### Quick Code Reference

Here is a quick pattern showing all these concepts working in harmony:

```js
import React, { useState, useCallback, useMemo } from "react";

// 1. Wrap child in React.memo()
const OptimizedChild = React.memo(({ user, onClick }) => {
  console.log("Child rendered!");
  return <button onClick={onClick}>{user.name}</button>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Alice");

  // 2. Keep function reference stable across parent re-renders
  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  // 3. Keep object reference stable across parent re-renders
  const userObject = useMemo(() => ({ name }), [name]);

  return (
    <div>
      {/* Changing count re-renders Parent, but OptimizedChild SKIPS rendering */}
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <OptimizedChild user={userObject} onClick={handleClick} />
    </div>
  );
}
```

### Key Takeaway: Measure First

Because shallow prop comparisons incur a small CPU cost on every render pass, applying `React.memo()` blindly across every single component can actually make an application slower.

As your final bullet points emphasize: **always profile with the React DevTools Profiler** to confirm a component is causing real rendering bottlenecks before reaching for `React.memo()`.
