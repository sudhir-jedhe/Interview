# **Advanced Higher-Order Function Exercises – Solutions**

These six exercises test important senior JavaScript concepts: **cache eviction, closures, timers, execution control, Promise handling, and error recovery**.

## **1. Implement **`memoize()`** with a maximum cache size of 100 entries**

**Requirement:** Store function results in a `Map`. When the cache reaches 100 entries, remove the oldest entry.

```javascript
function memoize(fn, maxSize = 100) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    // Cache hit: move entry to the newest position
    if (cache.has(key)) {
      const value = cache.get(key);

      cache.delete(key);
      cache.set(key, value);

      return value;
    }

    const result = fn.apply(this, args);

    // Evict oldest entry if cache is full
    if (cache.size >= maxSize) {
      const oldestKey = cache.keys().next().value;
      cache.delete(oldestKey);
    }

    cache.set(key, result);

    return result;
  };
}
```

**Usage:**

```javascript
const calculateSquare = memoize(number => {
  console.log("Calculating...");
  return number * number;
});

console.log(calculateSquare(5)); // Calculates: 25
console.log(calculateSquare(5)); // Cached: 25
console.log(calculateSquare(10)); // Calculates: 100
```

**How it works:**

1. First call calculates the result and stores it.
2. Repeated calls retrieve the cached result.
3. Cache hits move entries to the newest position.
4. When the cache is full, the oldest entry is removed.

This is an **LRU (Least Recently Used)** cache strategy.

**Complexity:** Average O(1) cache lookup, insertion and eviction.

> Interview note: `JSON.stringify(args)` is a simplified cache-key strategy. It can fail with circular references and produce incorrect or ambiguous keys for some values. A production implementation needs a deliberate key strategy.

## **2. Implement **`debounce()`** with leading and trailing options**

**Requirement:**

- Leading: Execute immediately on the first call.
- Trailing: Execute after the calls stop for the specified delay.
- Both options should be configurable.

```javascript
function debounce(fn, delay, options = {}) {
  const { leading = false, trailing = true } = options;

  let timer;
  let lastArgs;
  let lastThis;
  let leadingExecuted = false;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    const isFirstCall = timer === undefined;

    if (timer !== undefined) {
      clearTimeout(timer);
    }

    if (leading && isFirstCall && !leadingExecuted) {
      fn.apply(lastThis, lastArgs);
      leadingExecuted = true;
    }

    timer = setTimeout(() => {
      if (trailing && (!leading || !isFirstCall || !leadingExecuted)) {
        fn.apply(lastThis, lastArgs);
      }

      timer = undefined;
      leadingExecuted = false;
      lastArgs = lastThis = undefined;
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    leadingExecuted = false;
    lastArgs = lastThis = undefined;
  };

  return debounced;
}
```

**Usage:**

```javascript
const search = debounce(
  value => console.log("Searching:", value),
  500,
  {
    leading: true,
    trailing: true
  }
);

search("R");
search("Re");
search("React");
```

**Expected behavior:**

- `"R"` executes immediately.
- `"Re"` and `"React"` reset the timer.
- `"React"` executes after 500 ms of inactivity.

**Real-world use cases:**

- Search input with immediate feedback.
- Autosave functionality.
- Form validation.
- Window resize handling.

**Important:** This implementation treats a single call with both options enabled as one leading execution, without a duplicate trailing execution.

## **3. Implement **`throttle()`** with **`cancel()`** and **`flush()`

**Requirement:**

- Execute immediately on the first call.
- Limit subsequent executions to once per interval.
- `cancel()` removes pending execution.
- `flush()` executes pending work immediately.

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;
  let timer;
  let lastArgs;
  let lastThis;

  function invoke() {
    lastExecution = Date.now();

    const args = lastArgs;
    const context = lastThis;

    lastArgs = lastThis = undefined;

    return fn.apply(context, args);
  }

  function throttled(...args) {
    const now = Date.now();
    const remaining = delay - (now - lastExecution);

    lastArgs = args;
    lastThis = this;

    if (remaining <= 0) {
      if (timer) {
        clearTimeout(timer);
        timer = undefined;
      }

      return invoke();
    }

    if (!timer) {
      timer = setTimeout(() => {
        timer = undefined;
        invoke();
      }, remaining);
    }
  }

  throttled.cancel = () => {
    clearTimeout(timer);

    timer = undefined;
    lastExecution = 0;
    lastArgs = lastThis = undefined;
  };

  throttled.flush = () => {
    if (!timer) return;

    clearTimeout(timer);
    timer = undefined;

    return invoke();
  };

  return throttled;
}
```

**Usage:**

```javascript
const handleScroll = throttle(() => {
  console.log("Scroll event executed");
}, 1000);

window.addEventListener("scroll", handleScroll);

// Cancel pending execution
handleScroll.cancel();

// Execute pending callback immediately
handleScroll.flush();
```

**Understanding the methods:**

| Method       | Behavior                              |
| ------------ | ------------------------------------- |
| `throttle()` | Controls execution frequency          |
| `cancel()`   | Cancels pending execution             |
| `flush()`    | Immediately executes pending callback |

**Real-world use cases:**

- Scroll event handling.
- Mouse movement tracking.
- Window resizing.
- Continuous user interactions.

**Interview distinction:** Debounce waits for inactivity; throttle controls how frequently a function can execute.

## **4. Implement **`once()`** so that a failed function call can be retried**

**Requirement:** Execute the function only once after a successful execution. If it throws an error, allow another attempt.

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) {
      return result;
    }

    const value = fn.apply(this, args);

    // Mark successful only after execution
    called = true;
    result = value;

    return result;
  };
}
```

