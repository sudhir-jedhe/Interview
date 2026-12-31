# Implement Promise.allSettled()

### 33. Implement `Promise.allSettled()`

```javascript
function allSettled(promises) {
  return new Promise((resolve) => {
    const list = Array.from(promises);
    if (list.length === 0) {
      return resolve([]);
    }

    const results = new Array(list.length);
    let settledCount = 0;

    list.forEach((item, index) => {
      Promise.resolve(item).then(
        (value) => {
          results[index] = { status: 'fulfilled', value };
          if (++settledCount === list.length) resolve(results);
        },
        (reason) => {
          results[index] = { status: 'rejected', reason };
          if (++settledCount === list.length) resolve(results);
        }
      );
    });
  });
}

```

---

