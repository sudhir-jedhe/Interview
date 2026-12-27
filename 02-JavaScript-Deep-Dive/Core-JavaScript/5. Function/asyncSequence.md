***asyncSequence.md***

The goal is to implement a `sequence()` function that chains multiple async functions together. Each function in the chain should receive the data produced by the previous function, and they should be executed in order. If any function fails (i.e., calls its callback with an error), the entire sequence should stop, and the final callback should be invoked with the error.

### Key Points

1. **Chaining**: Each async function receives data from the previous one. If `async1` returns `5`, then `async2` will receive `5` as its input.
2. **Error Handling**: If any function produces an error, the sequence should stop immediately, and the error should be passed to the final callback.
3. **Final Callback**: The final callback should be invoked once all functions are executed successfully or if any function encounters an error.

### Solution Approach

- **Promisify the Async Functions**: Convert the async functions into promises so we can chain them together using `then()`.
- **Loop Over Functions**: We will loop over the functions and pass the result of each function to the next one.
- **Error Handling**: If an error occurs, it will immediately stop the sequence, and the callback will be invoked with the error.

### Step-by-Step Solution

We'll implement `sequence()` using several approaches to illustrate different styles of handling asynchronous flows. Here's the implementation:

### Approach 1: Using Promises

We will create a starter promise and chain subsequent promises with `then()`. If any function returns an error, we will stop the chain and return the error.

```javascript
/**
 * @param {AsyncFunc[]} funcs - Array of asynchronous functions
 * @return {(callback: Callback) => void} - Returns a function that takes a final callback
 */
function promisify(func, input) {
  return new Promise((resolve, reject) => {
    func((err, data) => {
      if (err) {
        reject(err); // Reject if error
      } else {
        resolve(data); // Resolve with data
      }
    }, input);
  });
}

function sequence(funcs) {
  return function(finalCallback, initialData) {
    // Start with a resolved promise with the initial data
    const starterPromise = Promise.resolve(initialData);

    // Reduce the functions to chain the promises
    const finalPromise = funcs.reduce((accumlatorPromise, currentFn) => {
      return accumlatorPromise.then(data => {
        return promisify(currentFn, data); // Chain each function
      }).catch(err => {
        return Promise.reject(err); // If any function errors out, reject
      });
    }, starterPromise);

    // Handle the final result or error
    finalPromise
      .then(data => finalCallback(undefined, data))
      .catch(err => finalCallback(err, undefined));
  };
}
```

### Explanation

1. **`promisify(func, input)`**: Converts an async function into a promise. This is necessary because async functions use the callback pattern (`(callback) => {...}`), and we need promises to chain them.
2. **`sequence(funcs)`**: This is the main function that chains the async functions together using promises.
   - We start with a resolved promise (`Promise.resolve(initialData)`) that holds the initial data.
   - We then use `.reduce()` to iterate over the functions in `funcs` and chain them. Each promise resolves the data and passes it to the next function.
   - If any function encounters an error, it will immediately reject the promise, and the final callback will be invoked with the error.
   - Once all promises are resolved, the final callback is invoked with the result.

### Example Usage

```javascript
const asyncTimes2 = (callback, num) => {
  setTimeout(() => callback(null, num * 2), 100);
};

const asyncTimes4 = sequence([
  asyncTimes2,
  asyncTimes2
]);

asyncTimes4((error, data) => {
  console.log(data); // Output: 4
}, 1);
```

### Explanation of Example

1. `asyncTimes2` multiplies the number by 2. The `sequence` function chains two `asyncTimes2` functions.
2. The input `1` is passed through the first `asyncTimes2`, resulting in `2`. This result is then passed to the second `asyncTimes2`, resulting in `4`.
3. The final callback is called with the result `4`.

### Approach 2: Using `async/await` and `try/catch`

This is a modern approach where we use `async` functions and `await` to simplify the chaining process. If an error occurs, we can handle it with `try/catch`.

```javascript
async function sequence(funcs) {
  return async function(callback, initialData) {
    let data = initialData;
    try {
      for (let func of funcs) {
        data = await promisify(func, data); // Wait for each function to complete
      }
      callback(undefined, data); // Success: Return the final data
    } catch (err) {
      callback(err, undefined); // Error: Call callback with error
    }
  };
}
```

### Explanation

1. **`promisify(func, input)`**: Same as in Approach 1.
2. **`sequence(funcs)`**: This approach uses `async/await` to make the code more readable. The `for` loop iterates over each function in the `funcs` array.
   - For each function, `await` waits for the function to finish before proceeding to the next.
   - If any function throws an error, the `catch` block is executed, and the error is passed to the callback.

### Example Usage

