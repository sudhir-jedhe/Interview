# Question 52: What does React.memo do, and what does it not prevent?

### Question 52: What does `React.memo` do, and what does it not prevent?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `React.memo(Component)` memoizes a component so React skips re-rendering it when its parent re-renders and its props pass shallow `Object.is` equality; it does **not** prevent re-renders triggered by the child's own `useState` or `useContext` updates.
- **Detailed Explanation:**
- Accepts an optional custom comparison function `arePropsEqual(prevProps, nextProps)` as its second argument.
- Assumes the component is pure with respect to its props.

- **Example:**

```js
const ExpensiveRow = memo(function ExpensiveRow({ item }) {
  return <li>{item.title}</li>; // Skipped if parent re-renders with identical `item` ref
});
```

- **Modern React Note:** In codebases using **React Compiler**, equivalent component memoization is inserted automatically at build time.

---
