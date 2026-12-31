JavaScript is a **single-threaded, non-blocking, asynchronous** programming language. To execute asynchronous code (like `setTimeout`, `fetch`, or `Promise.then`) without freezing the user interface or blocking main thread execution, the JavaScript engine relies on four cooperating components:

1. **Call Stack**
2. **Web APIs / Node.js C++ Bindings**
3. **Microtask Queue**
4. **Macrotask Queue** (Task Queue)

---

## 1. The Core Components

### A. The Call Stack

The Call Stack is a standard **Last-In, First-Out (LIFO)** stack that tracks where the JavaScript engine is in execution.

* Whenever a function is invoked, its **Execution Context** is pushed onto the stack.
* Whenever a function returns or completes, its Execution Context is popped off the stack.
* JavaScript can only execute code when it is on the top of the Call Stack.

### B. Web APIs / Environment APIs

Async operations (such as HTTP requests via `fetch()`, timers like `setTimeout()`, DOM event listeners, or file operations in Node.js) do not execute directly on the main thread. Instead, they are handed off to browser background threads or Node.js C++ bindings.

Once the background thread finishes the task, it pushes the associated callback function into one of two queues.

### C. Microtask Queue

A high-priority queue reserved for lightweight asynchronous callbacks that need to run immediately after the current execution frame finishes.

* **What goes here:**
* `Promise` callbacks (`.then()`, `.catch()`, `.finally()`)
* `queueMicrotask()`
* `async / await` resumptions (the code following an `await` expression)
* `MutationObserver`
* `process.nextTick()` *(Node.js specific — technically prioritized even ahead of standard microtasks)*

### D. Macrotask Queue (Task Queue)

A standard queue for heavier, discrete asynchronous tasks.

* **What goes here:**
* `setTimeout()` / `setInterval()`
* `setImmediate()` *(Node.js / IE)*
* User interaction events (e.g., `click`, `keydown`, `scroll`)
* Network requests / I/O callbacks
* `requestAnimationFrame()` *(runs right before browser repaints, adjacent to macrotasks)*

---

## 2. The Event Loop Algorithm

The **Event Loop** is a continuous, single-threaded loop running inside the browser or Node.js runtime. Its job is to monitor the Call Stack and move tasks from the queues onto the Call Stack when it is empty.

```
       ┌────────────────────────────────────────────────────────┐
       │                       CALL STACK                       │
       └───────────────────────────▲────────────────────────────┘
                                   │ (Only when stack is empty!)
                                   │
             ┌─────────────────────┴─────────────────────┐
             │                 EVENT LOOP                │
             └───────────▲───────────────────▲───────────┘
                         │                   │
                         │ Priority 1        │ Priority 2 (1 task per cycle)
                         │                   │
               ┌─────────┴──────────┐      ┌─┴──────────────────┐
               │  MICROTASK QUEUE   │      │  MACROTASK QUEUE   │
               │  (Drained fully!)  │      │  (1 task at a time)│
               └────────────────────┘      └────────────────────┘

```

### The Rules of the Event Loop Loop

1. **Execute Synchronous Code:** Run synchronous code from top to bottom on the Call Stack until the stack is completely empty.
2. **Drain Microtasks Fully:** Check the **Microtask Queue**. If there are callbacks in the Microtask Queue, pop and execute them on the Call Stack **one by one until the Microtask Queue is completely empty**.

* *Critical Detail:* If a microtask schedules *another* microtask, that new microtask is added to the back of the current queue and **executed in the exact same tick**.

1. **Render Update (Browsers only):** If a browser paint is due (~60Hz / 16.6ms cycle), the browser updates the DOM layout and repaints the screen.
2. **Execute ONE Macrotask:** Check the **Macrotask Queue**. Dequeue and execute **exactly ONE macrotask** on the Call Stack.
3. **Loop Back:** Repeat from Step 2 (Check Microtask Queue again).

> 💡 **Key Takeaway:** The Microtask Queue **always has higher priority** than the Macrotask Queue. The Event Loop will never execute a macrotask if there are pending microtasks.

---

## 3. Step-by-Step Code Execution Example

