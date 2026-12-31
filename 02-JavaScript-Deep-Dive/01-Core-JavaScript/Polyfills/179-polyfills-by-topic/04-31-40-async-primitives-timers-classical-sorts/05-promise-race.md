# Promise Race

**35. `Promise.race()**`

```javascript
function racePromise(promises) {
  return new Promise((res, rej) =>
    promises.forEach((p) => Promise.resolve(p).then(res, rej)),
  );
}
```

