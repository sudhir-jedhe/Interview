***asyncRace.md***

To implement the `race()` function, we need to create a helper that behaves like `Promise.race()`. The key characteristic of `Promise.race()` is that it resolves or rejects as soon as the first promise (or async function in this case) resolves or rejects.

### Requirements

1. **First to Finish**: `race()` should return a result (either data or error) from the first async function that completes.
2. **Error Handling**: If any function results in an error, the `race()` should immediately return that error and ignore subsequent results (whether they are successful or failed).
3. **Return a new function**: The function returned by `race()` should accept a callback (`callback`), which will be invoked when any async function completes (either with an error or success).

### Solution Approach

- We'll iterate over the functions in the `funcs` array.
- We'll execute each function, and in the callback of each function:
  - If the function completes without an error, immediately invoke the `callback` with the result.
  - If any function encounters an error, we immediately invoke the `callback` with the error.
- Once the `callback` is called (either due to a result or an error), we ensure that no further calls are made by setting a `completed` flag.

### Final Implementation

```javascript
/**
 * @param {AsyncFunc[]} funcs - Array of asynchronous functions
 * @return {(callback: Callback) => void} - Returns a function that takes a final callback
 */
function race(funcs) {
  let completed = false;

  return function (callback) {
    funcs.forEach((func) => {
      func((error, value) => {
        // If the race is already complete (either by success or error), do nothing
        if (completed) return;

        if (error) {
          // If any function results in an error, return that error immediately
          callback(error, undefined);
          completed = true; // Mark as completed to prevent further calls
          return;
        }

        // If the function completes successfully, return its result
        callback(undefined, value);
        completed = true; // Mark as completed to prevent further calls
      });
    });
  };
}

// Example async functions with different delays
const async1 = (callback) => {
  setTimeout(() => callback(undefined, 1), 300);
};

const async2 = (callback) => {
  setTimeout(() => callback(undefined, 2), 100);
};

const async3 = (callback) => {
  setTimeout(() => callback(undefined, 3), 200);
};

// Example usage of race function
const first = race([async1, async2, async3]);

first((error, data) => {
  console.log(data); // 2, since 2 is the first to be given
});
```

### Explanation

1. **`completed` flag**: This ensures that once the first function finishes (either with a result or error), we prevent the `callback` from being called again.
2. **`forEach` loop**: We iterate over each function in the `funcs` array and call them. If any function finishes (either successfully or with an error), we immediately call the `callback` with the result or error, and mark the race as completed.
3. **Error Handling**: If any function triggers an error, we immediately invoke the callback with that error and stop further execution of any remaining async functions.

### Example Output

Given the example async functions:

```javascript
const async1 = (callback) => {
  setTimeout(() => callback(undefined, 1), 300);
};

const async2 = (callback) => {
  setTimeout(() => callback(undefined, 2), 100);
};

const async3 = (callback) => {
  setTimeout(() => callback(undefined, 3), 200);
};
```

The `race()` function will return the first result to complete. Since `async2` completes in 100ms, the output will be:

```
2
```

If an error occurs in any function (for example, `async2` encounters an error), the callback will immediately be invoked with that error, and no further results will be processed.

### Edge Cases

1. **All functions succeed**: The first one to complete should return its result.
2. **Error Handling**: If any function encounters an error, it should immediately return that error, and other functions' results (whether successful or not) should be ignored.
3. **Empty Function Array**: If the `funcs` array is empty, no function will be executed. It’s up to the user to decide what behavior they expect in this case, but typically, we'd assume at least one function should be passed.

### Conclusion

This implementation of `race()` efficiently handles concurrent asynchronous tasks, making it behave similarly to `Promise.race()`. It ensures that the result from the first completed function is returned, and if any function encounters an error, it immediately halts further execution and returns that error.

***************

# **JavaScript&#x20;**`race()`**&#x20;– First asynchronous operation to complete wins**

The `race()` problem is closely related to the previous `parallel()` problem, but there is one important difference:

- `parallel()` waits for all asynchronous functions to complete successfully.
- `race()` returns the outcome of the first asynchronous function to complete, whether it succeeds or fails.

This problem tests concurrency, callbacks, closures, race conditions, error handling, and exactly-once callback execution.

