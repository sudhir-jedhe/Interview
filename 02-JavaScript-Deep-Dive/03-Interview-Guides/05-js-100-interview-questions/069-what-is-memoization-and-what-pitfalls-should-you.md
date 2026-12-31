# Question 69: What is memoization, and what pitfalls should you consider when memoizing Jav

### Question 69: What is memoization, and what pitfalls should you consider when memoizing JavaScript functions?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Memoization caches the return values of expensive, deterministic functions keyed by their inputs; key pitfalls include stale results from impure functions, key collisions on object arguments, and unbounded memory growth.
- **Detailed Explanation:**
- **Purity Requirement:** Memoizing functions that read external state, `Date.now()`, or mutated object properties produces stale bugs.
- **Cache Key Design:** `JSON.stringify(args)` fails on functions, circular objects, and different property orders; nested `Map`/`WeakMap` trees handle object references safely.
- **Eviction Policy:** Unbounded caches act as memory leaks—use LRU (Least Recently Used), TTL expiration, or `WeakMap` bounds.

- **Example:**

```javascript
function memoizeOneArg(fn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg);
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}
```

- **Interview Distinction:** Memoization specifically caches pure function outputs by argument signature, whereas general caching spans HTTP, database, and UI layers.

---

