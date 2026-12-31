# Throttle Promises (Concurrency Pool)

**92. Throttle Promises (Concurrency Pool)**

```javascript
function throttlePromises(funcs, limit) {
  return new Promise((res, rej) => {
    const results = [];
    let idx = 0,
      count = 0,
      errState = false;
    if (!funcs.length) return res([]);
    const run = () => {
      if (idx >= funcs.length || errState) return;
      const cur = idx++;
      funcs[cur]().then(
        (val) => {
          if (errState) return;
          results[cur] = val;
          if (++count === funcs.length) res(results);
          else run();
        },
        (err) => {
          errState = true;
          rej(err);
        },
      );
    };
    for (let i = 0; i < Math.min(limit, funcs.length); i++) run();
  });
}
```

