# **1. Implement **`memoize()`

## **What is memoization?**

Memoization is a technique where we store the result of a function call and reuse it when the same input is provided again.

**Real-world scenario:** A financial planning application repeatedly calculates investment projections using the same inputs.

Instead of recalculating every time, reuse the cached result.

### **Implementation**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      console.log("Cache hit");
      return cache.get(key);
    }

    console.log("Cache miss");

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  };
}
```

### **Example**

```javascript
function calculateInvestment(principal, rate) {
  console.log("Calculating investment...");

  return principal * (1 + rate / 100);
}

const memoizedInvestment = memoize(calculateInvestment);

console.log(memoizedInvestment(10000, 10));
console.log(memoizedInvestment(10000, 10));
console.log(memoizedInvestment(20000, 10));
```

Output:

```plaintext
Cache miss
Calculating investment...
11000

Cache hit
11000

Cache miss
Calculating investment...
22000
```

### **Execution flow**

```plaintext

memoizedInvestment(10000, 10)
           |
           v
       Check Map
           |
      +----+----+
      |         |
   Cache hit  Cache miss
      |         |
      v         v
 Return       Execute
 cached       function
 result         |
                v
             Store result
                |
                v
             Return result

```

### **Senior-level improvement**

`JSON.stringify()` is not a universally safe cache-key strategy. It can produce collisions or fail with circular objects.

For functions with primitive arguments, use nested Maps:

```javascript
function memoizePrimitive(fn) {
  const root = new Map();

  return function (...args) {
    let current = root;

    for (const arg of args) {
      if (!current.has(arg)) {
        current.set(arg, new Map());
      }

      current = current.get(arg);
    }

    if (current.has(memoizePrimitive.RESULT)) {
      return current.get(memoizePrimitive.RESULT);
    }

    const result = fn.apply(this, args);

    current.set(memoizePrimitive.RESULT, result);

    return result;
  };
}

memoizePrimitive.RESULT = Symbol("result");
```

This avoids stringifying arguments and distinguishes values such as `1` and `"1"`.

**Complexity:** Average O(k) lookup, where `k` is the number of arguments, excluding the original function's computation.

**Interview follow-up:** How would you implement memoization for asynchronous API calls?

Cache the Promise itself so concurrent requests with identical arguments share the same pending request. Delete rejected Promises to allow retries.

