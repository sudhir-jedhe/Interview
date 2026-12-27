***cancelInterval.md***

```js

function myInterval(func, delay) {
  const intervalId = setInterval(func, delay);
  return function cancel() {
    clearInterval(intervalId);
  };
}

const cancelInterval = myInterval(function () {
  console.log("Hello, world!");
}, 1000);

// Cancel the interval after 5 seconds.
setTimeout(cancelInterval, 5000);
```

Your implementation of `myInterval` is correct and works as expected! It sets up a function (`func`) to be executed repeatedly at a specified `delay`, and it returns a function (`cancel`) that can be used to cancel the interval.

### **Explanation of the Code:**

1. **`myInterval` Function**:
   - The `myInterval` function takes two arguments:
     - `func`: The function that should be called repeatedly.
     - `delay`: The time (in milliseconds) between successive calls of `func`.
   - `setInterval(func, delay)` is used to repeatedly execute `func` at the specified `delay`.
   - `setInterval` returns an `intervalId`, which is used to stop the interval when needed.

2. **Returning a cancel function**:
   - The `cancel` function, when called, will stop the interval by using `clearInterval(intervalId)`.

3. **Usage Example**:
   - You create an interval that logs `"Hello, world!"` to the console every second (`1000` ms).
   - After 5 seconds (`5000` ms), `setTimeout(cancelInterval, 5000)` is called to stop the interval by invoking the `cancelInterval` function.

### **Behavior of the Example:**

- `myInterval` starts the logging function every 1 second.
- After 5 seconds, the interval is canceled, and no further log statements are printed.

### **Step-by-Step Breakdown of Example Execution:**

1. **`myInterval` is called**:
   - The `setInterval` is set up, and the `intervalId` is returned.
   - The `cancel` function is returned by `myInterval` so you can later use it to clear the interval.

2. **After 1 second**:
   - `"Hello, world!"` is logged to the console.

3. **After 2 seconds**:
   - `"Hello, world!"` is logged again to the console.

4. **After 5 seconds**:
   - `setTimeout(cancelInterval, 5000)` is called, and the `cancel` function is invoked.
   - The `clearInterval(intervalId)` stops the repeated execution of `func`.

5. **After 5 seconds and beyond**:
   - No further logs are printed because the interval was cleared.

### **Summary:**

Your code correctly implements a custom `myInterval` function with cancellation. The logic is solid, and the use of `setInterval`/`clearInterval` is appropriate for this task.

Great job!

*************************

# `cancelInterval.md`**&#x20;– Implement a Custom Interval with Cancellation**

Your implementation is correct. It uses `setInterval()` to repeatedly execute a callback and returns a cancellation function that uses `clearInterval()` to stop future executions.

This problem tests:

1. Higher-order functions
2. Closures
3. Timer APIs
4. Function cancellation
5. Asynchronous execution

## **1. Understand the implementation**

```javascript
function myInterval(func, delay) {
  const intervalId = setInterval(func, delay);

  return function cancel() {
    clearInterval(intervalId);
  };
}
```

There are two important operations:

- `setInterval(func, delay)`: schedules repeated execution.
- `clearInterval(intervalId)`: cancels the scheduled interval.

### **Example usage**

```javascript
function greet() {
  console.log("Hello, world!");
}

const cancelInterval = myInterval(greet, 1000);

setTimeout(cancelInterval, 5000);
```

Expected behavior:

```plaintext
After 1 second: Hello, world!
After 2 seconds: Hello, world!
After 3 seconds: Hello, world!
After 4 seconds: Hello, world!
After 5 seconds: Interval cancellation is scheduled
```

**Important timing detail:** Both timers are scheduled for approximately five seconds. Their callbacks may be ordered according to timer scheduling and event-loop behavior. Do not assume the fifth interval callback is always prevented. If the interval callback and timeout are due at approximately the same time, the interval callback might execute before cancellation.

## **2. How does closure work here?**

Consider:

```javascript
function myInterval(func, delay) {
  const intervalId = setInterval(func, delay);

  return function cancel() {
    clearInterval(intervalId);
  };
}
```

The returned `cancel` function remembers `intervalId`.

