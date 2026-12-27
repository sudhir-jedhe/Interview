***cancleTimeout.md***

```js
function mySetTimeout(callback, delay) {
  const timerId = setTimeout(callback, delay);

  function cancel() {
    clearTimeout(timerId);
  }

  return cancel;
}

```

// This function takes two arguments: the callback function to be executed after
// the delay, and the delay in milliseconds. It returns a function that can be
// used to cancel the pending callback. To use the function, simply call it with
// the callback function and the delay. The function will return a function that
// can be used to cancel the pending callback. For example, the following code
// will execute the callback function after 1000 milliseconds, but the callback
// can be canceled at any time by calling the cancel function:

```js
const cancel = mySetTimeout(() => {
  console.log("This will be executed after 1000 milliseconds.");
}, 1000);

// Cancel the callback after 500 milliseconds.
cancel();
```

// The cancel function can be called at any time before the callback function is
// executed. If the callback function has already been executed, the cancel
// function will have no effect.

Your implementation of `mySetTimeout` is correct. It allows setting a timeout that can be canceled before it executes, which is similar to how `setTimeout` works in JavaScript, but with an added cancel feature. Here’s a more detailed explanation and a few improvements to clarify the behavior:

### Explanation of `mySetTimeout`

1. **Set Timeout**:
   - You use `setTimeout` to schedule the callback function to execute after a specified delay.
   - `setTimeout` returns a `timerId` which uniquely identifies the timeout.

2. **Cancel Function**:
   - The function `cancel()` is returned and, when called, clears the timeout using `clearTimeout(timerId)`.
   - If `cancel()` is invoked before the timeout expires, it prevents the callback from being executed.
   - If the timeout has already expired (i.e., the callback has been executed), calling `cancel()` will have no effect.

### Example Usage

```javascript
// Set the timeout to run after 1000ms (1 second)
const cancel = mySetTimeout(() => {
  console.log("This will be executed after 1000 milliseconds.");
}, 1000);

// Cancel the callback before it executes, at 500ms
setTimeout(() => {
  cancel();  // Canceling the timeout
  console.log("The callback was canceled.");
}, 500);
```

In this example:

1. The first `setTimeout` schedules the callback to log a message after 1000 milliseconds.
2. The second `setTimeout` is used to cancel the scheduled callback after 500 milliseconds, before it has a chance to execute.

### Points to Note

- **Cancellation**: If the callback is canceled before it executes, it won't log anything.
- **No Effect After Execution**: If the callback has already been executed, calling `cancel()` will have no effect.
- **Handling Delayed Execution**: The cancel function works as expected, even if there is a delay before cancellation.

### Edge Case

You may want to handle edge cases where the timeout is already triggered. However, in this implementation, the cancel function is harmless after the timeout executes, which is the expected behavior.

#### Enhanced Example

```javascript
const cancel = mySetTimeout(() => {
  console.log("This will run after 2000ms.");
}, 2000);

// Cancel the timeout before it runs
setTimeout(() => {
  cancel();
  console.log("The timeout was canceled before execution.");
}, 1000);

// After 2000ms, if the cancel function wasn't called, the message will be logged.
```

If you run this code, you will see:

- After 1000ms, the cancellation message will appear (`"The timeout was canceled before execution."`).
- The original callback that was supposed to execute after 2000ms won't be executed because it was canceled at 1000ms.

### Conclusion

Your `mySetTimeout` function works well for the purpose of scheduling a callback with a timeout that can be canceled before execution. This feature is useful for situations where you want to ensure that certain operations (like UI updates, network requests, etc.) don't occur if they are no longer needed.

***********************

# `cancelTimeout.md`**&#x20;– Implement a Custom&#x20;**`setTimeout()`**&#x20;with Cancellation**

Your implementation is correct. It schedules a callback for one-time execution after a specified delay and returns a cancellation function.

This problem tests:

1. Closures
2. Higher-order functions
3. Timer APIs
4. Function cancellation
5. Event loop and asynchronous execution

## **1. Basic implementation**

```javascript
function mySetTimeout(callback, delay) {
  const timerId = setTimeout(callback, delay);

  function cancel() {
    clearTimeout(timerId);
  }

  return cancel;
}
```

### **Example**

```javascript
const cancel = mySetTimeout(() => {
  console.log("Hello, world!");
}, 1000);

setTimeout(() => {
  cancel();
  console.log("Timeout cancelled");
}, 500);
```

Output:

```plaintext
Timeout cancelled
```

The original callback does not execute because the timeout is cancelled before its scheduled execution.

## **2. How does closure work here?**

The most important concept is closure.

```javascript
function mySetTimeout(callback, delay) {
  const timerId = setTimeout(callback, delay);

  return function cancel() {
    clearTimeout(timerId);
  };
}
```

Step-by-step:

1. `mySetTimeout()` creates a timer.
2. `setTimeout()` returns a timer ID.
3. The returned `cancel()` function retains access to `timerId`.
4. Even after `mySetTimeout()` finishes, `cancel()` can access that ID.
5. Calling `cancel()` clears the scheduled timeout.

**Execution flow**

**mySetTimeout(callback, 1000)**

**Create timerId**

setTimeout(callback, 1000)

**Return cancel function**

Closure remembers timerId

**cancel()**

clearTimeout(timerId)

## **3. Improved implementation**

We can add callback validation and track whether the timeout has already been cancelled or executed.

```javascript
function mySetTimeout(callback, delay) {
  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  if (typeof delay !== "number" || !Number.isFinite(delay) || delay < 0) {
    throw new TypeError("Delay must be a non-negative finite number");
  }

  let completed = false;

  const timerId = setTimeout(() => {
    if (completed) return;

    completed = true;
    callback();
  }, delay);

  return function cancel() {
    if (completed) return false;

    completed = true;
    clearTimeout(timerId);

    return true;
  };
}
```

Example:

```javascript
const cancel = mySetTimeout(() => {
  console.log("Executed");
}, 2000);

console.log(cancel()); // true
console.log(cancel()); // false
```

The `completed` flag ensures the cancellation function reports whether it actually cancelled a pending callback.

## **4. Important: What happens if cancellation is called after execution?**

```javascript
const cancel = mySetTimeout(() => {
  console.log("Executed");
}, 1000);

setTimeout(() => {
  cancel();
}, 2000);
```

Output:

```plaintext
Executed
```

The callback has already executed. Calling `clearTimeout()` afterward cannot undo it.

**Interview takeaway:** `clearTimeout()` prevents a pending callback from executing; it cannot interrupt a callback that has already started or undo its side effects.

## **5. Difference between&#x20;**`setTimeout()`**&#x20;and&#x20;**`setInterval()`

| Feature              | setTimeout        | setInterval        |
| -------------------- | ----------------- | ------------------ |
| Execution            | Once              | Repeatedly         |
| Timer ID             | Yes               | Yes                |
| Cancellation         | clearTimeout      | clearInterval      |
| Common use           | Delayed execution | Repeated execution |
| Recursive scheduling | Possible          | Not required       |

Example:

```javascript
// One-time execution
const timeoutId = setTimeout(() => {
  console.log("Once");
}, 1000);

// Repeated execution
const intervalId = setInterval(() => {
  console.log("Repeated");
}, 1000);

clearTimeout(timeoutId);
clearInterval(intervalId);
```

## **6. Real-world React scenario: Cancel delayed search**

Imagine a search input where the user types something, but you only want to execute the search after the user stops typing for one second.

This is called **debouncing**.

```javascript
import { useEffect, useState } from "react";

function SearchBox() {
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!search.trim()) return;

    const timerId = setTimeout(() => {
      console.log("Search API:", search);
    }, 1000);

    return () => {
      clearTimeout(timerId);
    };
  }, [search]);

  return (
    <input
      value={search}
      onChange={event => setSearch(event.target.value)}
      placeholder="Search products..."
    />
  );
}

export default SearchBox;
```

### **How does it work?**

1. User types `R`.
2. A timeout is scheduled.
3. User types `Re` before one second.
4. React runs the previous effect's cleanup.
5. The previous timeout is cancelled.
6. A new timeout is scheduled.
7. If the user stops typing, the search executes after one second.

**Senior interview point:** This is a practical use of `clearTimeout()` in React. The effect cleanup prevents outdated scheduled searches from executing.

Note that this example cancels the delayed execution, not an API request that has already started. For that, use `AbortController`.

## **7. Senior JavaScript interview questions**

1. How does closure help implement `mySetTimeout()`?
2. What does `setTimeout()` return?
3. What happens if `clearTimeout()` is called multiple times?
4. Can we cancel a callback after it has started executing?
5. What happens if the delay is zero?
6. What is the difference between `clearTimeout()` and `clearInterval()`?
7. How would you implement debounce using `setTimeout()`?
8. How would you cancel an API request that has already started?
9. How would you implement a resettable timeout?
10. What is the difference between cancelling a timeout and cancelling a Promise?

## **8. Interview practice quiz**

**Test your understanding**

5/5 answered

**1. What does setTimeout() return?**

Promise

Timer ID

Callback result

Incorrect — It returns a timer identifier that can be passed to clearTimeout().

**2. Why does cancel() access timerId after mySetTimeout() returns?**

Closure

Hoisting

Event bubbling

Correct — The returned function retains access to the outer lexical environment.

**3. Can clearTimeout() stop a callback that is already executing?**

Yes

No

Only in React

Incorrect — It cancels pending execution, not currently executing JavaScript.

**4. What happens when clearTimeout() is called multiple times?**

It throws an error

It restarts the timer

It is harmless

Correct — Clearing an already-cleared timer has no additional effect.

