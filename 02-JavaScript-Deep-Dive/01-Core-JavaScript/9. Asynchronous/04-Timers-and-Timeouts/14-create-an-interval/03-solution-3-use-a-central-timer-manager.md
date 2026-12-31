# Solution 3: Use a central timer manager

### **Solution 3: Use a central timer manager**

For many timers, a manager can track ownership and provide bulk cleanup.

```javascript
class TimerManager {
  constructor() {
    this.timers = new Map();
    this.nextId = 1;
  }

  set(callback, delay) {
    const id = this.nextId++;

    const timer = setTimeout(() => {
      this.timers.delete(id);
      callback();
    }, delay);

    this.timers.set(id, timer);

    return id;
  }

  clear(id) {
    const timer = this.timers.get(id);

    if (timer === undefined) return;

    clearTimeout(timer);
    this.timers.delete(id);
  }

  clearAll() {
    for (const timer of this.timers.values()) {
      clearTimeout(timer);
    }

    this.timers.clear();
  }
}
```

**Senior interview point:** Don't assume that thousands of timers are automatically a memory leak. The issue is whether timers remain active or retain references after their owners no longer need them.

For very large scheduling workloads, consider a shared scheduler or timer queue rather than creating an independent timer for every task.

## **9. How would you implement a maximum execution count?**

Suppose the requirement is:

```javascript
mySetInterval(callback, 1000, 500, 3);
```

The callback must execute only three times.

We can introduce a `maxExecutions` argument.

```javascript
function mySetInterval(
  callback,
  delay,
  period = 0,
  maxExecutions = Infinity
) {
  let count = 0;
  let timerId = null;
  let stopped = false;

  function schedule(wait) {
    if (stopped || count >= maxExecutions) return;

    timerId = setTimeout(() => {
      if (stopped) return;

      count++;

      callback();

      if (!stopped && count < maxExecutions) {
        schedule(delay + period * count);
      }
    }, wait);
  }

  schedule(delay);

  return {
    clear() {
      stopped = true;
      clearTimeout(timerId);
    }
  };
}
```

Example:

```javascript
const timer = mySetInterval(
  () => console.log("Executed"),
  1000,
  500,
  3
);
```

Expected execution times:

```plaintext
1000 ms
2500 ms
4500 ms
```

After the third execution, no further timeout is scheduled.

Validate `maxExecutions` as a non-negative integer or `Infinity` in a production implementation.

## **10. How would you handle a callback that calls **`myClearInterval()`** itself?**

This is closely related to question 5, but let's look at the complete implementation.

The most important requirement is that the scheduler must check its stopped state **after the callback returns**.

```javascript
const intervals = new Map();
let nextId = 1;

function mySetInterval(callback, delay, period = 0) {
  const id = nextId++;
  let count = 0;

  function schedule(wait) {
    if (!intervals.has(id)) return;

    const timerId = setTimeout(() => {
      if (!intervals.has(id)) return;

      count++;

      callback();

      // Callback might have cleared itself.
      if (!intervals.has(id)) return;

      schedule(delay + period * count);
    }, wait);

    intervals.set(id, timerId);
  }

  schedule(delay);

  return id;
}

function myClearInterval(id) {
  if (!intervals.has(id)) return;

  clearTimeout(intervals.get(id));
  intervals.delete(id);
}
```

### **Example**

```javascript
let id;

id = mySetInterval(() => {
  console.log("Executed");

  myClearInterval(id);
}, 1000, 500);
```

Output:

```plaintext
Executed
```

The callback executes once, clears its own interval, and prevents subsequent scheduling.

**One limitation:** This example assumes a synchronous callback. If the callback returns a Promise, the scheduler must also decide whether to wait for that Promise before scheduling again.

### **Important refinement for **`unref()`

In a recursive interval, every execution creates a new timeout. If you call `unref()` only once, subsequent timeout handles won't automatically inherit that setting.

Use a flag:

```javascript
let shouldUnref = false;

function schedule() {
  timerId = setTimeout(execute, delay);

  if (shouldUnref) {
    timerId.unref?.();
  }
}

function unref() {
  shouldUnref = true;
  timerId?.unref?.();
  return this;
}
```

This ensures that every newly scheduled timeout is also unreferenced.

## **Final interview revision sheet**

| Question                 | Main concept                                |
| ------------------------ | ------------------------------------------- |
| 1. Dynamic delays        | Recursive `setTimeout()`                    |
| 2. Long-running callback | Event loop and overlapping async operations |
| 3. Pause/resume          | Remaining delay and timer state             |
| 4. Exponential backoff   | `Math.min(base * 2 ** attempt, max)`        |
| 5. Clear inside callback | Check active state before rescheduling      |
| 6. Promise rejection     | `async/await`, `try/catch`                  |
| 7. Node.js unref         | `timerId.unref()`                           |
| 8. Memory leaks          | Cleanup, Map management, timer ownership    |
| 9. Maximum executions    | Execution counter                           |
| 10. Self-cancellation    | Check stopped state after callback          |

### **Three concepts to remember for a senior interview**

1. **Timer scheduling:** JavaScript timers specify a minimum requested delay, not guaranteed execution times.
2. **Async execution:** Native `setInterval()` does not wait for a Promise returned by its callback. Recursive `setTimeout()` can prevent overlapping operations.
3. **Cancellation:** Clearing the currently scheduled timeout is not enough by itself. Your scheduler must also prevent future timeouts from being created.

These three principles are the foundation of reliable custom timer implementations.
