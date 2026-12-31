The JavaScript runtime coordinates synchronous and asynchronous execution using a single main-thread **Call Stack**, an **Event Loop**, and two distinct FIFO priority queues: the **Microtask Queue** and the **Task (Macrotask) Queue**.

---

### Core Runtime Architecture

```
                                  ┌───────────────────────────┐
                                  │        CALL STACK         │
                                  │ [ Function Exec Context ] │
                                  │ [  Global Exec Context  ] │
                                  └─────────────┬─────────────┘
                                                │ (When Stack is Empty)
                                                ▼
                                    ┌───────────────────────┐
                                    │      EVENT LOOP       │
                                    └───────────┬───────────┘
                                                │
                 ┌──────────────────────────────┴──────────────────────────────┐
                 ▼                                                             ▼
    ┌───────────────────────────┐                                 ┌───────────────────────────┐
    │     MICROTASK QUEUE       │                                 │    TASK (MACROTASK) QUEUE │
    │ (High Priority / Drains)  │                                 │    (One per Event Loop)   │
    ├───────────────────────────┤                                 ├───────────────────────────┤
    │ • Promises (.then/catch)  │                                 │ • setTimeout / setInterval│
    │ • queueMicrotask()        │                                 │ • setImmediate (Node.js)  │
    │ • MutationObserver        │                                 │ • UI Events (click/input) │
    │ • process.nextTick (Node) │                                 │ • I/O operations & fetch  │
    └───────────────────────────┘                                 └───────────────────────────┘

```

---

### The Event Loop Turn: Step-by-Step Coordination

The Event Loop constantly evaluates whether to yield to rendering, process pending tasks, or flush microtasks. Each tick follows this strict sequence:

1. **Synchronous Call Stack Drain:**
Execute synchronous code. Every function call creates a new **Function Execution Context** pushed onto the Call Stack. The stack executes until completely empty.

2. **Complete Microtask Queue Drain (Drain to Exhaustion):**
Once the Call Stack is clear, the Event Loop checks the **Microtask Queue**.

* It pops microtasks one by one, pushes them onto the Call Stack, and runs them.
* **Crucial Behavior:** If a running microtask schedules *another* microtask, the new one is added to the **current queue** and processed in the *same cycle*. The engine does not proceed until the microtask queue is completely empty ($0$ items).

1. **Render Pipeline Check (Browser Only):**
The browser checks if a frame render is due (typically every $16.6\text{ ms}$ for 60Hz displays). If due:

* Runs `requestAnimationFrame` callbacks.
* Performs Style, Layout, and Paint passes.

1. **Pick Exactly ONE Macrotask:**
The Event Loop picks the oldest task from the **Task Queue** (e.g., a resolved `setTimeout` callback).

* Pushes that task's callback onto the Call Stack as a new Execution Context.
* Runs the task to completion.

1. **Repeat Loop:**
Immediately after that single task finishes, loop back to **Step 2 (Drain Microtasks)** before picking the next macrotask.

---

### Code Execution Trace Example

```javascript
console.log('1. Synchronous Start');

setTimeout(() => {
  console.log('2. Timeout Callback (Macrotask 1)');
  
  Promise.resolve().then(() => {
    console.log('3. Microtask inside Macrotask 1');
  });
}, 0);

Promise.resolve()
  .then(() => {
    console.log('4. Promise Microtask 1');
    queueMicrotask(() => console.log('5. Nested Microtask'));
  })
  .then(() => {
    console.log('6. Promise Microtask 2');
  });

console.log('7. Synchronous End');

```

#### Execution Breakdown

1. **Synchronous Pass:**

* Logs `1. Synchronous Start`.
* Enqueues `setTimeout` callback into the **Task (Macrotask) Queue**.
* Enqueues Promise callback (`4`) into the **Microtask Queue**.
* Logs `7. Synchronous End`.
* *Call Stack is now empty.*

1. **Drain Microtask Queue:**

* Runs `4. Promise Microtask 1`.
* Enqueues `5. Nested Microtask` into the active microtask queue.
* Runs `6. Promise Microtask 2` and `5. Nested Microtask`.
* *Microtask Queue is now empty.*

1. **Run 1 Macrotask:**

* Picks `setTimeout` callback. Logs `2. Timeout Callback (Macrotask 1)`.
* Enqueues `3. Microtask inside Macrotask 1`.

1. **Drain Microtask Queue again:**

* Runs `3. Microtask inside Macrotask 1`.