Let's trace a famous interview code snippet to see how the stack and queues interact in real time.

```javascript
console.log('1: Sync');

setTimeout(() => {
  console.log('2: Macrotask (Timeout)');
}, 0);

Promise.resolve().then(() => {
  console.log('3: Microtask 1');
}).then(() => {
  console.log('4: Microtask 2');
});

console.log('5: Sync');

```

### Execution Timeline

| Step  | Call Stack Action             | Queues State        | Console Output |
| ----- | ----------------------------- | ------------------- | -------------- |
| **1** | Runs `console.log('1: Sync')` | **Micro:** `[]`<br> |

<br>**Macro:** `[]` | `'1: Sync'` |
| **2** | Registers `setTimeout(..., 0)`. Browser hands off timer to Web API. Timer finishes instantly. | **Micro:** `[]`<br>

<br>**Macro:** `[cb_timeout]` |  |
| **3** | Resolves `Promise.resolve()`. Registers `.then()` callback into Microtask Queue. | **Micro:** `[cb_micro1]`<br>

<br>**Macro:** `[cb_timeout]` |  |
| **4** | Runs `console.log('5: Sync')` | **Micro:** `[cb_micro1]`<br>

<br>**Macro:** `[cb_timeout]` | `'5: Sync'` |
| **5** | **Call Stack is now empty!** Event Loop checks Microtask Queue. Pops `cb_micro1`. | **Micro:** `[]`<br>

<br>**Macro:** `[cb_timeout]` | `'3: Microtask 1'` |
| **6** | `cb_micro1` returns a promise, queuing the second `.then()` callback (`cb_micro2`). | **Micro:** `[cb_micro2]`<br>

<br>**Macro:** `[cb_timeout]` |  |
| **7** | Event Loop drains Microtask Queue before moving to Macrotasks. Pops `cb_micro2`. | **Micro:** `[]`<br>

<br>**Macro:** `[cb_timeout]` | `'4: Microtask 2'` |
| **8** | Microtask Queue is empty. Event Loop moves to Macrotask Queue. Pops `cb_timeout`. | **Micro:** `[]`<br>

<br>**Macro:** `[]` | `'2: Macrotask (Timeout)'` |

### Final Console Output

```text
1: Sync
5: Sync
3: Microtask 1
4: Microtask 2
2: Macrotask (Timeout)

```

---

## 4. Common Pitfalls & Edge Cases

### A. Infinite Microtask Loop (Freezing the UI / Unresponsiveness)

Because the Event Loop **drains the Microtask Queue completely** before yielding control back to the browser or picking up macrotasks, recursively queuing microtasks will starve the Macrotask Queue and completely freeze the application.

```javascript
// ❌ DANGEROUS: Freezes the UI permanently!
function infiniteMicrotask() {
  Promise.resolve().then(infiniteMicrotask);
}
infiniteMicrotask();
// The browser can NEVER repaint or process click events because 
// the Microtask Queue never reaches 0 length!

```

Contrast this with recursive `setTimeout()`:

```javascript
// ✅ SAFE: Does not freeze the UI!
function recursiveTimeout() {
  setTimeout(recursiveTimeout, 0);
}
recursiveTimeout();
// Each call schedules ONE macrotask. The Event Loop processes 1 macrotask, 
// allows UI repaints and user clicks, and then picks up the next macrotask.

```

---

### B. `async / await` Engine Mechanics

An `async` function executes synchronously until it hits an `await` expression:

```javascript
async function foo() {
  console.log('A');
  await bar();
  console.log('B'); // ◄ This code runs as a MICROTASK!
}

async function bar() {
  console.log('C');
}

console.log('Start');
foo();
console.log('End');

```

<details><summary>Show Output</summary>


```text
Start
A
C
End
B

```

**Why?**

1. `'Start'` logs synchronously.
2. `foo()` is invoked $\rightarrow$ logs `'A'`.
3. `bar()` is invoked synchronously $\rightarrow$ logs `'C'` and returns a resolved Promise.
4. The `await` keyword pauses execution of `foo()` and schedules everything *below* the `await` line into the **Microtask Queue**.
5. Control returns to the main thread $\rightarrow$ logs `'End'`.
6. Call Stack becomes empty $\rightarrow$ Event Loop picks up microtask $\rightarrow$ logs `'B'`.


