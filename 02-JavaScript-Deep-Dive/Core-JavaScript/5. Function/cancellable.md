***cancellable.md***

The `cancellable` function you are trying to implement works with generator functions that yield promises. The goal is to allow you to cancel long-running asynchronous operations, interrupting their progress if needed.

### Key Points to Consider

1. **Generator Execution**:
   - The generator yields promises, and we need to wait for those promises to resolve or reject.
   - If the generator is done (i.e., `result.done`), we resolve the promise returned by `cancellable` with the value returned from the generator.
   - If a promise rejects inside the generator, we throw the rejection reason back into the generator, allowing it to handle the error or propagate it.

2. **Cancellation**:
   - If `cancel()` is called before the generator completes, it should send a "Cancelled" error to the generator. The generator should handle this error, and if unhandled, the promise should reject with `"Cancelled"`.

3. **Promise Handling**:
   - Once all yields are resolved or the generator is finished, we resolve or reject the main promise accordingly.

### Steps for the Solution

1. **Create the Generator**:
   - Use `generatorFunction()` to initialize the generator.
   - Use `generator.next()` to start execution.
   - Handle the yields by waiting for each promise to resolve using `await`.

2. **Cancel Functionality**:
   - Store the cancel function to allow stopping the generator.
   - If the cancel function is called, throw the `"Cancelled"` error back into the generator.

3. **Handle Generator State**:
   - The generator might throw errors, resolve promises, or return values. All cases should be handled correctly by forwarding values and catching errors.
   - Ensure that when the generator is done or an error occurs, we handle it properly by either resolving or rejecting the main promise.

Here's how you can implement the `cancellable` function:

### Code Implementation

```javascript
function cancellable(generatorFunction) {
  let cancel = null;  // We'll define this function when cancel is triggered
  const generator = generatorFunction();  // Get the generator object

  const promise = new Promise((resolve, reject) => {
    const handleYield = async (result) => {
      if (result.done) {
        // If the generator is done, resolve with the returned value
        resolve(result.value);
        return;
      }

      try {
        // Wait for the promise yielded by the generator to resolve or reject
        const value = await result.value;
        handleYield(generator.next(value));  // Continue to the next yield
      } catch (error) {
        // If the promise rejects, throw the error back into the generator
        handleYield(generator.throw(error));
      }
    };

    // Start the generator execution
    handleYield(generator.next());

    // If cancel is triggered, throw "Cancelled" error into the generator
    cancel = () => {
      handleYield(generator.throw("Cancelled"));
    };
  });

  return [cancel, promise];
}
```

### Explanation of the Code

- **Generator Execution**:
  - The generator is initialized by calling `generatorFunction()`.
  - The function `handleYield(result)` is responsible for executing the generator's `next()` method.
  - If `result.done` is `true`, the generator has finished and we resolve the promise with the value returned by the generator.
  - If `result.done` is `false`, the generator yielded a promise, so we wait for it to resolve. Once resolved, we pass the value back into the generator by calling `generator.next(value)`.

- **Cancel Functionality**:
  - The `cancel` function is defined after the generator is started and allows for interruption.
  - If `cancel()` is called, it sends the "Cancelled" error to the generator via `generator.throw("Cancelled")`.
  - If the generator is still executing, it will receive the "Cancelled" error and react accordingly.

- **Promise Handling**:
  - The main promise resolves when the generator completes successfully or when it returns a value.
  - If any promise rejects during the execution of the generator, it will propagate the error back to the generator.
  - If the generator is cancelled (via `cancel()`), the promise rejects with the "Cancelled" error.

### Example Usage

#### Example 1

```javascript
function* tasks() {
  const val = yield new Promise(resolve => resolve(2 + 2));
  yield new Promise(resolve => setTimeout(resolve, 100));
  return val + 1; // calculation shouldn't be done.
}

const [cancel, promise] = cancellable(tasks());
setTimeout(cancel, 50);
promise.catch(console.log); // logs "Cancelled" at t=50ms
```

- **Explanation**: The generator waits for the first promise to resolve, then it yields a timeout promise. The cancellation occurs after 50ms, and the promise is rejected with `"Cancelled"`, meaning the generator's work is interrupted.

#### Example 2

```javascript
function* tasks() {
  const msg = yield new Promise(res => res("Hello"));
  throw `Error: ${msg}`; 
}

const [cancel, promise] = cancellable(tasks());
promise.catch(console.log); // logs "Error: Hello"
```