Even after `myInterval()` finishes executing, the returned function can still access the interval ID.

**Closure execution flow**

**myInterval(func, delay)**

**Create intervalId**

setInterval(func, delay)

**Return cancel function**

Retains access to intervalId

**cancel()**

clearInterval(intervalId)

## **3. Improved implementation**

We can improve the implementation by adding:

- Callback validation.
- Delay validation.
- Protection against repeated cancellation.
- Return value from the cancellation function.

```javascript
function myInterval(func, delay) {
  if (typeof func !== "function") {
    throw new TypeError("Callback must be a function");
  }

  if (typeof delay !== "number" || !Number.isFinite(delay) || delay < 0) {
    throw new TypeError("Delay must be a non-negative finite number");
  }

  const intervalId = setInterval(func, delay);

  let cancelled = false;

  return function cancel() {
    if (cancelled) return false;

    cancelled = true;
    clearInterval(intervalId);

    return true;
  };
}
```

Example:

```javascript
const cancel = myInterval(() => {
  console.log("Running...");
}, 1000);

console.log(cancel()); // true
console.log(cancel()); // false
```

The second cancellation does nothing because the interval has already been cancelled.

## **4. Important: Implement&#x20;**`myInterval()`**&#x20;without using&#x20;**`setInterval()`

This is a common JavaScript interview variation.

Instead of using `setInterval`, we can recursively schedule `setTimeout`.

```javascript
function myInterval(func, delay) {
  let timerId;
  let cancelled = false;

  function run() {
    if (cancelled) return;

    func();

    if (!cancelled) {
      timerId = setTimeout(run, delay);
    }
  }

  timerId = setTimeout(run, delay);

  return function cancel() {
    if (cancelled) return;

    cancelled = true;
    clearTimeout(timerId);
  };
}
```

### **How does this work?**

1. Initially, schedule the first execution using `setTimeout`.
2. Execute the callback when the timer fires.
3. Schedule another timeout after the callback completes.
4. Repeat until cancellation.
5. When cancelled, do not schedule another timeout.

### **Difference between&#x20;**`setInterval`**&#x20;and recursive&#x20;**`setTimeout`

| Feature           | setInterval                                 | Recursive setTimeout              |
| ----------------- | ------------------------------------------- | --------------------------------- |
| Scheduling        | Repeats automatically                       | Manually schedules next execution |
| Cancellation      | clearInterval                               | clearTimeout                      |
| Callback duration | Does not wait for async callback completion | Can wait for callback completion  |
| Execution control | Less control over scheduling                | More control                      |
| Use case          | Regular polling or clocks                   | Sequential polling or async jobs  |

**Important:** The recursive `setTimeout` version above schedules the next execution after the synchronous callback returns. If `func` is asynchronous, it does not wait for its Promise to settle.

For asynchronous sequential execution:

```javascript
function myAsyncInterval(func, delay) {
  let timerId;
  let cancelled = false;

  async function run() {
    if (cancelled) return;

    try {
      await func();
    } catch (error) {
      console.error(error);
    }

    if (!cancelled) {
      timerId = setTimeout(run, delay);
    }
  }

  timerId = setTimeout(run, delay);

  return function cancel() {
    cancelled = true;
    clearTimeout(timerId);
  };
}
```

Here, the next execution is scheduled only after the previous Promise settles.

## **5. Real-world React scenario: Polling an API**

Imagine a dashboard that refreshes account information periodically.

```javascript
import { useEffect, useState } from "react";

function Dashboard() {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timerId;

    async function fetchBalance() {
      try {
        const response = await fetch("/api/balance");

        if (!response.ok) {
          throw new Error("Failed to fetch balance");
        }

        const data = await response.json();

        if (!cancelled) {
          setBalance(data.balance);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(error);
        }
      }

      if (!cancelled) {
        timerId = setTimeout(fetchBalance, 5000);
      }
    }

    fetchBalance();

    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, []);

  return <h2>Balance: {balance}</h2>;
}

export default Dashboard;
```

**Why is cleanup important?**

When the component unmounts:

- The scheduled timeout is cancelled.
- No further polling is scheduled.
- An already-running request is not automatically cancelled, but its result is ignored.

