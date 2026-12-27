***create-an-interval.md***

To implement the `mySetInterval` function with the specific behavior described, we need to ensure that the interval period grows linearly with each call. The interval starts with an initial delay (`delay`) and then increases by a linear function of the form `delay + (b * count)` after each execution, where `b` is the increment and `count` is the number of times the function has been called.

Here’s how we can break down the task:

### Key Points

1. **First Execution:** The function should run after `delay` milliseconds.
2. **Subsequent Executions:** The time between each subsequent execution should be `delay + b * count`, where `b` is the increment (the second argument of `mySetInterval`) and `count` is the number of times the function has already been executed.

### Solution Outline

1. We’ll use `setTimeout` to schedule the function calls.
2. After each call, we’ll compute the next timeout period using the formula `delay + b * count`.
3. We'll need a mechanism to keep track of the timers and their IDs to stop the interval with `myClearInterval`.

### Code Implementation

```javascript
let globalId = 0; // Global ID to track multiple intervals
const map = new Map(); // Map to store the active intervals

/**
 * Sets up a custom interval with an increasing period.
 * @param {Function} func The function to execute repeatedly.
 * @param {number} delay The initial delay before the first call (in milliseconds).
 * @param {number} period The increment added to the period for each subsequent call (in milliseconds).
 * @return {number} An ID that can be used to clear the interval.
 */
function mySetInterval(func, delay, period) {
  let count = 0; // To track the number of executions
  let id = globalId++; // Unique ID for the interval
  let timerId; // To store the current timeout ID

  // The recursive function that executes the callback and sets the next interval
  const run = () => {
    // Execute the function
    func();

    // Calculate the time for the next execution
    const nextDelay = delay + period * count;

    // Set the next timeout
    timerId = setTimeout(run, nextDelay);

    // Store the timerId in the map to allow clearing later
    map.set(id, timerId);

    // Increment the count for the next calculation
    count++;
  };

  // Start the first timeout
  timerId = setTimeout(run, delay);

  // Store the first timeout ID to the map
  map.set(id, timerId);

  // Return the ID that can be used to clear the interval
  return id;
}

/**
 * Clears the interval with the given ID.
 * @param {number} id The ID of the interval to clear.
 */
function myClearInterval(id) {
  const timerId = map.get(id);
  if (timerId) {
    clearTimeout(timerId); // Clear the timeout
    map.delete(id); // Remove the interval from the map
  }
}
```

### Explanation

1. **Global Variables:**
   - `globalId`: We use this to assign a unique ID to each interval.
   - `map`: A `Map` to store active intervals, which allows us to manage multiple intervals and clear them later.

2. **`mySetInterval` function:**
   - Takes `func`, `delay`, and `period` as arguments.
   - Uses `setTimeout` to initially delay the first call by `delay` milliseconds.
   - The `run` function executes `func` and sets up the next timeout with an increasing delay (`delay + period * count`).
   - Each interval has a unique ID, which is used to store the timeout ID in the `map` so we can later clear the interval with `myClearInterval`.

3. **`myClearInterval` function:**
   - Clears the timeout associated with the given interval ID and removes the entry from the `map`.

### Example Usage

```javascript
let prev = Date.now();
const func = () => {
  const now = Date.now();
  console.log("roughly ", Date.now() - prev);
  prev = now;
};

const id = mySetInterval(func, 100, 200);

// roughly 100, 100 + 200 * 0
// roughly 400,  100 + 200 * 1
// roughly 900,  100 + 200 * 2
// roughly 1600,  100 + 200 * 3
// ....

myClearInterval(id); // stop the interval
```

### Test Cases

```javascript
let currentTime = 0;

const run = (delay, period, clearAt) => {
  currentTime = 0;
  pipeline.length = 0;

  const logs = [];

  const func = () => {
    logs.push(currentTime);
  };

  const id = mySetInterval(func, delay, period);
  if (clearAt !== undefined) {
    setTimeout(() => {
      myClearInterval(id);
    }, clearAt);
  }

  while (pipeline.length > 0 && calls.length < 5) {
    const [time, callback] = pipeline.shift();
    currentTime = time;
    callback();
  }

  return calls;
};

console.log(run(100, 200)); // Expected: [100, 400, 900, 1600, 2500]
console.log(run(100, 200, 450)); // Expected: [100, 400]
console.log(run(100, 200, 50)); // Expected: []
```

### Key Points

- The period increases linearly after each call (`delay + b * count`), and the `myClearInterval` function stops the interval when invoked.
- The map ensures that we can manage multiple intervals with different IDs and allows for clearing them individually.

