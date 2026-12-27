***clearAllTimeout.md***

To implement the `clearAllTimeout()` function, we need to keep track of all the active timers set by `setTimeout()`. Once we have that, we can clear each of those timers when `clearAllTimeout()` is invoked.

Here are a few different approaches to solving the problem, which leverage different methods for storing the timer IDs and overriding `setTimeout` to intercept and capture the timer IDs.

### Solution 1: Using `Set` to Track Timers

This approach overrides the native `setTimeout` to capture the timer IDs, which are then stored in a `Set`. The `clearAllTimeout` function can then clear all the timers using the IDs stored in the `Set`.

```javascript
(() => {
  const originSetTimeout = setTimeout;
  const originClearTimeout = clearTimeout;
  const timers = new Set();

  // Override window.setTimeout to store timer IDs in a Set
  window.setTimeout = (callback, time, ...args) => {
    const callbackWrapper = () => {
      callback(...args);
      timers.delete(timerId); // Remove the timer once it's executed
    };
    const timerId = originSetTimeout(callbackWrapper, time);
    timers.add(timerId); // Add the timer ID to the Set
    return timerId;
  };

  // Override window.clearTimeout to remove timer IDs from the Set
  window.clearTimeout = (id) => {
    originClearTimeout(id);
    timers.delete(id); // Remove from Set when cleared manually
  };

  // Function to clear all timeouts
  window.clearAllTimeout = () => {
    for (const timerId of timers) {
      originClearTimeout(timerId); // Clear each timer
    }
    timers.clear(); // Clear the Set
  };
})();
```

#### Explanation

- We override `setTimeout` and `clearTimeout` to capture the timer IDs and store them in a `Set`.
- When `clearAllTimeout()` is called, we loop through all the stored timer IDs in the `Set` and clear them one by one using `clearTimeout()`.
- Once all timers are cleared, we also clear the `Set` to release the references.

### Solution 2: Using Array to Track Timer IDs

In this approach, we use an array to track the IDs of all active timers. This is a simpler method compared to using a `Set`.

```javascript
const originalSetTimeout = window.setTimeout;
let timeoutIds = [];

// Override window.setTimeout to store timer IDs in an array
window.setTimeout = (callback, delay) => {
  const timerId = originalSetTimeout(callback, delay);
  timeoutIds.push(timerId); // Store the timer ID in the array
  return timerId;
};

// Function to clear all timers
const clearAllTimeout = () => {
  timeoutIds.forEach((id) => window.clearTimeout(id)); // Clear each timeout
  timeoutIds = []; // Reset the array after clearing all timeouts
};
```

#### Explanation

- Every time a timeout is set using `setTimeout`, we store the timer ID in the `timeoutIds` array.
- `clearAllTimeout` iterates over the array, clearing each timer and then resets the array.

### Solution 3: Using a Global Array to Track Timers

This approach is similar to the previous one but involves using a global `timers` array directly.

```javascript
const timers = [];

// Override window.setTimeout to store timer IDs in an array
(() => {
  const setTimeoutCopy = setTimeout;

  window.setTimeout = (cb, time) => {
    const timeoutID = setTimeoutCopy(() => {
      cb();
    }, time);
    timers.push(timeoutID); // Store the timer ID in the global array
    return timeoutID;
  };
})();

// Function to clear all timers
const clearAllTimeout = () => {
  timers.forEach((timeoutID) => clearTimeout(timeoutID)); // Clear all timers
};
```

#### Explanation

- We override `setTimeout` to store the timer IDs in the global `timers` array.
- `clearAllTimeout()` clears each timer by iterating over the array.

### Test the Implementation

Let's test any of these solutions by setting some timers and calling `clearAllTimeout()`.

```javascript
console.log("start");
setTimeout(() => {
  console.log("One");
}, 4000);
setTimeout(() => {
  console.log("Two");
}, 5000);
setTimeout(() => {
  console.log("Three");
}, 6000);
setTimeout(() => {
  console.log("Four");
}, 7000);
console.log("Finished");

// Removes all the timers set above
clearAllTimeout();
console.log("Discarded");
```

#### Output

```text
start
Finished
Discarded
```

