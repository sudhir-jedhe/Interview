# Async Helper Race

**31. Async Helper `race()**`

```javascript
function race(asyncFuncs) {
  return function (callback) {
    let settled = false;
    asyncFuncs.forEach((fn) =>
      fn((err, data) => {
        if (!settled) {
          settled = true;
          callback(err, data);
        }
      }),
    );
  };
}
```

