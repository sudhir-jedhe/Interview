# Implement async race()

### 31. Implement `async race()`

```javascript
function race(funcs) {
  return function (callback, initialData) {
    if (funcs.length === 0) return;

    let isSettled = false;

    funcs.forEach((fn) => {
      fn((err, data) => {
        if (!isSettled) {
          isSettled = true;
          callback(err, data);
        }
      }, initialData);
    });
  };
}

```

---