- **Explanation**: The generator yields a promise that resolves to `"Hello"`. After the resolution, it throws an error, which is caught by the promise and causes the promise to reject with `"Error: Hello"`.

#### Example 3

```javascript
function* tasks() {
  yield new Promise(res => setTimeout(res, 200)); 
  return "Success"; 
}

const [cancel, promise] = cancellable(tasks());
setTimeout(cancel, 100);
promise.catch(console.log); // logs "Cancelled"
```

- **Explanation**: The generator yields a promise that resolves after 200ms, but the cancel function is called at 100ms. The generator receives the "Cancelled" error and the promise rejects with `"Cancelled"`.

#### Example 4

```javascript
function* tasks() {
  let result = 0; 
  yield new Promise(res => setTimeout(res, 100));
  result += yield new Promise(res => res(1)); 
  yield new Promise(res => setTimeout(res, 100)); 
  result += yield new Promise(res => res(1)); 
  return result;
}

const [cancel, promise] = cancellable(tasks());
promise.then(console.log); // resolves 2
```

- **Explanation**: The generator performs two asynchronous tasks, adds their results, and returns `2`. No cancellation occurs, so the promise resolves with `2`.

### Edge Case (Error Handling Example)

```javascript
function* tasks() {
  try {
    yield new Promise((resolve, reject) => reject("Promise Rejected"));
  } catch (e) {
    let a = yield new Promise(resolve => resolve(2));
    let b = yield new Promise(resolve => resolve(2)); 
    return a + b; 
  }
}

const [cancel, promise] = cancellable(tasks());
promise.then(console.log); // logs 4
```

- **Explanation**: The first yielded promise rejects immediately. The generator catches the error, yields two values (`2` and `2`), and returns their sum (`4`).

### Conclusion

This implementation of `cancellable` handles both cancellation and proper promise handling for generator functions. It ensures that if the operation is cancelled, the generator responds to the cancellation, and the promise either resolves or rejects as expected.

********************

# `cancellable.md`**&#x20;– Cancellable Generator Functions with Promises**

This problem combines three important JavaScript concepts:

1. **Generators** – pause and resume execution using `yield`.
2. **Promises** – handle asynchronous operations.
3. **Cancellation** – interrupt generator execution by injecting an error using `generator.throw()`.

The goal is to implement a function that:

- Executes a generator that yields Promises.
- Waits for each Promise to settle.
- Sends resolved values back using `generator.next(value)`.
- Sends rejected errors back using `generator.throw(error)`.
- Allows cancellation through a returned `cancel()` function.
- Resolves or rejects one outer Promise when execution finishes.

There is an important issue in your implementation: **the cancellation logic can race with an already-pending Promise, causing the generator to be resumed more than once.**

Let's understand the problem and correct it.

## **1. Understand generator execution**

Consider:

```javascript
function* tasks() {
  const first = yield Promise.resolve(10);

  const second = yield Promise.resolve(20);

  return first + second;
}

const generator = tasks();

console.log(generator.next());
console.log(generator.next(10));
console.log(generator.next(20));
```

Output:

```javascript
{ value: Promise { 10 }, done: false }
{ value: Promise { 20 }, done: false }
{ value: 30, done: true }
```

### **Important generator methods**

| Method          | Purpose                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| `next(value)`   | Resumes generator and provides a value to the current `yield`           |
| `throw(error)`  | Throws an error at the suspended `yield` expression                     |
| `return(value)` | Forces the generator to complete, executing applicable `finally` blocks |

The most important distinction:

- `next(value)` sends a successful result into the generator.
- `throw(error)` sends a failure into the generator.

## **2. Understand normal Promise execution**

```javascript
function* tasks() {
  const first = yield Promise.resolve(10);
  const second = yield Promise.resolve(20);

  return first + second;
}
```

Execution flow:

**generator.next()**

**yield Promise.resolve(10)**

**Promise resolves with 10**

**generator.next(10)**

**yield Promise.resolve(20)**

**Promise resolves with 20**

**generator.next(20)**

Completed: 30

## **3. Understand your original implementation**

Your implementation uses this recursive function:

```javascript
const handleYield = async (result) => {
  if (result.done) {
    resolve(result.value);
    return;
  }

  try {
    const value = await result.value;
    handleYield(generator.next(value));
  } catch (error) {
    handleYield(generator.throw(error));
  }
};
```

