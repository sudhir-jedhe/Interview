# Question 38: Why should you avoid storing redundant or derived data in React state?

### Question 38: Why should you avoid storing redundant or derived data in React state?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** Any value that can be computed from current props or state should be calculated directly during render; storing a duplicate copy in state causes synchronization bugs and redundant render cycles.
- **Detailed Explanation:**
- Keep state minimal (a single source of truth). If `items` changes, `totalPrice` and `itemCount` are immediately accurate when derived inline during render.

- **Example:**

```js
function Cart({ items }) {
  // Good: derived during render (always in sync, zero extra renders)
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return <strong>Total: ${total}</strong>;
}
```

- **State Design Rule:** Never pair `useState` + `useEffect` just to mirror or compute a value from another prop or state variable.

---
