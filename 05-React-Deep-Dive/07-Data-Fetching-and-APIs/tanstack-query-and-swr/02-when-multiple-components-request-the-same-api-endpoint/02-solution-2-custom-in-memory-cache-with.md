# Solution 2: Custom In-Memory Cache with Promise Deduplication (Zero Third-Party Libraries)

### Solution 2: Custom In-Memory Cache with Promise Deduplication (Zero Third-Party Libraries)

If you cannot install external libraries, you can implement **In-flight Request Deduplication** and **In-Memory Caching** using JavaScript `Map` objects.

#### How Promise Deduplication Works

Instead of caching only the *data*, you also cache the active **`Promise` instance**. If a request is currently pending ("in-flight"), subsequent callers receive and `await` the **same exact promise**.

```javascript
// apiService.js
const cache = new Map();
const inFlightRequests = new Map();

export async function fetchUsersWithCache() {
  const cacheKey = 'users';

  // 1. Caching: Return cached data immediately if available
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  // 2. Request Deduplication: If a request is already pending, return the active Promise
  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  // 3. Initiate Single Network Request
  const requestPromise = fetch('/api/users')
    .then((res) => res.json())
    .then((data) => {
      cache.set(cacheKey, data); // Store result in cache
      inFlightRequests.delete(cacheKey); // Clean up active promise
      return data;
    })
    .catch((err) => {
      inFlightRequests.delete(cacheKey);
      throw err;
    });

  // Track the pending promise
  inFlightRequests.set(cacheKey, requestPromise);
  return requestPromise;
}

```

---