## **1. Understanding the requirement**

Suppose we have three asynchronous functions:

```javascript
const async1 = callback => {
  setTimeout(() => callback(null, 1), 300);
};

const async2 = callback => {
  setTimeout(() => callback(null, 2), 100);
};

const async3 = callback => {
  setTimeout(() => callback(null, 3), 200);
};
```

All three functions start without waiting for each other.

Their completion times:

| Function | Completion time | Result |
| -------- | --------------- | ------ |
| async1   | 300ms           | 1      |
| async2   | 100ms           | 2      |
| async3   | 200ms           | 3      |

Winner: async2

The final callback receives `2`, because `async2` completes first.

```javascript
first((error, data) => {
  console.log(data);
});

// Output: 2
```

## **2. Understanding the implementation**

### **Step 1: Create a completion flag**

```javascript
let completed = false;
```

This flag tells us whether a function has already won the race.

Initially:

```javascript
completed = false;
```

After the first completion:

```javascript
completed = true;
```

Any subsequent completion is ignored.

### **Step 2: Start all asynchronous functions**

```javascript
funcs.forEach(func => {
  func((error, value) => {
    // Handle result
  });
});
```

`forEach()` starts each function without waiting for previous functions to finish.

This is concurrent initiation.

### **Step 3: Check whether the race is already finished**

```javascript
if (completed) return;
```

Suppose `async2` finishes first.

The flag becomes `true`.

When `async3` and `async1` finish later, their callbacks return immediately.

This prevents multiple final callback invocations.

### **Step 4: Handle success or failure**

```javascript
if (error) {
  callback(error, undefined);
  completed = true;
  return;
}

callback(undefined, value);
completed = true;
```

If the first function reports an error, the final callback receives that error.

If it succeeds, the final callback receives its result.

**Important correction:** Set `completed = true` before calling the final callback. This protects against re-entrant callback behavior.

## **3. Improved implementation**

There are a few improvements worth making to your original code:

1. Use `error != null` instead of `if (error)` so falsy error values aren't accidentally treated as success.
2. Set the completion flag before invoking the final callback.
3. Handle synchronous exceptions using `try...catch`.
4. Protect against individual functions calling their callbacks more than once.

```javascript
function race(funcs) {
  return function(callback) {
    let completed = false;

    funcs.forEach(func => {
      const done = (error, value) => {
        // Ignore subsequent completions
        if (completed) return;

        // Mark race as finished before invoking callback
        completed = true;

        if (error != null) {
          callback(error, undefined);
        } else {
          callback(null, value);
        }
      };

      try {
        func(done);
      } catch (error) {
        done(error);
      }
    });
  };
}
```

### **Example: Successful race**

```javascript
const async1 = callback => {
  setTimeout(() => callback(null, 1), 300);
};

const async2 = callback => {
  setTimeout(() => callback(null, 2), 100);
};

const async3 = callback => {
  setTimeout(() => callback(null, 3), 200);
};

const first = race([async1, async2, async3]);

first((error, data) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Winner:", data);
  }
});
```

Output:

```javascript
Winner: 2
```

### **Example: First function fails**

```javascript
const async1 = callback => {
  setTimeout(() => callback(null, 1), 300);
};

const async2 = callback => {
  setTimeout(() => callback(new Error("API failed")), 100);
};

const async3 = callback => {
  setTimeout(() => callback(null, 3), 200);
};

const first = race([async1, async2, async3]);

first((error, data) => {
  if (error) {
    console.log(error.message);
  } else {
    console.log(data);
  }
});
```

Output:

```javascript
API failed
```

The error wins because it is the first completion.

**One important detail:** The other asynchronous operations are not cancelled. They continue running, but their results are ignored.

## **4. Important edge cases**

| Scenario                      | Expected behaviour                                                     |
| ----------------------------- | ---------------------------------------------------------------------- |
| First function succeeds       | Return its result                                                      |
| First function fails          | Return its error                                                       |
| Later function succeeds       | Ignore it                                                              |
| Later function fails          | Ignore it                                                              |
| Function throws synchronously | Treat the exception as an error                                        |
| Function calls callback twice | Accept only the first completion                                       |
| Empty function array          | No function completes; callback is never called in this implementation |

