# Approach 2: Map-based memoization

## **Approach 2: Map-based memoization**

`Map` is usually a better choice for a reusable memoization utility.

Advantages:

- Supports any JavaScript value as a key.
- Does not have inherited object properties.
- Provides `.has()`, `.get()`, `.set()`, and `.clear()`.
- Can use objects and functions as keys.
- Distinguishes between numeric `5` and string `"5"`.

A cleaner implementation:

```javascript
function memoize(fn) {
  const cache = new Map();

  function memoized(...args) {
    if (cache.has(args[0])) {
      console.log("Cache hit");
      return cache.get(args[0]);
    }

    console.log("Cache miss");

    const result = fn.apply(this, args);

    cache.set(args[0], result);

    return result;
  }

  memoized.cache = cache;

  return memoized;
}

function square(num) {
  return num * num;
}

const memoizedSquare = memoize(square);

console.log(memoizedSquare(5)); // 25
console.log(memoizedSquare(5)); // 25

memoizedSquare.cache.clear();
```

### **Important limitation**

This implementation uses only `args[0]` as the cache key.

It is appropriate only for single-argument functions.

For example:

```javascript
function calculate(a, b) {
  return a + b;
}
```

These calls should be treated as different inputs:

```javascript
calculate(10, 20);
calculate(10, 30);
```

A single-argument cache would incorrectly treat them as identical.

We will solve this in the general-purpose implementation below.