In the above test case, the timers for "One", "Two", "Three", and "Four" are set to execute after different delays (4000ms, 5000ms, 6000ms, and 7000ms). However, since `clearAllTimeout()` is called before those timers expire, none of those messages will be logged, and "Discarded" is printed immediately after "Finished".

### Conclusion

By overriding `setTimeout` and `clearTimeout`, you can capture all the timer IDs and clear them when needed with `clearAllTimeout()`. Depending on your requirements, you can use an array, a `Set`, or any other suitable data structure to store the timer IDs. This solution ensures that all active timers can be cleared efficiently before a page transition or any other event where cleanup is necessary.

************************

# `clearAllTimeout.md`**&#x20;– Detailed JavaScript Explanation**

The goal of `clearAllTimeout()` is to cancel all pending timers created through `setTimeout()`.

JavaScript does not provide a built-in `clearAllTimeout()` function. We need to implement it ourselves by tracking timer IDs.

Your notes demonstrate three approaches. However, there are some important differences in correctness, cleanup, and production readiness.

## **1. Understand the problem**

Normally, JavaScript allows us to clear a timeout only when we have its timer ID.

```javascript
const timer1 = setTimeout(() => {
  console.log("Timer 1");
}, 3000);

const timer2 = setTimeout(() => {
  console.log("Timer 2");
}, 5000);

clearTimeout(timer1);
clearTimeout(timer2);
```

But imagine an application creates 100 timers in different places.

How can we cancel all of them without individually maintaining every timer ID?

**Solution:** Intercept calls to `setTimeout()`, store their IDs, and clear those IDs when `clearAllTimeout()` is called.

## **2. Solution 1 – Using Set (recommended approach)**

Your first solution is the strongest of the three because it:

- Tracks active timers.
- Removes completed timers.
- Removes manually cancelled timers.
- Supports additional callback arguments.
- Avoids duplicate timer IDs.

### **Improved implementation**

```javascript
(function () {
  const originalSetTimeout = window.setTimeout;
  const originalClearTimeout = window.clearTimeout;

  const timers = new Set();

  window.setTimeout = function (callback, delay, ...args) {
    let timerId;

    const wrappedCallback = function (...callbackArgs) {
      timers.delete(timerId);
      callback.apply(this, callbackArgs);
    };

    timerId = originalSetTimeout(
      wrappedCallback,
      delay,
      ...args
    );

    timers.add(timerId);

    return timerId;
  };

  window.clearTimeout = function (timerId) {
    originalClearTimeout(timerId);
    timers.delete(timerId);
  };

  window.clearAllTimeout = function () {
    for (const timerId of timers) {
      originalClearTimeout(timerId);
    }

    timers.clear();
  };
})();
```

### **Step-by-step explanation**

**Step 1: Save the original functions**

```javascript
const originalSetTimeout = window.setTimeout;
const originalClearTimeout = window.clearTimeout;
```

We save the original browser functions before overriding them.

Why?

Because our replacement `setTimeout()` still needs to invoke the browser's native `setTimeout()`.

If we call `window.setTimeout()` from inside our replacement, we create infinite recursion.

**Step 2: Create a Set**

```javascript
const timers = new Set();
```

A Set stores unique timer IDs.

For example:

```javascript
timers.add(101);
timers.add(102);
timers.add(103);

console.log(timers.size); // 3
```

**Step 3: Override setTimeout**

```javascript
window.setTimeout = function (callback, delay, ...args) {
  let timerId;

  const wrappedCallback = function (...callbackArgs) {
    timers.delete(timerId);
    callback.apply(this, callbackArgs);
  };

  timerId = originalSetTimeout(
    wrappedCallback,
    delay,
    ...args
  );

  timers.add(timerId);

  return timerId;
};
```

There are two important operations:

- Store the timer ID when a timeout is created.
- Remove the timer ID when its callback executes.

Why do we need the wrapper?

Because a timer that has already executed is no longer active. We should not keep its ID in our tracking collection.

**Step 4: Override clearTimeout**

```javascript
window.clearTimeout = function (timerId) {
  originalClearTimeout(timerId);
  timers.delete(timerId);
};
```

When an individual timer is manually cancelled, its ID is also removed from the Set.

**Step 5: Implement clearAllTimeout**

```javascript
window.clearAllTimeout = function () {
  for (const timerId of timers) {
    originalClearTimeout(timerId);
  }

  timers.clear();
};
```