**5. Which React pattern commonly uses setTimeout() and clearTimeout()?**

Debouncing

Event delegation

Memoization

Correct — Debouncing resets a timeout whenever a new input event occurs.

# **3/5 correct**

Try again

**Senior interview takeaway:** `mySetTimeout()` is a higher-order function that uses closure to retain a timer ID and return a cancellation function. Its most important real-world applications include debouncing, delayed UI actions, cleanup in React effects, and preventing outdated scheduled operations.

# `mySetTimeout()`**&#x20;– Interview Questions and Answers**

### **1. How does closure help implement&#x20;**`mySetTimeout()`**?**

A closure allows the returned `cancel()` function to access the `timerId` created inside `mySetTimeout()`, even after the outer function has finished executing.

```javascript
function mySetTimeout(callback, delay) {
  const timerId = setTimeout(callback, delay);

  return function cancel() {
    clearTimeout(timerId);
  };
}

const cancel = mySetTimeout(() => {
  console.log("Hello!");
}, 3000);

// Cancel after 1 second
setTimeout(cancel, 1000);
```

**Interview point:** The closure preserves access to `timerId` without exposing it globally.

### **2. What does&#x20;**`setTimeout()`**&#x20;return?**

It returns a timer ID (timer handle).

- In browsers, it is a numeric ID.
- In Node.js, it returns a `Timeout` object.

You pass this handle to `clearTimeout()` to cancel the scheduled callback.

```javascript
const timerId = setTimeout(() => {
  console.log("Executed");
}, 2000);

console.log(timerId);
```

### **3. What happens if&#x20;**`clearTimeout()`**&#x20;is called multiple times?**

Nothing harmful happens. Calling `clearTimeout()` repeatedly with the same timer ID is safe.

```javascript
const timerId = setTimeout(() => {
  console.log("Hello");
}, 3000);

clearTimeout(timerId);
clearTimeout(timerId);
clearTimeout(timerId);
```

The callback remains cancelled. Repeated calls do not throw an error.

### **4. Can we cancel a callback after it has started executing?**

No. `clearTimeout()` can cancel a pending callback, but it cannot interrupt JavaScript code that has already started executing.

```javascript
const timerId = setTimeout(() => {
  console.log("Started");

  // clearTimeout cannot interrupt this synchronous code
  for (let i = 0; i < 1000000; i++) {
    // Some work
  }

  console.log("Completed");
}, 1000);

clearTimeout(timerId);
```

If the callback has already started, cancellation is too late.

**Senior interview point:** For long-running work, implement cooperative cancellation using an `AbortController`, cancellation flag, or another mechanism appropriate to the operation.

### **5. What happens if the delay is zero?**

`setTimeout(callback, 0)` does not execute the callback immediately.

It schedules the callback to run in a future task, after the current synchronous JavaScript execution completes.

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");
```

Output:

```plaintext
A
C
B
```

**Important:** Zero delay means the earliest eligible scheduling opportunity, not immediate execution. Actual execution can be delayed by other tasks and browser scheduling rules.

### **6. What is the difference between&#x20;**`clearTimeout()`**&#x20;and&#x20;**`clearInterval()`**?**

| Feature      | clearTimeout()            | clearInterval()            |
| ------------ | ------------------------- | -------------------------- |
| Purpose      | Cancels scheduled timeout | Cancels scheduled interval |
| Used with    | setTimeout()              | setInterval()              |
| Execution    | One-time callback         | Repeated callback          |
| Cancellation | Stops pending execution   | Stops future repetitions   |

Example:

```javascript
const timeoutId = setTimeout(() => {
  console.log("One time");
}, 2000);

clearTimeout(timeoutId);

const intervalId = setInterval(() => {
  console.log("Repeated");
}, 1000);

clearInterval(intervalId);
```

Technically, browser timer IDs are shared between timeout and interval timers, so either clearing function can cancel either kind of timer. However, use the matching function for readability.

### **7. How would you implement debounce using&#x20;**`setTimeout()`**?**

Debounce ensures a function executes only after a specified period has passed without another call.

**Real-world scenario:** A user types into a search box. Instead of calling the search API for every keystroke, wait until the user stops typing.

```javascript
function debounce(callback, delay) {
  let timerId;

  return function (...args) {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

const searchProducts = debounce((value) => {
  console.log("API call:", value);
}, 500);

searchProducts("R");
searchProducts("Re");
searchProducts("Rea");
searchProducts("React");
```

Only the final call executes after 500 ms of inactivity.

**How it works:**

1. First call schedules a timeout.
2. Another call clears the previous timeout.
3. A new timeout is scheduled.
4. When calls stop, the final callback executes.

### **8. How would you cancel an API request that has already started?**

Use `AbortController` with `fetch()`.

```javascript
const controller = new AbortController();

fetch("/api/products", {
  signal: controller.signal
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => {
    if (error.name === "AbortError") {
      console.log("Request cancelled");
    } else {
      console.error(error);
    }
  });

// Cancel the request
controller.abort();
```

**React real-world example:**

```javascript
import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch("/api/products", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, []);

  return <div>{products.length} products</div>;
}
```

When the component unmounts, the cleanup function aborts the request.

**Interview point:** Aborting a request does not guarantee that the server has stopped processing it. It cancels the client-side operation where supported.

### **9. How would you implement a resettable timeout?**

A resettable timeout cancels the previous scheduled callback and starts the delay again.

**Real-world scenario:** Automatically log out a user after 30 seconds of inactivity, but reset the timer whenever the user interacts with the application.

```javascript
function createResettableTimeout(callback, delay) {
  let timerId;

  function start() {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      callback();
    }, delay);
  }

  function cancel() {
    clearTimeout(timerId);
  }

  return {
    start,
    cancel
  };
}