```javascript
const asyncTimes2 = (callback, num) => {
  setTimeout(() => callback(null, num * 2), 100);
};

const asyncTimes4 = sequence([
  asyncTimes2,
  asyncTimes2
]);

asyncTimes4((error, data) => {
  console.log(data); // Output: 4
}, 1);
```

### Approach 3: Using Callback Recursion

In this approach, we directly use callbacks and recursion to handle the chaining of functions. We process the functions one by one, passing the result of each to the next.

```javascript
function sequence(funcs) {
  return function(callback, initialData) {
    let index = 0;

    function next(data) {
      if (index === funcs.length) {
        return callback(undefined, data); // All functions completed successfully
      }

      const currentFunc = funcs[index++];
      currentFunc((err, result) => {
        if (err) {
          return callback(err, undefined); // Error: Stop and pass it to callback
        }
        next(result); // Recursively call the next function with the result
      }, data);
    }

    next(initialData); // Start the chain with initial data
  };
}
```

### Explanation

1. **`sequence(funcs)`**: This version uses recursion to sequentially call the functions. The `next()` function recursively calls the next async function with the result of the previous one.
2. **Error Handling**: If any function returns an error, it immediately stops the recursion and invokes the callback with the error.

### Conclusion

The `sequence()` function successfully chains multiple asynchronous functions together by passing the result from one function to the next, handling errors properly, and invoking the final callback when all functions complete (or when an error occurs). We presented three different implementations using promises, `async/await`, and callback recursion to demonstrate various ways of achieving this.

********************************

# **JavaScript&#x20;**`sequence()`**&#x20;– Execute asynchronous functions one after another**

The `sequence()` problem is the opposite of the previous `parallel()` problem.

In `parallel()`, all asynchronous functions start without waiting for one another.

In `sequence()`, **each asynchronous function must wait for the previous function to finish and receive its result as input.**

This problem tests:

1. Sequential asynchronous execution.
2. Callback chaining.
3. Promise chaining.
4. Data transformation between functions.
5. Error propagation.
6. Recursion and iteration.
7. Exactly-once final callback execution.

## **1. Understanding the requirement**

Imagine you have three asynchronous functions:

```javascript
const async1 = (callback, data) => {
  setTimeout(() => {
    callback(null, data + 5);
  }, 100);
};

const async2 = (callback, data) => {
  setTimeout(() => {
    callback(null, data * 2);
  }, 100);
};

const async3 = (callback, data) => {
  setTimeout(() => {
    callback(null, data - 3);
  }, 100);
};
```

We want to execute them in this order:

```javascript
sequence([
  async1,
  async2,
  async3
]);
```

Initial input:

```javascript
10
```

Execution:

| Step | Function | Input | Operation | Output |
| ---- | -------- | ----- | --------- | ------ |
| 1    | async1   | 10    | 10 + 5    | 15     |
| 2    | async2   | 15    | 15 × 2    | 30     |
| 3    | async3   | 30    | 30 - 3    | 27     |

Final output:

```javascript
27
```

Notice that `async2` receives the result of `async1`, not the original input.

## **2. Visual execution flow**

**Initial data: 10**

**async1**

10 + 5 = 15

Output: 15

**async2**

15 × 2 = 30

Output: 30

**async3**

30 - 3 = 27

Output: 27

**Final callback: 27**

## **3. Approach 1: Using Promises and&#x20;**`reduce()`

This approach converts callback-based asynchronous functions into Promises and then chains them using `.then()`.

### **Step 1: Convert callback function into a Promise**

```javascript
function promisify(func, input) {
  return new Promise((resolve, reject) => {
    func((err, data) => {
      if (err != null) {
        reject(err);
      } else {
        resolve(data);
      }
    }, input);
  });
}
```

What happens here?

Suppose we call:

```javascript
promisify(asyncTimes2, 5);
```

The original function receives:

- A callback.
- Input value `5`.

When the callback executes with `callback(null, 10)`, the Promise resolves with `10`.

When it executes with `callback(error)`, the Promise rejects.

### **Step 2: Chain functions using&#x20;**`reduce()`

```javascript
function sequence(funcs) {
  return function(finalCallback, initialData) {
    const starterPromise = Promise.resolve(initialData);

    const finalPromise = funcs.reduce(
      (accumulatorPromise, currentFn) => {
        return accumulatorPromise.then(data => {
          return promisify(currentFn, data);
        });
      },
      starterPromise
    );

    finalPromise
      .then(data => finalCallback(null, data))
      .catch(error => finalCallback(error));
  };
}
```

### **Understanding&#x20;**`reduce()`**&#x20;here**