This implementation meets the requirements and performs as expected, with each call having a growing delay between executions.

****************************

# **Create a Custom&#x20;**`setInterval`**&#x20;with Increasing Delay**

Your approach uses **recursive&#x20;**`setTimeout()`**&#x20;instead of native&#x20;**`setInterval()`. This is the correct technique when the delay changes after every execution.

However, your implementation has a few important bugs that are worth correcting for a senior JavaScript interview.

## **1. Understand the expected behavior**

The requirement is:

- First execution: after `delay`.
- Second execution: after `delay + period × 1`.
- Third execution: after `delay + period × 2`.
- Fourth execution: after `delay + period × 3`.

For example:

```javascript
mySetInterval(callback, 100, 200);
```

**Expected execution timeline**

1. **100 ms**

   First execution — initial delay 100 ms
2. **400 ms**

   Second execution — 100 + 200 × 1 = 300 ms after previous execution
3. **900 ms**

   Third execution — 100 + 200 × 2 = 500 ms after previous execution
4. **1600 ms**

   Fourth execution — 100 + 200 × 3 = 700 ms after previous execution
5. **2500 ms**

   Fifth execution — 100 + 200 × 4 = 900 ms after previous execution

Notice that the execution times are cumulative.

The formula for the nth execution (where n starts at 1) is:

\\[ T_n=nD+\frac{B(n-1)n}{2} \\]

Where:

- \\(D\\) = initial delay.
- \\(B\\) = incremental period.
- \\(n\\) = execution number.

## **2. Problems in your implementation**

### **Problem 1: Incorrect count calculation**

Your implementation:

```javascript
const nextDelay = delay + period * count;

timerId = setTimeout(run, nextDelay);
count++;
```

You increment `count` after scheduling the next timeout.

This means the first execution schedules the next delay as:

```javascript
100 + 200 * 0 = 100;
```

But it should be:

```javascript
100 + 200 * 1 = 300;
```

**Correction:** Increment the count immediately after the callback executes, before calculating the next delay.

### **Problem 2: Map entry is not removed after execution**

You store timer IDs in a global Map:

```javascript
map.set(id, timerId);
```

But when an interval is cleared or its callback completes, you should maintain the active interval state accurately.

A Map should track the interval's current timer, not retain stale timer handles.

### **Problem 3: Truthiness check for timer ID**

Your code:

```javascript
if (timerId) {
  clearTimeout(timerId);
}
```

Timer handles should not be checked using truthiness. Use:

```javascript
if (map.has(id)) {
  clearTimeout(map.get(id));
}
```

This also makes the implementation work if a timer handle happens to be `0`.

### **Problem 4: Callback errors**

If `func()` throws an exception, the next timeout is never scheduled.

That may be an acceptable policy, but it should be intentional. A custom interval should document whether callback errors stop future executions or whether they are reported while scheduling continues.

## **3. Improved implementation**

Recommended solution

This version uses a Map to manage multiple independent intervals.

```javascript
const activeIntervals = new Map();
let globalId = 0;

function mySetInterval(callback, delay, period = 0) {
  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  if (
    !Number.isFinite(delay) ||
    !Number.isFinite(period) ||
    delay < 0 ||
    period < 0
  ) {
    throw new TypeError("Delays must be non-negative finite numbers");
  }

  const id = ++globalId;

  let count = 0;
  let timerId = null;

  const schedule = (nextDelay) => {
    timerId = setTimeout(() => {
      if (!activeIntervals.has(id)) return;

      count++;

      try {
        callback();
      } finally {
        if (activeIntervals.has(id)) {
          schedule(delay + period * count);
        }
      }
    }, nextDelay);

    activeIntervals.set(id, timerId);
  };

  schedule(delay);

  return id;
}

function myClearInterval(id) {
  if (!activeIntervals.has(id)) return;

  clearTimeout(activeIntervals.get(id));
  activeIntervals.delete(id);
}
```

### **How does this implementation work?**

1. Generate a unique ID for every custom interval.
2. Schedule the first execution using the initial delay.
3. Increment `count` after each execution begins.
4. Calculate the next delay using `delay + period * count`.
5. Store the latest timeout handle in the Map.
6. When `myClearInterval()` is called, cancel the pending timeout and remove the interval from the Map.

**Important:** The `finally` block means the interval continues scheduling even if the callback throws. The exception still propagates as an uncaught asynchronous error. If you want callback errors to stop the interval instead, schedule the next timeout only after a successful callback.

## **4. Test the implementation**