const timeout = createResettableTimeout(() => {
  console.log("Session expired");
}, 30000);

timeout.start();

// User activity: reset the timer
timeout.start();

// Cancel the timeout
timeout.cancel();
```

**Key difference:**

- `cancel()` stops the pending timeout.
- `start()` schedules a new timeout, replacing the previous one.

### **10. What is the difference between cancelling a timeout and cancelling a Promise?**

| Feature                | Cancelling timeout               | Cancelling Promise                                 |
| ---------------------- | -------------------------------- | -------------------------------------------------- |
| Native support         | `clearTimeout()`                 | No general built-in cancellation                   |
| Purpose                | Stops pending scheduled callback | Stops or abandons underlying asynchronous work     |
| Mechanism              | Timer ID                         | Usually `AbortController` or custom cancellation   |
| After execution starts | Cannot interrupt callback        | Depends on whether operation supports cancellation |

Example of a Promise with a timeout:

```javascript
const promise = new Promise(resolve => {
  setTimeout(() => {
    resolve("Completed");
  }, 3000);
});
```

Calling `clearTimeout()` requires access to the timer ID. It prevents the callback from running, but it does not automatically reject or cancel the Promise.

A cancellable Promise-based operation can be built using `AbortController`:

```javascript
async function fetchProducts(signal) {
  const response = await fetch("/api/products", { signal });
  return response.json();
}

const controller = new AbortController();

const promise = fetchProducts(controller.signal);

controller.abort();

promise.catch(error => {
  console.log(error.name); // AbortError
});
```

**Important distinction:** A Promise represents the eventual outcome of an operation. It does not itself provide a standard cancellation method. Cancellation must be supported by the underlying operation.

## **Senior React/JavaScript interview takeaways**

Remember these five concepts:

1. **Closure:** Preserves access to timer IDs and private state.
2. **Event loop:** `setTimeout(callback, 0)` is asynchronous.
3. **Debounce:** Executes after inactivity.
4. **AbortController:** Cancels supported asynchronous operations such as fetch.
5. **React cleanup:** Prevents outdated timers and requests from continuing unnecessarily.

## **Quick practice challenge**

Try implementing these without looking at the solutions:

1. Implement `debounce()` with a `cancel()` method.
2. Implement `throttle()` using `setTimeout()`.
3. Implement `mySetTimeout()` using only `setInterval()`.
4. Implement a resettable timeout that supports `start()`, `reset()`, and `cancel()`.
5. Implement a React search component that debounces input and aborts the previous API request.

These are useful follow-up coding exercises for a senior JavaScript/React interview.

# **5 JavaScript and React Coding Challenges – Solutions**

These are useful senior-level interview exercises covering closures, timers, event loops, asynchronous operations, and React cleanup.

## **1. Implement&#x20;**`debounce()`**&#x20;with a&#x20;**`cancel()`**&#x20;method**

**Requirement:** Execute the callback only after the user stops triggering the function for a specified delay. Also allow cancellation of the pending callback.

**Solution:**

```javascript
function debounce(callback, delay) {
  let timerId = null;

  function debounced(...args) {
    clearTimeout(timerId);

    const context = this;

    timerId = setTimeout(() => {
      timerId = null;
      callback.apply(context, args);
    }, delay);
  }

  debounced.cancel = function () {
    clearTimeout(timerId);
    timerId = null;
  };

  return debounced;
}

// Usage
const search = debounce((value) => {
  console.log("Searching:", value);
}, 500);

search("R");
search("Re");
search("React");

