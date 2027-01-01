# Solution 3: React 19 / React Compiler (Auto-Memoization)

#### Solution 3: React 19 / React Compiler (Auto-Memoization)

With the **React Compiler** enabled, React automatically memoizes function inputs, default values, and dependencies at build time, preventing unnecessary re-evaluations without requiring manual `useMemo` or external constants.

What are the most common referential equality pitfalls with useEffect dependencies in React and how do you prevent them?

In React, `useEffect` compares dependencies using **`Object.is()`** (shallow/referential equality). When non-primitive values (objects, arrays, functions) are recreated on every render, `Object.is(prev, next)` returns `false`, causing the effect to re-run unnecessarily or enter an infinite loop.

Here are the most common pitfalls and their fixes.

---

### 1. Inlined Objects or Arrays in Component Body

**The Pitfall:**
Creating an object or array literal directly in the component body generates a new memory reference on every render.

```js
function UserProfile({ userId }) {
  const [data, setData] = useState(null);

  // ❌ Recreated on every render: options !== prevOptions
  const options = { timeout: 5000, retry: true };

  useEffect(() => {
    fetchUser(userId, options).then(setData);
  }, [userId, options]); // ⚠️ Effect runs on EVERY render!
}
```

**The Fixes:**

- **Move static objects outside the component:**

```js
const DEFAULT_OPTIONS = { timeout: 5000, retry: true }; // Module scope
```

- **Memoize dynamic objects with `useMemo`:**

```js
const options = useMemo(() => ({ timeout: 5000, retry: true }), []);
```

- **Deconstruct into primitive dependencies:**

```js
useEffect(() => {
  fetchUser(userId, { timeout: 5000, retry: true }).then(setData);
}, [userId]); // Only track the primitive ID
```

---

### 2. Inlined Helper Functions

**The Pitfall:**
Functions declared inside the component are newly instantiated closures on every render pass.

```js
function SearchBox({ query }) {
  // ❌ Brand-new function reference every render
  const performSearch = () => {
    api.search(query);
  };

  useEffect(() => {
    performSearch();
  }, [performSearch]); // ⚠️ Triggers on every single render
}
```

**The Fixes:**

- **Move the function inside `useEffect` (Recommended):**

```js
useEffect(() => {
  function performSearch() {
    api.search(query);
  }
  performSearch();
}, [query]); // Dependent only on the primitive string `query`
```

- **Wrap with `useCallback` (if reused across handlers/effects):**

```js
const performSearch = useCallback(() => {
  api.search(query);
}, [query]);
```

---

### 3. Derived Filter / Map / Slice Operations

**The Pitfall:**
Array transformation methods (`.filter()`, `.map()`, `.slice()`) always return a **new array reference**, even if the elements inside have not changed.

```js
function ActiveUsers({ users }) {
  // ❌ .filter() creates a new array reference on every render
  const activeUsers = users.filter((u) => u.isActive);

  useEffect(() => {
    logAnalytics(activeUsers);
  }, [activeUsers]); // ⚠️ Triggers continuously
}
```

**The Fix:**

- **Memoize derived arrays:**

```js
const activeUsers = useMemo(() => users.filter((u) => u.isActive), [users]);
```

---

### 4. Passing Non-Primitive Props from Parent Components

**The Pitfall:**
Even if the child component is well-structured, a parent passing an inlined object, array, or arrow callback breaks referential equality for the child.

```js
// ❌ Parent creates fresh props on every render
function Parent() {
  return (
    <Child config={{ theme: "dark" }} onClick={() => console.log("click")} />
  );
}
```

**The Fix:**

- Pass primitive props where possible:

```js
<Child theme="dark" />
```

- If passing an object is required, memoize it in the parent with `useMemo` / `useCallback`.

---

### 5. `useRef` as a Custom Deep-Comparison Fallback

For complex, frequently changing nested objects where you cannot easily memoize upstream:

```js
import { useEffect, useRef } from "react";
import isEqual from "lodash.isequal"; // or deep equal helper

function useDeepCompareEffect(callback, dependencies) {
  const prevDepsRef = useRef();

  if (!isEqual(prevDepsRef.current, dependencies)) {
    prevDepsRef.current = dependencies;
  }

  useEffect(callback, [prevDepsRef.current]);
}
```

---

### Summary Checklist for Dependencies

| Dependency Type                               | Recommended Approach                                            |
| --------------------------------------------- | --------------------------------------------------------------- |
| **Primitive (`string`, `number`, `boolean`)** | Safe to pass directly to `[]`.                                  |
| **Static Object / Array**                     | Move outside component into module scope.                       |
| **Dynamic Object / Array**                    | Wrap with `useMemo` or pass individual primitive values.        |
| **Helper Function**                           | Move directly _inside_ `useEffect`, or wrap with `useCallback`. |
| **Default Prop Array/Object**                 | Define a module-level constant (e.g. `const EMPTY = []`).       |
