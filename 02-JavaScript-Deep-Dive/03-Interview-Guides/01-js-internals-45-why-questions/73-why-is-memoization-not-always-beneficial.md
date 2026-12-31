# Why is memoization not always beneficial?

## **28. Why is memoization not always beneficial?**

Memoization introduces its own costs:

- Memory usage.
- Dependency comparisons.
- Cache management.
- Code complexity.

Example:

```javascript
const total = useMemo(() => {
  return price * quantity;
}, [price, quantity]);
```

For such a cheap calculation, memoization may provide no meaningful benefit.

Use memoization for expensive calculations or to stabilize references when there is a demonstrated need.

