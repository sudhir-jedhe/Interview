# **3. A better general-purpose memoize function**

For a reusable interview solution, consider this implementation:

```javascript
function memoize(fn) {
  const cache = new Map();

  function memoized(...args) {
    let currentMap = cache;

    for (const arg of args) {
      if (!currentMap.has(arg)) {
        currentMap.set(arg, new Map());
      }

      currentMap = currentMap.get(arg);
    }

    if (currentMap.has("result")) {
      return currentMap.get("result");
    }

    const result = fn.apply(this, args);

    currentMap.set("result", result);

    return result;
  }

  memoized.cache = cache;

  memoized.clear = () => {
    cache.clear();
  };

  return memoized;
}

const calculate = (a, b) => {
  console.log("Calculating...");
  return a + b;
};

const memoizedCalculate = memoize(calculate);

console.log(memoizedCalculate(10, 20)); // 30
console.log(memoizedCalculate(10, 20)); // 30
console.log(memoizedCalculate(10, 30)); // 40
```

This implementation uses nested Maps to represent the complete argument list.

It distinguishes:

```javascript
memoizedCalculate(10, 20);
memoizedCalculate(10, 30);
memoizedCalculate("10", 20);
```

It also correctly caches falsy values such as `0`, `false`, `null`, and `undefined`, because it checks `.has()` rather than checking the truthiness of the cached value.

**Limitation:** This uses object identity for object arguments. Two separately created objects with identical properties are different keys.

For most interview questions, this is a good reusable implementation, but production implementations may need custom key equality, cache limits, and special handling for asynchronous functions.

