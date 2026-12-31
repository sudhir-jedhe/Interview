# **Caching in JavaScript – Senior Developer Interview**

**Caching** means storing previously fetched data so that when the same data is requested again, we can return it from the cache instead of making another API call.

In your previous example of 1,000 API calls with a maximum concurrency of 10, caching can reduce the number of actual network requests.

## **1. Implement API caching using JavaScript Promises**

```javascript

const cache = new Map();

function fetchWithCache(url) {
  // Return existing promise if request is already cached
  if (cache.has(url)) {
    console.log("Cache hit:", url);
    return cache.get(url);
  }

  console.log("API call:", url);

  const request = fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .catch(error => {
      // Remove failed request so it can be retried
      cache.delete(url);
      throw error;
    });

  // Cache the promise immediately
  cache.set(url, request);

  return request;
}

```

### **Why cache the Promise instead of the response?**

Imagine three components request the same API simultaneously:

```javascript
fetchWithCache("/api/users");
fetchWithCache("/api/users");
fetchWithCache("/api/users");
```

Without caching:

\- Three separate API calls.

With Promise caching:

- First call starts the API request.
- Second call gets the existing Promise.
- Third call gets the same Promise.
- Only one network request happens.

This technique is called **request deduplication** or *in-flight request caching*.

## **2. Add cache expiration (TTL)**

We shouldn't keep cached data forever. For example, dashboard data might be cached for 60 seconds.

```javascript

const cache = new Map();
const TTL = 60 * 1000;

function fetchWithCache(url) {
  const cached = cache.get(url);

  if (cached && Date.now() < cached.expiry) {
    return cached.promise;
  }

  const promise = fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("API failed");
      }
      return response.json();
    })
    .catch(error => {
      cache.delete(url);
      throw error;
    });

  cache.set(url, {
    promise,
    expiry: Date.now() + TTL
  });

  return promise;
}

```

## **3. Important caching strategies**

| Strategy               | Meaning                                                  |
| ---------------------- | -------------------------------------------------------- |
| Cache First            | Check cache first, otherwise fetch                       |
| Network First          | Try API first, fallback to cache                         |
| Stale While Revalidate | Return cached data immediately and refresh in background |
| Time-based (TTL)       | Cache expires after a specified duration                 |
| LRU                    | Remove least recently used entries when cache is full    |

## **4. Senior-level interview scenario**

Suppose your banking dashboard has:

- 1,000 API requests.
- Maximum 10 concurrent requests.
- Some APIs return duplicate data.
- Customer account balances can change frequently.

How would you optimize it?

My approach:

1. Use a concurrency limiter to restrict active requests to 10.
2. Use Promise caching to deduplicate identical in-flight requests.
3. Use TTL caching for relatively static data.
4. Avoid long-lived caching for sensitive, frequently changing account balances.
5. Invalidate or update the cache after successful transactions.
6. Use request cancellation when components unmount or users navigate away.

**Important:** In production, cache keys should include relevant query parameters, user/tenant context, and authorization scope. Never share private customer data across users. Also, Promise caching should distinguish in-flight requests from fulfilled data when their expiration policies differ.

## **5. Interview follow-up**

**What happens if 10 components request the same API simultaneously, but the first API request fails?**

Expected answer: All 10 consumers receive the same rejected Promise. The failed Promise is removed from the cache, allowing a subsequent request to retry.

This is an important senior-level concept: **concurrency limiting + request deduplication + cache invalidation**.