**Usage:**

```javascript
let attempts = 0;

const initialize = once(() => {
  attempts++;

  if (attempts === 1) {
    throw new Error("Initialization failed");
  }

  return "Initialized successfully";
});

try {
  initialize();
} catch (error) {
  console.log(error.message);
}

console.log(initialize()); // Initialized successfully
console.log(initialize()); // Initialized successfully

console.log(attempts); // 2
```

**Execution flow:**

1. First call throws an error.
2. `called` remains `false`.
3. Second call executes again.
4. Second call succeeds and stores the result.
5. Further calls return the stored result.

**Real-world use cases:**

- Application initialization.
- Database connection setup.
- Configuration loading.
- One-time event registration.

**Important:** This version handles synchronous functions. For asynchronous functions, cache the Promise so concurrent calls share the same execution.

## **5. Implement async memoization with a TTL of 5 seconds**

**Requirement:**

- Cache asynchronous results.
- Store the Promise.
- Cache entries expire after 5 seconds.
- Concurrent calls with the same key share the same Promise.
- Remove rejected Promises so they can be retried.

```javascript
function memoizeAsync(fn, ttl = 5000) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    const now = Date.now();

    const cached = cache.get(key);

    if (cached && cached.expiry > now) {
      return cached.promise;
    }

    const promise = Promise.resolve()
      .then(() => fn.apply(this, args))
      .catch(error => {
        // Remove only if this Promise is still the cached one
        if (cache.get(key)?.promise === promise) {
          cache.delete(key);
        }

        throw error;
      });

    cache.set(key, {
      promise,
      expiry: now + ttl
    });

    return promise;
  };
}
```

**Usage:**

```javascript
const fetchUser = memoizeAsync(async userId => {
  console.log("API called");

  const response = await fetch(`/api/users/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}, 5000);

fetchUser(101).then(console.log);
fetchUser(101).then(console.log);
```

**Execution flow:**

**First call**

API executes and Promise is stored.

**Second call within 5 seconds**

Returns the same cached Promise. No additional API call.

**After 5 seconds**

Cache entry expires. Next call executes the API again.

**Real-world use cases:**

- User profile API caching.
- Product details API.
- Dashboard data fetching.
- Avoiding duplicate concurrent API requests.

**Senior interview considerations:**

- Add a maximum cache size to prevent memory growth.
- Include user or authentication context in the cache key when required.
- Consider invalidation when data changes.
- Decide whether TTL starts when the request begins or when it succeeds. This implementation starts TTL when the request begins.

## **6. Implement debounce that returns a Promise for the eventual callback result**

**Requirement:**

- Every call returns a Promise.
- Only the final callback executes after the delay.
- All pending callers receive the eventual result.
- Callback errors reject all pending Promises.

```javascript
function debouncePromise(fn, delay) {
  let timer;
  let pendingCalls = [];

  return function (...args) {
    const context = this;

    return new Promise((resolve, reject) => {
      pendingCalls.push({ resolve, reject });

      clearTimeout(timer);

      timer = setTimeout(async () => {
        const calls = pendingCalls;
        pendingCalls = [];

        try {
          const result = await fn.apply(context, args);

          calls.forEach(call => call.resolve(result));
        } catch (error) {
          calls.forEach(call => call.reject(error));
        }
      }, delay);
    });
  };
}
```

**Usage:**

```javascript
const searchUsers = debouncePromise(async query => {
  console.log("API called:", query);

  const response = await fetch(
    `/api/users?search=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Search failed");
  }

  return response.json();
}, 500);

const first = searchUsers("R");
const second = searchUsers("Re");
const third = searchUsers("React");

Promise.all([first, second, third])
  .then(results => {
    console.log(results);
  })
  .catch(error => {
    console.error(error);
  });
```

**Expected behavior:**

- Three calls happen.
- Only the final query `"React"` executes.
- All three Promises resolve with the same result.
- If the callback fails, all three Promises reject with the error.

**Real-world use cases:**

- Search autocomplete with Promise-based results.
- Debounced API calls.
- Async validation.
- Typeahead components.

**Important production consideration:** This implementation resolves all callers with the result of the latest call. It does not provide individual cancellation. A production implementation may also need `.cancel()`, which must reject or otherwise settle all pending Promises to avoid leaving them unresolved.

## **Final revision: Compare all six HOFs**

| Exercise                  | Main concept                | Real-world application |
| ------------------------- | --------------------------- | ---------------------- |
| Memoize with limit        | LRU cache                   | Expensive calculations |
| Debounce leading/trailing | Timer and execution control | Search and autosave    |
| Throttle cancel/flush     | Rate limiting               | Scroll and resize      |
| Once with retry           | Closure and error handling  | Initialization         |
| Async memoize with TTL    | Promise caching             | API response caching   |
| Promise debounce          | Promise coordination        | Async search           |

## **Senior-level interview questions**

Try answering these without looking at the solutions:

1. Why should an async memoization function cache the Promise instead of only the resolved value?
2. What happens if two requests with different arguments produce the same `JSON.stringify()` key?
3. How would you prevent a stale API response from overwriting newer search results?
4. What is the difference between leading-edge and trailing-edge debounce?
5. Why should `once()` set its flag only after successful execution?
6. How would you implement a bounded async cache with both TTL and LRU eviction?

**Key takeaway:** These exercises go beyond basic HOF syntax. They test whether you can manage function execution, state retained in closures, asynchronous operations, failures, and resource limits.