For actual network cancellation, use `AbortController`.

## **6. Senior JavaScript interview questions**

1. How does closure help implement `myInterval()`?
2. What is the difference between `setInterval()` and `setTimeout()`?
3. Why does `setInterval()` return an ID?
4. What happens if `clearInterval()` is called multiple times?
5. What happens if the callback takes longer than the interval delay?
6. How would you implement `myInterval()` using only `setTimeout()`?
7. How would you prevent overlapping API requests during polling?
8. How would you cancel an asynchronous interval?
9. How would you clean up an interval when a React component unmounts?
10. What happens if the interval callback throws an error?

## **7. Interview practice quiz**

**Test your understanding**

5/5 answered

**1. What does setInterval() return?**

Callback function

Timer ID

Promise

Correct — The timer ID is passed to clearInterval() to cancel the interval.

**2. Why does cancel() access intervalId after myInterval() returns?**

Closure

Hoisting

Prototype

Correct — The returned function retains access to the outer function's lexical environment.

**3. Which API cancels setInterval()?**

clearTimeout() only

clearInterval()

cancelAnimationFrame()

Correct — clearInterval() cancels an interval timer.

**4. What is a key advantage of recursive setTimeout for async polling?**

It waits for each awaited callback to finish before scheduling the next

It runs on another thread

It guarantees exact timing

Incorrect — Scheduling after await avoids overlapping executions from the polling loop.

**5. Does clearInterval() cancel a callback that is already executing?**

Yes, immediately

No

Only in React

Correct — It prevents future scheduled interval callbacks; it does not interrupt currently running JavaScript.

# **4/5 correct**

Try again

**Senior interview takeaway:** `myInterval()` is a higher-order function that uses a closure to retain a timer ID and return a cancellation function. The more advanced challenge is implementing it with recursive `setTimeout`, especially when callbacks are asynchronous and overlapping executions must be prevented.

# **10 Senior JavaScript Interview Answers –&#x20;**`myInterval()`

## **1. How does closure help implement&#x20;**`myInterval()`**?**

A closure allows the returned cancellation function to remember the `intervalId` even after `myInterval()` has finished executing.

```javascript
function myInterval(callback, delay) {
  const intervalId = setInterval(callback, delay);

  return function cancel() {
    clearInterval(intervalId);
  };
}
```

**Execution flow:**

1. `myInterval()` creates an interval.
2. `setInterval()` returns an ID.
3. The returned `cancel()` function retains access to that ID.
4. Calling `cancel()` clears the interval.

Each invocation has its own closure.

```javascript
const first = myInterval(() => console.log("First"), 1000);
const second = myInterval(() => console.log("Second"), 2000);

first();  // Cancels only first interval
second(); // Cancels only second interval
```

**Interview answer:** Closure maintains private state (`intervalId`) and allows the cancellation function to access it later.

## **2. What is the difference between&#x20;**`setInterval()`**&#x20;and&#x20;**`setTimeout()`**?**

| Feature      | setInterval           | setTimeout              |
| ------------ | --------------------- | ----------------------- |
| Execution    | Repeatedly            | Once                    |
| Scheduling   | Automatically repeats | Manually schedule again |
| Cancellation | clearInterval         | clearTimeout            |
| Return value | Timer ID              | Timer ID                |
| Common use   | Repeated polling      | Delayed execution       |

Example:

```javascript
// Executes repeatedly
const intervalId = setInterval(() => {
  console.log("Interval");
}, 1000);

// Executes only once
const timeoutId = setTimeout(() => {
  console.log("Timeout");
}, 1000);
```

To repeat using `setTimeout()`:

```javascript
function repeat() {
  console.log("Executing");

  setTimeout(repeat, 1000);
}

repeat();
```

**Interview answer:** `setInterval()` schedules repeated callbacks automatically, whereas `setTimeout()` schedules one callback. Recursive `setTimeout()` can be used to create controlled repetition.

## **3. Why does&#x20;**`setInterval()`**&#x20;return an ID?**

The timer ID identifies the scheduled interval.

We need it to cancel the interval later.

