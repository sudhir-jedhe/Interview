# Async Helper Parallel

**30. Async Helper `parallel()**`

```javascript
function parallel(asyncFuncs) {
  return function (callback) {
    if (!asyncFuncs.length) return callback(undefined, []);
    const results = [];
    let done = 0,
      error = false;
    asyncFuncs.forEach((fn, i) =>
      fn((err, data) => {
        if (error) return;
        if (err) {
          error = true;
          return callback(err, undefined);
        }
        results[i] = data;
        if (++done === asyncFuncs.length) callback(undefined, results);
      }),
    );
  };
}
```

---