</details>

---

## Summary Comparison Matrix

| Queue / Concept     | Priority             | Emptying Strategy                              | Examples                                               |
| ------------------- | -------------------- | ---------------------------------------------- | ------------------------------------------------------ |
| **Call Stack**      | **Highest** (Active) | Immediate LIFO execution                       | Synchronous code, function invocation                  |
| **Microtask Queue** | **High**             | Drained **100% completely** per tick           | `Promise.then`, `queueMicrotask`, `await` continuation |
| **Render Phase**    | **Medium**           | ~16ms frame schedule                           | DOM updates, `requestAnimationFrame`                   |
| **Macrotask Queue** | **Lowest**           | **1 task per tick**, then re-checks microtasks | `setTimeout`, `setInterval`, DOM click events, I/O     |

****************

# **JavaScript Event Loop, Call Stack, Microtask Queue, and Macrotask Queue**

Your notes cover the main concepts correctly. However, a few technical details should be corrected to make this explanation accurate for a **senior JavaScript / React developer interview**.

The most important corrections are:

1. JavaScript does not always use a single universal Macrotask Queue.
2. The Event Loop does not follow a strict sequence of draining microtasks, rendering, and then executing exactly one macrotask in every situation.
3. `requestAnimationFrame()` is not a macrotask.
4. `process.nextTick()` is Node.js-specific and is not part of the standard browser microtask queue.
5. `setTimeout()` does not guarantee that its callback will execute immediately after the current microtasks.

Let's go through the complete concept.

## **1. Core components of the JavaScript Event Loop**

[Что ты такое, Event Loop? Или как устроен цикл событий в браузере Chrome / Хабр](https://images.openai.com/static-rsc-4/urZXpZLFLJZMub2aeTFd_rojgX6fPuIprg2uoEu1dhtuXPwUYtCJBlY9kGDzIhNMZKTgmnaMJZpHjC2w-eagqSxtnU-snzOh3IvIIi7qydiWTpRnW70f9nGQv2-XsPyPxenrNTgSdR3Lk6UPC16uXMEDxfIB_qM4L_uaVllpRO0?purpose=inline)

[habr.com](https://habr.com/ru/articles/461401/?utm_source=chatgpt.com)

### **A. Call Stack**

The Call Stack manages the execution of JavaScript functions.

It follows the **LIFO (Last In, First Out)** principle.

* When a function is called, its execution context is pushed onto the stack.
* When a function completes, its execution context is popped from the stack.
* JavaScript executes the function at the top of the stack.

Example:

```javascript
function first() {
  console.log("First");

  second();
}

function second() {
  console.log("Second");

  third();
}

function third() {
  console.log("Third");
}

first();
```

<details><summary>Show Output</summary>


```plaintext
First
Second
Third
```

Call Stack execution:

```plaintext
1. Global Execution Context
2. first()
3. second()
4. third()
5. third() completes
6. second() completes
7. first() completes
8. Global Execution Context completes
```

**Interview point:** JavaScript runs synchronous code on the current execution thread. A long-running synchronous function blocks that thread, preventing other JavaScript callbacks and browser rendering work from progressing.


</details>

### **B. Web APIs / Runtime APIs**

The JavaScript engine does not implement every asynchronous operation itself. The host environment provides APIs.

Examples:

| Browser APIs              | Node.js APIs        |
| ------------------------- | ------------------- |
| `setTimeout()`            | `setTimeout()`      |
| `fetch()`                 | `fetch()`           |
| DOM events                | File system APIs    |
| `XMLHttpRequest`          | Network APIs        |
| `requestAnimationFrame()` | `setImmediate()`    |
| `MutationObserver`        | Timers and I/O APIs |

For example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer completed");
}, 1000);

