# Implement async parallel()

### 30. Implement `async parallel()`

Runs async functions concurrently and gathers ordered results.

```javascript
function parallel(funcs) {
  return function (callback, initialData) {
    if (funcs.length === 0) {
      return callback(undefined, []);
    }

    const results = new Array(funcs.length);
    let completed = 0;
    let hasError = false;

    funcs.forEach((fn, idx) => {
      fn((err, data) => {
        if (hasError) return;

        if (err) {
          hasError = true;
          return callback(err, undefined);
        }

        results[idx] = data;
        completed++;

        if (completed === funcs.length) {
          callback(undefined, results);
        }
      }, initialData);
    });
  };
}

```

