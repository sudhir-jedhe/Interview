# Implement Promise.race()

### 35. Implement `Promise.race()`

```javascript
function race(promises) {
  return new Promise((resolve, reject) => {
    for (const item of promises) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}

```

---

