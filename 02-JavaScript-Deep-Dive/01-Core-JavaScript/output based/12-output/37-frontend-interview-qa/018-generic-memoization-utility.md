# Generic Memoization Utility

### 18. Generic Memoization Utility

```javascript
function memoize(fn, resolver) {
  const cache = new Map();

  return function(...args) {
    const key = resolver ? resolver(...args) : JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Usage:
const slowSquare = n => { /* expensive work */ return n * n; };
const fastSquare = memoize(slowSquare);

```

---

