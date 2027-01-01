# Question 54: What does useCallback do, and when is it useful?

### Question 54: What does `useCallback` do, and when is it useful?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `useCallback(fn, [deps])` caches a function reference across renders while its dependencies remain unchanged—equivalent to `useMemo(() => fn, [deps])`—preventing unnecessary re-renders of `memo`-wrapped children or Effect re-runs.
- **Detailed Explanation:**
- Creating inline functions in JavaScript is fast; `useCallback` is useful only when **referential equality** of that function matters to a downstream consumer.

- **Example:**

```js
function ProductPage({ productId }) {
  const handleBuy = useCallback(() => {
    purchase(productId);
  }, [productId]);

  return <MemoizedBuyButton onBuy={handleBuy} />;
}
```

- **Common Mistake:** Wrapping `onClick` handlers on native DOM elements (`<button onClick={...}>`) in `useCallback` provides no performance benefit.

---