```javascript
const intervalId = setInterval(() => {
  console.log("Running...");
}, 1000);

clearInterval(intervalId);
```

Without retaining the ID, we would not have a direct reference to that particular timer to cancel it.

**Interview answer:** The timer ID is a handle used to manage and cancel a scheduled interval.

## **4. What happens if&#x20;**`clearInterval()`**&#x20;is called multiple times?**

Nothing harmful happens.

Calling `clearInterval()` repeatedly with the same ID is safe. Once the interval is cleared, subsequent calls have no additional effect.

```javascript
const id = setInterval(() => {
  console.log("Hello");
}, 1000);

clearInterval(id);
clearInterval(id);
clearInterval(id);
```

The interval remains cancelled.

**Interview answer:** `clearInterval()` is effectively idempotent for an already-cleared timer ID.

## **5. What happens if the callback takes longer than the interval delay?**

This is an important event-loop question.

JavaScript executes callbacks on the main thread (in a typical browser page). A long-running synchronous callback blocks other JavaScript execution.

For example:

```javascript
setInterval(() => {
  console.log("Started");

  const start = Date.now();

  while (Date.now() - start < 3000) {
    // Blocks JavaScript for approximately 3 seconds
  }

  console.log("Finished");
}, 1000);
```

Although the interval delay is one second, the callback takes approximately three seconds.

Important points:

- JavaScript callbacks do not execute simultaneously on the same thread.
- Timer callbacks that become due while JavaScript is busy cannot run immediately.
- They may execute later when the event loop can process them.
- `setInterval()` does not guarantee exact execution times.

For asynchronous callbacks, the situation is different:

```javascript
setInterval(async () => {
  await fetch("/api/data");
  console.log("Request completed");
}, 1000);
```

Here, another interval callback can start while the previous request is still pending.

This can cause overlapping API requests.

**Interview answer:** Long synchronous callbacks block the event loop, while asynchronous interval callbacks can overlap because `setInterval()` does not wait for their returned Promises.

## **6. How would you implement&#x20;**`myInterval()`**&#x20;using only&#x20;**`setTimeout()`**?**

Use recursive `setTimeout()`.

```javascript
function myInterval(callback, delay) {
  let timerId;
  let cancelled = false;

  function execute() {
    if (cancelled) return;

    callback();

    if (!cancelled) {
      timerId = setTimeout(execute, delay);
    }
  }

  timerId = setTimeout(execute, delay);

  return function cancel() {
    cancelled = true;
    clearTimeout(timerId);
  };
}
```

### **How does it work?**

1. Schedule the first callback.
2. Execute the callback when the timeout fires.
3. Schedule the next timeout.
4. Repeat until cancelled.

**Important difference:** The next execution is scheduled after the previous synchronous callback finishes.

If the callback returns a Promise, this version does not wait for it. For that, use `async/await`:

```javascript
function myAsyncInterval(callback, delay) {
  let timerId;
  let cancelled = false;

  async function execute() {
    if (cancelled) return;

    try {
      await callback();
    } catch (error) {
      console.error(error);
    }

    if (!cancelled) {
      timerId = setTimeout(execute, delay);
    }
  }

  timerId = setTimeout(execute, delay);

  return function cancel() {
    cancelled = true;
    clearTimeout(timerId);
  };
}
```

This ensures the next execution starts only after the previous callback settles.

## **7. How would you prevent overlapping API requests during polling?**

Use recursive `setTimeout()` and schedule the next request only after the previous request completes.

```javascript
function pollApi(callback, delay) {
  let timerId;
  let stopped = false;

  async function execute() {
    if (stopped) return;

    try {
      await callback();
    } catch (error) {
      console.error("Polling error:", error);
    }

    if (!stopped) {
      timerId = setTimeout(execute, delay);
    }
  }

  execute();

  return function stop() {
    stopped = true;
    clearTimeout(timerId);
  };
}
```

Usage:

```javascript
const stopPolling = pollApi(async () => {
  const response = await fetch("/api/orders");

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  const data = await response.json();

  console.log(data);
}, 5000);

// Stop polling
setTimeout(stopPolling, 20000);
```

**Why does this prevent overlap?**

The next timeout is scheduled only after `await callback()` completes.