```javascript
let previousTime = Date.now();

const id = mySetInterval(() => {
  const currentTime = Date.now();

  console.log(
    "Elapsed:",
    currentTime - previousTime
  );

  previousTime = currentTime;
}, 100, 200);

// Stop after 3 seconds.
setTimeout(() => {
  myClearInterval(id);
  console.log("Interval stopped");
}, 3000);
```

Expected approximate elapsed times:

```plaintext
100
300
500
700
900
Interval stopped
```

These are approximate because JavaScript timers are not exact. Actual callbacks may run later due to event-loop congestion, browser throttling, or other work.

## **5. Important correction to your test cases**

Your supplied test code has inconsistencies:

```javascript
const logs = [];

const func = () => {
  logs.push(currentTime);
};
```

But later you return:

```javascript
return calls;
```

There is no `calls` variable in that code. It should be `logs`.

Also, your `pipeline` and fake timer scheduler are not defined.

For testing timer behavior deterministically, use a fake timer library such as Jest fake timers or Vitest fake timers instead of mixing real timers with a manually simulated clock.

## **6. Why use recursive&#x20;**`setTimeout()`**&#x20;instead of&#x20;**`setInterval()`**?**

| Feature                              | setInterval  | Recursive setTimeout               |
| ------------------------------------ | ------------ | ---------------------------------- |
| Fixed delay                          | Yes          | Yes                                |
| Dynamic delay                        | Not directly | Yes                                |
| Wait after callback completes        | No           | Yes                                |
| Prevent overlapping async executions | No           | Yes, when scheduling after `await` |
| Custom scheduling logic              | Limited      | Flexible                           |

### **Real-world example: API polling**

Imagine a banking dashboard that fetches transaction updates.

If the server is overloaded, you might increase the polling interval progressively:

```javascript
async function pollTransactions() {
  try {
    await fetch("/api/transactions");
  } catch (error) {
    console.error(error);
  }

  setTimeout(pollTransactions, 5000);
}
```

This schedules the next request after the previous request finishes, preventing overlapping requests.

For production retry or polling systems, exponential backoff with a maximum delay and jitter is often more suitable than linear growth.

## **7. Senior JavaScript interview questions**

1. Why is recursive `setTimeout()` better than `setInterval()` for dynamic delays?
2. What happens if the callback takes longer than the scheduled delay?
3. How would you support `pause()` and `resume()`?
4. How would you implement exponential backoff instead of linear backoff?
5. How would you ensure that clearing an interval inside its own callback prevents future executions?
6. What happens if the callback returns a Promise that rejects?
7. How would you implement `unref()` support in Node.js?
8. How would you prevent timer memory leaks when managing thousands of intervals?
9. How would you implement a maximum execution count?
10. How would you handle a callback that calls `myClearInterval()` itself?

## **8. Check your understanding**

**Custom Interval Quiz**

**1. What should the second delay be for delay = 100 and period = 200?**

100 ms

200 ms

300 ms

400 ms

Correct — The second delay is 100 + 200 × 1 = 300 ms.

**2. Why use recursive setTimeout?**

It always executes faster

It supports dynamic delays and controlled scheduling

It runs in a separate thread

Correct — You calculate the next delay after each callback.

**3. What happens if clearInterval is called while a timeout is pending?**

The pending callback is cancelled

The callback executes immediately

The interval restarts

Incorrect — clearTimeout cancels a pending timeout.

**4. If the callback takes 2 seconds and the next delay is 500 ms, when does recursive scheduling after callback completion execute again?**

500 ms after the previous start

500 ms after the callback finishes

Immediately

Correct — Scheduling after completion means the next wait starts after the callback finishes.

**Score: 3/4**Retry

**Interview takeaway:** Understand the difference between scheduling the next execution relative to the previous start time and scheduling it relative to the previous completion time. That distinction is especially important for asynchronous polling and retry systems.

# **Senior JavaScript Interview: Custom&#x20;**`setInterval()`**&#x20;– 10 Advanced Questions**

These questions test timer scheduling, asynchronous execution, closures, cancellation, memory management, and Node.js event-loop behavior.

The most important principle is:

**Use recursive&#x20;**`setTimeout()`**&#x20;when you need control over when the next execution happens.**

Let's go through each question with practical examples.

## **1. Why is recursive&#x20;**`setTimeout()`**&#x20;better than&#x20;**`setInterval()`**&#x20;for dynamic delays?**

`setInterval()` uses a fixed delay. It does not provide a mechanism to calculate a different delay after each execution.

Recursive `setTimeout()` lets us calculate the next delay dynamically.

**Using setInterval:**

```javascript
setInterval(() => {
  console.log("Executed");
}, 1000);
```

The interval remains approximately 1000 ms.

