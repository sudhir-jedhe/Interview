***asyncParrallel.md***

The goal here is to implement the `parallel()` function, which will execute an array of asynchronous functions in parallel, and trigger a final callback once all of them are done (or if any function fails).

### Key Requirements

1. **Execute functions concurrently** (not sequentially).
2. **Return a new function** that takes a final callback.
3. **Handle errors**: If any of the functions fail, immediately call the final callback with the error.
4. **Return results**: If all functions succeed, call the final callback with the results in the same order as the functions were passed in.

Here's a detailed breakdown of how we can implement this:

### Approach

1. **Initialize a Result Array**: To store the results of the asynchronous functions.
2. **Track Errors**: If any async function results in an error, stop processing and return the error.
3. **Check Completion**: After each async function finishes, check if all functions are complete. If so, invoke the callback with the results.
4. **Ensure Order**: Since the functions run in parallel, we need to ensure that the results are passed back in the correct order, irrespective of the order of execution.

### Solution Code

```javascript
/**
 * @param {AsyncFunc[]} funcs - Array of asynchronous functions
 * @return {(callback: Callback) => void} - Returns a function that takes a final callback
 */
function parallel(funcs) {
  return function (callback, data) {
    let results = [];
    let errorOccurred = false;
    let completed = 0;

    // Iterate through all the async functions
    funcs.forEach((func, index) => {
      // Call each async function
      func(function (err, result) {
        if (errorOccurred) return; // If an error has occurred, ignore further executions

        if (err) {
          // If an error occurs, set the error flag and call the callback
          errorOccurred = true;
          callback(err, undefined);
          return;
        }

        // Store the result in the correct index
        results[index] = result;
        completed++;

        // If all functions have completed, call the final callback
        if (completed === funcs.length) {
          callback(undefined, results);
        }
      }, data); // Pass the data to the async function
    });
  };
}

// Example async functions
const async1 = (callback) => {
  setTimeout(() => {
    callback(undefined, 1);
  }, 100);
};

const async2 = (callback) => {
  setTimeout(() => {
    callback(undefined, 2);
  }, 50);
};

const async3 = (callback) => {
  setTimeout(() => {
    callback(undefined, 3);
  }, 200);
};

// Example of using the parallel function
const all = parallel([async1, async2, async3]);

// Call the final callback when all async functions are done
all((error, data) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Data:", data); // [1, 2, 3] (order should be preserved)
  }
});
```

### Explanation

1. **parallel(funcs)**: This function accepts an array of asynchronous functions (`funcs`) and returns a function that expects a final callback (`callback`) and some data (`data`).
   - **Error Handling**: The `errorOccurred` flag ensures that if any function fails (calls the callback with an error), we stop further execution and immediately invoke the final callback with the error.
   - **Results Collection**: We use the `results` array to store the results of each asynchronous function in the order they were passed.
   - **Completion Check**: After each async function completes, we increment the `completed` counter. Once it equals the length of the `funcs` array, we call the final callback with the accumulated results.

2. **Example Async Functions**:
   - `async1`, `async2`, and `async3` are simulated asynchronous functions with varying delays using `setTimeout`.
   - These functions call the provided callback with some result once they finish executing.

3. **Using parallel**: We pass an array of the async functions (`async1`, `async2`, `async3`) to the `parallel()` function, which returns a new function (`all`).
   - When we call `all`, it triggers all async functions in parallel and waits for all of them to complete. Once they're done (or if any fail), the provided callback is called with either the results or the error.

### Example Output

```javascript
Data: [1, 2, 3]
```

- Even though the async functions are executed in parallel, the results are returned in the same order that they were passed to the `parallel()` function.
- The callback is triggered with the final array of results, `[1, 2, 3]`.

### Edge Case

If any async function encounters an error, the `callback` will be called immediately with the error, and no further results will be processed.

### Conclusion

This implementation ensures that the async functions are run in parallel, handles errors efficiently, and ensures the order of results is preserved. This is a straightforward implementation of `Promise.all` using the callback-based pattern.

**************************

# **JavaScript&#x20;**`parallel()`**&#x20;– Execute asynchronous functions concurrently**

Your implementation demonstrates how to execute multiple callback-based asynchronous functions concurrently, collect their results, and return them in the original order.

This is a common senior JavaScript interview question because it tests **callbacks, closures, concurrency, error handling, race conditions, and Promise.all concepts**.

Let's understand it step by step.

## **1. What problem are we solving?**

Suppose you have three asynchronous functions:

```javascript
const async1 = callback => {
  setTimeout(() => callback(null, 1), 100);
};

const async2 = callback => {
  setTimeout(() => callback(null, 2), 50);
};

const async3 = callback => {
  setTimeout(() => callback(null, 3), 200);
};
```