The empty-array behaviour is intentional here to match `Promise.race([])`, which returns a promise that remains pending forever.

If designing your own callback API, you could instead choose to return an explicit error for an empty array.

## **5. Connection with&#x20;**`Promise.race()`

JavaScript already provides `Promise.race()`.

```javascript
const promise1 = new Promise(resolve => {
  setTimeout(() => resolve(1), 300);
});

const promise2 = new Promise(resolve => {
  setTimeout(() => resolve(2), 100);
});

const promise3 = new Promise(resolve => {
  setTimeout(() => resolve(3), 200);
});

Promise.race([promise1, promise2, promise3])
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.log(error);
  });
```

Output:

```javascript
2
```

### `parallel()`**&#x20;vs&#x20;**`race()`**&#x20;vs&#x20;**`Promise.allSettled()`

| Feature                              | parallel() | race()         | Promise.allSettled() |
| ------------------------------------ | ---------- | -------------- | -------------------- |
| Waits for all operations             | Yes        | No             | Yes                  |
| Returns first completion             | No         | Yes            | No                   |
| Returns results in input order       | Yes        | Not applicable | Yes                  |
| Stops on first error                 | Yes        | Yes            | No                   |
| Handles success and failure outcomes | Fail-fast  | First outcome  | All outcomes         |

**Important interview distinction:**

`Promise.race()` settles with the first settled promise, whether fulfilled or rejected.

It does not wait for the first successful promise.

If you want the first successful promise, even when earlier promises reject, look at `Promise.any()`.

## **6. Five important concepts in this problem**

| Concept                   | Explanation                                   | Implementation          |
| ------------------------- | --------------------------------------------- | ----------------------- |
| Concurrent initiation     | Start all asynchronous operations             | `forEach()`             |
| First completion wins     | First success or error determines outcome     | Callback                |
| Race condition            | Completion order is unpredictable             | Async callbacks         |
| Exactly-once execution    | Final callback executes once                  | `completed` flag        |
| Ignore subsequent results | Prevent later callbacks from changing outcome | `if (completed) return` |

## **7. Real-world scenarios**

**Scenario 1: API fallback**

You have two independent servers providing the same information. You want to use whichever responds first.

**Scenario 2: Request timeout**

You want an API request to compete with a timeout operation. Whichever finishes first determines the outcome.

**Scenario 3: Multiple data providers**

You request the same information from different providers and accept the first response, whether successful or failed.

Note that `race()` alone doesn't cancel losing requests. For timeout or fallback implementations, cancellation and retry policies may also be necessary.

## **8. Senior React / JavaScript interview questions**

1. What is the difference between `Promise.race()` and `Promise.any()`?
2. Does `Promise.race()` cancel the remaining promises?
3. What happens if the first asynchronous function throws an exception?
4. What happens if two asynchronous functions complete almost simultaneously?
5. Why do we need a completion flag?
6. What is the difference between `Promise.race([])` and `Promise.all([])`?
7. How would you implement an API timeout using `Promise.race()`?
8. How would you implement the first successful API response rather than the first completed response?

**Final interview takeaway:**

"`race()` executes multiple asynchronous operations concurrently and settles the final callback using the first operation that completes, regardless of whether it succeeds or fails. A completion flag ensures exactly-once callback execution, while subsequent results are ignored. This is conceptually similar to JavaScript's `Promise.race()`."

***********************

# **JavaScript Promise – 8 Senior-Level Interview Questions and Answers**

These questions test your understanding of Promise execution, asynchronous behavior, error handling, race conditions, and real-world API handling.

## **1. What is the difference between&#x20;**`Promise.race()`**&#x20;and&#x20;**`Promise.any()`**?**

Both methods execute multiple promises concurrently, but their winning conditions are different.

### `Promise.race()`

Returns the result of the **first promise to settle**, whether fulfilled or rejected.

```javascript
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => resolve("API 1 success"), 300);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => reject("API 2 failed"), 100);
});

const p3 = new Promise(resolve => {
  setTimeout(() => resolve("API 3 success"), 200);
});

Promise.race([p1, p2, p3])
  .then(console.log)
  .catch(console.error);
```

Output:

```javascript
API 2 failed
```

API 2 rejected first, so the race rejected.

### `Promise.any()`