console.log("End");
```

<details><summary>Show Output</summary>


```plaintext
Start
End
Timer completed
```

The timer is managed by the host environment. When its delay expires, its callback becomes eligible to run as a task.

Important: the callback is not pushed directly onto the Call Stack while other JavaScript is executing. It must wait until the runtime can schedule it.


</details>

### **C. Microtask Queue**

The Microtask Queue stores callbacks that should run at a microtask checkpoint, typically after the current JavaScript task completes.

Common examples:

* `Promise.then()`
* `Promise.catch()`
* `Promise.finally()`
* `queueMicrotask()`
* Code continuing after `await`
* `MutationObserver` callbacks in browsers

Example:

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

The Promise callback was registered first, so it executes first.

**Important rule:** Microtasks added while the microtask queue is being processed are also processed at that checkpoint.

```javascript
console.log("Start");

Promise.resolve().then(() => {
  console.log("Microtask 1");

  queueMicrotask(() => {
    console.log("Microtask 3");
  });
});

Promise.resolve().then(() => {
  console.log("Microtask 2");
});

console.log("End");
```

**Output:**

```plaintext
Start
End
Microtask 1
Microtask 2
Microtask 3
```


</details>

### **D. Macrotask Queue (Task Queue)**

The term *macrotask* is commonly used in interviews and tutorials. The HTML specification generally refers to these as **tasks**, with multiple task sources and queues rather than one universal macrotask queue.

Common task examples include:

* `setTimeout()`
* `setInterval()`
* User interaction events such as click and keyboard events
* Many network and other host callbacks

Node.js has its own event-loop phases and scheduling mechanisms, including timers, I/O callbacks, and the check phase.

Example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
}, 0);

setTimeout(() => {
  console.log("Timeout 2");
}, 0);

console.log("End");
```

**Typical output:**

```plaintext
Start
End
Timeout 1
Timeout 2
```

Remember that `setTimeout(callback, 0)` does not mean the callback executes immediately. It means the callback becomes eligible after the timer threshold and can run when the runtime schedules the task.

## **2. How the Event Loop works**

A simplified browser execution model looks like this:

**1. Execute synchronous JavaScript**

Call Stack runs until the current task finishes.

**2. Perform a microtask checkpoint**

Drain microtasks until the queue is empty.

**3. Browser may perform rendering work**

Animation-frame callbacks, layout and paint when appropriate.

**4. Select and execute another task**

For example, a timer callback or user interaction task.

**Repeat**

This is a teaching model, not a literal fixed sequence that every browser iteration must follow. Rendering is conditional, and task selection depends on the host scheduling model.

### **Important rules**

1. Synchronous JavaScript executes before queued callbacks can run.
2. Microtasks are drained at microtask checkpoints.
3. Newly scheduled microtasks are processed during the same checkpoint.
4. Rendering opportunities are controlled by the browser.
5. A task does not necessarily correspond to one fixed iteration of a universal macrotask queue.

## **3. Step-by-step execution example**

Consider this common interview question:

```javascript
console.log("1: Sync");

setTimeout(() => {
  console.log("2: Macrotask");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("3: Microtask 1");
  })
  .then(() => {
    console.log("4: Microtask 2");
  });

console.log("5: Sync");
```

<details><summary>Show Output</summary>


```plaintext
1: Sync
5: Sync
3: Microtask 1
4: Microtask 2
2: Macrotask
```

**Execution explanation:**

| Step | Operation                                  | Result                       |
| ---- | ------------------------------------------ | ---------------------------- |
| 1    | First `console.log()`                      | Prints `1: Sync`             |
| 2    | Register timer                             | Timer becomes eligible later |
| 3    | Register first Promise handler             | Adds microtask 1             |
| 4    | Final synchronous `console.log()`          | Prints `5: Sync`             |
| 5    | Current script completes                   | Microtask checkpoint begins  |
| 6    | Execute first Promise handler              | Prints `3: Microtask 1`      |
| 7    | First handler settles its returned Promise | Schedules second handler     |
| 8    | Execute second Promise handler             | Prints `4: Microtask 2`      |
| 9    | Microtask queue is empty                   | Timer task can execute       |
| 10   | Execute timer callback                     | Prints `2: Macrotask`        |

**Interview takeaway:** Promise chaining can create multiple microtasks. Each `.then()` callback executes as a separate Promise reaction job.


</details>

## **4. Important differences: Microtasks vs Tasks**