Normally, `reduce()` processes array elements and produces one accumulated value.

Here, the accumulated value is a Promise.

Every iteration adds another asynchronous operation to the Promise chain.

For example:

```javascript
const funcs = [
  asyncTimes2,
  asyncTimes2,
  asyncTimes2
];
```

Conceptually, the chain becomes:

```javascript
Promise.resolve(1)
  .then(data => promisify(asyncTimes2, data))
  .then(data => promisify(asyncTimes2, data))
  .then(data => promisify(asyncTimes2, data));
```

Execution:

```plaintext
1 → 2 → 4 → 8
```

**Why does it execute sequentially?**

Because the next `.then()` callback waits until the previous Promise fulfills.

If one Promise rejects, subsequent fulfillment handlers are skipped, and the rejection travels to the final `.catch()`.

### **Important improvement**

Your original implementation contains this:

```javascript
return accumulatorPromise
  .then(data => promisify(currentFn, data))
  .catch(err => Promise.reject(err));
```

The `.catch()` is unnecessary. A rejected Promise automatically propagates through the chain when there is no rejection handler that recovers from it.

Also, `new Promise()` automatically converts a synchronous exception thrown inside its executor into a rejection.

## **4. Approach 2: Using&#x20;**`async/await`**&#x20;and&#x20;**`try/catch`

This is generally the easiest approach to read and maintain.

```javascript
function sequence(funcs) {
  return async function(finalCallback, initialData) {
    let data = initialData;

    try {
      for (const func of funcs) {
        data = await promisify(func, data);
      }

      finalCallback(null, data);

    } catch (error) {
      finalCallback(error, undefined);
    }
  };
}
```

### **Important correction to your notes**

Your original code declares:

```javascript
async function sequence(funcs) {
  return async function(callback, initialData) {
    // ...
  };
}
```

This makes the outer `sequence()` an async function, so it returns a Promise containing the returned function.

But your example expects `sequence()` to return the function directly:

```javascript
const asyncTimes4 = sequence([
  asyncTimes2,
  asyncTimes2
]);

asyncTimes4(callback, 1);
```

Therefore, remove `async` from the outer function and keep it on the returned function, as shown in the corrected implementation.

### **How does&#x20;**`await`**&#x20;work?**

Consider:

```javascript
data = await promisify(func, data);
```

Suppose `data` is `5`.

1. Call the current asynchronous function with `5`.
2. Wait for its Promise to settle.
3. If fulfilled, assign the returned value to `data`.
4. Move to the next function.
5. If rejected, jump directly to `catch`.

Example:

```javascript
const asyncTimes2 = (callback, num) => {
  setTimeout(() => {
    callback(null, num * 2);
  }, 100);
};

const doubleThreeTimes = sequence([
  asyncTimes2,
  asyncTimes2,
  asyncTimes2
]);

doubleThreeTimes((error, data) => {
  console.log(data);
}, 1);
```

Output:

```javascript
8
```

The execution is:

```plaintext
1 → 2 → 4 → 8
```

**Interview point:** `await` pauses the current async function until the Promise settles. It does not block the JavaScript event loop.

## **5. Approach 3: Using callback recursion**

This approach doesn't use Promises. It directly manages the execution flow using callbacks and recursion.

```javascript
function sequence(funcs) {
  return function(finalCallback, initialData) {
    let index = 0;
    let finished = false;

    function next(data) {
      if (finished) return;

      // All functions completed
      if (index === funcs.length) {
        finished = true;
        finalCallback(null, data);
        return;
      }

      const currentFunc = funcs[index++];

      let called = false;

      try {
        currentFunc((err, result) => {
          if (called || finished) return;

          called = true;

          if (err != null) {
            finished = true;
            finalCallback(err, undefined);
            return;
          }

          // Pass current result to next function
          next(result);
        }, data);
      } catch (error) {
        if (called) throw error;

        called = true;
        finished = true;
        finalCallback(error, undefined);
      }
    }

    next(initialData);
  };
}
```

### **Understanding recursion**

The important line is:

```javascript
next(result);
```

It calls the next function with the result of the previous function.

Let's dry-run it.

Suppose:

```javascript
const funcs = [
  asyncTimes2,
  asyncTimes2,
  asyncTimes2
];
```

Initial call:

```javascript
next(1);
```

Execution:

| Recursive call | Function selected | Input | Output         |
| -------------- | ----------------- | ----- | -------------- |
| next(1)        | First             | 1     | 2              |
| next(2)        | Second            | 2     | 4              |
| next(4)        | Third             | 4     | 8              |
| next(8)        | No function left  | 8     | Final callback |

When `index === funcs.length`, the sequence is complete.