The logic is correct for basic Promise resolution and rejection.

However, consider this situation:

1. The generator yields a Promise that takes 5 seconds.
2. The Promise is still pending.
3. The user calls `cancel()` after 1 second.
4. `generator.throw("Cancelled")` resumes the generator.
5. The generator may finish or handle the cancellation.
6. The original Promise resolves after 5 seconds.
7. The original `handleYield()` continues and attempts to resume the generator again.

This creates a race condition.

A generator must not be resumed concurrently by multiple asynchronous paths.

## **4. Correct implementation with cancellation and race protection**

We need to manage three things:

- `settled`: whether the outer Promise has completed.
- `generation`: identifies the currently active asynchronous operation.
- `cancelled`: prevents repeated cancellation requests.

Here is a robust implementation:

```javascript
function cancellable(generatorOrFactory) {
  const generator =
    typeof generatorOrFactory === "function"
      ? generatorOrFactory()
      : generatorOrFactory;

  if (
    !generator ||
    typeof generator.next !== "function" ||
    typeof generator.throw !== "function"
  ) {
    throw new TypeError("Expected a generator or generator function");
  }

  let settled = false;
  let cancelled = false;
  let generation = 0;

  let resolvePromise;
  let rejectPromise;

  const promise = new Promise((resolve, reject) => {
    resolvePromise = resolve;
    rejectPromise = reject;
  });

  function resolveOnce(value) {
    if (settled) return;

    settled = true;
    resolvePromise(value);
  }

  function rejectOnce(error) {
    if (settled) return;

    settled = true;
    rejectPromise(error);
  }

  function advance(method, argument) {
    if (settled) return;

    let result;

    try {
      result = generator[method](argument);
    } catch (error) {
      rejectOnce(error);
      return;
    }

    if (result.done) {
      resolveOnce(result.value);
      return;
    }

    const currentGeneration = ++generation;

    Promise.resolve(result.value).then(
      value => {
        if (settled || currentGeneration !== generation) return;

        advance("next", value);
      },
      error => {
        if (settled || currentGeneration !== generation) return;

        advance("throw", error);
      }
    );
  }

  function cancel() {
    if (settled || cancelled) return;

    cancelled = true;

    // Invalidate the previous pending Promise.
    generation++;

    // Inject cancellation into the generator.
    advance("throw", new Error("Cancelled"));
  }

  // Start generator execution.
  advance("next");

  return [cancel, promise];
}
```

### **What does&#x20;**`generation`**&#x20;solve?**

Suppose the generator is waiting for a Promise.

```javascript
const currentGeneration = ++generation;
```

When cancellation happens:

```javascript
generation++;
```

The old Promise may still resolve, but its continuation checks:

```javascript
if (settled || currentGeneration !== generation) return;
```

Therefore, the old asynchronous operation cannot resume the generator.

This prevents multiple execution paths from resuming the same generator.

### **Why use&#x20;**`Promise.resolve()`**?**

```javascript
Promise.resolve(result.value)
```

It supports:

- Native Promises.
- Thenables (objects with a `.then()` method).
- Ordinary values.

The generator can therefore yield either a Promise or a regular value.

## **5. Important correction in your example usage**

Your implementation declares:

```javascript
function cancellable(generatorFunction) {
  const generator = generatorFunction();
}
```

This expects a **generator function**.

But your examples call:

```javascript
cancellable(tasks());
```

Here, `tasks()` already returns a generator object.

These are two different inputs:

```javascript
function* tasks() {
  yield Promise.resolve(10);
}

// Generator function
cancellable(tasks);

// Generator object
cancellable(tasks());
```

The improved implementation above supports both forms.

## **6. Understand cancellation with a practical example**

```javascript
function* tasks() {
  console.log("Task started");

  try {
    const result = yield new Promise(resolve => {
      setTimeout(() => resolve(100), 3000);
    });

    console.log("Result:", result);

    return "Completed";
  } catch (error) {
    console.log("Caught:", error.message);
    throw error;
  }
}

const [cancel, promise] = cancellable(tasks());

setTimeout(cancel, 1000);

promise
  .then(console.log)
  .catch(error => console.log(error.message));
```

Output:

```plaintext
Task started
Caught: Cancelled
Cancelled
```

Execution:

