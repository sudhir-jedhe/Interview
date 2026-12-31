# Promise All

**32. `Promise.all()**`

```javascript
function all(promises) {
  return new Promise((resolve, reject) => {
    const list = Array.from(promises);
    if (!list.length) return resolve([]);
    const res = [];
    let count = 0;
    list.forEach((p, i) =>
      Promise.resolve(p).then((v) => {
        res[i] = v;
        if (++count === list.length) resolve(res);
      }, reject),
    );
  });
}
```

