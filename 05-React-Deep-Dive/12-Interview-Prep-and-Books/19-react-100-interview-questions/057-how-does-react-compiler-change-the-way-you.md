# Question 57: How does React Compiler change the way you think about memo, useMemo, and use

### Question 57: How does React Compiler change the way you think about `memo`, `useMemo`, and `useCallback`?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** React Compiler (React 19+) is a build-time optimizing compiler that automatically memoizes component subtrees, intermediate values, and callbacks based on fine-grained data dependencies—eliminating most manual `memo`/`useMemo`/`useCallback` boilerplate.
- **Detailed Explanation:**
- Works out of the box on code that adheres to the **Rules of React** (pure rendering, immutable state/props).
- Can even memoize conditionally inside branches where manual `useMemo` Hooks couldn't be called.

- **Example:**

```js
// With React Compiler enabled, no manual useMemo or memo() is needed here:
function FilteredList({ items, filter }) {
  const visible = items.filter((i) => i.type === filter);
  return <List items={visible} />;
}
```

- **Interview Value:** Highlight that React Compiler shifts memoization from manual developer boilerplate to automatic build-time analysis, while keeping `useMemo`/`useCallback` as precision escape hatches.

---
