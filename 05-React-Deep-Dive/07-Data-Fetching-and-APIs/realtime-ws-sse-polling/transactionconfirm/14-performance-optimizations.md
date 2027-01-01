# Performance Optimizations

### Lazy Load Receipt

```js
const Receipt = React.lazy(() => import("./Receipt"));
```

### Cache Transaction Status

```js
React Query
```

```js
useQuery({
  queryKey: ["transaction", id],
  queryFn: fetchTransactionStatus,
});
```

---