// Cancel pending execution
search.cancel();
```

**How it works:**

1. First call schedules a timeout.
2. Every subsequent call clears the previous timeout.
3. A new timeout is scheduled.
4. If no new call occurs within 500 ms, the callback executes.
5. Calling `.cancel()` prevents the pending callback from executing.

**Output:** No output in this example because `.cancel()` is called before the timeout executes.

**Interview follow-up:** How would you implement `flush()`?

`flush()` immediately executes the pending callback rather than waiting for the remaining delay. To implement it, retain the latest arguments and `this` context, clear the timer, and invoke the callback.

## **2. Implement&#x20;**`throttle()`**&#x20;using&#x20;**`setTimeout()`

**Requirement:** Execute a callback at most once during a specified time interval.

**Real-world scenario:** A user continuously scrolls a page. We don't want to execute an expensive scroll handler for every scroll event.

**Solution:**

```javascript
function throttle(callback, delay) {
  let timerId = null;

  return function (...args) {
    if (timerId !== null) return;

    const context = this;

    timerId = setTimeout(() => {
      timerId = null;
      callback.apply(context, args);
    }, delay);
  };
}

// Usage
const handleScroll = throttle(() => {
  console.log("Scroll event executed");
}, 1000);

window.addEventListener("scroll", handleScroll);
```

**How it works:**

1. First invocation schedules a timeout.
2. Further invocations during the delay are ignored.
3. When the timeout executes, the callback runs.
4. The timer ID is reset to `null`.
5. The next invocation can schedule another execution.

**Important:** This is a trailing throttle: the callback executes after the delay, not immediately on the first call.

### **Debounce vs throttle**

| Feature         | Debounce           | Throttle                   |
| --------------- | ------------------ | -------------------------- |
| Execution       | After inactivity   | At controlled intervals    |
| Repeated calls  | Reset timer        | Ignore while timer pending |
| Search input    | Ideal              | Usually not ideal          |
| Scroll handling | Sometimes useful   | Ideal                      |
| API calls       | After typing stops | Periodic updates           |

## **3. Implement&#x20;**`mySetTimeout()`**&#x20;using only&#x20;**`setInterval()`

**Requirement:** Implement timeout-like behavior using `setInterval()` and return a cancellation function.

We need to make sure the callback executes only once.

**Solution:**

```javascript
function mySetTimeout(callback, delay) {
  const startTime = Date.now();

  const intervalId = setInterval(() => {
    const elapsedTime = Date.now() - startTime;

    if (elapsedTime >= delay) {
      clearInterval(intervalId);
      callback();
    }
  }, 10);

  return function cancel() {
    clearInterval(intervalId);
  };
}

// Usage
const cancel = mySetTimeout(() => {
  console.log("Executed after approximately 2 seconds");
}, 2000);

// Cancel if required
// cancel();
```

**How it works:**

1. Record the starting timestamp.
2. Start an interval that checks elapsed time every 10 ms.
3. When elapsed time reaches the requested delay, clear the interval.
4. Execute the callback once.
5. Return a function that can cancel the interval.

**Why use&#x20;**`Date.now()`**?**

Because interval execution is not guaranteed to happen at exact intervals. Checking elapsed time avoids assuming that ten interval callbacks always represent 100 ms.

**Senior interview point:**

This is an approximation, not an exact replacement for native `setTimeout()`. The callback may execute later than the requested delay because of event-loop scheduling. A zero-delay timeout also won't necessarily execute immediately.

## **4. Implement a resettable timeout with&#x20;**`start()`**,&#x20;**`reset()`**, and&#x20;**`cancel()`

**Requirement:** Create a reusable timeout utility.

- `start()` – Schedule the callback.
- `reset()` – Cancel the previous timer and restart the delay.
- `cancel()` – Cancel the pending timer.

**Solution:**

```javascript
function createResettableTimeout(callback, delay) {
  let timerId = null;

  function start() {
    if (timerId !== null) return;

    timerId = setTimeout(() => {
      timerId = null;
      callback();
    }, delay);
  }

  function reset() {
    clearTimeout(timerId);
    timerId = null;
    start();
  }

  function cancel() {
    clearTimeout(timerId);
    timerId = null;
  }

  return {
    start,
    reset,
    cancel
  };
}

// Usage
const timeout = createResettableTimeout(() => {
  console.log("Session expired");
}, 5000);

timeout.start();

// Restart the five-second countdown
setTimeout(() => {
  timeout.reset();
}, 2000);

// Cancel the pending timeout
setTimeout(() => {
  timeout.cancel();
}, 4000);
```

**Expected behavior:**

- At the beginning, the timer starts.
- After two seconds, `reset()` restarts the five-second countdown.
- After another two seconds, `cancel()` stops it.
- The callback never executes.

**Important distinction:**

`start()` does not restart an already running timer in this implementation. `reset()` explicitly restarts it.

## **5. React search component with debounce and API cancellation**

Senior React interview scenario

**Real-world scenario:**

Imagine an e-commerce product search.

A user types:

```plaintext
R → Re → Rea → Reac → React
```

We need to:

1. Wait until the user stops typing.
2. Call the search API.
3. Cancel the previous request when a new search starts.
4. Avoid displaying outdated API results.
5. Clean up timers and requests when the component unmounts.

### **Complete implementation**

```javascript
import { useEffect, useState } from "react";

