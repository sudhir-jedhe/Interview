# Question 45: How does the JavaScript event loop coordinate synchronous code, tasks, and mi

### Question 45: How does the JavaScript event loop coordinate synchronous code, tasks, and microtasks?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** JavaScript runs the current synchronous job to completion on the call stack, then drains all queued **microtasks** (such as Promise callbacks) at a microtask checkpoint before the host event loop picks the next **macrotask** (timers, I/O, UI events).
- **Detailed Explanation:**
- **Call Stack:** Executes synchronous functions frame by frame.
- **Microtask Queue:** Holds `Promise.then/catch/finally`, `await` continuations, `queueMicrotask()`, and `MutationObserver` callbacks. Drained completely—including newly enqueued microtasks—before moving on.
- **Task (Macrotask) Queue:** Holds `setTimeout`, `setInterval`, DOM events, and network callbacks; one task runs per event-loop turn, interleaved with browser rendering opportunities.

- **Example:**

```javascript
console.log("Sync 1");
setTimeout(() => console.log("Task (Timer)"), 0);
Promise.resolve().then(() => console.log("Microtask (Promise)"));
console.log("Sync 2");
// Order: Sync 1 -> Sync 2 -> Microtask (Promise) -> Task (Timer)
```

- **High-Value Correction:** `setTimeout(fn, 0)` schedules a future macrotask; it never preempts pending microtasks.

---