### **What happens when an error occurs?**

Suppose the second function fails:

```javascript
const async1 = (callback, data) => {
  callback(null, data + 10);
};

const async2 = (callback, data) => {
  callback(new Error("Processing failed"));
};

const async3 = (callback, data) => {
  callback(null, data * 2);
};
```

Execution:

```plaintext
Initial input: 5

async1: 5 + 10 = 15

async2: Error: Processing failed

async3: Never executed
```

The final callback receives the error.

**Important:** The recursion approach is useful for understanding callback chaining, but if callbacks execute synchronously across a very long sequence, recursion can create deep call stacks. Promise chaining or an iterative design avoids that particular stack-growth problem.

## **6. Comparing the three approaches**

| Feature              | Promise + reduce  | Async/await            | Callback recursion              |
| -------------------- | ----------------- | ---------------------- | ------------------------------- |
| Uses Promises        | Yes               | Yes                    | No                              |
| Sequential execution | Yes               | Yes                    | Yes                             |
| Error handling       | `.catch()`        | `try/catch`            | Error callback                  |
| Readability          | Good              | Very good              | Moderate                        |
| Callback conversion  | Required          | Required               | Not required                    |
| Suitable for         | Promise pipelines | Modern async workflows | Understanding callback patterns |

## **7. Difference between&#x20;**`parallel()`**,&#x20;**`race()`**, and&#x20;**`sequence()`

These three coding problems are especially important to understand together.

**Parallel execution**

All start together

Task 1

Task 2

Task 3

Wait for all successful results.

**Race execution**

All start together

Task 1

Task 2

Winner

Task 3

Return the first completed outcome.

**Sequence execution**

One after another

Task 1 → Task 2 → Task 3

Each task receives the previous task's result.

| Concept                | Parallel    | Race          | Sequence        |
| ---------------------- | ----------- | ------------- | --------------- |
| Starts all together    | Yes         | Yes           | No              |
| Waits for all          | Yes         | No            | Yes, one by one |
| Passes result to next  | No          | No            | Yes             |
| First error stops flow | Yes         | Yes           | Yes             |
| Result order           | Input order | First outcome | Execution order |

## **8. Real-world application scenario**

Imagine you are developing an e-commerce application.

When a customer places an order, the backend needs to perform these operations:

1. Validate customer details.
2. Check product availability.
3. Calculate the final price.
4. Process payment.
5. Generate the order confirmation.

Some operations depend on the previous operation's output.

For example:

```plaintext
Customer details
       ↓
Validate customer
       ↓
Check product availability
       ↓
Calculate final price
       ↓
Process payment
       ↓
Generate confirmation
```

This is a real-world use case for sequential asynchronous execution.

If payment fails, the sequence should stop and should not generate an order confirmation.

Other independent operations, such as sending analytics events, might be started separately in parallel.

## **9. Senior-level interview questions**

Try answering these to check your understanding.

**Interview practice**

7/7 reviewed

**1. Why do we use Promise chaining instead of Promise.all() in sequence()?**

Because each operation depends on the previous operation's result. Promise chaining ensures the next operation starts after the previous one fulfills.

Hide answer

**2. What happens if the second function rejects?**

The Promise chain skips subsequent fulfillment handlers and reaches the final catch handler. The remaining functions are not executed.

Hide answer

**3. What is the purpose of Promise.resolve(initialData)?**

It creates the initial fulfilled Promise so the first function can receive the initial input through the first then handler.

Hide answer

**4. Why is reduce() useful for Promise chaining?**

It builds a chain of Promises from an array of functions, with each iteration adding the next asynchronous operation.

Hide answer

**5. What is the difference between sequential and parallel asynchronous execution?**

Sequential execution waits for each operation before starting the next. Parallel initiation starts independent operations without waiting for one another.

Hide answer

**6. Can sequence() be implemented without Promises?**

Yes. Callback recursion or an iterative callback-based approach can execute functions one by one.

Hide answer

**7. What happens if a callback-based function invokes its callback twice?**

Without a guard, the next function might execute twice. A per-function called flag prevents duplicate progression.

Hide answer

## **10. Final interview takeaway**

If the interviewer asks, **"How do you implement sequential asynchronous operations in JavaScript?"**, you can answer:

"I would implement a sequence function that executes asynchronous operations one after another, passing the result of each operation to the next. I can use Promise chaining with reduce(), or async/await with a for...of loop. I would handle errors using catch or try/catch so that subsequent operations don't execute after a failure. I would also ensure that the final callback executes only once."

**Remember these three patterns:**

- `parallel()` → Execute together.
- `race()` → First completion wins.
- `sequence()` → Execute one after another, passing data forward.
