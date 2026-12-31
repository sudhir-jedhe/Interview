# Auto-Retry Promise

**64. Auto-Retry Promise**

```javascript
function fetchWithAutoRetry(fetcher, retries) {
  return new Promise((resolve, reject) => {
    const attempt = (r) =>
      fetcher()
        .then(resolve)
        .catch((e) => (r > 0 ? attempt(r - 1) : reject(e)));
    attempt(retries);
  });
}
```

