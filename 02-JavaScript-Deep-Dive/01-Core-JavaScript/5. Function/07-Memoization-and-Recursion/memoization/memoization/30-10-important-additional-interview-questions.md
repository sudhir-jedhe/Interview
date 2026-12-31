# **10. Important additional interview questions**

### **Q1. Is memoization always beneficial?**

No. Memoization introduces cache storage, dependency comparison, and maintenance overhead. It is beneficial when the saved computation or rendering cost outweighs that overhead.

### **Q2. Can we memoize an asynchronous function?**

Yes. A Promise can be cached and reused.

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = fn.apply(this, args);

    cache.set(key, promise);

    promise.catch(() => {
      cache.delete(key);
    });

    return promise;
  };
}
```

This example shares an in-flight Promise for matching serialized keys and removes failed requests from the cache.

However, it still has the limitations of JSON-based keys. Production implementations should also consider cache expiration, cancellation, authentication context, and whether responses can become stale.

### **Q3. What is the difference between memoization and caching?**

- **Caching** is the general technique of storing data for future reuse.
- **Memoization** is a specific caching strategy that stores function results based on their inputs.

### **Q4. Does React.memo prevent all re-renders?**

No. It can skip rendering when props are unchanged, but local state updates and consumed context updates can still cause renders.

### **Q5. What happens if useMemo dependencies are empty?**

```javascript
const value = useMemo(() => calculate(), []);
```

React reuses the cached value across ordinary renders of that mounted component instance. It does not mean the calculation is guaranteed to run exactly once for the entire application lifetime.

### **Q6. What is the difference between useMemo and useEffect?**

- `useMemo` calculates and returns a value during rendering.
- `useEffect` runs side effects after a render has committed.

Do not use `useMemo` to perform side effects.

### **Q7. Can React.memo compare props deeply?**

Yes, you can provide a custom comparison function:

```javascript
const UserCard = React.memo(
  function UserCard({ user }) {
    return <div>{user.name}</div>;
  },
  (previousProps, nextProps) => {
    return previousProps.user.id === nextProps.user.id &&
      previousProps.user.name === nextProps.user.name;
  }
);
```

The comparison function returns `true` when React can skip rendering.

Be careful: deep comparisons can themselves be expensive, and the comparison must account for every prop that affects the output.

