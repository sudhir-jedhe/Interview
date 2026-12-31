# Implement Promise.try()

### 239. Implement `Promise.try()`

Executes a function (sync or async) and wraps its returned value or synchronous error inside a native `Promise`.

```javascript
Promise.myTry = function (fn, ...args) {
  return new Promise((resolve) => {
    resolve(fn(...args));
  });
};

```

---

