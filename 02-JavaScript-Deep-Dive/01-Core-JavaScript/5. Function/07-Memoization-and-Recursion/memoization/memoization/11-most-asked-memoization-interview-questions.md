# Most Asked Memoization Interview Questions

### What is memoization?

> Caching function results to avoid recomputation for the same inputs.

***

### Difference between `useMemo` and `useCallback`?

| useMemo        | useCallback       |
| -------------- | ----------------- |
| Memoizes value | Memoizes function |
| Returns result | Returns function  |

**useMemo**

```jsx
const total =
  useMemo(
    () => calculate(),
    []
  );
```

**useCallback**

```jsx
const handler =
  useCallback(
    () => {},
    []
  );
```

***

### Difference between `React.memo` and `useMemo`?

| React.memo         | useMemo                |
| ------------------ | ---------------------- |
| Component level    | Value level            |
| Prevents re-render | Prevents recalculation |

***

### Does `useMemo` guarantee no recalculation?

❌ No

React may discard cache when necessary.

It's a performance optimisation, not a correctness mechanism.

***

### Real-world example?

For a product grid:

```javascript
5000 products
↓
filter
↓
sort
↓
search
```

Memoize:

```javascript
filteredProducts
```

using:

```javascript
useMemo()
```

to avoid recomputing on unrelated state changes.

***