| Time  | Action                                               |
| ----- | ---------------------------------------------------- |
| 0 sec | Generator starts                                     |
| 0 sec | Generator yields a Promise                           |
| 1 sec | `cancel()` is called                                 |
| 1 sec | Cancellation error is injected                       |
| 1 sec | Generator catches and rethrows error                 |
| 1 sec | Outer Promise rejects                                |
| 3 sec | Original Promise resolves, but its result is ignored |

Race condition prevented

## **7. Can a generator catch the cancellation error?**

Yes. This is an important generator concept.

Consider:

```javascript
function* tasks() {
  try {
    yield new Promise(resolve => {
      setTimeout(resolve, 2000);
    });

    return "Success";
  } catch (error) {
    if (error.message === "Cancelled") {
      return "Cancellation handled";
    }

    throw error;
  }
}

const [cancel, promise] = cancellable(tasks());

setTimeout(cancel, 500);

promise.then(console.log).catch(console.error);
```

Output:

```plaintext
Cancellation handled
```

Why?

- `generator.throw()` injects the error at the suspended `yield`.
- The generator catches it.
- The generator returns a normal value.
- The outer Promise resolves successfully.

**Important:** Cancellation does not necessarily mean the outer Promise must reject. The generator can catch the cancellation error and recover.

## **8. Does cancellation stop the actual asynchronous operation?**

Not necessarily.

This is a very important senior-level distinction.

Consider:

```javascript
yield fetch("/api/users");
```

Calling `generator.throw()` interrupts the generator's progress, but it does not automatically abort the HTTP request.

The request may continue in the background.

To abort the actual request, use `AbortController`.

```javascript
function* tasks(controller) {
  try {
    const response = yield fetch("/api/users", {
      signal: controller.signal
    });

    return yield response.json();
  } finally {
    console.log("Generator cleanup executed");
  }
}

const controller = new AbortController();

const [cancel, promise] = cancellable(
  () => tasks(controller)
);
```

For this integration, cancellation must also call:

```javascript
controller.abort();
```

You can incorporate that into the cancellation function:

```javascript
function cancel() {
  if (settled || cancelled) return;

  cancelled = true;
  generation++;

  controller?.abort();

  advance("throw", new Error("Cancelled"));
}
```

Here `controller` must be available in the enclosing scope.

The distinction is:

| Operation                 | What it does                                               |
| ------------------------- | ---------------------------------------------------------- |
| `generator.throw()`       | Interrupts generator execution by injecting an error       |
| `AbortController.abort()` | Requests cancellation of supported asynchronous operations |
| `Promise` rejection       | Reports an asynchronous failure                            |
| `clearTimeout()`          | Cancels a scheduled timeout                                |

## **9. Important edge cases**

| Scenario                                    | Expected behavior                              |
| ------------------------------------------- | ---------------------------------------------- |
| Generator completes normally                | Outer Promise resolves                         |
| Yielded Promise resolves                    | Call `generator.next(value)`                   |
| Yielded Promise rejects                     | Call `generator.throw(error)`                  |
| Generator throws an error                   | Outer Promise rejects                          |
| Cancellation before completion              | Inject cancellation error                      |
| Generator catches cancellation              | It may continue or return normally             |
| Cancellation after completion               | No effect                                      |
| Pending Promise resolves after cancellation | Its stale result is ignored                    |
| Generator yields a normal value             | `Promise.resolve()` handles it                 |
| Generator has a `finally` block             | Cleanup executes when cancellation is injected |

### **One more important point:&#x20;**`finally`**&#x20;blocks**

```javascript
function* tasks() {
  try {
    yield new Promise(resolve => {
      setTimeout(resolve, 3000);
    });
  } finally {
    console.log("Cleanup executed");
  }
}

const [cancel, promise] = cancellable(tasks());

setTimeout(cancel, 500);

promise.catch(error => {
  console.log(error.message);
});
```

Output:

```plaintext
Cleanup executed
Cancelled
```

When `generator.throw()` injects the cancellation error, the generator enters its `finally` block before completing or propagating the error.

## **10. Original implementation vs improved implementation**

