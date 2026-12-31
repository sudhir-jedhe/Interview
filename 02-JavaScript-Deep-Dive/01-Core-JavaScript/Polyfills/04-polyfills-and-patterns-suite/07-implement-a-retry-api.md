# Implement a Retry API

### 7. **Implement a Retry API**

```javascript
function retry(fn, retries = 3, delay = 1000) {
  return new Promise((resolve, reject) => {
    function attempt() {
      fn().then(resolve).catch(err => {
        if (retries === 0) {
          reject(err);
        } else {
          retries--;
          setTimeout(attempt, delay);
        }
      });
    }
    attempt();
  });
}
```

---

