# Promise Prototype Finally

**123. `Promise.prototype.finally()**`

```javascript
function myFinally(promise, cb) {
  return promise.then(
    (val) => Promise.resolve(cb()).then(() => val),
    (err) =>
      Promise.resolve(cb()).then(() => {
        throw err;
      }),
  );
}
```

