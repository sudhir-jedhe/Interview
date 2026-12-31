## **10. Write a memoization function**

**Problem:** Cache results for repeated function arguments.

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  };
}

function square(num) {
  console.log("Calculating...");
  return num * num;
}

const memoizedSquare = memoize(square);

console.log(memoizedSquare(5));
console.log(memoizedSquare(5));
```

Output:

```plaintext
Calculating...
25
25
```

**Important limitations:**

- JSON serialization isn't a universal cache key.
- Different object references can serialize identically.
- Circular objects cannot be serialized.
- Cache can grow indefinitely.

For object-identity-based caching, consider `WeakMap`. For bounded caches, use an LRU strategy.

# **Part 2: Promises, asynchronous JavaScript and functional programming**

