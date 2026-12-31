# Why are sparse arrays problematic?

#### 20. Why are sparse arrays problematic?

A **sparse array** contains empty holes where elements were skipped or deleted.

Sparse arrays force V8 engine optimizers to downgrade the array from a fast contiguous memory array to a slow dictionary lookup mode, degrading performance and causing unexpected behavior with array iteration methods (`map`, `forEach`, `filter`), which skip empty slots.

```javascript
const sparse = [1, , 3]; // Hole at index 1

console.log(sparse.length); // 3

// Methods skip empty holes entirely!
sparse.forEach((val, idx) => {
  console.log(idx, val); // Logs index 0 and 2 only! (Index 1 skipped)
});

```

---

