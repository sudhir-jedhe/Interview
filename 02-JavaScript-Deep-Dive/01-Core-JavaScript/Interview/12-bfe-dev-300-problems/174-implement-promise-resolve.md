# Implement Promise.resolve()

### 174. Implement `Promise.resolve()`

Returns a resolved Promise instance or unwraps thenables/existing Promises.

```javascript
function promiseResolve(value) {
  if (value instanceof Promise) {
    return value;
  }

  return new Promise((resolve) => {
    resolve(value);
  });
}

```

---