We cancel every pending timer and clear the tracking collection.

### **Dry run**

```javascript
setTimeout(() => console.log("One"), 4000);
setTimeout(() => console.log("Two"), 5000);
setTimeout(() => console.log("Three"), 6000);

console.log("Timers created");

clearAllTimeout();

console.log("All timers cancelled");
```

Expected output:

```plaintext
Timers created
All timers cancelled
```

The callbacks never execute because all three timers are cancelled before their delays expire.

### **Timer lifecycle**

**setTimeout() called**

**Timer ID stored in Set**

**Callback executes**

Remove ID

**clearAllTimeout()**

Cancel and remove ID

## **3. Solution 2 – Using an Array**

Your second solution uses an array instead of a Set.

```javascript
const originalSetTimeout = window.setTimeout;
const originalClearTimeout = window.clearTimeout;

let timeoutIds = [];

window.setTimeout = function (callback, delay, ...args) {
  const timerId = originalSetTimeout(() => {
    timeoutIds = timeoutIds.filter(id => id !== timerId);
    callback(...args);
  }, delay);

  timeoutIds.push(timerId);

  return timerId;
};

window.clearTimeout = function (timerId) {
  originalClearTimeout(timerId);

  timeoutIds = timeoutIds.filter(id => id !== timerId);
};

function clearAllTimeout() {
  timeoutIds.forEach(id => originalClearTimeout(id));
  timeoutIds = [];
}
```

### **How it works**

1. Every new timer ID is pushed into the array.
2. When a timer executes, its ID is removed.
3. When an individual timer is cancelled, its ID is removed.
4. When `clearAllTimeout()` runs, every tracked timer is cancelled.

### **Set vs Array**

| Feature         | Set        | Array                    |
| --------------- | ---------- | ------------------------ |
| Add timer       | `add()`    | `push()`                 |
| Remove timer    | `delete()` | `filter()` or `splice()` |
| Unique values   | Yes        | No                       |
| Check existence | `has()`    | `includes()`             |
| Clear all       | `clear()`  | `length = 0`             |
| Suitable here   | Yes        | Yes                      |

**Recommendation:** Prefer Set because the timer IDs represent unique active resources, and adding/removing them is straightforward.

## **4. Solution 3 – Global array**

Your third solution is simpler:

```javascript
const timers = [];

(function () {
  const originalSetTimeout = window.setTimeout;

  window.setTimeout = function (callback, delay) {
    const timerId = originalSetTimeout(callback, delay);

    timers.push(timerId);

    return timerId;
  };
})();

function clearAllTimeout() {
  timers.forEach(timerId => clearTimeout(timerId));
}
```

However, this approach has some limitations:

- Completed timers remain in the array.
- Manually cancelled timers remain in the array.
- Repeated calls to `clearAllTimeout()` process old IDs again.
- The array can grow indefinitely in a long-running application.

It works for a simple demonstration, but I would not recommend it for production code.

## **5. Important JavaScript concepts behind this problem**

### **A. Why save the original setTimeout?**

Consider:

```javascript
window.setTimeout = function (callback, delay) {
  return window.setTimeout(callback, delay);
};
```

This causes infinite recursion.

The replacement calls itself again and again.

Instead:

```javascript
const originalSetTimeout = window.setTimeout;

window.setTimeout = function (callback, delay) {
  return originalSetTimeout(callback, delay);
};
```

Now the replacement calls the original browser function.

### **B. Why use a closure?**

The IIFE creates a private scope:

```javascript
(function () {
  const timers = new Set();

  window.clearAllTimeout = function () {
    timers.clear();
  };
})();
```

Although the IIFE finishes executing, `clearAllTimeout()` retains access to `timers` through its closure.

This is an example of closure-based data encapsulation.

### **C. Why wrap the callback?**

Suppose we write:

```javascript
const timerId = setTimeout(callback, 1000);
```

We have no opportunity to remove the timer ID from our tracking collection when the callback finishes.

Wrapping the callback solves this:

```javascript
const timerId = originalSetTimeout(() => {
  timers.delete(timerId);
  callback();
}, 1000);
```

This lets us perform cleanup before executing the user's callback.

### **D. What happens if a timer has already started executing?**

