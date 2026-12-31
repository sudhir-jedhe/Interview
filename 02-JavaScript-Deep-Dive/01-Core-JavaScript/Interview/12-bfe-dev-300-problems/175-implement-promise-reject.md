# Implement Promise.reject()

### 175. Implement `Promise.reject()`

Returns a rejected Promise instance immediately with the specified reason.

```javascript
function promiseReject(reason) {
  return new Promise((_, reject) => {
    reject(reason);
  });
}

```

---

