# **1. What is memoization?**

Memoization is a performance optimization technique in which we **store the result of a function call and reuse it when the same input is provided again**.

Consider this function:

```javascript
function square(num) {
  console.log("Calculating...");
  return num * num;
}

console.log(square(5));
console.log(square(5));
console.log(square(5));
```

Output:

```plaintext
Calculating...
25
Calculating...
25
Calculating...
25
```

The function performs the calculation three times.

With memoization:

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (num) {
    if (cache.has(num)) {
      console.log("Fetching from cache");
      return cache.get(num);
    }

    console.log("Calculating");

    const result = fn.call(this, num);

    cache.set(num, result);

    return result;
  };
}

const square = memoize(num => num * num);

console.log(square(5));
console.log(square(5));
console.log(square(5));
```

Output:

```plaintext
Calculating
25
Fetching from cache
25
Fetching from cache
25
```

**Execution flow:**

**Call square(5)**

**Check cache.has(5)**

Cache hit

**Return cached result**

No calculation

Cache miss

**Execute original function**

Store and return result

The important terms:

- **Cache hit:** The input already exists in the cache.
- **Cache miss:** The input is not available, so the original function executes.
- **Cache key:** The input used to identify a stored result.
- **Cache eviction:** Removing older or less-used entries to control memory consumption.

