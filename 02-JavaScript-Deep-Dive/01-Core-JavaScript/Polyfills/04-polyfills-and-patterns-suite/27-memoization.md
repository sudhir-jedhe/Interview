# Memoization

### 1. **Memoization**

Memoization is an optimization technique that involves caching the results of expensive function calls and returning the cached result when the same inputs occur again. It helps in reducing unnecessary recomputation and speeding up functions that are called with the same arguments multiple times.

#### Example

```javascript
function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache[key]) {
      return cache[key];
    }
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const add = (a, b) => a + b;
const memoizedAdd = memoize(add);

console.log(memoizedAdd(1, 2)); // Computes the result
console.log(memoizedAdd(1, 2)); // Returns cached result
```

---

