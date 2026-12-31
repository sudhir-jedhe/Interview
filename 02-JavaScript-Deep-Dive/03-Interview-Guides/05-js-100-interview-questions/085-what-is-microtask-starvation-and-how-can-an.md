# Question 85: What is microtask starvation, and how can an endless Promise or queueMicrotas

### Question 85: What is microtask starvation, and how can an endless Promise or `queueMicrotask` chain hurt browser responsiveness?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Because the browser's microtask checkpoint drains **every** microtask—including new ones scheduled while draining—before yielding to rendering or macrotasks, a recursive microtask loop starves UI paints and input handling indefinitely.
- **Detailed Explanation:**
- Unlike recursive `setTimeout(fn, 0)` (which yields between macrotasks and allows browser paint frames), recursive `Promise.then(fn)` or `queueMicrotask(fn)` never exits the current microtask checkpoint.
- The tab becomes completely unresponsive even though no synchronous `while (true)` loop is on the call stack.

- **Example:**

```javascript
// WARNING: Freezes the browser tab via microtask starvation!
function starve() {
  queueMicrotask(starve);
}
```

- **Key Distinction:** Moving heavy or recursive work into Promises changes scheduling priority—it does **not** yield control back to the browser's rendering pipeline.

---

