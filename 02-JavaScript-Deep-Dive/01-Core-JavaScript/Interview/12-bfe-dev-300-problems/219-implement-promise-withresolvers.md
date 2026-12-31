# Implement Promise.withResolvers()

### 219. Implement `Promise.withResolvers()`

Returns an object containing a new `Promise` instance alongside its corresponding `resolve` and `reject` functions.

```javascript
function myPromiseWithResolvers() {
  let resolve;
  let reject;

  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return { promise, resolve, reject };
}

```

---