function ProductSearch() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const query = search.trim();

    if (!query) {
      setProducts([]);
      setLoading(false);
      setError("");
      return;
    }

    // Create controller for this API request
    const controller = new AbortController();

    // Debounce API call
    const timerId = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/products?search=${encodeURIComponent(query)}`,
          {
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 500);

    // Cleanup previous timer and request
    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [search]);

  return (
    <div>
      <h2>Product Search</h2>

      <input
        type="text"
        value={search}
        placeholder="Search products..."
        onChange={(event) => setSearch(event.target.value)}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {products.map((product) => (
        <div key={product.id}>
          {product.name}
        </div>
      ))}
    </div>
  );
}

export default ProductSearch;
```

### **Execution flow**

**User types a search query**

React updates search state

**useEffect executes**

Schedules a 500 ms timeout

**User types again?**

Cleanup clears the old timeout and aborts its request

**No new typing for 500 ms**

Search API request starts

**API response received**

Update products state and render results

### **Important senior-level concepts**

**1. Why use&#x20;**`AbortController`**?**

It allows the browser to abort supported requests, such as `fetch()`, when a new search begins or the component unmounts.

**2. Why use&#x20;**`clearTimeout()`**?**

It prevents unnecessary API calls when the user types another character before the debounce delay expires.

**3. Why use&#x20;**`useEffect`**&#x20;cleanup?**

React invokes cleanup before rerunning the effect and when the component unmounts. This prevents outdated timers and requests from continuing unnecessarily.

**4. Can API responses arrive out of order?**

Yes. If cancellation isn't supported by the API client or operation, an older request might finish after a newer one. In that case, use a request ID or generation counter to ensure only the latest request updates the UI.

**5. Does&#x20;**`AbortController`**&#x20;cancel server-side processing?**

Not necessarily. It aborts the client-side request where supported; the server may already have received and started processing it.

## **Interview revision: five implementations compared**

| Problem              | Core JavaScript concept     | Main use case        |
| -------------------- | --------------------------- | -------------------- |
| Debounce with cancel | Closure + clearTimeout      | Search input         |
| Throttle             | setTimeout + closure        | Scroll events        |
| Custom setTimeout    | setInterval + Date.now      | Timer implementation |
| Resettable timeout   | Timer lifecycle             | Session expiration   |
| React search         | useEffect + AbortController | API search           |

## **Additional senior-level challenges**

Try answering these without referring to the solutions:

1. How would you implement debounce with both `cancel()` and `flush()`?
2. How would you implement throttle with leading and trailing execution options?
3. Why can `setInterval()` cause overlapping API requests?
4. How would you prevent stale API responses from updating React state?
5. What happens to the timer and API request when React Strict Mode runs effect setup and cleanup again in development?

These five questions test whether you understand the underlying concepts rather than just memorizing timer implementations.

# **Senior JavaScript & React Interview Questions – Advanced Timer Concepts**

These five questions test closures, event-loop behavior, asynchronous execution, cancellation, and React lifecycle knowledge.

## **1. How would you implement debounce with both&#x20;**`cancel()`**&#x20;and&#x20;**`flush()`**?**

**Requirement:**

- `debounce()` – Execute callback after the user stops calling the function for a specified delay.
- `cancel()` – Cancel pending execution.
- `flush()` – Execute the pending callback immediately.

**Implementation:**

```javascript
function debounce(callback, delay) {
  let timerId = null;
  let lastArgs;
  let lastThis;

  function invoke() {
    const args = lastArgs;
    const context = lastThis;

    timerId = null;
    lastArgs = undefined;
    lastThis = undefined;

    return callback.apply(context, args);
  }

  function debounced(...args) {
    clearTimeout(timerId);

    lastArgs = args;
    lastThis = this;

    timerId = setTimeout(invoke, delay);
  }

  debounced.cancel = function () {
    clearTimeout(timerId);

    timerId = null;
    lastArgs = undefined;
    lastThis = undefined;
  };

  debounced.flush = function () {
    if (timerId === null) return undefined;

    clearTimeout(timerId);
    return invoke();
  };

  return debounced;
}

// Usage
const search = debounce((value) => {
  console.log("Searching:", value);
}, 2000);

search("React");
search("React Hooks");

// Execute immediately instead of waiting
search.flush();

// Cancel pending execution
search.cancel();
```

**How it works:**

| Method                  | Behavior                              |
| ----------------------- | ------------------------------------- |
| `search("React")`       | Schedules callback                    |
| `search("React Hooks")` | Replaces previous timer               |
| `search.cancel()`       | Clears pending execution              |
| `search.flush()`        | Executes pending callback immediately |

**Important interview point:** We store the latest arguments and `this` context because debounce should execute using the most recent invocation.

## **2. How would you implement throttle with leading and trailing execution options?**

**Requirement:**

