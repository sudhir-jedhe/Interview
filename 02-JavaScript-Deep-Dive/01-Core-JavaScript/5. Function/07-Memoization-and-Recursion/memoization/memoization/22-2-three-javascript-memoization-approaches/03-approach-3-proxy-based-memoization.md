# Approach 3: Proxy-based memoization

## **Approach 3: Proxy-based memoization**

A `Proxy` allows us to intercept function calls through its `apply` trap.

```javascript
const memoize = (fn) => {
  const cache = new Map();

  return new Proxy(fn, {
    apply(target, thisArg, args) {
      const cacheKey = JSON.stringify(args);

      if (!cache.has(cacheKey)) {
        cache.set(
          cacheKey,
          target.apply(thisArg, args)
        );
      }

      return cache.get(cacheKey);
    }
  });
};

const add = (a, b) => a + b;

const memoizedAdd = memoize(add);

console.log(memoizedAdd(10, 20)); // 30
console.log(memoizedAdd(10, 20)); // 30
console.log(memoizedAdd(10, 30)); // 40
```

### **How does the Proxy work?**

- `target`: Original function.
- `thisArg`: The `this` value used when the function is called.
- `args`: Arguments passed to the function.
- `apply`: Intercepts function invocation.

### **Important correction: JSON.stringify is not a universally safe cache key**

Consider:

```javascript
JSON.stringify([undefined]); // "[null]"
JSON.stringify([null]);      // "[null]"
```

These different inputs produce the same cache key.

Other potential issues include:

- Circular objects cannot be serialized.
- Functions and symbols are not represented reliably.
- Object property ordering and special object types require consideration.
- Different objects with the same serialized contents may be treated as equivalent even when the original function depends on object identity.

For general-purpose memoization, a proper key strategy is necessary.

Also, your Fibonacci Proxy example has another important issue: the recursive calls inside `fibonacci` refer to the original function, not the Proxy-wrapped function. Therefore, recursive subproblems are not automatically cached.