`clearTimeout()` cannot interrupt a callback that is already running.

JavaScript executes callbacks on its event loop. Once a callback starts executing, clearing its timer ID cannot stop its synchronous execution.

## **6. Real-world React use case**

Imagine a component schedules multiple delayed actions.

```javascript
import { useEffect } from "react";

function Notification() {
  useEffect(() => {
    const timers = new Set();

    function schedule(callback, delay) {
      let timerId;

      timerId = setTimeout(() => {
        timers.delete(timerId);
        callback();
      }, delay);

      timers.add(timerId);

      return timerId;
    }

    schedule(() => console.log("Notification 1"), 2000);
    schedule(() => console.log("Notification 2"), 4000);
    schedule(() => console.log("Notification 3"), 6000);

    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, []);

  return <div>Notification component</div>;
}
```

Here, we do not need to override the global `setTimeout`.

We track only the timers belonging to this component and clear them during the `useEffect` cleanup.

**Senior-level recommendation:** Avoid globally overriding browser APIs in React applications unless you are deliberately building a shared timer-management utility. Component-scoped cleanup is safer because it avoids affecting unrelated application code.

## **7. Senior JavaScript interview questions**

1. Why should we store the original `setTimeout` before overriding it?
2. Why is a Set preferable to an array for tracking active timers?
3. How do closures help `clearAllTimeout()` access private timer IDs?
4. How can you remove completed timers from the tracking collection?
5. What happens if `clearAllTimeout()` is called multiple times?
6. Can `clearTimeout()` stop a callback that has already started executing?
7. What is the difference between `clearTimeout()` and `clearInterval()`?
8. How would you implement `clearAllInterval()`?
9. How would you support timers created with `window.setTimeout.call(...)`?
10. Why is overriding global `setTimeout` potentially dangerous in a large React application?

## **8. Interview practice**

**Check your understanding**

5/5 answered

**1. Why do we save the original setTimeout before overriding it?**

To improve timer speed

To avoid infinite recursion

To create a closure

To clear intervals

**Correct**

The replacement must call the native function, not itself.

**2. Why does the Set implementation remove an ID when its callback executes?**

To restart the timer

To prevent duplicate callbacks

To avoid retaining completed timers

To change the delay

**Incorrect — To avoid retaining completed timers**

Once a callback executes, its timer is no longer pending and should be removed from tracking.

**3. What happens when clearTimeout() is called after a callback has already started?**

It interrupts the callback

It pauses the callback

It cannot stop the running callback

It restarts the timer

**Correct**

clearTimeout cancels a pending timeout, not JavaScript code already executing.

**4. What is a major problem with Solution 3?**

It cannot create timers

It retains IDs of completed timers

It requires promises

It cannot use closures

**Correct**

The global array never removes completed or individually cancelled timer IDs.

**5. Why is component-scoped timer cleanup preferable in React?**

It clears every browser timer

It avoids affecting unrelated timers

It prevents all re-renders

It makes setTimeout synchronous

**Correct**

Each component manages only the timers it owns.

# **4/5 correct**

Try again

**Key interview takeaway:** This problem tests more than timers. It tests closures, function overriding, callback wrapping, data structures, resource cleanup, and JavaScript event-loop behavior.

# **Senior JavaScript Interview Answers –&#x20;**`clearAllTimeout()`

These 10 questions test your understanding of **closures, function overriding, timer management, event loops, and resource cleanup**.

## **1. Why should we store the original&#x20;**`setTimeout`**&#x20;before overriding it?**

When we override `setTimeout`, the new implementation replaces the original browser function.

If we call `window.setTimeout()` inside our replacement, it calls itself repeatedly, causing infinite recursion.

**Incorrect implementation:**

```javascript
window.setTimeout = function (callback, delay) {
  return window.setTimeout(callback, delay);
};
```

**Correct implementation:**

```javascript
const originalSetTimeout = window.setTimeout;

window.setTimeout = function (callback, delay) {
  return originalSetTimeout(callback, delay);
};
```

We preserve the original function in a variable and use it inside our replacement.

**Interview takeaway:** This technique is called function overriding or monkey patching. Saving the original implementation allows us to extend its behavior without losing its native functionality.

## **2. Why is a Set preferable to an array for tracking active timers?**