<details><summary>Show Output</summary>


```text
1. Synchronous Start
7. Synchronous End
4. Promise Microtask 1
6. Promise Microtask 2
5. Nested Microtask
2. Timeout Callback (Macrotask 1)
3. Microtask inside Macrotask 1

```

---


</details>

### Macrotasks vs. Microtasks Comparison

| Dimension             | Microtasks                                                                                                              | Tasks (Macrotasks)                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Typical APIs**      | `Promise.then/catch/finally`, `queueMicrotask`, `MutationObserver`, `process.nextTick`                                  | `setTimeout`, `setInterval`, `setImmediate`, UI click/input events, network I/O                      |
| **Execution Cadence** | **All pending microtasks** are executed to completion before anything else.                                             | **Only 1 task** is executed per turn of the event loop.                                              |
| **Starvation Risk**   | **High:** An infinite recursive microtask loop (`queueMicrotask(fn)`) blocks the UI and freezes the browser completely. | **Low:** Macrotasks yield control back to the event loop, microtasks, and rendering after each task. |
| **UI Rendering**      | Runs **before** DOM re-rendering and layout passes.                                                                     | UI renders can happen **between** individual macrotasks.                                             |

---

### Practical Implications for App Architecture

* **State Batching in React:** React uses microtasks and transitions to batch multiple state updates together into a single reconciliation pass before rendering occurs.
* **Deferring Long Computations:** If a background task is freezing the UI, splitting it with `queueMicrotask()` will **not** fix the freeze (since microtasks block rendering). Instead, chunk it using `setTimeout(fn, 0)`, `scheduler.yield()`, or `requestIdleCallback()`.

*********************************

# **JavaScript Event Loop — Microtasks, Macrotasks, Call Stack, and Execution Contexts**

Your notes cover the main concepts correctly, but a few details need correction, especially around browser rendering, task scheduling, and React state batching.

For senior React interviews, understand these four concepts together:

1. **Execution Context:** Holds the execution state of JavaScript code.
2. **Call Stack:** Tracks the currently executing functions and their execution contexts.
3. **Microtask Queue:** Holds Promise reactions and other microtasks.
4. **Task Queue (Macrotask Queue):** Holds scheduled tasks such as timers and user interaction callbacks.

The Event Loop coordinates when tasks execute. It does not execute JavaScript itself independently of the Call Stack.

## **1. Understanding the runtime architecture**