Each function takes time to complete.

Their completion order is:

1. `async2` completes after 50ms.
2. `async1` completes after 100ms.
3. `async3` completes after 200ms.

But we want the final result to be:

```javascript
[1, 2, 3]
```

Not:

```javascript
[2, 1, 3]
```

**Important:** Execution order and result order are different concepts.

- Execution: all functions start without waiting for the previous one.
- Result collection: each result is stored at its original function index.

## **2. Understanding the implementation**

Let's break down your code.

### **Step 1: Return a function**

```javascript
function parallel(funcs) {
  return function(callback, data) {
    // Implementation
  };
}
```

`parallel()` accepts an array of asynchronous functions.

It returns another function that accepts:

- `callback`: final callback to execute after completion.
- `data`: optional shared input passed to each asynchronous function.

Example:

```javascript
const all = parallel([async1, async2, async3]);

all((error, results) => {
  console.log(results);
});
```

This is an example of a **higher-order function** because `parallel()` returns another function.

### **Step 2: Initialize tracking variables**

```javascript
let results = [];
let errorOccurred = false;
let completed = 0;
```

| Variable        | Purpose                                                    |
| --------------- | ---------------------------------------------------------- |
| `results`       | Stores individual results                                  |
| `errorOccurred` | Prevents multiple final callback invocations after failure |
| `completed`     | Tracks successful completions                              |

These variables are inside the returned function, so each invocation gets its own tracking state.

### **Step 3: Execute functions concurrently**

```javascript
funcs.forEach((func, index) => {
  func(function(err, result) {
    // Handle completion
  }, data);
});
```

This is the most important part.

`forEach()` starts each asynchronous function without waiting for the previous function to finish.

For example:

```javascript
funcs.forEach(func => {
  func(callback);
});
```

It does not wait for the callback to execute before moving to the next function.

Therefore, all three asynchronous operations can be in progress simultaneously.

### **Step 4: Handle errors**

```javascript
if (errorOccurred) return;

if (err) {
  errorOccurred = true;
  callback(err, undefined);
  return;
}
```

If any function reports an error:

1. Set `errorOccurred` to `true`.
2. Call the final callback with the error.
3. Ignore subsequent completions.

**Important distinction:** This does not actually cancel the other asynchronous functions. They continue running; their results are simply ignored.

### **Step 5: Preserve result order**

```javascript
results[index] = result;
```

This line is responsible for preserving the original order.

For example:

| Function | Index | Completion | Stored result  |
| -------- | ----- | ---------- | -------------- |
| async1   | 0     | 100ms      | results[0] = 1 |
| async2   | 1     | 50ms       | results[1] = 2 |
| async3   | 2     | 200ms      | results[2] = 3 |

Even though `async2` finishes first, its result is stored at index `1`.

### **Step 6: Check completion**

```javascript
completed++;

if (completed === funcs.length) {
  callback(undefined, results);
}
```

Every successful completion increments the counter.

When all functions complete successfully, the final callback executes.

## **3. Visual execution flow**

**Start parallel()**

Execute all three functions

**async1**

100ms

Result: 1

**async2**

50ms

Result: 2

**async3**

200ms

Result: 3

Store results using original indexes

**Final callback**

# **[1, 2, 3]**

Results preserve input order.

## **4. Improvements to your implementation**

Your implementation is correct for the basic callback contract, but there are some edge cases worth addressing.

### **Problem 1: Empty function array**

Consider:

```javascript
const all = parallel([]);

all((error, results) => {
  console.log(results);
});
```

Because `forEach()` doesn't execute for an empty array, the completion condition is never checked.

The callback will never execute.

**Fix:** Handle an empty array before starting the loop.

### **Problem 2: Synchronous exceptions**

What happens if one function throws an exception instead of calling its callback?

```javascript
const async1 = callback => {
  throw new Error("Something went wrong");
};
```

Your implementation doesn't catch this exception.

We should use `try...catch`.

### **Problem 3: Callback called multiple times**

An asynchronous function might accidentally invoke its callback twice.

We should protect against duplicate completion for each individual function.

## **5. Improved callback-based implementation**

```javascript
function parallel(funcs) {
  return function(callback, data) {
    const results = new Array(funcs.length);

    let completed = 0;
    let finished = false;

    // Handle empty array
    if (funcs.length === 0) {
      callback(null, results);
      return;
    }

    funcs.forEach((func, index) => {
      let called = false;

      const done = (err, result) => {
        // Ignore duplicate callback invocations
        if (called || finished) return;

        called = true;

        // Handle error
        if (err != null) {
          finished = true;
          callback(err, undefined);
          return;
        }

        // Store result at original index
        results[index] = result;
        completed++;

        // All functions completed
        if (completed === funcs.length) {
          finished = true;
          callback(null, results);
        }
      };

      try {
        func(done, data);
      } catch (error) {
        done(error);
      }
    });
  };
}
```

