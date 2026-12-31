# Auto-retry Promise on Rejection

### 64. Auto-retry Promise on Rejection

```javascript
function fetchWithAutoRetry(fetcher, maxRetryCount) {
  return new Promise((resolve, reject) => {
    let attempts = 0;

    function execute() {
      fetcher()
        .then(resolve)
        .catch((err) => {
          if (attempts < maxRetryCount) {
            attempts++;
            execute();
          } else {
            reject(err);
          }
        });
    }

    execute();
  });
}

```

---