Returns the result of the **first promise to fulfill successfully**.

```javascript
Promise.any([p1, p2, p3])
  .then(console.log)
  .catch(console.error);
```

Output:

```javascript
API 3 success
```

API 2 failed, but `Promise.any()` ignored that rejection and waited for a successful result.

### **Comparison**

| Feature             | Promise.race()               | Promise.any()               |
| ------------------- | ---------------------------- | --------------------------- |
| Winning condition   | First settled promise        | First fulfilled promise     |
| First rejection     | Rejects immediately          | Ignores it                  |
| First success       | Resolves immediately         | Resolves immediately        |
| All promises reject | Rejects with first rejection | Rejects with AggregateError |
| Empty array         | Remains pending              | Rejects with AggregateError |

**Interview answer:** `Promise.race()` returns the first settled outcome, whereas `Promise.any()` returns the first successful outcome.

## **2. Does&#x20;**`Promise.race()`**&#x20;cancel the remaining promises?**

**No.&#x20;**`Promise.race()`**&#x20;does not cancel remaining promises.**

It only determines which promise settles the returned race promise.

Example:

```javascript
const p1 = new Promise(resolve => {
  setTimeout(() => {
    console.log("API 1 completed");
    resolve(1);
  }, 100);
});

const p2 = new Promise(resolve => {
  setTimeout(() => {
    console.log("API 2 completed");
    resolve(2);
  }, 300);
});

Promise.race([p1, p2]).then(result => {
  console.log("Winner:", result);
});
```

Output:

```javascript
Winner: 1
API 1 completed
API 2 completed
```

Even though API 1 wins, API 2 continues executing.

### **How can we cancel the remaining API requests?**

Use `AbortController` with APIs that support cancellation, such as `fetch()`.

```javascript
const controller = new AbortController();

const request1 = fetch("/api/users", {
  signal: controller.signal
});

const request2 = fetch("/api/products", {
  signal: controller.signal
});

Promise.race([request1, request2])
  .then(result => {
    console.log("Winner:", result);
    controller.abort();
  })
  .catch(error => {
    console.error(error);
    controller.abort();
  });
```

Here, the shared controller attempts to abort the other outstanding request after the race settles.

**Important:** The winning `fetch()` response may still need its body consumed. Aborting the shared controller after the race can also interrupt body reading. A production implementation should consider separating request and response-body handling.

**Interview answer:** `Promise.race()` does not cancel losing promises. Cancellation must be implemented separately using mechanisms such as `AbortController`.

## **3. What happens if the first asynchronous function throws an exception?**

It depends on when and where the exception occurs.

### **Case 1: Synchronous exception inside a Promise executor**

```javascript
const p1 = new Promise((resolve, reject) => {
  throw new Error("Something went wrong");
});

p1.catch(error => {
  console.log(error.message);
});
```

Output:

```javascript
Something went wrong
```

The Promise constructor automatically converts a synchronous exception thrown inside its executor into a rejection.

### **Case 2: Exception inside an async function**

```javascript
async function getUser() {
  throw new Error("User API failed");
}

getUser().catch(error => {
  console.log(error.message);
});
```

Output:

```javascript
User API failed
```

An `async` function returns a Promise. A thrown exception becomes a rejected Promise.

### **Case 3: Exception before a Promise is returned**

```javascript
function getUser() {
  throw new Error("Immediate exception");
}

Promise.race([
  getUser()
]);
```

Here, `getUser()` throws before `Promise.race()` is called.

Therefore, the exception is synchronous and isn't automatically converted into a rejection by `Promise.race()`.

To handle this safely:

```javascript
const promises = [
  Promise.resolve().then(() => getUser()),
  Promise.resolve().then(() => getProducts())
];

Promise.race(promises)
  .then(console.log)
  .catch(console.error);
```

The `.then()` callback converts synchronous exceptions into Promise rejections.

**Interview answer:** Exceptions thrown inside Promise executors and async functions become rejections. However, an exception thrown while evaluating a function call before passing its result to `Promise.race()` is synchronous.

## **4. What happens if two asynchronous functions complete almost simultaneously?**

JavaScript processes callbacks through its event loop.

Even if two operations become ready at nearly the same time, their Promise settlement handlers are processed in a defined execution order.