**What improved?**

- Handles an empty array.
- Handles synchronous exceptions.
- Prevents an individual callback from being processed twice.
- Prevents the final callback from being called more than once.
- Preserves result order.
- Still starts all operations concurrently.

One limitation remains: after an error, already-started asynchronous operations aren't cancelled. Cancellation requires cooperation from those operations, for example through `AbortController`.

## **6. Connection with&#x20;**`Promise.all()`

Your callback-based implementation is conceptually similar to `Promise.all()`.

Modern JavaScript provides this built-in method.

```javascript
const async1 = () =>
  new Promise(resolve => {
    setTimeout(() => resolve(1), 100);
  });

const async2 = () =>
  new Promise(resolve => {
    setTimeout(() => resolve(2), 50);
  });

const async3 = () =>
  new Promise(resolve => {
    setTimeout(() => resolve(3), 200);
  });

Promise.all([
  async1(),
  async2(),
  async3()
])
  .then(results => {
    console.log(results);
  })
  .catch(error => {
    console.error(error);
  });
```

Output:

```javascript
[1, 2, 3]
```

### **Callback parallel vs Promise.all**

| Feature                         | Callback implementation | Promise.all                            |
| ------------------------------- | ----------------------- | -------------------------------------- |
| Concurrent execution            | Yes                     | Yes                                    |
| Preserves result order          | Yes                     | Yes                                    |
| Fail-fast                       | Yes, if implemented     | Yes                                    |
| Handles empty array             | Needs explicit handling | Resolves to `[]`                       |
| Duplicate completion protection | Needs explicit handling | Promise settles once                   |
| Error handling                  | Error-first callback    | `.catch()` / `try...catch`             |
| Cancellation                    | Requires custom logic   | Requires external cancellation support |

**Interview point:** `Promise.all()` does not start functions by itself. You must invoke them first to create the promises. For example, `Promise.all([async1(), async2()])`.

Also, fail-fast means the aggregate Promise rejects as soon as an input rejects; it does not cancel the remaining operations.

## **7. Senior-level interview questions**

Try answering these without looking at the explanations.

**Interview practice**

7/7 reviewed

**1. Why do we use results[index] instead of results.push(result)?**

ANSWER

Because asynchronous functions can complete in any order. Storing by original index preserves the input order.

Hide answer

**2. Does parallel() execute functions on separate JavaScript threads?**

ANSWER

No. It starts asynchronous operations without waiting for one another. JavaScript callbacks are still processed by the event loop; some underlying operations may use browser or runtime facilities.

Hide answer

**3. What happens if one function fails?**

ANSWER

The final callback is invoked once with the first observed error. Other operations may continue, but their results are ignored.

Hide answer

**4. What happens if funcs is an empty array?**

ANSWER

The final callback should be called immediately with null and an empty results array.

Hide answer

**5. What is the difference between Promise.all() and Promise.allSettled()?**

ANSWER

Promise.all() rejects when an input rejects. Promise.allSettled() waits for every input to settle and returns each outcome's status and value or reason.

Hide answer

**6. How would you limit concurrency to two functions at a time?**

ANSWER

Use a worker pool or queue. Start at most two operations, and start another whenever one completes, while storing results by original index.

Hide answer

**7. What if an asynchronous function calls its callback twice?**

ANSWER

Without a per-function called flag, completed can be incremented twice and results may be overwritten. Guard each callback so only its first invocation counts.

Hide answer

## **8. Important real-world scenario**

Imagine a dashboard that needs data from three APIs:

- User profile API
- Account balance API
- Transaction history API

You want to load all three simultaneously.

With parallel execution, you don't wait for the profile API before requesting the account balance.

You wait until all three complete, then update the dashboard with their results.

This is useful for:

- Dashboard initialization.
- Loading independent API resources.
- Aggregating data from multiple services.
- Parallel file processing.
- Independent background operations.

**Senior interview takeaway:** The key concepts in this problem are concurrent initiation, completion tracking, fail-fast error handling, exactly-once final callback execution, and preserving result order independently of completion order.

These are the **five core JavaScript concepts** tested by the `parallel()` coding problem. Let's understand each with simple explanations and practical examples.

## **1. Concurrent initiation**

**Meaning:** Start multiple asynchronous operations without waiting for one to finish before starting the next.