A Set is designed to store unique values.

For timer management, we need to:

- Add timer IDs.
- Remove timer IDs.
- Avoid duplicate entries.
- Iterate through active timers.

**Using an array:**

```javascript
const timers = [];

timers.push(101);
timers.push(102);

timers = timers.filter(id => id !== 101);
```

**Using a Set:**

```javascript
const timers = new Set();

timers.add(101);
timers.add(102);

timers.delete(101);
```

| Operation     | Array                   | Set        |
| ------------- | ----------------------- | ---------- |
| Add           | `push()`                | `add()`    |
| Remove        | `filter()` / `splice()` | `delete()` |
| Search        | `includes()`            | `has()`    |
| Clear         | `length = 0`            | `clear()`  |
| Unique values | No                      | Yes        |

**Time complexity:**

- Set insertion and deletion are typically O(1) on average.
- Array search and removal are generally O(n).

**Interview takeaway:** Set is a better fit when managing a collection of unique active timer IDs.

## **3. How do closures help&#x20;**`clearAllTimeout()`**&#x20;access private timer IDs?**

A closure allows an inner function to access variables declared in its outer function, even after the outer function has finished executing.

Example:

```javascript
function createTimerManager() {
  const timers = new Set();

  function addTimer(id) {
    timers.add(id);
  }

  function clearAllTimeout() {
    timers.forEach(clearTimeout);
    timers.clear();
  }

  return {
    addTimer,
    clearAllTimeout
  };
}

const manager = createTimerManager();

const id = setTimeout(() => {
  console.log("Hello");
}, 5000);

manager.addTimer(id);

manager.clearAllTimeout();
```

### **What happens internally?**

1. `createTimerManager()` creates the `timers` Set.
2. It returns two inner functions.
3. The outer function finishes execution.
4. The returned functions still retain access to `timers`.
5. `clearAllTimeout()` uses that private Set to clear timers.

**Closure relationship**

**Outer function: createTimerManager()**

Private variable: timers

**addTimer()**

Accesses timers

**clearAllTimeout()**

Accesses timers

Both functions retain access to the same Set.

**Interview takeaway:** Closures provide data privacy and encapsulation without requiring global variables or class-based objects.

## **4. How can you remove completed timers from the tracking collection?**

We wrap the original callback and remove the timer ID before executing the callback.

```javascript
const timers = new Set();

function schedule(callback, delay) {
  let timerId;

  timerId = setTimeout(() => {
    timers.delete(timerId);

    callback();
  }, delay);

  timers.add(timerId);

  return timerId;
}
```

Example:

```javascript
schedule(() => {
  console.log("Timer executed");
}, 2000);
```

### **Execution flow**

1. `setTimeout()` creates a timer.
2. Its ID is added to the Set.
3. After two seconds, the callback executes.
4. The timer ID is removed from the Set.
5. The original callback runs.

**Why remove it?**

Because completed timers are no longer pending. Keeping their IDs creates unnecessary entries and makes the tracking collection grow over time.

**Important:** If the original callback throws an error, our ID is still removed because cleanup happens before invoking the callback.

## **5. What happens if&#x20;**`clearAllTimeout()`**&#x20;is called multiple times?**

Nothing harmful happens if the implementation is designed correctly.

```javascript
function clearAllTimeout() {
  timers.forEach(clearTimeout);
  timers.clear();
}

clearAllTimeout();
clearAllTimeout();
clearAllTimeout();
```

The first call:

- Cancels all pending timers.
- Empties the Set.

The second and third calls:

- Find an empty Set.
- Perform no timer cancellations.

This behavior is called **idempotency**.

An operation is idempotent when repeating it produces the same final state as performing it once.

Other examples:

- Clearing an already-cleared timeout.
- Removing an already-removed item from a Set.
- Resetting a counter to zero.

**Interview takeaway:** Cleanup functions should ideally be safe to call multiple times.

## **6. Can&#x20;**`clearTimeout()`**&#x20;stop a callback that has already started executing?**

No.

`clearTimeout()` can cancel a pending timer, but it cannot interrupt JavaScript code that is already running.

Consider:

```javascript
const timerId = setTimeout(() => {
  console.log("Started");

  for (let i = 0; i < 1000000000; i++) {
    // Long synchronous operation
  }

  console.log("Finished");
}, 1000);
```

