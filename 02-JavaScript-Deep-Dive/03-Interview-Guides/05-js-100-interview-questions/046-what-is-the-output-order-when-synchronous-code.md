# Question 46: What is the output order when synchronous code, Promise callbacks, and setTim

### Question 46: What is the output order when synchronous code, Promise callbacks, and `setTimeout(0)` are mixed?

- **Category:** Code Output | **Level:** Intermediate
- **Direct Answer:** Synchronous logs execute first (`A`, `D`), followed by queued Promise microtasks (`C`), and finally the timer macrotask (`B`).
- **Detailed Explanation:**
- `A` and `D` run immediately on the initial call stack.
- `setTimeout` registers a macrotask; `Promise.then` registers a microtask.
- At the end of the synchronous stack, the microtask checkpoint runs `C` before the event loop advances to the timer task `B`.

- **Example:**

```javascript
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// Output:
// A
// D
// C
// B
```

- **Interview Trap:** Even if `setTimeout(..., 0)` appears earlier in source code than `Promise.resolve().then(...)`, the microtask always runs before the macrotask.

---

