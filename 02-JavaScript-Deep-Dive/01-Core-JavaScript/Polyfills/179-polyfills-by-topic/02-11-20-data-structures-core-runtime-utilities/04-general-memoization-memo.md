# General Memoization Memo

**14. General Memoization `memo()**`

```javascript
function memo(func, resolver = (...args) => args.map(String).join("_")) {
  const cache = new Map();
  return function (...args) {
    const key = resolver.apply(this, args);
    if (cache.has(key)) return cache.get(key);
    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
```

