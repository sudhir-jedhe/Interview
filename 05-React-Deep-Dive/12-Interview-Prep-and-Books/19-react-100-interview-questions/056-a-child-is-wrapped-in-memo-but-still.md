# Question 56: A child is wrapped in memo but still re-renders every time its parent renders

### Question 56: A child is wrapped in `memo` but still re-renders every time its parent renders. What would you inspect first?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Check whether the parent passes **newly created inline objects, arrays, or functions** on every render (breaking shallow `Object.is` prop comparison), or whether the child consumes a changing `Context` or `children` prop.
- **Detailed Explanation:**
- Even if two `{ limit: 20 }` literals have identical contents, `{ limit: 20 } !== { limit: 20 }`, causing `memo` to re-render.
- Note that JSX `children` (`<MemoCard><span>Hi</span></MemoCard>`) is also a new object reference on every parent render!

- **Example:**

```js
function Search({ query }) {
  // Culprit: new object reference created on every Search render
  const options = { query, limit: 20 };
  return <MemoResults options={options} />;
}
```

- **Common Trap:** `React.memo` performs **shallow** prop comparison only—it never deep-compares nested objects or blocks Context updates.

---
