# Solution 1: Implement a maximum cache size

### **Solution 1: Implement a maximum cache size**

```javascript
function memoize(fn, maxSize = 3) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      const value = cache.get(key);

      // Move recently used entry to the end.
      cache.delete(key);
      cache.set(key, value);

      return value;
    }

    const result = fn.apply(this, args);

    cache.set(key, result);

    if (cache.size > maxSize) {
      const oldestKey = cache.keys().next().value;
      cache.delete(oldestKey);
    }

    return result;
  };
}

const memoizedSquare = memoize(num => num * num, 3);

console.log(memoizedSquare(2));
console.log(memoizedSquare(3));
console.log(memoizedSquare(4));
console.log(memoizedSquare(5));
```

This implements a basic LRU (Least Recently Used) cache.