Unlike `setInterval()`, this approach does not start another polling operation while the previous one is pending.

One trade-off: the effective interval is callback execution time plus the configured delay.

## **8. How would you cancel an asynchronous interval?**

Use a cancellation flag and `AbortController`.

```javascript
function pollApi(url, delay) {
  let timerId;
  let stopped = false;
  let controller;

  async function execute() {
    if (stopped) return;

    controller = new AbortController();

    try {
      const response = await fetch(url, {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      if (!stopped) {
        console.log(data);
      }
    } catch (error) {
      if (error.name !== "AbortError" && !stopped) {
        console.error(error);
      }
    }

    if (!stopped) {
      timerId = setTimeout(execute, delay);
    }
  }

  execute();

  return function cancel() {
    stopped = true;
    clearTimeout(timerId);
    controller?.abort();
  };
}
```

There are two cancellation mechanisms:

- `clearTimeout()` prevents the next polling operation.
- `AbortController.abort()` attempts to cancel the currently running fetch.

**Interview answer:** Cancelling an asynchronous interval requires stopping future scheduling and, when supported, aborting the in-flight asynchronous operation.

## **9. How would you clean up an interval when a React component unmounts?**

Use `useEffect()` cleanup.

```javascript
import { useEffect, useState } from "react";

function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount(previous => previous + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return <h2>Count: {count}</h2>;
}

export default Timer;
```

### **Execution flow**

1. Component mounts.
2. `useEffect()` creates the interval.
3. Every second, state updates.
4. Component renders with the updated count.
5. When the component unmounts, cleanup executes.
6. `clearInterval()` stops the timer.

**Why use a functional state update?**

```javascript
setCount(previous => previous + 1);
```

It uses the latest state value without needing to add `count` to the effect dependencies.

**Senior interview point:** React Strict Mode may run an extra effect setup/cleanup cycle in development. Proper cleanup ensures timers do not accumulate.

## **10. What happens if the interval callback throws an error?**

For a normal synchronous interval callback, the current callback execution terminates with an uncaught error, but the interval itself is not automatically cancelled.

Example:

```javascript
let count = 0;

const id = setInterval(() => {
  count++;

  console.log("Execution:", count);

  if (count === 2) {
    throw new Error("Something went wrong");
  }
}, 1000);
```

The error is reported, but subsequent interval callbacks can still execute.

To handle errors:

```javascript
const id = setInterval(() => {
  try {
    performTask();
  } catch (error) {
    console.error("Interval error:", error);
  }
}, 1000);
```

For asynchronous callbacks, use `try/catch` with `await`:

```javascript
const id = setInterval(async () => {
  try {
    await performTask();
  } catch (error) {
    console.error("Async interval error:", error);
  }
}, 1000);
```

Without handling the rejection, an asynchronous callback can produce an unhandled Promise rejection.

**Interview answer:** An exception does not automatically clear the interval. Handle errors explicitly and call `clearInterval()` if the desired policy is to stop polling after a failure.

## **Final revision table**

| Topic                    | Key concept                               |
| ------------------------ | ----------------------------------------- |
| 1. Closure               | Retains timer ID                          |
| 2. Timer APIs            | Repeated vs one-time execution            |
| 3. Timer ID              | Handle for cancellation                   |
| 4. Multiple cancellation | Safe and idempotent                       |
| 5. Long callback         | Event-loop blocking and delayed execution |
| 6. Custom interval       | Recursive `setTimeout()`                  |
| 7. API polling           | Prevent overlapping requests              |
| 8. Async cancellation    | Timeout cleanup + AbortController         |
| 9. React cleanup         | `useEffect` return function               |
| 10. Errors               | Explicit exception handling               |

## **Three important concepts to remember**

1. `setInterval()`**&#x20;vs recursive&#x20;**`setTimeout()`**:** Use recursive `setTimeout()` when you need to control when the next execution starts.
2. **Async polling:** Await the current request before scheduling the next one to avoid overlapping requests.
3. **React cleanup:** Always clear timers when the component no longer needs them.

These distinctions are particularly useful in senior React interviews involving dashboards, live notifications, account balances, and API polling.
