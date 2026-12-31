# Implement Promise.all()

### 32. Implement `Promise.all()`

```javascript
function all(promises) {
  return new Promise((resolve, reject) => {
    const list = Array.from(promises);
    if (list.length === 0) {
      return resolve([]);
    }

    const results = new Array(list.length);
    let resolvedCount = 0;

    list.forEach((item, index) => {
      Promise.resolve(item).then(
        (val) => {
          results[index] = val;
          resolvedCount++;
          if (resolvedCount === list.length) {
            resolve(results);
          }
        },
        (err) => reject(err)
      );
    });
  });
}

```

---

