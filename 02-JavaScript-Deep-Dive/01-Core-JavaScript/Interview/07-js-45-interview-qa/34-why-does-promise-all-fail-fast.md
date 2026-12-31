# Why does Promise.all fail fast?

#### 34. Why does `Promise.all` fail fast?

`Promise.all([p1, p2, p3])` executes all promises in parallel. If **any single Promise rejects**, the returned wrapper Promise rejects **immediately** with that rejection reason, discarding the resolution values of any remaining pending Promises.

```javascript
const p1 = Promise.resolve('Success 1');
const p2 = Promise.reject('Fatal Error in P2');
const p3 = new Promise((res) => setTimeout(() => res('Success 3'), 1000));

Promise.all([p1, p2, p3])
  .then((results) => console.log(results))
  .catch((err) => console.error('Failed Fast:', err));

// Output: Failed Fast: Fatal Error in P2 (Instantly!)

```

---

