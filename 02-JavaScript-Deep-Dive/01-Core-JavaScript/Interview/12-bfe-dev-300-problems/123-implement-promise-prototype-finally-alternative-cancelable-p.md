# Implement Promise.prototype.finally() Alternative / Cancelable Promise

### 123. Implement `Promise.prototype.finally()` Alternative / Cancelable Promise

Wraps a promise to allow external cancellation before settlement.

```javascript
function cancelable(promise) {
  let isCanceled = false;

  const wrappedPromise = new Promise((resolve, reject) => {
    promise
      .then((val) => {
        if (!isCanceled) resolve(val);
      })
      .catch((err) => {
        if (!isCanceled) reject(err);
      });
  });

  return {
    promise: wrappedPromise,
    cancel: () => {
      isCanceled = true;
    }
  };
}

```

---

