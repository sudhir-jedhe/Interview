# Implement Promise.any()

### 34. Implement `Promise.any()`

```javascript
function any(promises) {
  return new Promise((resolve, reject) => {
    const list = Array.from(promises);
    if (list.length === 0) {
      return reject(new AggregateError([], 'All promises were rejected'));
    }

    const errors = new Array(list.length);
    let rejectedCount = 0;

    list.forEach((item, index) => {
      Promise.resolve(item).then(
        (val) => resolve(val),
        (err) => {
          errors[index] = err;
          rejectedCount++;
          if (rejectedCount === list.length) {
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
}

```

---

