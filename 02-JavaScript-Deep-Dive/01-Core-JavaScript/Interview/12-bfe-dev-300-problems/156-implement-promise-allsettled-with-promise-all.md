# Implement Promise.allSettled() with Promise.all()

### 156. Implement `Promise.allSettled()` with `Promise.all()`

```javascript
function allSettled(promises) {
  const wrapped = Array.from(promises).map((p) =>
    Promise.resolve(p).then(
      (value) => ({ status: 'fulfilled', value }),
      (reason) => ({ status: 'rejected', reason })
    )
  );

  return Promise.all(wrapped);
}

```

---