[JavaScript and the event queue! - DEV Community](https://images.openai.com/static-rsc-4/NuWZDTi3U5FG8wZxvc0D-atmvsxs69Q4UhI6jdjWBGl1FR7H33Zm__nDMVADmLnw8-qB5IrEX8_Apkun3SRZlKnnEGjqRCNtd4S0D_hiMERnZ2Ha4Ay4TdUyNuFwrNVYowrsSoquJqkLjOCZp5TWr66rPk-BrJygjp9RbW1g4RU?purpose=inline)

[dev.to](https://dev.to/darken/javascript-and-the-event-loop-5dpb?utm_source=chatgpt.com)

| Component          | Responsibility                                                          |
| ------------------ | ----------------------------------------------------------------------- |
| Execution Context  | Maintains the state needed to execute JavaScript code                   |
| Call Stack         | Tracks active execution contexts                                        |
| Web APIs           | Browser-provided capabilities such as timers, DOM events and networking |
| Microtask Queue    | Schedules Promise reactions and microtasks                              |
| Task Queue         | Schedules timer callbacks, event callbacks and other tasks              |
| Event Loop         | Coordinates task execution and microtask checkpoints                    |
| Rendering Pipeline | Updates browser presentation when a rendering opportunity occurs        |

**Important:** Execution Context and Call Stack are not two separate queues. An execution context is pushed onto the Call Stack when execution begins.

## **2. Execution Context and Call Stack**

Whenever JavaScript executes a function, the engine establishes the execution state for that function.

JavaScript commonly uses three conceptual types of execution contexts:

| Execution Context          | Description                                   |
| -------------------------- | --------------------------------------------- |
| Global Execution Context   | Created for the global script                 |
| Function Execution Context | Created when a function is invoked            |
| Eval Execution Context     | Associated with evaluated code using `eval()` |

Example:

```javascript
var company = "ABC";

function first() {
  var department = "IT";

  second();
}

function second() {
  var employee = "John";

  console.log(employee);
}

first();
```

### **Execution sequence**

1. Global Execution Context is established.
2. `first()` is invoked.
3. First Function Execution Context is pushed onto the Call Stack.
4. `second()` is invoked.
5. Second Function Execution Context is pushed onto the Call Stack.
6. `console.log()` executes.
7. `second()` returns and its context is removed.
8. `first()` returns and its context is removed.
9. Global execution continues.

**Call Stack while **`second()`** executes**

Currently executing

**second()**

**first()**

**Global Execution Context**

The most recently invoked function is at the top of the stack.

**Interview takeaway:** JavaScript executes synchronous code using the Call Stack. A function must return before the previous function can continue executing.

## **3. Microtask Queue**

Microtasks are scheduled callbacks that execute at a microtask checkpoint, normally after the current JavaScript execution has completed.

Common examples:

| API                        | Queue                                                     |
| -------------------------- | --------------------------------------------------------- |
| `Promise.then()`           | Microtask                                                 |
| `Promise.catch()`          | Microtask                                                 |
| `Promise.finally()`        | Microtask                                                 |
| `queueMicrotask()`         | Microtask                                                 |
| `MutationObserver`         | Microtask                                                 |
| `async/await` continuation | Microtask                                                 |
| `process.nextTick()`       | Node.js-specific queue, separate from standard microtasks |

### **Example**

```javascript
console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise callback");
});

queueMicrotask(() => {
  console.log("Queue microtask");
});

console.log("End");
```

<details><summary>Show Output</summary>


```plaintext
Start
End
Promise callback
Queue microtask
```


</details>

### **Why?**

* `Start` executes synchronously.
* Promise reaction is queued as a microtask.
* `queueMicrotask()` adds another microtask.
* `End` executes synchronously.
* Once the current script finishes, microtasks execute in FIFO order.

### **Important: Microtasks can schedule more microtasks**

```javascript
console.log("A");

Promise.resolve().then(() => {
  console.log("B");

  queueMicrotask(() => {
    console.log("C");
  });
});

Promise.resolve().then(() => {
  console.log("D");
});

console.log("E");
```

<details><summary>Show Output</summary>


```plaintext
A
E
B
D
C
```

Explanation:

1. `A` and `E` execute synchronously.
2. First Promise callback is queued.
3. Second Promise callback is queued.
4. First callback logs `B` and queues `C`.
5. Second callback logs `D`.
6. Newly queued microtask logs `C`.

The microtask queue is drained until empty, including newly scheduled microtasks.


</details>

## **4. Macrotask Queue (Task Queue)**

A macrotask is commonly used as an informal name for a task scheduled by the runtime.

Examples:

| API              | Scheduling category               |
| ---------------- | --------------------------------- |
| `setTimeout()`   | Timer task                        |
| `setInterval()`  | Timer task                        |
| DOM click event  | User interaction task             |
| Keyboard event   | User interaction task             |
| `MessageChannel` | Message task                      |
| `setImmediate()` | Node.js check-phase callback      |
| I/O callbacks    | Runtime-dependent task scheduling |

**Important corrections to your notes:**

* Browsers have multiple task sources, not necessarily one universal FIFO macrotask queue.
* `fetch()` itself does not simply put its callback into a macrotask queue. Its Promise reactions execute as microtasks when the Promise settles.
* `requestAnimationFrame()` is not a macrotask. It is part of browser rendering-update scheduling.
* `process.nextTick()` is not an ordinary Promise microtask in Node.js.

### **Example**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer 1");
}, 0);

setTimeout(() => {
  console.log("Timer 2");
}, 0);

console.log("End");
```

<details><summary>Show Output</summary>


```plaintext
Start
End
Timer 1
Timer 2
```

The synchronous code executes first. The eligible timer callbacks execute later.

Remember that `setTimeout(callback, 0)` means the callback becomes eligible after the minimum delay and scheduling constraints. It does not mean immediate execution.


</details>

## **5. How the Event Loop coordinates everything**

Your original explanation says the Event Loop follows a strict sequence of synchronous execution, microtasks, rendering, and exactly one macrotask.

That is a useful teaching model, but it is not a fully accurate specification of browser scheduling.

A better simplified browser model is:

**Execute current JavaScript**

Call Stack runs until the current task or script completes.

**Microtask checkpoint**

Drain queued microtasks until empty.

**Rendering opportunity**

If appropriate, process animation callbacks and rendering updates.

**Select another eligible task**

For example, a timer or user interaction task.

**Repeat**

Conceptual browser scheduling model, not a guaranteed fixed sequence of rendering and task execution.

### **Important browser scheduling rules**

1. JavaScript runs to completion for the current task.
2. Microtask checkpoints drain queued microtasks.
3. Rendering opportunities are determined by the browser.
4. The browser selects eligible tasks from its task sources.
5. After a task completes, another microtask checkpoint occurs.

The browser does not guarantee a repaint after every macrotask.

## **6. Complete execution trace — your example corrected**

Consider your original code:

```javascript
console.log("1. Synchronous Start");

