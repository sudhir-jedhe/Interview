# Async Helper Sequence

**29. Async Helper `sequence()**`

```javascript
function sequence(asyncFuncs) {
  return function (callback, data) {
    let index = 0;
    function next(err, result) {
      if (err || index === asyncFuncs.length) return callback(err, result);
      asyncFuncs[index++](next, result);
    }
    next(null, data);
  };
}
```