**Using recursive setTimeout:**

```javascript
function run(count = 0) {
  console.log("Executed:", count);

  const nextDelay = 1000 + count * 500;

  setTimeout(() => {
    run(count + 1);
  }, nextDelay);
}

run();
```

The delays are:

- First execution: immediate in this example.
- Next execution: 1000 ms.
- Following execution: 1500 ms.
- Following execution: 2000 ms.
- Following execution: 2500 ms.

To delay the first execution too, schedule the initial call with `setTimeout()`.

**Senior interview point:** Recursive `setTimeout()` also allows you to wait until an asynchronous operation completes before scheduling the next execution.

## **2. What happens if the callback takes longer than the scheduled delay?**

Consider this example:

```javascript
setInterval(() => {
  console.log("Request started");

  // Simulate expensive synchronous work.
  const start = Date.now();

  while (Date.now() - start < 3000) {
    // Blocking operation
  }

  console.log("Request completed");
}, 1000);
```

The callback takes approximately 3 seconds, but the interval is 1 second.

Important distinction:

- JavaScript callbacks execute on the main thread in order.
- A synchronous callback blocks the event loop.
- Interval callbacks cannot execute simultaneously on the same JavaScript thread.
- Once the event loop becomes available, overdue timer callbacks may run later than their requested delay.

With asynchronous operations, overlapping requests are possible:

```javascript
setInterval(async () => {
  await fetch("/api/transactions");
}, 1000);
```

If the API takes 3 seconds, another request can start before the previous one finishes.

**Better approach:**

```javascript
async function poll() {
  try {
    await fetch("/api/transactions");
  } catch (error) {
    console.error(error);
  }

  setTimeout(poll, 1000);
}

poll();
```

Now the next request is scheduled only after the previous request completes.

## **3. How would you support&#x20;**`pause()`**&#x20;and&#x20;**`resume()`**?**

We need to maintain:

- Current timer ID.
- Whether the timer is paused or stopped.
- Remaining time before the next execution.
- The time when the current timer was scheduled.

When paused, clear the pending timeout and calculate the remaining delay. When resumed, schedule using that remaining delay.

```javascript
function createPausableInterval(callback, delay) {
  let timerId = null;
  let startTime = 0;
  let remaining = delay;
  let paused = false;
  let stopped = false;

  function schedule(wait) {
    if (stopped || paused) return;

    startTime = Date.now();

    timerId = setTimeout(() => {
      timerId = null;

      callback();

      if (!stopped && !paused) {
        remaining = delay;
        schedule(remaining);
      }
    }, wait);
  }

  schedule(delay);

  return {
    pause() {
      if (stopped || paused) return;

      paused = true;

      if (timerId !== null) {
        clearTimeout(timerId);

        remaining = Math.max(
          0,
          remaining - (Date.now() - startTime)
        );

        timerId = null;
      }
    },

    resume() {
      if (stopped || !paused) return;

      paused = false;
      schedule(remaining);
    },

    stop() {
      stopped = true;

      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    }
  };
}
```

**Usage:**

```javascript
const timer = createPausableInterval(() => {
  console.log("Executed");
}, 2000);

timer.pause();

setTimeout(() => {
  timer.resume();
}, 5000);

// Later:
timer.stop();
```

**Interview point:** This implementation assumes a synchronous callback and a fixed delay. For an increasing-delay interval, calculate the next delay separately and update `remaining` whenever a new timeout is scheduled.

## **4. How would you implement exponential backoff instead of linear backoff?**

Linear backoff:

\\[ D_n = D + nB \\]

Exponential backoff:

\\[ D_n = \min(D \times 2^n, D\_{\max}) \\]

Example with an initial delay of 1000 ms:

| Retry | Delay                |
| ----- | -------------------- |
| 1     | 1 second             |
| 2     | 2 seconds            |
| 3     | 4 seconds            |
| 4     | 8 seconds            |
| 5     | 16 seconds           |
| 6     | 30 seconds (maximum) |

**Implementation:**

```javascript
function retryWithBackoff(callback, maxRetries = 5) {
  let attempts = 0;
  let timerId = null;
  let stopped = false;

  function execute() {
    if (stopped) return;

    Promise.resolve()
      .then(callback)
      .then(() => {
        attempts = 0;
      })
      .catch((error) => {
        if (stopped) return;

        if (attempts >= maxRetries) {
          console.error("Maximum retries reached", error);
          return;
        }

        const delay = Math.min(
          1000 * 2 ** attempts,
          30000
        );

        attempts++;

        timerId = setTimeout(execute, delay);
      });
  }

  execute();

  return function cancel() {
    stopped = true;
    clearTimeout(timerId);
  };
}
```

