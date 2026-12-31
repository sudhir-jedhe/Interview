# Merge Identical API Calls

**101. Merge Identical API Calls**

```javascript
function createFetchWithCache(fetcher, maxAge) {
  const cache = new Map();
  return function (url) {
    const now = Date.now();
    if (cache.has(url) && now - cache.get(url).time < maxAge)
      return cache.get(url).promise;
    const promise = fetcher(url).catch((e) => {
      cache.delete(url);
      throw e;
    });
    cache.set(url, { time: now, promise });
    return promise;
  };
}
```