| Feature                         | Original implementation | Improved implementation |
| ------------------------------- | ----------------------- | ----------------------- |
| Promise resolution              | Yes                     | Yes                     |
| Promise rejection               | Yes                     | Yes                     |
| Generator error handling        | Basic                   | Yes                     |
| Cancellation                    | Yes, basic              | Yes                     |
| Pending Promise race protection | No                      | Yes                     |
| Prevent multiple settlement     | No explicit guard       | Yes                     |
| Supports generator function     | Yes                     | Yes                     |
| Supports generator object       | No                      | Yes                     |
| Handles cancellation recovery   | Basic                   | Yes                     |
| Ignores stale Promise results   | No                      | Yes                     |

## **11. Senior JavaScript interview questions**

1. What is the difference between `generator.next()` and `generator.throw()`?
2. What happens when a Promise yielded by a generator rejects?
3. How does `generator.throw()` inject an error into a generator?
4. What is the difference between `generator.throw()` and `generator.return()`?
5. Why can cancellation cause a race condition?
6. Why do we need a `settled` flag?
7. What is the purpose of the generation counter?
8. Does cancelling a generator automatically cancel its pending HTTP request?
9. What happens if a generator catches the cancellation error?
10. Why is `Promise.resolve()` useful when handling yielded values?
11. How does a generator's `finally` block behave during cancellation?
12. What happens if cancellation is called after the generator has completed?

## **12. Quick comparison:&#x20;**`next()`**,&#x20;**`throw()`**, and&#x20;**`return()`

| Method          | Behavior                                                           |
| --------------- | ------------------------------------------------------------------ |
| `next(value)`   | Resume generator with a successful value                           |
| `throw(error)`  | Inject an error at the suspended `yield`                           |
| `return(value)` | Force generator completion and execute applicable `finally` blocks |

Example:

```javascript
function* example() {
  try {
    const value = yield "Waiting";
    return value;
  } catch (error) {
    return "Error handled";
  } finally {
    console.log("Cleanup");
  }
}

const generator = example();

console.log(generator.next());
// { value: "Waiting", done: false }

console.log(generator.throw(new Error("Failed")));
// Cleanup
// { value: "Error handled", done: true }
```

## **13. Interview practice quiz**

**Cancellable generator quiz**

5/5 answered

**1. Which generator method injects an error at the suspended yield?**

next()

throw()

return()

Incorrect — throw() injects an exception at the suspended yield expression.

**2. Why is a generation counter useful?**

To count yielded values

To ignore stale Promise completions

To restart the generator

Incorrect — It prevents an old pending Promise from resuming the generator after cancellation.

**3. Does generator.throw() abort a pending fetch request?**

Yes, automatically

No

Only in React

Correct — It interrupts generator execution, not the underlying network operation.

**4. What happens if the generator catches the cancellation error and returns a value?**

The outer Promise can resolve

The outer Promise must reject

The generator restarts

Correct — A handled cancellation error can result in normal generator completion.

**5. Which method forces a generator to complete?**

next()

throw()

return()

Correct — return() completes the generator and executes applicable finally blocks.

# **3/5 correct**

Try again

**Senior interview takeaway:** This problem is about coordinating a generator with asynchronous Promises. The key challenge is not simply injecting a cancellation error; it is ensuring that a pending Promise cannot resume a generator after cancellation has already changed its execution state. Use `generator.throw()` for cooperative generator cancellation and `AbortController` when the underlying asynchronous operation must also be stopped.

**************************

# `cancellable.md`**&#x20;– Cancellable Generator Functions with Promises**

This problem combines three important JavaScript concepts:

1. **Generators** – pause and resume execution using `yield`.
2. **Promises** – handle asynchronous operations.
3. **Cancellation** – interrupt generator execution by injecting an error using `generator.throw()`.

The goal is to implement a function that:

- Executes a generator that yields Promises.
- Waits for each Promise to settle.
- Sends resolved values back using `generator.next(value)`.
- Sends rejected errors back using `generator.throw(error)`.
- Allows cancellation through a returned `cancel()` function.
- Resolves or rejects one outer Promise when execution finishes.

There is an important issue in your implementation: **the cancellation logic can race with an already-pending Promise, causing the generator to be resumed more than once.**

Let's understand the problem and correct it.

## **1. Understand generator execution**

Consider:

```javascript
function* tasks() {
  const first = yield Promise.resolve(10);

  const second = yield Promise.resolve(20);

  return first + second;
}

const generator = tasks();

console.log(generator.next());
console.log(generator.next(10));
console.log(generator.next(20));
```

Output:

```javascript
{ value: Promise { 10 }, done: false }
{ value: Promise { 20 }, done: false }
{ value: 30, done: true }
```

### **Important generator methods**

| Method          | Purpose                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| `next(value)`   | Resumes generator and provides a value to the current `yield`           |
| `throw(error)`  | Throws an error at the suspended `yield` expression                     |
| `return(value)` | Forces the generator to complete, executing applicable `finally` blocks |

The most important distinction:

- `next(value)` sends a successful result into the generator.
- `throw(error)` sends a failure into the generator.

## **2. Understand normal Promise execution**

```javascript
function* tasks() {
  const first = yield Promise.resolve(10);
  const second = yield Promise.resolve(20);

  return first + second;
}
```

Execution flow:

**generator.next()**

**yield Promise.resolve(10)**

**Promise resolves with 10**

**generator.next(10)**

**yield Promise.resolve(20)**

**Promise resolves with 20**

**generator.next(20)**

Completed: 30

## **3. Understand your original implementation**

Your implementation uses this recursive function:

```javascript
const handleYield = async (result) => {
  if (result.done) {
    resolve(result.value);
    return;
  }

  try {
    const value = await result.value;
    handleYield(generator.next(value));
  } catch (error) {
    handleYield(generator.throw(error));
  }
};
```

The logic is correct for basic Promise resolution and rejection.

However, consider this situation:

1. The generator yields a Promise that takes 5 seconds.
2. The Promise is still pending.
3. The user calls `cancel()` after 1 second.
4. `generator.throw("Cancelled")` resumes the generator.
5. The generator may finish or handle the cancellation.
6. The original Promise resolves after 5 seconds.
7. The original `handleYield()` continues and attempts to resume the generator again.

This creates a race condition.

A generator must not be resumed concurrently by multiple asynchronous paths.

## **4. Correct implementation with cancellation and race protection**

We need to manage three things:

- `settled`: whether the outer Promise has completed.
- `generation`: identifies the currently active asynchronous operation.
- `cancelled`: prevents repeated cancellation requests.

Here is a robust implementation:

```javascript
function cancellable(generatorOrFactory) {
  const generator =
    typeof generatorOrFactory === "function"
      ? generatorOrFactory()
      : generatorOrFactory;

  if (
    !generator ||
    typeof generator.next !== "function" ||
    typeof generator.throw !== "function"
  ) {
    throw new TypeError("Expected a generator or generator function");
  }

  let settled = false;
  let cancelled = false;
  let generation = 0;

  let resolvePromise;
  let rejectPromise;

  const promise = new Promise((resolve, reject) => {
    resolvePromise = resolve;
    rejectPromise = reject;
  });

  function resolveOnce(value) {
    if (settled) return;

    settled = true;
    resolvePromise(value);
  }

  function rejectOnce(error) {
    if (settled) return;

    settled = true;
    rejectPromise(error);
  }

  function advance(method, argument) {
    if (settled) return;

    let result;

    try {
      result = generator[method](argument);
    } catch (error) {
      rejectOnce(error);
      return;
    }

    if (result.done) {
      resolveOnce(result.value);
      return;
    }

    const currentGeneration = ++generation;

    Promise.resolve(result.value).then(
      value => {
        if (settled || currentGeneration !== generation) return;

        advance("next", value);
      },
      error => {
        if (settled || currentGeneration !== generation) return;

        advance("throw", error);
      }
    );
  }

  function cancel() {
    if (settled || cancelled) return;

    cancelled = true;

    // Invalidate the previous pending Promise.
    generation++;

    // Inject cancellation into the generator.
    advance("throw", new Error("Cancelled"));
  }

  // Start generator execution.
  advance("next");

  return [cancel, promise];
}
```

### **What does&#x20;**`generation`**&#x20;solve?**

Suppose the generator is waiting for a Promise.

```javascript
const currentGeneration = ++generation;
```

When cancellation happens:

```javascript
generation++;
```

The old Promise may still resolve, but its continuation checks:

```javascript
if (settled || currentGeneration !== generation) return;
```

Therefore, the old asynchronous operation cannot resume the generator.

This prevents multiple execution paths from resuming the same generator.

### **Why use&#x20;**`Promise.resolve()`**?**

```javascript
Promise.resolve(result.value)
```

It supports:

- Native Promises.
- Thenables (objects with a `.then()` method).
- Ordinary values.