Example:

```javascript
const p1 = new Promise(resolve => {
  setTimeout(() => resolve("First"), 100);
});

const p2 = new Promise(resolve => {
  setTimeout(() => resolve("Second"), 100);
});

Promise.race([p1, p2])
  .then(console.log);
```

In this example, both timers have the same delay.

Since `p1` is registered first, its timer callback is normally queued first in this example, so the output is:

```javascript
First
```

However, do not assume that two independent real-world network requests with similar response times have a predictable winner.

**Important technical detail:** Once the race Promise settles, later settlement attempts have no effect. The first settlement processed by the Promise machinery wins.

**Interview answer:** JavaScript doesn't execute two Promise callbacks simultaneously on the same event loop thread. The first processed settlement wins; exact network completion order isn't guaranteed.

## **5. Why do we need a completion flag?**

A completion flag prevents the final callback from executing multiple times.

Consider a callback-based implementation:

```javascript
function race(funcs) {
  return function(callback) {
    let completed = false;

    funcs.forEach(func => {
      func((error, result) => {
        if (completed) return;

        completed = true;

        callback(error, result);
      });
    });
  };
}
```

Suppose:

- API 1 completes after 100ms.
- API 2 completes after 200ms.
- API 3 completes after 300ms.

API 1 finishes first.

The completion flag changes:

```javascript
completed = true;
```

When API 2 and API 3 finish, this condition prevents further callback execution:

```javascript
if (completed) return;
```

### **What if we don't use the flag?**

```javascript
function race(funcs) {
  return function(callback) {
    funcs.forEach(func => {
      func((error, result) => {
        callback(error, result);
      });
    });
  };
}
```

Now every asynchronous function can invoke the final callback.

That violates the expected race behavior.

**Interview answer:** The completion flag guarantees exactly-once final callback execution and ensures that subsequent results cannot overwrite the first outcome.

## **6. What is the difference between&#x20;**`Promise.race([])`**&#x20;and&#x20;**`Promise.all([])`**?**

This is an important JavaScript interview question.

### `Promise.race([])`

```javascript
Promise.race([])
  .then(result => {
    console.log("Resolved:", result);
  })
  .catch(error => {
    console.log("Rejected:", error);
  });

console.log("Execution completed");
```

Output:

```javascript
Execution completed
```

The returned Promise remains pending forever because there are no promises to settle it.

### `Promise.all([])`

```javascript
Promise.all([])
  .then(result => {
    console.log(result);
  });

console.log("Execution completed");
```

Output:

```javascript
Execution completed
[]
```

`Promise.all([])` immediately creates an already-fulfilled Promise with an empty array. Its `.then()` callback executes asynchronously as a Promise reaction.

### **Comparison**

| Feature             | Promise.race([]) | Promise.all([]) |
| ------------------- | ---------------- | --------------- |
| Initial state       | Pending          | Fulfilled       |
| Result              | Never settles    | `[]`            |
| `.then()` executes  | Never            | Yes             |
| `.catch()` executes | Never            | No              |

**Interview answer:** `Promise.race([])` remains pending forever, whereas `Promise.all([])` fulfills immediately with an empty array.

## **7. How would you implement an API timeout using&#x20;**`Promise.race()`**?**

### **Real-world scenario**

Imagine your application calls an API to fetch user information.

You don't want the application to wait indefinitely.

Requirement:

- If the API responds within 5 seconds, return the API response.
- If it takes longer than 5 seconds, return a timeout error.

### **Implementation**

```javascript
function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();

  const apiPromise = fetch(url, {
    signal: controller.signal
  });

  const timeoutPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      controller.abort();
      reject(new Error("API request timed out"));
    }, timeout);
  });

  return Promise.race([
    apiPromise,
    timeoutPromise
  ]);
}

fetchWithTimeout("/api/users", 5000)
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.error(error.message));
```

### **How does it work?**

**Start API request and timeout together**

**API request**

**5-second timer**

**Promise.race()**

API wins

Return API response.

Timer wins

Abort request and reject with timeout error.

**Production improvement:** Clear the timeout when the API settles, to avoid leaving an unnecessary timer running.

