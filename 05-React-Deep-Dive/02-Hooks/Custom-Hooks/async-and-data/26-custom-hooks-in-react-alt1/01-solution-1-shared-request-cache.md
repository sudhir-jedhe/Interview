# Solution 1: Shared request cache

### **Solution 1: Shared request cache**

Maintain a shared map of in-flight requests.

```javascript
const requestCache = new Map();

function fetchOnce(url) {
  if (!requestCache.has(url)) {
    const promise = fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error('API request failed');
        }
        return response.json();
      })
      .catch(error => {
        requestCache.delete(url);
        throw error;
      });

    requestCache.set(url, promise);
  }

  return requestCache.get(url);
}
```

Now multiple callers using the same URL can reuse the same in-flight Promise.

**Important:** This example only deduplicates requests while they are in flight. It does not implement a complete cache with expiration, invalidation, or stale-data handling.

