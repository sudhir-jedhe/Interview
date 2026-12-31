# **9. How to verify memoization works**

Do not assume that adding `useMemo` or `React.memo` automatically improves performance.

Use:

1. React DevTools Profiler.
2. Component render tracking.
3. Browser Performance panel.
4. Before-and-after measurements.

For example:

```javascript
const ProductCard = React.memo(function ProductCard({
  product
}) {
  console.log("ProductCard rendered:", product.id);

  return <div>{product.name}</div>;
});
```

Use this only as a debugging aid, not as production performance measurement.

**Senior-level point:** In React development Strict Mode, some functions and rendering logic may run more than once to help detect impure code. Do not interpret every development render as a production performance issue.