```javascript
function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  let timer;

  const apiPromise = fetch(url, {
    signal: controller.signal
  });

  const timeoutPromise = new Promise((resolve, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error("API request timed out"));
    }, timeout);
  });

  return Promise.race([
    apiPromise,
    timeoutPromise
  ]).finally(() => {
    clearTimeout(timer);
  });
}
```

This is a more complete version for a single request. The timer is cleared after either outcome, and the request is aborted if the timeout wins.

## **8. How would you implement the first successful API response rather than the first completed response?**

Use `Promise.any()`.

### **Real-world scenario**

Your application fetches user data from three different servers:

- Server 1 fails after 100ms.
- Server 2 succeeds after 300ms.
- Server 3 succeeds after 200ms.

You want the first successful response.

### **Implementation**

```javascript
const server1 = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Server 1 failed")), 100);
});

const server2 = new Promise(resolve => {
  setTimeout(() => resolve("Server 2 success"), 300);
});

const server3 = new Promise(resolve => {
  setTimeout(() => resolve("Server 3 success"), 200);
});

Promise.any([
  server1,
  server2,
  server3
])
  .then(result => {
    console.log("Winner:", result);
  })
  .catch(error => {
    console.log("All servers failed:", error.errors);
  });
```

Output:

```javascript
Winner: Server 3 success
```

Server 1 fails, so `Promise.any()` continues waiting.

Server 3 succeeds before Server 2, so its result wins.

### **What if all servers fail?**

```javascript
Promise.any([
  Promise.reject(new Error("Server 1 failed")),
  Promise.reject(new Error("Server 2 failed")),
  Promise.reject(new Error("Server 3 failed"))
])
.catch(error => {
  console.log(error instanceof AggregateError); // true
  console.log(error.errors);
});
```

`Promise.any()` rejects with an `AggregateError` containing the individual rejection reasons.

## **Final revision: Four Promise methods**

**Promise.all()**

Wait for all successes

Resolves when all fulfill. Rejects as soon as one rejects.

**Promise.race()**

First to settle

Resolves or rejects based on the first settled Promise.

**Promise.any()**

First success

Resolves on the first fulfillment. Rejects with AggregateError if all reject.

**Promise.allSettled()**

Wait for all outcomes

Waits for every Promise and returns each fulfillment or rejection outcome.

## **Interview practice**

**Test your understanding**

5/5 answered

**1. Three promises are passed to Promise.race(). The first one rejects. What happens?**

It waits for the first successful promise

The race rejects immediately

It waits for all promises

It cancels the remaining promises

Correct

Promise.race() settles with the first fulfilled or rejected promise.

**2. Three promises are passed to Promise.any(). The first rejects, the second fulfills. What happens?**

The entire operation rejects

It waits for the third promise

It fulfills with the second promise's value

It returns AggregateError

Correct

Promise.any() ignores individual rejections until a promise fulfills or all promises reject.

**3. What does Promise.race([]) return?**

An empty array

A rejected promise

A pending promise

An undefined value

Incorrect

With no input promises, there is no settlement to adopt, so the race remains pending.

**4. Does Promise.race() stop losing fetch requests?**

Yes, automatically

No, use cancellation separately

Only in React

Only when using async/await

Correct

Promise.race() doesn't cancel the losing operations. Use AbortController where supported.

**5. What does Promise.any() return when every input rejects?**

The first error only

An empty array

AggregateError

undefined

Correct

All rejections produce an AggregateError with an errors array.

Check answers

## **Score: 4/5**

Retry quiz

**Senior-level takeaway:** Understand the difference between first settlement (`race`), first fulfillment (`any`), all fulfillments (`all`), and all outcomes (`allSettled`). These four methods are fundamental when designing resilient asynchronous applications.

These four Promise methods differ mainly in **when they complete and what result they return**.

Let's understand them using one real-world scenario.

# **1. Understand the four Promise methods**

Imagine you are calling four APIs to load information into an application.

## **Promise methods**

**1.&#x20;**`Promise.race()`

First settlement

The first API to succeed OR fail wins.

Example: API 2 fails first → immediately reject.

**2.&#x20;**`Promise.any()`

First fulfillment

The first API to succeed wins. Failures are ignored until all fail.

Example: API 2 fails, API 3 succeeds → resolve with API 3.

**3.&#x20;**`Promise.all()`