- Leading: Execute immediately on the first call.
- Trailing: Execute once more with the latest arguments after the interval if additional calls occurred.

**Real-world scenario:** A user scrolls continuously. We want an immediate response and periodic updates, including the latest scroll position at the end of each interval.

**Implementation:**

```javascript
function throttle(
  callback,
  delay,
  { leading = true, trailing = true } = {}
) {
  let timerId = null;
  let lastArgs;
  let lastThis;
  let lastCallTime = 0;

  function invoke() {
    const args = lastArgs;
    const context = lastThis;

    lastArgs = undefined;
    lastThis = undefined;

    lastCallTime = Date.now();

    callback.apply(context, args);
  }

  function throttled(...args) {
    const now = Date.now();

    if (!lastCallTime && !leading) {
      lastCallTime = now;
    }

    const remaining = delay - (now - lastCallTime);

    lastArgs = args;
    lastThis = this;

    if (remaining <= 0) {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }

      invoke();
    } else if (trailing && timerId === null) {
      timerId = setTimeout(() => {
        timerId = null;

        if (lastArgs) {
          invoke();
        } else {
          lastCallTime = 0;
        }
      }, remaining);
    }
  }

  throttled.cancel = function () {
    clearTimeout(timerId);

    timerId = null;
    lastCallTime = 0;
    lastArgs = undefined;
    lastThis = undefined;
  };

  return throttled;
}
```

**Usage:**

```javascript
const handleScroll = throttle(
  (position) => {
    console.log("Scroll position:", position);
  },
  1000,
  {
    leading: true,
    trailing: true
  }
);

window.addEventListener("scroll", () => {
  handleScroll(window.scrollY);
});
```

### **Understanding the options**

| Leading | Trailing | Behavior                                                                               |
| ------- | -------- | -------------------------------------------------------------------------------------- |
| `true`  | `true`   | Execute immediately and once at the end of the interval if there were additional calls |
| `true`  | `false`  | Execute immediately, ignore calls during the interval                                  |
| `false` | `true`   | Execute after the interval, using the latest arguments                                 |
| `false` | `false`  | Never execute                                                                          |

**Note:** This implementation uses a timestamp and a timer. In a production utility, carefully test boundary timing, timer delays, and clock changes. For elapsed-time calculations, `performance.now()` is preferable to `Date.now()` because it is monotonic.

## **3. Why can&#x20;**`setInterval()`**&#x20;cause overlapping API requests?**

Because `setInterval()` does not wait for an asynchronous callback's Promise to finish before scheduling the next callback.

Consider this example:

```javascript
setInterval(async () => {
  const response = await fetch("/api/products");
  const data = await response.json();

  console.log(data);
}, 2000);
```

Suppose the API takes 5 seconds to respond.

**Example execution timeline**

Illustrative timing, with a 2-second interval and 5-second API duration.

0s

Request 1 starts

2s

Request 2 starts

4s

Request 3 starts

5s

Request 1 completes

6s

Request 4 starts

7s

Request 2 completes

Multiple API requests can remain in progress simultaneously.

### **Problems caused**

1. Increased server load.
2. Duplicate API requests.
3. Responses can arrive out of order.
4. Older data might overwrite newer data.
5. Increased memory and network usage.

### **Solution: Recursive&#x20;**`setTimeout()`**&#x20;with&#x20;**`async/await`

Schedule the next request only after the previous request completes.

```javascript
async function pollProducts() {
  let timerId;
  let stopped = false;

  async function execute() {
    if (stopped) return;

    try {
      const response = await fetch("/api/products");

      if (!response.ok) {
        throw new Error("API failed");
      }

      const data = await response.json();

      console.log(data);
    } catch (error) {
      console.error(error);
    } finally {
      if (!stopped) {
        timerId = setTimeout(execute, 2000);
      }
    }
  }

  execute();

  return function stop() {
    stopped = true;
    clearTimeout(timerId);
  };
}
```

**Difference:**

- `setInterval()` schedules based on a fixed interval, regardless of whether the previous async operation has completed.
- Recursive `setTimeout()` schedules the next execution after the current operation finishes.

For production polling, also consider `AbortController` to cancel an in-flight request.

## **4. How would you prevent stale API responses from updating React state?**

**Real-world scenario:**

A user searches for:

```plaintext
React → Angular → Vue
```

The Vue request finishes first, but the React request finishes last.

Without protection, the old React response might overwrite the latest Vue results.

There are two common solutions.

### **Approach A: AbortController**