The generator can therefore yield either a Promise or a regular value.

## **5. Important correction in your example usage**

Your implementation declares:

```javascript
function cancellable(generatorFunction) {
  const generator = generatorFunction();
}
```

This expects a **generator function**.

But your examples call:

```javascript
cancellable(tasks());
```

Here, `tasks()` already returns a generator object.

These are two different inputs:

```javascript
function* tasks() {
  yield Promise.resolve(10);
}

// Generator function
cancellable(tasks);

// Generator object
cancellable(tasks());
```

The improved implementation above supports both forms.

## **6. Understand cancellation with a practical example**

```javascript
function* tasks() {
  console.log("Task started");

  try {
    const result = yield new Promise(resolve => {
      setTimeout(() => resolve(100), 3000);
    });

    console.log("Result:", result);

    return "Completed";
  } catch (error) {
    console.log("Caught:", error.message);
    throw error;
  }
}

const [cancel, promise] = cancellable(tasks());

setTimeout(cancel, 1000);

promise
  .then(console.log)
  .catch(error => console.log(error.message));
```

Output:

```plaintext
Task started
Caught: Cancelled
Cancelled
```

Execution:

| Time  | Action                                               |
| ----- | ---------------------------------------------------- |
| 0 sec | Generator starts                                     |
| 0 sec | Generator yields a Promise                           |
| 1 sec | `cancel()` is called                                 |
| 1 sec | Cancellation error is injected                       |
| 1 sec | Generator catches and rethrows error                 |
| 1 sec | Outer Promise rejects                                |
| 3 sec | Original Promise resolves, but its result is ignored |

Race condition prevented

## **7. Can a generator catch the cancellation error?**

Yes. This is an important generator concept.

Consider:

```javascript
function* tasks() {
  try {
    yield new Promise(resolve => {
      setTimeout(resolve, 2000);
    });

    return "Success";
  } catch (error) {
    if (error.message === "Cancelled") {
      return "Cancellation handled";
    }

    throw error;
  }
}

const [cancel, promise] = cancellable(tasks());

setTimeout(cancel, 500);

promise.then(console.log).catch(console.error);
```

Output:

```plaintext
Cancellation handled
```

Why?

- `generator.throw()` injects the error at the suspended `yield`.
- The generator catches it.
- The generator returns a normal value.
- The outer Promise resolves successfully.

**Important:** Cancellation does not necessarily mean the outer Promise must reject. The generator can catch the cancellation error and recover.

## **8. Does cancellation stop the actual asynchronous operation?**

Not necessarily.

This is a very important senior-level distinction.

Consider:

```javascript
yield fetch("/api/users");
```

Calling `generator.throw()` interrupts the generator's progress, but it does not automatically abort the HTTP request.

The request may continue in the background.

To abort the actual request, use `AbortController`.

```javascript
function* tasks(controller) {
  try {
    const response = yield fetch("/api/users", {
      signal: controller.signal
    });

    return yield response.json();
  } finally {
    console.log("Generator cleanup executed");
  }
}

const controller = new AbortController();

const [cancel, promise] = cancellable(
  () => tasks(controller)
);
```

For this integration, cancellation must also call:

```javascript
controller.abort();
```

You can incorporate that into the cancellation function:

```javascript
function cancel() {
  if (settled || cancelled) return;

  cancelled = true;
  generation++;

  controller?.abort();

  advance("throw", new Error("Cancelled"));
}
```

Here `controller` must be available in the enclosing scope.

The distinction is:

| Operation                 | What it does                                               |
| ------------------------- | ---------------------------------------------------------- |
| `generator.throw()`       | Interrupts generator execution by injecting an error       |
| `AbortController.abort()` | Requests cancellation of supported asynchronous operations |
| `Promise` rejection       | Reports an asynchronous failure                            |
| `clearTimeout()`          | Cancels a scheduled timeout                                |

## **9. Important edge cases**

| Scenario                                    | Expected behavior                              |
| ------------------------------------------- | ---------------------------------------------- |
| Generator completes normally                | Outer Promise resolves                         |
| Yielded Promise resolves                    | Call `generator.next(value)`                   |
| Yielded Promise rejects                     | Call `generator.throw(error)`                  |
| Generator throws an error                   | Outer Promise rejects                          |
| Cancellation before completion              | Inject cancellation error                      |
| Generator catches cancellation              | It may continue or return normally             |
| Cancellation after completion               | No effect                                      |
| Pending Promise resolves after cancellation | Its stale result is ignored                    |
| Generator yields a normal value             | `Promise.resolve()` handles it                 |
| Generator has a `finally` block             | Cleanup executes when cancellation is injected |