Once the callback starts executing, calling `clearTimeout(timerId)` cannot stop the loop.

### **Why?**

JavaScript executes synchronous code using the event loop and call stack.

A callback that has started is already executing on the call stack. Clearing its timer does not terminate that execution.

### **How can we stop long-running work?**

Use a cancellation mechanism such as `AbortController` for supported asynchronous operations.

```javascript
const controller = new AbortController();

async function loadData() {
  try {
    const response = await fetch("/api/users", {
      signal: controller.signal
    });

    const data = await response.json();
    console.log(data);
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Request cancelled");
    } else {
      throw error;
    }
  }
}

loadData();

// Cancel the request
controller.abort();
```

For CPU-intensive synchronous work, consider splitting work into smaller chunks and checking a cancellation flag, or using a Worker that can be terminated.

**Interview takeaway:** Timer cancellation and operation cancellation are different concepts.

## **7. What is the difference between&#x20;**`clearTimeout()`**&#x20;and&#x20;**`clearInterval()`**?**

Both functions cancel scheduled timer operations, but they correspond to different scheduling APIs.

| Feature      | `setTimeout()`          | `setInterval()`             |
| ------------ | ----------------------- | --------------------------- |
| Execution    | Once                    | Repeatedly                  |
| Cancellation | `clearTimeout()`        | `clearInterval()`           |
| Scheduling   | After a specified delay | At repeated delay intervals |
| Common use   | Delayed notification    | Polling or periodic updates |

### **setTimeout example**

```javascript
const timerId = setTimeout(() => {
  console.log("Executed once");
}, 2000);

clearTimeout(timerId);
```

### **setInterval example**

```javascript
const intervalId = setInterval(() => {
  console.log("Executed repeatedly");
}, 2000);

clearInterval(intervalId);
```

**Interesting browser detail:** Browser timer IDs are shared between `setTimeout()` and `setInterval()`, so either clearing function can technically clear either kind of timer. However, always use the matching clearing function for readability and maintainability.

## **8. How would you implement&#x20;**`clearAllInterval()`**?**

The logic is similar to `clearAllTimeout()`, but we track interval IDs.

### **Implementation using Set**

```javascript
(function () {
  const originalSetInterval = window.setInterval;
  const originalClearInterval = window.clearInterval;

  const intervals = new Set();

  window.setInterval = function (callback, delay, ...args) {
    const intervalId = originalSetInterval(
      callback,
      delay,
      ...args
    );

    intervals.add(intervalId);

    return intervalId;
  };

  window.clearInterval = function (intervalId) {
    originalClearInterval(intervalId);
    intervals.delete(intervalId);
  };

  window.clearAllInterval = function () {
    intervals.forEach(originalClearInterval);
    intervals.clear();
  };
})();
```

### **Testing**

```javascript
setInterval(() => {
  console.log("Interval 1");
}, 1000);

setInterval(() => {
  console.log("Interval 2");
}, 2000);

setTimeout(() => {
  clearAllInterval();
  console.log("All intervals cleared");
}, 5000);
```

Expected behavior:

- Interval 1 executes repeatedly until cancellation.
- Interval 2 executes repeatedly until cancellation.
- After five seconds, both intervals are cleared.

**Important difference:** Unlike one-shot timeouts, intervals do not automatically complete. They remain active until explicitly cleared.

## **9. How would you support timers created with&#x20;**`window.setTimeout.call(...)`**?**

This is a more advanced question about JavaScript's `this` binding and function invocation.

Consider:

```javascript
window.setTimeout.call(
  window,
  () => console.log("Hello"),
  1000
);
```

When overriding `setTimeout`, we should preserve the invocation context where possible.

A robust wrapper can use `Reflect.apply()`:

```javascript
(function () {
  const originalSetTimeout = window.setTimeout;
  const originalClearTimeout = window.clearTimeout;

  const timers = new Set();

  window.setTimeout = function (callback, delay, ...args) {
    const context = this;

    let timerId;

    const wrappedCallback = function (...callbackArgs) {
      timers.delete(timerId);

      return callback.apply(this, callbackArgs);
    };

    timerId = Reflect.apply(
      originalSetTimeout,
      context,
      [wrappedCallback, delay, ...args]
    );

    timers.add(timerId);

    return timerId;
  };

  window.clearTimeout = function (timerId) {
    Reflect.apply(originalClearTimeout, this, [timerId]);
    timers.delete(timerId);
  };

  window.clearAllTimeout = function () {
    timers.forEach(originalClearTimeout);
    timers.clear();
  };
})();
```

