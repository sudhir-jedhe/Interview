# Promise Allsettled

**33. `Promise.allSettled()**`

```javascript
function allSettled(promises) {
  return new Promise((resolve) => {
    const list = Array.from(promises);
    if (!list.length) return resolve([]);
    const res = [];
    let count = 0;
    list.forEach((p, i) =>
      Promise.resolve(p)
        .then((v) => {
          res[i] = { status: "fulfilled", value: v };
        })
        .catch((r) => {
          res[i] = { status: "rejected", reason: r };
        })
        .finally(() => {
          if (++count === list.length) resolve(res);
        }),
    );
  });
}
```

