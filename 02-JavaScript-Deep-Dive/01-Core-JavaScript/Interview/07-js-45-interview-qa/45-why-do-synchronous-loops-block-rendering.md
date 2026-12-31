# Why do synchronous loops block rendering?

#### 45. Why do synchronous loops block rendering?

Browsers execute JavaScript and screen repaints on the main thread. A synchronous loop (like `while(true)` or long `for` iterations) retains full control of the CPU call stack, preventing the Event Loop from reaching the Rendering Pipeline until the script completely yields execution.

```javascript
document.getElementById('blockBtn').addEventListener('click', () => {
  const start = Date.now();
  // Synchronously holds the main thread for 3 seconds
  while (Date.now() - start < 3000) {}
  
  console.log('3 seconds passed. UI unblocked.');
});

```

Here is a code debugging challenge that combines **event loop microtasks/macrotasks**, **closures**, and **variable scope**.

Examine the code below and identify the bugs causing unexpected behavior.

---

### The Buggy Code

```javascript
function createBatchProcessor() {
  var tasks = ['Task A', 'Task B', 'Task C'];
  var callbacks = [];

  // Bug Area 1: Loop, scope, and closures
  for (var i = 0; i < tasks.length; i++) {
    callbacks.push(function () {
      console.log(`[Processing] Index: ${i}, Item: ${tasks[i]}`);
    });
  }

  return {
    run: function () {
      console.log('--- Batch Execution Started ---');

      // Schedule macrotask
      setTimeout(function () {
        console.log('1. Timeout Callback Executed');
      }, 0);

      // Execute registered callbacks synchronously
      for (var j = 0; j < callbacks.length; j++) {
        callbacks[j]();
      }

      // Schedule microtask
      Promise.resolve().then(function () {
        console.log('2. Promise Microtask Executed');
      });

      // Schedule another microtask
      queueMicrotask(function () {
        console.log('3. QueueMicrotask Executed');
      });

      console.log('--- Batch Execution Scheduled ---');
    },
  };
}

const processor = createBatchProcessor();
processor.run();

```

---

### Your Challenge

1. **Predict the Exact Output:** What will be printed to the console when `processor.run()` is called, in exact order?
2. **Identify the Scope & Closure Bug:** Why does the output for `tasks[i]` inside `callbacks[j]()` fail to log `'Task A'`, `'Task B'`, and `'Task C'`?
3. **Identify the Event Loop Execution Order:** In what exact sequence do the console logs fire between the synchronous loop, `setTimeout`, `Promise.resolve().then`, and `queueMicrotask`—and why?
4. **Fix the Code:** Rewrite the snippet so that:

* Each callback logs its corresponding item correctly (`Index: 0, Item: Task A`, etc.).
* The event loop execution matches standard expectation.

Here is the complete, step-by-step breakdown of the execution order, the underlying bugs, and the corrected implementation.

---

### 1. Predicted Output of the Buggy Code

If you run the buggy code as written, this is the exact output printed to the console:

```text
--- Batch Execution Started ---
[Processing] Index: 3, Item: undefined
[Processing] Index: 3, Item: undefined
[Processing] Index: 3, Item: undefined
--- Batch Execution Scheduled ---
2. Promise Microtask Executed
3. QueueMicrotask Executed
1. Timeout Callback Executed

```

---

### 2. Explanation of the Bugs

#### Bug 1: `var` Hoisting & Closure Bug (Scope & Variables)

* **What went wrong:** Inside the `for` loop, `var i = 0` declares a variable with **function scope** (shared across the entire `createBatchProcessor` function context), not block scope.
* **Why it breaks:** The array of functions inside `callbacks` closed over the *reference* to `i`, not the primitive value of `i` at each iteration pass. By the time the synchronous loop finished, `i` had incremented to `3`.
* **The Result:** When the callbacks are called in `run()`, all three closures look up the same shared variable `i` (which is `3`). `tasks[3]` evaluates to `undefined`.

#### Bug 2: Misinterpreting Event Loop Execution Order

Here is how the JavaScript engine schedules and executes each statement inside `run()`:

1. **Synchronous Code Phase:**

* `console.log('--- Batch Execution Started ---')` executes immediately.
* `setTimeout(..., 0)` registers a callback with the Web APIs and schedules it for the **Macrotask Queue**.
* The `for (var j = 0; j < callbacks.length; j++)` loop executes **synchronously** right away, invoking all three callback closures.
* `Promise.resolve().then(...)` pushes its callback into the **Microtask Queue**.
* `queueMicrotask(...)` pushes its callback into the **Microtask Queue** directly behind the Promise callback.
* `console.log('--- Batch Execution Scheduled ---')` executes immediately.

1. **Microtask Queue Drain Phase (First Priority after Call Stack clears):**

* The Call Stack is now empty. The Event Loop drains the Microtask Queue completely before picking up any macrotasks:
* Executes Promise microtask: `'2. Promise Microtask Executed'`
* Executes queueMicrotask: `'3. QueueMicrotask Executed'`

1. **Macrotask Queue Phase (Lowest Priority):**

* The Event Loop picks up the `setTimeout` callback from the Macrotask Queue:
* Executes timer callback: `'1. Timeout Callback Executed'`

---

### 3. The Corrected Code

To fix the closure bug, change `var i` to `let i`. Using `let` creates a **new block-scoped binding** for `i` on every iteration pass of the loop, ensuring each callback function closes over its own distinct `i` value.

```javascript
function createBatchProcessor() {
  const tasks = ['Task A', 'Task B', 'Task C'];
  const callbacks = [];

  // FIX: Use 'let' instead of 'var' to create a new lexical binding per iteration
  for (let i = 0; i < tasks.length; i++) {
    callbacks.push(function () {
      console.log(`[Processing] Index: ${i}, Item: ${tasks[i]}`);
    });
  }

  return {
    run: function () {
      console.log('--- Batch Execution Started ---');

      // Macrotask
      setTimeout(function () {
        console.log('1. Timeout Callback Executed');
      }, 0);

      // Synchronous execution of registered callbacks
      for (let j = 0; j < callbacks.length; j++) {
        callbacks[j]();
      }

      // Microtask 1
      Promise.resolve().then(function () {
        console.log('2. Promise Microtask Executed');
      });

      // Microtask 2
      queueMicrotask(function () {
        console.log('3. QueueMicrotask Executed');
      });

      console.log('--- Batch Execution Scheduled ---');
    },
  };
}

const processor = createBatchProcessor();
processor.run();

```

---

### Expected Output from the Fixed Code

```text
--- Batch Execution Started ---
[Processing] Index: 0, Item: Task A
[Processing] Index: 1, Item: Task B
[Processing] Index: 2, Item: Task C
--- Batch Execution Scheduled ---
2. Promise Microtask Executed
3. QueueMicrotask Executed
1. Timeout Callback Executed

```