```javascript
import { useEffect, useState } from "react";

function SearchProducts({ search }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch(
          `/api/products?search=${encodeURIComponent(search)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();

        setProducts(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, [search]);

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

**How it works:**

1. Search changes.
2. React runs the previous effect's cleanup.
3. Previous request is aborted.
4. New effect starts a new request.
5. Only the current request should update the results.

### **Approach B: Request ID / Latest request wins**

Useful when cancellation isn't supported by the API client or operation.

```javascript
import { useEffect, useRef, useState } from "react";

function SearchProducts({ search }) {
  const [products, setProducts] = useState([]);
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequestId = ++requestId.current;

    async function fetchProducts() {
      try {
        const response = await fetch(
          `/api/products?search=${encodeURIComponent(search)}`
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();

        if (currentRequestId === requestId.current) {
          setProducts(data);
        }
      } catch (error) {
        if (currentRequestId === requestId.current) {
          console.error(error);
        }
      }
    }

    fetchProducts();
  }, [search]);

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

**How it works:**

Every request gets a unique ID. Before updating state, we check whether that ID matches the latest request ID.

Senior interview recommendation

Use `AbortController` when possible to avoid unnecessary work. Use a request ID or equivalent latest-request guard to protect state from stale results, particularly when cancellation is unavailable or not guaranteed.

## **5. What happens when React Strict Mode runs effect setup and cleanup again in development?**

React Strict Mode helps identify unsafe side effects and missing cleanup.

In development, React performs an extra effect setup and cleanup cycle when mounting a component.

Consider:

```javascript
import { useEffect } from "react";

function Products() {
  useEffect(() => {
    console.log("Effect setup");

    const timerId = setTimeout(() => {
      console.log("Timer executed");
    }, 3000);

    const controller = new AbortController();

    fetch("/api/products", {
      signal: controller.signal
    }).catch(error => {
      if (error.name === "AbortError") {
        console.log("Request aborted");
      }
    });

    return () => {
      console.log("Effect cleanup");

      clearTimeout(timerId);
      controller.abort();
    };
  }, []);

  return <h2>Products</h2>;
}
```

### **Development execution sequence**

1. **First effect setup**

   Timer 1 starts. API request 1 starts.
2. **Cleanup executes**

   Timer 1 is cleared. API request 1 is aborted.
3. **Second effect setup**

   Timer 2 starts. API request 2 starts.
4. **Normal execution**

   Timer 2 and API request 2 can complete normally.
5. **Component unmounts**

   Final cleanup clears Timer 2 and aborts any pending request 2.

### **Important interview points**

**1. Will two API requests be initiated in development?**

Yes, the effect setup can initiate two requests. The first is aborted during the extra cleanup cycle, and the second is the active request.

**2. Will the timer execute twice?**

No, provided cleanup correctly clears the first timer. Only the second scheduled timer remains active.

**3. Does Strict Mode do this in production?**

No. This extra development-only effect cycle is a Strict Mode behavior, not the normal production mount behavior.

**4. Should we use a&#x20;**`useRef`**&#x20;flag to prevent the second execution?**

Usually, no.

Avoid this pattern:

```javascript
const hasRun = useRef(false);

useEffect(() => {
  if (hasRun.current) return;

  hasRun.current = true;

  // API request
}, []);
```

It hides the missing-cleanup problem rather than fixing it. It can also prevent legitimate effect execution when the component lifecycle changes.

**5. What is the correct approach?**

Write effects so that setup and cleanup can safely repeat:

- Clear timers.
- Abort supported requests.
- Remove event listeners.
- Unsubscribe from external subscriptions.
- Avoid uncontrolled side effects during rendering.

## **Final interview revision**

| Question                    | Main concept     | What to remember                |
| --------------------------- | ---------------- | ------------------------------- |
| Debounce cancel + flush     | Closure          | Retain latest arguments         |
| Throttle leading + trailing | Timer scheduling | Immediate and delayed execution |
| setInterval overlap         | Async execution  | Interval doesn't await Promises |
| Stale API response          | Race conditions  | Abort or latest request ID      |
| Strict Mode                 | Effect lifecycle | Setup → cleanup → setup         |

## **Test your understanding**

**Senior JavaScript quiz**

5/5 answered

**1. A user types 5 characters within 300 ms. Debounce delay is 500 ms. How many API calls should execute?**

5

1

0

**Incorrect – 1**

Only the final scheduled callback executes after 500 ms of inactivity.

**2. An API takes 5 seconds, but setInterval runs every 2 seconds. What can happen?**

Requests execute sequentially

Requests can overlap

The interval automatically waits

**Correct**

setInterval does not wait for an async callback's Promise to settle.

**3. What is the purpose of a request ID in React?**

Cancel the browser timer

Ensure only the latest request updates state

Prevent component rendering

**Correct**

The request ID identifies whether a response belongs to the latest request.

**4. What happens to an effect's first timer during Strict Mode's extra cleanup?**

It executes twice

It is cleared

It moves to production

**Correct**

Cleanup calls clearTimeout, so the first pending timer is cancelled.

**5. Does AbortController guarantee that server-side processing stops?**

Yes, always

No

Only in React

**Correct**

It aborts the client-side operation where supported, but the server may already be processing the request.

Submit answers

# **4/5 correct**

Try again
