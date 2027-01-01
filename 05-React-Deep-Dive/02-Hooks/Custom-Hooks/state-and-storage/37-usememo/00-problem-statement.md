# Syntax

**`useMemo`** is a built-in React Hook that **caches (memoizes) the calculated result of a function** between component re-renders.

While `useCallback` caches a _function instance_, `useMemo` caches the _return value_ of a function calculation.

---

## 1. Syntax

```js
const cachedValue = useMemo(calculateValue, dependencies);
```

- **`calculateValue`**: A pure function with no arguments that performs the computation and returns a value.
- **`dependencies`**: An array of reactive values (props, state, or variables declared in the component) referenced inside `calculateValue`.
- **Returns**: The cached result on initial render. On subsequent renders, React returns the cached value unless one of the `dependencies` changes.

---

## 2. Primary Use Cases

### Case 1: Skipping Expensive Calculations

If you have a computationally heavy operation (e.g., sorting 10,000 items or running complex data transformations), running it on every render can freeze the UI when unrelated state changes.

#### ❌ Without `useMemo`

```js
function ItemList({ items, filterText }: { items: Item[]; filterText: string }) {
  const [theme, setTheme] = useState('light');

  // ❌ Runs on EVERY single render, even when toggling `theme`!
  const visibleItems = filterHeavyList(items, filterText);

  return (
    <div>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
      <List items={visibleItems} />
    </div>
  );
}

```

#### ✅ With `useMemo`

```js
import { useState, useMemo } from 'react';

function ItemList({ items, filterText }: { items: Item[]; filterText: string }) {
  const [theme, setTheme] = useState('light');

  // ✅ Re-runs ONLY when `items` or `filterText` changes.
  // Toggling `theme` returns the cached list instantly!
  const visibleItems = useMemo(() => {
    return filterHeavyList(items, filterText);
  }, [items, filterText]);

  return (
    <div>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
      <List items={visibleItems} />
    </div>
  );
}

```

---

### Case 2: Preserving Referential Equality to Prevent Child Re-renders

In JavaScript, `{}` or `[]` creates a brand new memory reference on every render. If you pass an object or array to a child wrapped in `React.memo` (or to a `useEffect` dependency array), the reference change triggers unnecessary re-renders or effect runs.

```js
import React, { useState, useMemo } from 'react';

const UserCard = React.memo(({ config }: { config: { role: string; active: boolean } }) => {
  console.log('UserCard rendered!');
  return <div>Role: {config.role}</div>;
});

export function Dashboard({ role }: { role: string }) {
  const [count, setCount] = useState(0);

  // ✅ Keeps the same object reference in memory unless `role` changes
  const config = useMemo(() => {
    return { role, active: true };
  }, [role]);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
      {/* UserCard will NOT re-render when clicking the count button! */}
      <UserCard config={config} />
    </div>
  );
}

```

---

## 3. `useMemo` vs `useCallback`

Both hooks rely on dependency arrays to manage caching, but they store different targets:

| Hook              | What it Caches                        | Equivalency                                                       |
| ----------------- | ------------------------------------- | ----------------------------------------------------------------- |
| **`useMemo`**     | The **return value** of a calculation | `useMemo(() => fn(), deps)`                                       |
| **`useCallback`** | The **function itself**               | `useCallback(fn, deps)` is identical to `useMemo(() => fn, deps)` |

---

## 4. When Should You Use (and Avoid) `useMemo`?

### Skip `useMemo` for

1. **Trivial operations:** Basic operations like array mapping over small arrays (<100 items), string concatenation, or simple math take less than 1ms. `useMemo` adds memory and comparison overhead that can be slower than the calculation itself.
2. **Every variable in your component:** Overusing `useMemo` pollutes code readability and increases memory usage.

### Use `useMemo` when

1. Measuring execution time shows a noticeable delay (e.g., filtering thousands of items or transforming deep JSON trees).
2. You pass an object/array as a prop to a child wrapped in `React.memo`.
3. You pass an object/array into a dependency array of `useEffect`, `useCallback`, or another `useMemo`.

Before wrapping calculations in `useMemo`, you should quantify whether the computation is actually causing a frame drop or performance bottleneck. As a general rule, an operation should take **> 1ms** (or run repeatedly over large datasets) to justify the memory overhead and dependency tracking of `useMemo`.

Here are the two primary ways to measure calculation performance in React.

---
