# Explain the difference between setImmediate() and setTimeout(fn, 0)

### 99. Explain the difference between `setImmediate()` and `setTimeout(fn, 0)`

* **`setTimeout(fn, 0)`:** Schedules a timer that executes in the **Timers phase** once its minimum delay threshold has elapsed (clamped by the engine to $\ge 1\text{ms}$).
* **`setImmediate(fn)`:** Schedules execution in the **Check phase**, which runs immediately after the **Poll (I/O) phase** completes.

When called within an I/O callback, `setImmediate` is guaranteed to run before any timers scheduled for later:

```javascript
const fs = require('fs');

fs.readFile(__filename, () => {
  setTimeout(() => console.log('Timeout'), 0);
  setImmediate(() => console.log('Immediate'));
  // Within an I/O cycle, 'Immediate' ALWAYS logs before 'Timeout'
});

```

---