Consider:

```javascript
function parallel(funcs) {
  funcs.forEach(func => {
    func(callback);
  });
}
```

Suppose we have three API calls:

```javascript
fetchUser();
fetchProducts();
fetchOrders();
```

All three operations are initiated without waiting for the previous request to complete.

**Sequential vs concurrent execution:**

**Sequential execution**

API 1

API 2

API 3

API 2 starts after API 1 finishes; API 3 starts after API 2 finishes.

**Concurrent initiation**

API 1

Started

API 2

Started

API 3

Started

All three start without waiting for each other.

**Interview point:** Concurrent execution does not necessarily mean multiple JavaScript threads. JavaScript can initiate asynchronous operations while the runtime handles their underlying work.

## **2. Completion tracking**

**Meaning:** Track how many asynchronous functions have completed successfully.

```javascript
let completed = 0;

function taskCompleted() {
  completed++;

  if (completed === 3) {
    console.log("All tasks completed");
  }
}
```

Imagine three API calls:

| API   | Completion | Counter |
| ----- | ---------- | ------- |
| API 2 | First      | 1       |
| API 1 | Second     | 2       |
| API 3 | Third      | 3       |

When the counter reaches the total number of functions, we know all have completed successfully.

In the original implementation:

```javascript
completed++;

if (completed === funcs.length) {
  callback(null, results);
}
```

**Real-world example:** A dashboard waits for profile, account balance, and transaction APIs before displaying the complete dashboard.

## **3. Fail-fast error handling**

**Meaning:** If any asynchronous operation fails, report the error immediately without waiting for the remaining operations.

```javascript
let finished = false;

function handleResult(err, result) {
  if (finished) return;

  if (err) {
    finished = true;
    callback(err);
    return;
  }

  // Process successful result
}
```

Example:

- API 1 succeeds after 100ms.
- API 2 fails after 50ms.
- API 3 succeeds after 200ms.

The final callback reports API 2's error after 50ms.

Important

&#x20;Fail-fast does not mean the other API requests are cancelled. They may continue running in the background.

**Interview point:** `Promise.all()` also uses fail-fast rejection behavior, but does not automatically cancel the remaining promises.

## **4. Exactly-once final callback execution**

**Meaning:** The final callback must execute only once, regardless of how many asynchronous functions complete or fail.

Why is this important?

Imagine one asynchronous function mistakenly invokes its callback twice:

```javascript
function asyncTask(callback) {
  callback(null, "Success");
  callback(new Error("Failure"));
}
```

Without protection, your final callback might execute more than once.

Solution:

```javascript
let finished = false;

function finalCallback(err, results) {
  if (finished) return;

  finished = true;

  callback(err, results);
}
```

In a real implementation, use this guard for every path that invokes the final callback.

**Real-world example:** Prevent duplicate payment confirmation, duplicate notifications, or repeated form submission handling.

## **5. Preserving result order independently of completion order**

**Meaning:** Store results based on the original function position, not the order in which asynchronous operations finish.

```javascript
const results = [];

function handleResult(index, result) {
  results[index] = result;
}
```

Example:

| Function | Original index | Completion order | Result   |
| -------- | -------------- | ---------------- | -------- |
| API 1    | 0              | 2                | User     |
| API 2    | 1              | 1                | Products |
| API 3    | 2              | 3                | Orders   |

Final result:

```javascript
[
  "User",
  "Products",
  "Orders"
]
```

Why not use `push()`?

```javascript
results.push(result);
```

Because `push()` stores values in completion order, which could produce the wrong order.

**Interview point:** Use the original index to preserve the relationship between each input operation and its output.

## **Final interview revision**

| Concept                | Main purpose                      | Key technique    |
| ---------------------- | --------------------------------- | ---------------- |
| Concurrent initiation  | Start operations without waiting  | `forEach()`      |
| Completion tracking    | Know when all succeed             | Counter          |
| Fail-fast handling     | Report first error immediately    | Error flag       |
| Exactly-once execution | Prevent duplicate final callbacks | Boolean guard    |
| Result ordering        | Preserve original input order     | `results[index]` |

### **Senior developer interview answer**

If the interviewer asks, "What concepts are involved in implementing a parallel asynchronous function?", you can answer:

"A parallel function requires concurrent initiation of asynchronous operations, completion tracking to determine when all operations have finished, fail-fast error handling, and exactly-once callback execution. Since asynchronous operations can complete in an unpredictable order, I store their results using their original indexes to preserve the input order. I also handle edge cases such as empty arrays, synchronous exceptions, and duplicate callback invocations."

This is a strong answer because it explains both the implementation and the underlying engineering concerns.