All fulfillments

Wait for all successful results. One rejection rejects the combined Promise.

Example: API 2 fails → immediately reject the combined Promise.

**4.&#x20;**`Promise.allSettled()`

All outcomes

Wait for every API, regardless of success or failure.

Example: API 2 fails → still wait for APIs 1, 3 and 4.

# **2. One example to understand all four**

Let's create four promises:

```javascript
const p1 = new Promise(resolve => {
  setTimeout(() => resolve("A"), 100);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => reject("B failed"), 200);
});

const p3 = new Promise(resolve => {
  setTimeout(() => resolve("C"), 300);
});

const p4 = new Promise(resolve => {
  setTimeout(() => resolve("D"), 400);
});
```

Their outcomes:

| Promise | Time  | Outcome            |
| ------- | ----- | ------------------ |
| p1      | 100ms | Fulfilled: A       |
| p2      | 200ms | Rejected: B failed |
| p3      | 300ms | Fulfilled: C       |
| p4      | 400ms | Fulfilled: D       |

Now let's see what each method returns.

## **A. Promise.race()**

```javascript
Promise.race([p1, p2, p3, p4])
  .then(console.log)
  .catch(console.error);
```

Output:

```javascript
A
```

Why? `p1` fulfills first, so the race resolves immediately.

## **B. Promise.any()**

```javascript
Promise.any([p1, p2, p3, p4])
  .then(console.log)
  .catch(console.error);
```

Output:

```javascript
A
```

Why? `p1` is also the first successful promise.

To see the difference between `race()` and `any()`, imagine p1 rejects instead. `race()` would reject, but `any()` would continue waiting for the next successful promise.

## **C. Promise.all()**

```javascript
Promise.all([p1, p2, p3, p4])
  .then(console.log)
  .catch(console.error);
```

Output:

```javascript
B failed
```

Why? `p2` rejects, so the combined Promise rejects without waiting for all remaining promises.

If all four promises succeeded, the output would be:

```javascript
["A", "B", "C", "D"]
```

## **D. Promise.allSettled()**

```javascript
Promise.allSettled([p1, p2, p3, p4])
  .then(console.log);
```

Output:

```javascript
[
  { status: "fulfilled", value: "A" },
  { status: "rejected", reason: "B failed" },
  { status: "fulfilled", value: "C" },
  { status: "fulfilled", value: "D" }
]
```

Why? It waits for every promise and reports each outcome.

# **3. Comparison table**

| Feature                    | race()        | any()          | all() | allSettled() |
| -------------------------- | ------------- | -------------- | ----- | ------------ |
| First settlement wins      | Yes           | No             | No    | No           |
| First success wins         | No            | Yes            | No    | No           |
| Waits for all outcomes     | No            | No             | No    | Yes          |
| Rejects on first rejection | Yes           | No             | Yes   | No           |
| Preserves input order      | Single result | Single result  | Yes   | Yes          |
| Empty array                | Pending       | AggregateError | `[]`  | `[]`         |

# **4. Real-world React application scenarios**

| Scenario                                                       | Recommended method     | Reason                         |
| -------------------------------------------------------------- | ---------------------- | ------------------------------ |
| Fetch from multiple mirror servers; use the first response     | `Promise.race()`       | First outcome wins             |
| Fetch from multiple backup APIs; use first successful response | `Promise.any()`        | Ignore failed providers        |
| Load dashboard profile, account and transactions, all required | `Promise.all()`        | Need every successful response |
| Upload multiple files and report success/failure for each      | `Promise.allSettled()` | Need every upload outcome      |

One important distinction: `Promise.all()` and `Promise.race()` don't cancel operations that continue after the combined Promise settles.

# **5. Remember this interview shortcut**

# **RACE**

First to settle — success or failure.

# **ANY**

First successful result.

# **ALL**

Every promise must succeed.

# **ALL SETTLED**

Collect every success and failure.

**Senior interview answer:**

"`Promise.race()` settles with the first settled promise, `Promise.any()` fulfills with the first successful promise, `Promise.all()` fulfills only when all promises fulfill and rejects on the first rejection, whereas `Promise.allSettled()` waits for every promise to settle and returns the outcome of each in input order."

This is the key distinction to remember.
