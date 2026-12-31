# Question 86: What is the output order when queueMicrotask(), Promise.then(), and setTimeou

### Question 86: What is the output order when `queueMicrotask()`, `Promise.then()`, and `setTimeout()` schedule work inside one another?

- **Category:** Code Output | **Level:** Advanced
- **Direct Answer:** Synchronous logs run first (`A`, `G`), followed by initial microtasks in FIFO order (`B`, `D`), then newly appended microtasks drained within the same checkpoint (`C`, `E`), and finally the timer macrotask (`F`).
- **Detailed Explanation:**
- **Phase 1 (Call Stack):** Logs `A`, schedules `B`, schedules `D`, schedules timer `F`, logs `G`.
- **Phase 2 (Microtask Checkpoint):** Runs `B` (which appends `C` to microtask queue), then runs `D` (which appends `E` to microtask queue). Checkpoint continues and drains `C`, then `E`.
- **Phase 3 (Next Macrotask):** Runs timer `F`.

- **Example:**

```javascript
console.log("A");
queueMicrotask(() => {
  console.log("B");
  Promise.resolve().then(() => console.log("C"));
});
Promise.resolve().then(() => {
  console.log("D");
  queueMicrotask(() => console.log("E"));
});
setTimeout(() => console.log("F"), 0);
console.log("G");
// Output: A -> G -> B -> D -> C -> E -> F
```

- **How to Solve These:** Maintain three explicit buckets—**Sync Stack**, **Microtask FIFO Queue**, and **Macrotask Queue**—and trace step by step.

---