### **One more important point:&#x20;**`finally`**&#x20;blocks**

```javascript
function* tasks() {
  try {
    yield new Promise(resolve => {
      setTimeout(resolve, 3000);
    });
  } finally {
    console.log("Cleanup executed");
  }
}

const [cancel, promise] = cancellable(tasks());

setTimeout(cancel, 500);

promise.catch(error => {
  console.log(error.message);
});
```

Output:

```plaintext
Cleanup executed
Cancelled
```

When `generator.throw()` injects the cancellation error, the generator enters its `finally` block before completing or propagating the error.

## **10. Original implementation vs improved implementation**

| Feature                         | Original implementation | Improved implementation |
| ------------------------------- | ----------------------- | ----------------------- |
| Promise resolution              | Yes                     | Yes                     |
| Promise rejection               | Yes                     | Yes                     |
| Generator error handling        | Basic                   | Yes                     |
| Cancellation                    | Yes, basic              | Yes                     |
| Pending Promise race protection | No                      | Yes                     |
| Prevent multiple settlement     | No explicit guard       | Yes                     |
| Supports generator function     | Yes                     | Yes                     |
| Supports generator object       | No                      | Yes                     |
| Handles cancellation recovery   | Basic                   | Yes                     |
| Ignores stale Promise results   | No                      | Yes                     |

## **11. Senior JavaScript interview questions**

1. What is the difference between `generator.next()` and `generator.throw()`?
2. What happens when a Promise yielded by a generator rejects?
3. How does `generator.throw()` inject an error into a generator?
4. What is the difference between `generator.throw()` and `generator.return()`?
5. Why can cancellation cause a race condition?
6. Why do we need a `settled` flag?
7. What is the purpose of the generation counter?
8. Does cancelling a generator automatically cancel its pending HTTP request?
9. What happens if a generator catches the cancellation error?
10. Why is `Promise.resolve()` useful when handling yielded values?
11. How does a generator's `finally` block behave during cancellation?
12. What happens if cancellation is called after the generator has completed?

## **12. Quick comparison:&#x20;**`next()`**,&#x20;**`throw()`**, and&#x20;**`return()`

| Method          | Behavior                                                           |
| --------------- | ------------------------------------------------------------------ |
| `next(value)`   | Resume generator with a successful value                           |
| `throw(error)`  | Inject an error at the suspended `yield`                           |
| `return(value)` | Force generator completion and execute applicable `finally` blocks |

Example:

```javascript
function* example() {
  try {
    const value = yield "Waiting";
    return value;
  } catch (error) {
    return "Error handled";
  } finally {
    console.log("Cleanup");
  }
}

const generator = example();

console.log(generator.next());
// { value: "Waiting", done: false }

console.log(generator.throw(new Error("Failed")));
// Cleanup
// { value: "Error handled", done: true }
```

## **13. Interview practice quiz**

**Cancellable generator quiz**

5/5 answered

**1. Which generator method injects an error at the suspended yield?**

next()

throw()

return()

Incorrect — throw() injects an exception at the suspended yield expression.

**2. Why is a generation counter useful?**

To count yielded values

To ignore stale Promise completions

To restart the generator

Incorrect — It prevents an old pending Promise from resuming the generator after cancellation.

**3. Does generator.throw() abort a pending fetch request?**

Yes, automatically

No

Only in React

Correct — It interrupts generator execution, not the underlying network operation.

**4. What happens if the generator catches the cancellation error and returns a value?**

The outer Promise can resolve

The outer Promise must reject

The generator restarts

Correct — A handled cancellation error can result in normal generator completion.

**5. Which method forces a generator to complete?**

next()

throw()

return()

Correct — return() completes the generator and executes applicable finally blocks.

# **3/5 correct**

Try again

**Senior interview takeaway:** This problem is about coordinating a generator with asynchronous Promises. The key challenge is not simply injecting a cancellation error; it is ensuring that a pending Promise cannot resume a generator after cancellation has already changed its execution state. Use `generator.throw()` for cooperative generator cancellation and `AbortController` when the underlying asynchronous operation must also be stopped.