This example retries failed operations and resets the retry counter after success. It stops after the configured number of retries.

**Production improvement: Add jitter.**

```javascript
const baseDelay = Math.min(
  1000 * 2 ** attempts,
  30000
);

const actualDelay = Math.random() * baseDelay;
```

Jitter prevents many clients from retrying simultaneously after a service outage.

For HTTP requests, also consider:

- Don't retry most permanent 4xx errors.
- Respect the server's `Retry-After` header.
- Use idempotency keys for retryable financial write operations.
- Abort pending requests when the user cancels.

## **5. How would you ensure that clearing an interval inside its own callback prevents future executions?**

This is an important edge case.

Consider:

```javascript
let id;

id = mySetInterval(() => {
  console.log("Executed");

  myClearInterval(id);
}, 1000, 500);
```

The callback clears its own interval.

The key is to check whether the interval still exists before scheduling another timeout.

```javascript
function run() {
  if (!activeIntervals.has(id)) return;

  callback();

  if (!activeIntervals.has(id)) return;

  scheduleNext();
}
```

The second check is essential.

Why?

1. The timer executes.
2. The callback runs.
3. The callback calls `myClearInterval(id)`.
4. The interval is removed from the Map.
5. The code checks the Map again.
6. No new timeout is scheduled.

This is how we prevent unwanted future executions.

## **6. What happens if the callback returns a Promise that rejects?**

Consider:

```javascript
setInterval(async () => {
  await fetch("/api/transactions");
}, 1000);
```

If the Promise rejects and there is no `catch`, it can produce an unhandled Promise rejection.

Also, native `setInterval()` does not wait for an async callback to complete.

A safer implementation is:

```javascript
function myAsyncInterval(callback, delay) {
  let timerId = null;
  let stopped = false;

  async function execute() {
    if (stopped) return;

    try {
      await callback();
    } catch (error) {
      console.error("Interval callback failed:", error);
    }

    if (!stopped) {
      timerId = setTimeout(execute, delay);
    }
  }

  timerId = setTimeout(execute, delay);

  return {
    clear() {
      stopped = true;
      clearTimeout(timerId);
    }
  };
}
```

Now:

- The next execution waits for the current Promise.
- A rejected Promise is handled.
- Only one callback execution is active at a time.
- Clearing the interval prevents future scheduling.

**Senior interview point:** Decide whether a failed callback should stop the interval, continue with the next execution, or trigger a retry strategy. That is a business requirement, not something JavaScript decides automatically.

## **7. How would you implement&#x20;**`unref()`**&#x20;support in Node.js?**

Node.js timer handles provide an `unref()` method.

Normally, an active timer keeps the Node.js event loop alive.

Calling `unref()` tells Node.js that the timer alone should not prevent the process from exiting.

Example:

```javascript
const timer = setTimeout(() => {
  console.log("Executed");
}, 5000);

timer.unref();
```

For our custom interval, we can expose `unref()`:

```javascript
function myInterval(callback, delay) {
  let timerId = null;
  let stopped = false;

  function schedule() {
    if (stopped) return;

    timerId = setTimeout(() => {
      callback();
      schedule();
    }, delay);
  }

  schedule();

  return {
    clear() {
      stopped = true;
      clearTimeout(timerId);
    },

    unref() {
      timerId?.unref?.();
      return this;
    }
  };
}
```

**Important:** This is Node.js-specific behavior. Browsers return numeric timer IDs and do not provide `unref()`.

Also, `unref()` does not cancel the timer. It only changes whether the timer keeps the Node.js process alive.

## **8. How would you prevent timer memory leaks when managing thousands of intervals?**

Potential problems include:

1. Keeping completed timer IDs in a Map.
2. Forgetting to clear timers when components unmount.
3. Retaining callback closures that reference large objects.
4. Creating multiple timers for the same operation.
5. Not cleaning up timers when an application service shuts down.

### **Solution 1: Track active timers**

Use a Map to associate each interval with its current timeout handle.

Delete the entry when the interval is stopped or completes.

### **Solution 2: Clear timers in React**

```javascript
import { useEffect } from "react";

function Dashboard() {
  useEffect(() => {
    const timerId = setInterval(() => {
      console.log("Refreshing dashboard");
    }, 5000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return <div>Dashboard</div>;
}
```

The cleanup runs when the component unmounts and before the effect is set up again when its dependencies change.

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

## **10. How would you handle a callback that calls&#x20;**`myClearInterval()`**&#x20;itself?**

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

### **Important refinement for&#x20;**`unref()`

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