| Feature                | Microtasks                         | Tasks (often called macrotasks)         |
| ---------------------- | ---------------------------------- | --------------------------------------- |
| Scheduling             | Microtask checkpoint               | Host task scheduling                    |
| Examples               | Promise handlers, `queueMicrotask` | Timers, user events                     |
| Execution              | Drained until empty                | Selected individually                   |
| Newly queued callbacks | Run in the same checkpoint         | Usually wait for a later task selection |
| Rendering impact       | Can delay rendering                | Can also delay rendering                |
| Common use             | Promise continuations              | Timers and event handling               |

### **Can microtasks block the browser?**

Yes. Consider:

```javascript
function infiniteMicrotask() {
  queueMicrotask(infiniteMicrotask);
}

infiniteMicrotask();
```

The function continuously schedules another microtask.

The microtask checkpoint never finishes, so the browser cannot proceed normally to rendering or other tasks.

This is called **microtask starvation**.

### **What about recursive **`setTimeout()`**?**

```javascript
function recursiveTimeout() {
  setTimeout(recursiveTimeout, 0);
}

recursiveTimeout();
```

This schedules a new timer task each time. Unlike an infinite microtask chain, it allows the browser opportunities to process other work between tasks.

However, it is not automatically a good production solution: timer throttling and task scheduling still apply, and the loop consumes resources.

## **5. How async/await works internally**

An `async` function executes synchronously until it reaches an `await` that suspends its execution.

Example:

```javascript
async function foo() {
  console.log("A");

  await bar();

  console.log("B");
}

async function bar() {
  console.log("C");
}

console.log("Start");

foo();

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

**Explanation:**

1. `Start` executes synchronously.
2. `foo()` starts executing.
3. `A` is printed.
4. `bar()` is called synchronously and prints `C`.
5. `bar()` returns a fulfilled Promise.
6. `await` suspends `foo()`.
7. The remaining code in `foo()` resumes through a Promise job.
8. The current synchronous code continues and prints `End`.
9. The microtask checkpoint resumes `foo()` and prints `B`.

One important correction to your original note: `await` does not literally move the remaining code into a queue as a callback. The JavaScript runtime suspends the async function and schedules its continuation through Promise job machinery.


</details>

## **6. requestAnimationFrame() — important correction**

Your original note categorizes `requestAnimationFrame()` as adjacent to macrotasks. It should be explained separately.

`requestAnimationFrame()` schedules a callback associated with the browser's next rendering update. It is not a standard task or macrotask.

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

requestAnimationFrame(() => {
  console.log("Animation Frame");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

The guaranteed synchronous and microtask ordering is:

```plaintext
Start
End
Promise
```

The relative ordering of `Timeout` and `Animation Frame` is not universally guaranteed. It depends on the browser's scheduling and rendering opportunity.

**Senior interview point:** Use `requestAnimationFrame()` for visual updates and animations, not as a general-purpose replacement for `setTimeout()`.

## **7. Node.js Event Loop — separate from the browser**

Node.js uses the libuv event loop. Its phases include:

1. Timers
2. Pending callbacks
3. Idle, prepare
4. Poll
5. Check
6. Close callbacks

Important Node.js APIs:

| API                  | Scheduling behavior      |
| -------------------- | ------------------------ |
| `setTimeout()`       | Timers phase             |
| `setInterval()`      | Timers phase             |
| `setImmediate()`     | Check phase              |
| `process.nextTick()` | Separate next-tick queue |
| `Promise.then()`     | Promise microtask        |
| `queueMicrotask()`   | Microtask                |

`process.nextTick()` is not a standard browser API. In typical Node.js CommonJS execution, its callbacks are processed before Promise microtasks after the current operation. Be aware that ESM execution can produce different ordering in certain examples.

Also, since Node.js 20, timer processing behavior changed with the libuv update. Avoid assuming that every Node.js example follows a simplistic browser-style queue ordering.

## **8. Real-world React example**

Consider a React page that fetches customer information and displays a loading state.

```javascript
import { useEffect, useState } from "react";