setTimeout(() => {
  console.log("2. Timeout Callback (Macrotask 1)");

  Promise.resolve().then(() => {
    console.log("3. Microtask inside Macrotask 1");
  });
}, 0);

Promise.resolve()
  .then(() => {
    console.log("4. Promise Microtask 1");

    queueMicrotask(() => {
      console.log("5. Nested Microtask");
    });
  })
  .then(() => {
    console.log("6. Promise Microtask 2");
  });

console.log("7. Synchronous End");
```

### **Correct output**

```plaintext
1. Synchronous Start
7. Synchronous End
4. Promise Microtask 1
5. Nested Microtask
6. Promise Microtask 2
2. Timeout Callback (Macrotask 1)
3. Microtask inside Macrotask 1
```

**There is an important error in your original expected output:** `5. Nested Microtask` executes before `6. Promise Microtask 2`.

### **Why?**

Initially, the microtask queue contains:

```plaintext
Promise Microtask 1
```

When that callback runs, it:

1. Logs `4`.
2. Queues `5` using `queueMicrotask()`.
3. Returns normally, fulfilling the Promise returned by the first `.then()`.
4. That fulfillment schedules the next `.then()` reaction, `6`.

Therefore, the queue becomes:

```plaintext
5. Nested Microtask
6. Promise Microtask 2
```

FIFO ordering means `5` executes first.

After the microtask queue empties, the timer task executes. Its Promise callback then runs at the next microtask checkpoint.

## **7. Microtasks vs Macrotasks — interview comparison**

| Dimension  | Microtasks                      | Tasks (Macrotasks)                |
| ---------- | ------------------------------- | --------------------------------- |
| Scheduling | Microtask queue                 | Runtime task sources              |
| Examples   | Promise, queueMicrotask         | Timers, UI events                 |
| Ordering   | FIFO within the queue           | Depends on task source selection  |
| Execution  | Drained at microtask checkpoint | One selected task at a time       |
| Rendering  | Can delay rendering             | Rendering may occur between tasks |
| Starvation | Can starve tasks and rendering  | Long-running tasks also block UI  |

### **Example: Microtask starvation**

```javascript
function recursiveMicrotask() {
  queueMicrotask(recursiveMicrotask);
}

recursiveMicrotask();
```

This continually schedules more microtasks.

Because the microtask checkpoint cannot finish, the browser cannot move on to normal task processing or rendering.

### **Better approach: Break work into tasks**

```javascript
function processItems(items) {
  let index = 0;

  function processChunk() {
    const end = Math.min(index + 100, items.length);

    while (index < end) {
      // Process one item.
      console.log(items[index]);
      index++;
    }

    if (index < items.length) {
      setTimeout(processChunk, 0);
    }
  }

  processChunk();
}
```

This divides work into smaller tasks, giving the browser opportunities to process other work.

For CPU-intensive work, a Web Worker is often a better option because it can run JavaScript off the main thread.

## **8. Async/await and Execution Contexts**

An `async` function always returns a Promise.

When JavaScript encounters `await`, the current async function suspends, allowing its caller to continue. Its continuation is scheduled as a Promise job.

```javascript
async function first() {
  console.log("A");

  await second();

  console.log("B");
}

async function second() {
  console.log("C");
}

console.log("Start");

first();

