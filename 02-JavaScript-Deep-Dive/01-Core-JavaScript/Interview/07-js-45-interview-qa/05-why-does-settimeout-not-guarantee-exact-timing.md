# Why does setTimeout not guarantee exact timing?

#### 5. Why does `setTimeout` not guarantee exact timing?

The delay argument in `setTimeout(fn, delay)` specifies the **minimum waiting time** before the timer callback is pushed into the Macrotask Queue—not the exact time it executes.

If the Call Stack or the Microtask Queue is busy processing long synchronous work, the timer callback sits in the queue waiting for the thread to become free.

```javascript
const start = Date.now();

setTimeout(() => {
  console.log(`Executed after ${Date.now() - start}ms`);
}, 100);

// Synchronous heavy work blocking the main thread for 500ms
const end = Date.now() + 500;
while (Date.now() < end) {}

// Output: Executed after ~500ms (NOT 100ms!)

```

---

