## **25. Why are immutable patterns important in frontend applications?**

Immutability makes state changes easier to detect and reason about.

Benefits:

- Predictable rendering.
- Easier debugging.
- Efficient reference comparisons.
- Easier memoization.
- Easier state history and time-travel debugging.

Example:

```javascript
const updatedCart = cart.map((item) =>
  item.id === selectedId ? { ...item, quantity: item.quantity + 1 } : item,
);
```

Only the changed item receives a new object reference.

**Senior interview point:** Immutability doesn't mean every object must be deeply cloned. Use structural sharing to preserve unchanged references.

# **5. Memory Management and Performance**

