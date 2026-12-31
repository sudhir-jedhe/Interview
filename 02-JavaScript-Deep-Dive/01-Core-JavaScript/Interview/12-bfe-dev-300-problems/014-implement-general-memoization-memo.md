# Implement General Memoization (memo())

### 14. Implement General Memoization (`memo()`)

Supports custom cache key generation for non-primitive inputs.

```javascript
function memo(fn, resolver) {
  const cache = new Map();

  return function (...args) {
    const key = resolver ? resolver(...args) : args.join('_');

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

```

---

