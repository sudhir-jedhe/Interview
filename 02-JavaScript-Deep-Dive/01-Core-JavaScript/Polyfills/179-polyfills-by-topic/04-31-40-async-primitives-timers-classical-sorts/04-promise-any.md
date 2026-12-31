# Promise Any

**34. `Promise.any()**`

```javascript
function any(promises) {
  return new Promise((resolve, reject) => {
    const list = Array.from(promises);
    if (!list.length) return reject(new AggregateError([], "All rejected"));
    const errs = [];
    let count = 0;
    list.forEach((p, i) =>
      Promise.resolve(p).then(resolve, (e) => {
        errs[i] = e;
        if (++count === list.length)
          reject(new AggregateError(errs, "All rejected"));
      }),
    );
  });
}
```

