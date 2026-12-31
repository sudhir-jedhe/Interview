# Performance Optimizations

### Lazy Load Receipt

```tsx
const Receipt = React.lazy(
 () => import("./Receipt")
);
```

### Cache Transaction Status

```tsx
React Query
```

```tsx
useQuery({
 queryKey: [
   "transaction",
   id,
 ],
 queryFn:
   fetchTransactionStatus,
});
```

***

