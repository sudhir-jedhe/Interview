# Implement Promise.prototype.throttle()

### 92. Implement `Promise.prototype.throttle()`

Limits concurrent pending executions of an async task to a maximum threshold `concurrency`.

```javascript
function throttlePromises(funcs, max) {
  return new Promise((resolve, reject) => {
    const results = [];
    let currentIndex = 0;
    let completedCount = 0;
    let isRejected = false;

    function runNext() {
      if (currentIndex >= funcs.length) {
        if (completedCount === funcs.length) {
          resolve(results);
        }
        return;
      }

      const index = currentIndex++;
      const fn = funcs[index];

      fn()
        .then((res) => {
          if (isRejected) return;
          results[index] = res;
          completedCount++;
          runNext();
        })
        .catch((err) => {
          isRejected = true;
          reject(err);
        });
    }

    const initialBatch = Math.min(max, funcs.length);
    for (let i = 0; i < initialBatch; i++) {
      runNext();
    }
  });
}

```

---

