# Solution 2: AbortController

### **Solution 2: AbortController**

```javascript
let controller;

async function searchUsers(query) {
  // Cancel the previous request
  controller?.abort();

  controller = new AbortController();

  try {
    const response = await fetch(
      `/api/users?q=${encodeURIComponent(query)}`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    const data = await response.json();

    renderUsers(data);
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    console.error(error);
  }
}
```

### **React example**

```javascript
import { useEffect, useState } from "react";

function SearchUsers({ query }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/users?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      controller.abort();
    };
  }, [query]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Why is cleanup important?**

When the query changes or the component unmounts, the previous effect's cleanup aborts its request.

`AbortController` is particularly useful with `fetch`. A request ID or equivalent latest-request guard is still useful when working with APIs that cannot be aborted, or asynchronous work that continues after the network response.

## **4. What is the difference between leading-edge and trailing-edge debounce?**

**Interview answer:**

Leading-edge debounce executes the callback immediately when a new burst of calls begins. Trailing-edge debounce executes the callback after calls stop for the specified delay.

### **A. Leading-edge debounce**

```javascript
function debounceLeading(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;

    if (timer) {
      clearTimeout(timer);
      return;
    }

    fn.apply(context, args);

    timer = setTimeout(() => {
      timer = undefined;
    }, delay);
  };
}
```

Example:

```javascript
const handleClick = debounceLeading(() => {
  console.log("Executed");
}, 1000);

handleClick(); // Executes immediately
handleClick(); // Ignored
handleClick(); // Ignored
```

The first call executes immediately. Further calls during the delay are ignored.

### **B. Trailing-edge debounce**

```javascript
function debounceTrailing(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}
```

Example:

```javascript
const search = debounceTrailing(value => {
  console.log("Searching:", value);
}, 500);

search("R");
search("Re");
search("React");
```

Only `"React"` executes, after 500 ms of inactivity.

### **C. Leading versus trailing comparison**

**Leading-edge**

Executes at the beginning

**Call 1**

Execute

**Call 2**

Ignore

**Call 3**

Ignore

**Trailing-edge**

Executes at the end

**Call 1**

Reset timer

**Call 2**

Reset timer

**Call 3**

Execute later

### **D. When should you use each?**

| Scenario                                                       | Recommended        |
| -------------------------------------------------------------- | ------------------ |
| Button should respond immediately, but prevent repeated clicks | Leading            |
| Search suggestions                                             | Trailing           |
| Autosave after typing stops                                    | Trailing           |
| Immediate action on first interaction                          | Leading            |
| Immediate first response and final update                      | Leading + trailing |

**Important edge case:** If both leading and trailing are enabled, a single call should generally execute only once. A burst with additional calls can execute once at the beginning and once at the end.

**Senior interview point:** Debounce is about grouping calls into bursts. Leading and trailing determine where execution occurs within each burst.

## **5. Why should **`once()`** set its flag only after successful execution?**

**Interview answer:**

Because if the wrapped function throws an error, the operation has not successfully completed. Keeping the flag `false` allows the caller to retry.

### **Incorrect implementation**

```javascript
function once(fn) {
  let called = false;

  return function (...args) {
    if (called) return;

    called = true;

    return fn.apply(this, args);
  };
}
```

Problem: `called` becomes `true` before the function executes. Even if the function throws, future calls are blocked.

### **Correct implementation**

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) {
      return result;
    }

    const value = fn.apply(this, args);

    called = true;
    result = value;

    return result;
  };
}
```

### **Execution example**

```javascript
let attempts = 0;

const initialize = once(() => {
  attempts++;

  if (attempts === 1) {
    throw new Error("Initialization failed");
  }

  return "Initialized";
});

try {
  initialize();
} catch (error) {
  console.log(error.message);
}

console.log(initialize()); // Initialized
console.log(initialize()); // Initialized

console.log(attempts); // 2
```

Execution:

| Call   | Result                  | `called` |
| ------ | ----------------------- | -------- |
| First  | Throws error            | `false`  |
| Second | Returns `"Initialized"` | `true`   |
| Third  | Returns cached result   | `true`   |

### **Important: Synchronous versus asynchronous **`once()`

The previous implementation handles synchronous functions.

For asynchronous functions, cache the Promise immediately so concurrent calls do not start duplicate operations.

```javascript
function onceAsync(fn) {
  let promise;

  return function (...args) {
    if (!promise) {
      promise = Promise.resolve()
        .then(() => fn.apply(this, args))
        .catch(error => {
          promise = undefined;
          throw error;
        });
    }

    return promise;
  };
}
```

Example:

```javascript
const initializeApp = onceAsync(async () => {
  console.log("Initializing application");

  return "Ready";
});

const first = initializeApp();
const second = initializeApp();

console.log(first === second); // true

Promise.all([first, second]).then(console.log);
```

Both callers share the same Promise. If it rejects, the cached Promise is cleared and a later call can retry.

**Real-world applications:**

- Application initialization.
- Loading configuration.
- Establishing a connection.
- One-time setup operations.

**Senior interview point:** Decide whether `once()` means *attempt once* or *succeed once*. These are different requirements. The implementation above means succeed once.

## **6. How would you implement a bounded async cache with both TTL and LRU eviction?**

**Interview answer:**

I would use a `Map` to store Promises and their expiration timestamps.

I would combine two strategies:

- **TTL (Time To Live):** Remove entries after a specified duration.
- **LRU (Least Recently Used):** When the cache reaches its maximum size, remove the least recently accessed entry.

### **Step 1: Understand the requirements**

Suppose the cache has:

- Maximum size: 100 entries.
- TTL: 5 seconds.
- Async function: API request.
- Concurrent requests: Should share the same Promise.
- Failed requests: Should be removed from the cache.
- Cache hits: Should update LRU order.

### **Step 2: Implementation**

```javascript
function memoizeAsyncLRU(
  fn,
  {
    maxSize = 100,
    ttl = 5000,
    keyFn = (...args) => JSON.stringify(args)
  } = {}
) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  if (!Number.isInteger(maxSize) || maxSize < 0) {
    throw new RangeError("maxSize must be a non-negative integer");
  }

  if (!Number.isFinite(ttl) || ttl < 0) {
    throw new RangeError("ttl must be a non-negative number");
  }

  if (typeof keyFn !== "function") {
    throw new TypeError("keyFn must be a function");
  }

  const cache = new Map();

  function touch(key, entry) {
    cache.delete(key);
    cache.set(key, entry);
  }

  function evictOldest() {
    const oldestKey = cache.keys().next().value;

    if (oldestKey !== undefined) {
      cache.delete(oldestKey);
    }
  }

  return function (...args) {
    const context = this;
    const key = keyFn.apply(context, args);
    const now = Date.now();

    const cached = cache.get(key);

    if (cached) {
      // Pending requests do not expire until they settle.
      if (!cached.pending && cached.expiresAt <= now) {
        cache.delete(key);
      } else {
        // Mark this entry as recently used.
        touch(key, cached);
        return cached.promise;
      }
    }

    // No cache storage when maxSize is zero.
    if (maxSize === 0) {
      return Promise.resolve().then(() => fn.apply(context, args));
    }

    const entry = {
      promise: null,
      pending: true,
      expiresAt: Infinity
    };

    const promise = Promise.resolve()
      .then(() => fn.apply(context, args))
      .then(result => {
        if (cache.get(key) === entry) {
          entry.pending = false;
          entry.expiresAt = Date.now() + ttl;

          // Refresh LRU position after successful completion.
          touch(key, entry);
        }

        return result;
      })
      .catch(error => {
        // Do not delete a newer entry with the same key.
        if (cache.get(key) === entry) {
          cache.delete(key);
        }

        throw error;
      });

    entry.promise = promise;

    // Evict oldest entries until there is room.
    while (cache.size >= maxSize) {
      evictOldest();
    }

    cache.set(key, entry);

    return promise;
  };
}
```

### **Step 3: Usage**

```javascript
const fetchUser = memoizeAsyncLRU(
  async userId => {
    console.log("API called:", userId);

    const response = await fetch(`/api/users/${userId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }

    return response.json();
  },
  {
    maxSize: 100,
    ttl: 5000
  }
);

fetchUser(101);
fetchUser(101); // Reuses the same Promise

fetchUser(102); // Different cache entry
```

### **Step 4: Understand LRU eviction**

Suppose the maximum cache size is 3.

**Initial cache**

**A**

Oldest

**B**

**C**

Newest

Now access A. Its position changes.

**B**

Oldest

**C**

**A**

Recently used

Now insert D. The oldest entry B is evicted.

**C**

**A**

**D**

Newest

### **Step 5: Understand TTL expiration**

Assume TTL is 5 seconds.

| Time   | Operation | Result                            |
| ------ | --------- | --------------------------------- |
| 0 sec  | Request A | API executes                      |
| 1 sec  | Request A | Cached Promise                    |
| 3 sec  | Request A | Cached Promise                    |
| 5+ sec | Request A | Cache expired; API executes again |

In this implementation, TTL starts when the Promise successfully resolves, not when the request starts.

### **Step 6: Complexity analysis**

| Operation       | Average complexity |
| --------------- | ------------------ |
| Cache lookup    | O(1)               |
| Cache insertion | O(1)               |
| LRU update      | O(1)               |
| LRU eviction    | O(1)               |
| TTL check       | O(1)               |
| Cache storage   | O(maxSize)         |

### **Step 7: Important production considerations**

The implementation above is a useful interview solution, but a production cache needs additional decisions:

1. **Cache key correctness:** `JSON.stringify()` can collide. Supply a suitable `keyFn` for your application's data.
2. **Receiver context:** If results depend on `this`, include the relevant receiver identity in your cache key or bind the function.
3. **Pending request eviction:** A pending Promise can be evicted to maintain the strict size limit. Its original callers still receive its result, but a later caller can start a duplicate request.
4. **TTL cleanup:** Expired entries are removed lazily when accessed. A periodic cleanup or expiry queue may be needed if unused expired entries must be removed promptly.
5. **Authentication:** Include the user or tenant identity in the key when results differ between users.
6. **Invalidation:** Provide a way to clear entries when underlying data changes.
7. **Cancellation:** Define whether cancelling one caller should cancel the shared request. Usually it should not automatically cancel a request needed by other callers.

## **Final interview revision**

| Concept            | What the interviewer expects                           |
| ------------------ | ------------------------------------------------------ |
| Async memoization  | Cache Promise immediately to deduplicate requests      |
| Cache key          | Prevent collisions and account for all relevant inputs |
| Stale API response | Abort previous requests or use request identifiers     |
| Leading debounce   | Execute at the beginning of a burst                    |
| Trailing debounce  | Execute after inactivity                               |
| Once               | Mark successful only after execution succeeds          |
| TTL                | Expire cache entries after a duration                  |
| LRU                | Evict least recently used entry                        |
| Memory management  | Bound cache size and release references                |
| Error handling     | Remove failed Promise entries and support retries      |

**One important senior-level distinction:** TTL and LRU solve different problems. TTL controls *how long an entry remains valid*, whereas LRU controls *which entry is removed when storage is full*. A robust cache often needs both.