console.log("End");
```

<details><summary>Show Output</summary>


```plaintext
Start
A
C
End
B
```


</details>

### **Execution explanation**

| Step | Execution                                  |
| ---- | ------------------------------------------ |
| 1    | Global code logs `Start`                   |
| 2    | `first()` starts and logs `A`              |
| 3    | `second()` runs and logs `C`               |
| 4    | `await` suspends `first()`                 |
| 5    | Global code continues and logs `End`       |
| 6    | Async continuation executes as a microtask |
| 7    | Logs `B`                                   |

**Senior interview point:** `await` does not block the JavaScript main thread. It suspends the current async function, not the entire JavaScript execution environment.

## **9. React state batching and the Event Loop**

Your note says React uses microtasks and transitions to batch multiple state updates.

This needs an important correction.

React batching is a React scheduling and rendering behavior. It should not be explained as simply putting all state updates into the browser's Microtask Queue.

React 18 with `createRoot` introduced automatic batching for updates from many sources, including timers, Promise callbacks, and native event handlers.

Example:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  function updateState() {
    setCount((previous) => previous + 1);
    setName("David");

    console.log("Updates scheduled");
  }

  return (
    <div>
      <h2>{count}</h2>
      <h3>{name}</h3>

      <button onClick={updateState}>
        Update
      </button>
    </div>
  );
}

export default Counter;
```

React can batch these updates into one render rather than rendering after each setter call.

### **React transitions**

```javascript
import { useState, startTransition } from "react";

function Search() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");

  function handleChange(event) {
    const value = event.target.value;

    setInput(value);

    startTransition(() => {
      setQuery(value);
    });
  }

  return (
    <>
      <input
        value={input}
        onChange={handleChange}
      />

      <div>{query}</div>
    </>
  );
}
```

* `input` receives an urgent update.
* `query` receives a non-urgent transition update.
* React can prioritize urgent work over transition work.

**Important:** `startTransition()` does not create a new browser macrotask or move computation to another thread. It marks React updates as non-urgent.

## **10. Senior-level interview questions**

**Q1. Does every function call create a new task?**

No. Normal function calls execute synchronously on the existing Call Stack. A new task is scheduled by the runtime through mechanisms such as timers or user events.

**Q2. Does every Promise execute asynchronously?**

No. The Promise executor runs synchronously. Its `.then()`, `.catch()`, and `.finally()` reactions execute asynchronously as microtasks.

```javascript
console.log("A");

new Promise((resolve) => {
  console.log("B");
  resolve();
}).then(() => {
  console.log("C");
});

console.log("D");
```

Output:

```plaintext
A
B
D
C
```

**Q3. Can microtasks execute before synchronous code finishes?**

No. Microtasks do not interrupt currently executing synchronous JavaScript.

**Q4. Can a microtask schedule another microtask?**

Yes. The new microtask is added to the queue and processed at the same microtask checkpoint, assuming the checkpoint continues.

**Q5. Does the browser render after every macrotask?**

No. Rendering depends on browser scheduling and whether a rendering opportunity is available.

**Q6. Is requestAnimationFrame a macrotask?**

No. It is a browser animation-frame callback mechanism associated with rendering updates.

**Q7. Does setTimeout with zero delay execute immediately?**

No. It schedules a timer callback that becomes eligible after the specified minimum delay, subject to runtime scheduling.

**Q8. Can a long Promise callback freeze the UI?**

Yes. Microtasks execute on the main thread. A long-running microtask prevents other JavaScript tasks and rendering from progressing.

**Q9. What is the difference between process.nextTick and Promise.then in Node.js?**

`process.nextTick()` uses a separate Node.js queue and is generally processed before Promise microtasks at relevant checkpoints. Exact ordering can depend on execution context, including CommonJS versus ES modules.

**Q10. What is the difference between concurrency and parallelism?**

* Concurrency: Multiple operations make progress over overlapping periods.
* Parallelism: Multiple operations execute simultaneously, typically on different CPU cores or threads.

## **11. Quick revision sheet**

| Topic                   | Remember                               |
| ----------------------- | -------------------------------------- |
| Execution Context       | Holds execution state                  |
| Call Stack              | LIFO function execution                |
| Microtask Queue         | Promise reactions and `queueMicrotask` |
| Task Queue              | Timers and event tasks                 |
| Event Loop              | Coordinates task scheduling            |
| Microtask checkpoint    | Drains microtasks until empty          |
| `async/await`           | Suspends and resumes async functions   |
| `setTimeout(0)`         | Not immediate                          |
| `requestAnimationFrame` | Rendering-related callback             |
| Microtask starvation    | Can block rendering and other tasks    |
| React batching          | React scheduling behavior              |
| `startTransition`       | Marks updates as non-urgent            |

**My recommendation for senior React interviews:** Focus particularly on the difference between Promise executor and Promise callbacks, nested microtask ordering, async/await execution contexts, microtask starvation, browser rendering, and React automatic batching. These are common areas where interviewers test whether someone understands execution rather than simply memorizing definitions.