### **What does Reflect.apply() do?**

It calls a function with a specified `this` value and arguments.

```javascript
function greet(message) {
  console.log(`${message}, ${this.name}`);
}

const user = { name: "Sudhir" };

Reflect.apply(greet, user, ["Hello"]);

// Hello, Sudhir
```

In our timer wrapper:

```javascript
Reflect.apply(
  originalSetTimeout,
  context,
  [wrappedCallback, delay, ...args]
);
```

We preserve the receiver used when the replacement function was invoked.

**Important qualification:** In browsers, the native `window.setTimeout` does not generally require a particular receiver, but preserving the invocation context is useful when building wrappers and helps retain native invocation semantics.

## **10. Why is overriding global&#x20;**`setTimeout`**&#x20;potentially dangerous in a large React application?**

This is an important senior-level question.

Overriding a global browser API changes its behavior for the entire application, not just the component that needs timer management.

### **Problem 1: It affects unrelated components**

Imagine:

- Component A creates a notification timer.
- Component B creates an animation timer.
- Component C creates an authentication timeout.

If one component calls global `clearAllTimeout()`, it may cancel timers belonging to all three components.

### **Problem 2: Third-party libraries may be affected**

Libraries such as animation tools, UI components, and testing utilities may depend on native timer behavior.

A global override can introduce unexpected bugs.

### **Problem 3: Timer tracking can become inconsistent**

If another library saved the original `setTimeout` before our override, its timers will not be tracked.

Similarly, code that replaces the override later may bypass our tracking logic.

### **Problem 4: Memory management**

If completed or cancelled timers are not removed from the collection, the collection grows unnecessarily.

### **Problem 5: Testing becomes harder**

Global modifications can leak between tests and create unexpected behavior.

### **Recommended React approach**

Manage timers locally within the component that creates them.

```javascript
import { useEffect } from "react";

function SearchNotification() {
  useEffect(() => {
    const timers = new Set();

    function schedule(callback, delay) {
      let timerId;

      timerId = setTimeout(() => {
        timers.delete(timerId);
        callback();
      }, delay);

      timers.add(timerId);

      return timerId;
    }

    schedule(() => {
      console.log("First notification");
    }, 2000);

    schedule(() => {
      console.log("Second notification");
    }, 4000);

    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, []);

  return <div>Search notification</div>;
}

export default SearchNotification;
```

### **Why is this better?**

- Each component owns its timers.
- Unmounting a component clears only its timers.
- Other components remain unaffected.
- No global browser APIs are modified.
- React Strict Mode's extra development effect cycle is handled by proper cleanup.

## **11. Quick revision – all 10 answers**

| Question                   | Key concept                          |
| -------------------------- | ------------------------------------ |
| 1. Save original function  | Avoid recursion                      |
| 2. Set vs Array            | Unique IDs and efficient management  |
| 3. Closures                | Private state and encapsulation      |
| 4. Remove completed timers | Callback wrapper                     |
| 5. Multiple clear calls    | Idempotency                          |
| 6. Stop running callback   | Event loop and call stack            |
| 7. Timeout vs Interval     | One-time vs repeated execution       |
| 8. Clear all intervals     | Track interval IDs                   |
| 9. `.call()` support       | `this` binding and `Reflect.apply()` |
| 10. Global override risks  | Side effects and shared global state |

## **12. Additional senior-level challenge**

**Scenario:** You are developing a React dashboard with multiple widgets. Each widget creates several timeouts and intervals. When a widget unmounts, all its timers must be cleared without affecting other widgets.

How would you design a reusable custom hook called `useTimerManager()` that supports:

- `setTimeout()`
- `setInterval()`
- `clearTimeout()`
- `clearInterval()`
- `clearAll()`
- Automatic cleanup on component unmount?

This is a good senior React interview exercise because it combines closures, custom hooks, resource ownership, cleanup, and timer lifecycle management.