function CustomerProfile() {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCustomer() {
      try {
        const response = await fetch("/api/customer/101");

        if (!response.ok) {
          throw new Error("Failed to fetch customer");
        }

        const data = await response.json();

        setCustomer(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadCustomer();
  }, []);

  if (loading) {
    return <p>Loading customer...</p>;
  }

  if (!customer) {
    return <p>Customer not found.</p>;
  }

  return <h2>{customer.name}</h2>;
}

export default CustomerProfile;
```

**How the Event Loop helps:**

1. React commits the loading UI.
2. The effect starts the asynchronous fetch.
3. The browser handles the network operation.
4. When the response arrives, Promise continuations execute as microtasks.
5. State updates are scheduled by React.
6. React processes the update and commits the resulting UI.
7. The browser gets an opportunity to render the updated screen.

Remember: React's rendering and scheduling system is separate from the browser's Event Loop. A React state update does not mean that the DOM is immediately updated at the exact point where the setter is called.

## **9. Senior-level interview questions**

**Q1. Is JavaScript single-threaded?**

JavaScript execution on the main thread is generally single-threaded, but the runtime can use background threads for networking, timers, file operations, and other work. Web Workers can execute JavaScript in separate threads.

**Q2. Why do Promise callbacks execute before **`setTimeout()`** callbacks?**

Promise reactions are microtasks. A microtask checkpoint runs after the current task completes, before the runtime proceeds to another task in the normal browser scheduling model.

**Q3. Can a microtask schedule another microtask?**

Yes. The newly scheduled microtask is appended to the microtask queue and processed during the same checkpoint.

**Q4. Can microtasks block browser rendering?**

Yes. An endless microtask chain can prevent the microtask checkpoint from completing, starving rendering and other tasks.

**Q5. Does **`setTimeout(callback, 0)`** execute immediately?**

No. It schedules a timer callback that becomes eligible after the delay threshold. The callback still has to wait for the runtime to select its task.

**Q6. Is **`requestAnimationFrame()`** a macrotask?**

No. It is a browser animation-frame callback associated with rendering updates.

**Q7. What is the difference between **`await`** and **`.then()`**?**

Both use Promise-based asynchronous continuation behavior. `await` provides a sequential syntax for consuming a Promise, while `.then()` registers a Promise reaction callback.

**Q8. What happens if a synchronous function takes five seconds?**

It blocks JavaScript execution on that thread for five seconds. Other callbacks and browser rendering work that depend on the main thread cannot proceed normally during that time.

**Q9. Does **`async/await`** make JavaScript multithreaded?**

No. It makes asynchronous code easier to write. It does not create another JavaScript execution thread.

**Q10. How can you prevent a long-running JavaScript operation from freezing a React application?**

* Break the work into smaller chunks.
* Use Web Workers for CPU-intensive calculations.
* Avoid unnecessary re-renders.
* Use virtualization for large lists.
* Use `requestAnimationFrame()` for frame-based visual updates.
* Use React transitions for non-urgent UI updates, remembering that transitions do not move CPU work to another thread.

## **10. Quick revision sheet**

| Concept                   | Remember                                                 |
| ------------------------- | -------------------------------------------------------- |
| Call Stack                | Executes synchronous JavaScript; LIFO                    |
| Web APIs                  | Host environment handles asynchronous operations         |
| Microtask Queue           | Promise reactions, `queueMicrotask`, async continuations |
| Task Queue                | Timers, user events, and other host tasks                |
| Event Loop                | Coordinates task execution and microtask checkpoints     |
| `setTimeout(0)`           | Not immediate                                            |
| `await`                   | Suspends the current async function                      |
| `requestAnimationFrame()` | Browser rendering-related callback                       |
| `process.nextTick()`      | Node.js-specific scheduling mechanism                    |
| Microtask starvation      | Can prevent rendering and other tasks                    |
| Web Worker                | Executes JavaScript on a separate thread                 |

**Most important senior-interview concept:** Do not memorize the Event Loop as simply "microtasks always run first, then one macrotask, then rendering." Understand the distinction between JavaScript execution, host task scheduling, microtask checkpoints, and browser rendering. This distinction helps you solve complex output questions and diagnose real-world React performance issues.
