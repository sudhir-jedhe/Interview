## **50. Create a deep freeze object**

**Problem:** Prevent modification of nested objects.

```javascript
function deepFreeze(object, seen = new WeakSet()) {
  if (object === null || typeof object !== "object" || seen.has(object)) {
    return object;
  }

  seen.add(object);

  Reflect.ownKeys(object).forEach((key) => {
    deepFreeze(object[key], seen);
  });

  return Object.freeze(object);
}

const user = {
  name: "Alex",
  address: {
    city: "Pune",
    country: "India",
  },
};

deepFreeze(user);

user.address.city = "Mumbai";

console.log(user.address.city);
```

In non-strict mode, assignment to a frozen data property is generally ignored. In strict mode, it throws a TypeError.

**Why WeakSet?**

It prevents infinite recursion if objects reference themselves or form circular structures.

**Important limitation:** Freezing a Map or Set object does not prevent modification of its entries using `set()`, `add()` or `delete()`. A truly immutable wrapper needs additional logic.

# **Final revision: All 50 questions by interview topic**

| Category              | Questions               | What they test                          |
| --------------------- | ----------------------- | --------------------------------------- |
| Array polyfills       | 1–3                     | Callbacks, iteration, accumulators      |
| Function utilities    | 4–6                     | Closures, timers, execution control     |
| Arrays and objects    | 7–8, 16–20              | Recursion, references, transformations  |
| Functional JavaScript | 9–10, 14, 26–27         | Currying, memoization, composition      |
| Promises and async    | 11–13, 40–41            | Promise internals, retries, event loop  |
| String and DSA        | 15, 17                  | String manipulation, XOR                |
| Design patterns       | 21–22, 36               | EventEmitter, pub-sub, LRU              |
| JavaScript internals  | 23–25, 38–39, 46, 49–50 | Virtual DOM, `this`, closures, hoisting |
| Browser APIs          | 34–35, 43–45            | Timers, observers, DOM, drag-and-drop   |
| React concepts        | 30–31, 46               | State, effects, hooks, rendering        |
| Data structures       | 28–29, 47–48            | Trees, pagination, nested structures    |
| Advanced utilities    | 32–33, 42               | Deep equality, once, rate limiting      |

## **The 10 most important questions for senior React interviews**

**Priority practice list**

High priority

Practice progress

**0/10**

Deep copy vs shallow copy

Debounce and throttle with cancellation

Promise.all() and Promise.race() polyfills

Retry mechanism with exponential backoff

Memoization with cache invalidation

EventEmitter with once() and unsubscribe

LRU cache implementation

Deep object comparison with circular references

Rate limiter using token bucket

Custom useState and hook-slot implementation

**My recommendation:** Don't just memorize these implementations. For senior interviews, be prepared to explain why the implementation works, what happens with invalid input, how it behaves under concurrent requests, and what changes are needed for production scale.
