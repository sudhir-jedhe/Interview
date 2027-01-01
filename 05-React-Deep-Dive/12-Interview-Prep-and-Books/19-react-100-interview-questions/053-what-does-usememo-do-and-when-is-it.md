# Question 53: What does useMemo do, and when is it actually useful?

### Question 53: What does `useMemo` do, and when is it actually useful?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `useMemo(() => compute(), [deps])` caches the return value of an expensive pure calculation across renders until one of its dependencies changes.
- **Detailed Explanation:**
- **Two Valid Use Cases:**

1. Skipping genuinely expensive synchronous computations (filtering/sorting thousands of records).
2. Preserving referential identity (`===`) of an object or array passed to a `React.memo` child or another Hook's dependency array.

- **Example:**

```js
function ProductList({ products, query }) {
  const filtered = useMemo(
    () => products.filter((p) => p.name.includes(query)),
    [products, query],
  );
  return <Results items={filtered} />;
}
```

- **Do Not Memoize Everything:** Wrapping trivial math or string operations in `useMemo` adds memory and dependency-comparison overhead for zero gain.

---
