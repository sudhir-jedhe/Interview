***event loop.md***

**Is JavaScript Single-threaded or Multi-threaded?**
JavaScript is single-threaded, but it has mechanisms that allow it to handle asynchronous operations in a non-blocking manner, making it seem like it can do multiple tasks at the same time.

**Understanding Single-threaded JavaScript**
Single-threaded means that JavaScript executes one operation at a time, in sequence, on a single "thread" (or execution context).
It runs on a single thread because the JavaScript engine (like V8 in Chrome or SpiderMonkey in Firefox) processes one instruction at a time.
However, the key point is that JavaScript is non-blocking, meaning it can handle asynchronous operations (like I/O operations, timers, and network requests) without freezing the program's execution.

**How JavaScript Handles Asynchronous Code**
JavaScript uses a mechanism called the Event Loop to manage asynchronous tasks. The Event Loop allows JavaScript to execute tasks asynchronously, without blocking the main thread.

**Here’s a simplified explanation of how it works:**

`Call Stack:` This is where functions are executed. If one function is running, the other functions wait their turn in the stack.

`Web APIs:` These are built-in browser APIs like setTimeout(), fetch(), or DOM event listeners. These are offloaded to the browser’s APIs to handle tasks asynchronously.

`Callback Queue:` Once the asynchronous operation is completed, the callback (function) is added to the queue.

`Event Loop:` The Event Loop constantly checks the Call Stack and the Callback Queue. If the Call Stack is empty, the Event Loop pushes the next task in the queue to the Call Stack.

**Example:**

```js
console.log("Start");

setTimeout(() => {
  console.log("This is asynchronous!");
}, 1000);

console.log("End");
```

**Output:**

```js
Start
End
This is asynchronous!
```

Even though the setTimeout is called first, it is handled asynchronously and doesn't block the main thread. The program logs "Start", then "End", and finally, after a 1-second delay, "This is asynchronous!" is logged.

**JavaScript and Web Workers (Multi-threading)**
Although JavaScript itself is single-threaded, it can still achieve multi-threading through Web Workers. Web Workers allow JavaScript to run scripts in background threads, separate from the main thread. This can be useful for CPU-intensive tasks that would otherwise block the main thread.

**Example of Web Worker:**

```js
// main.js
const worker = new Worker("worker.js");

worker.onmessage = function (event) {
  console.log("Received message from worker:", event.data);
};

worker.postMessage("Hello, worker!");
```

```js
// worker.js
onmessage = function (event) {
  console.log("Message received from main thread:", event.data);
  postMessage("Hello, main thread!");
};
```

`Main thread:` Executes JavaScript code normally.
`Web Worker:` Runs JavaScript in a separate thread, independent of the main thread.
Web Workers allow true parallel processing by offloading heavy computations to a separate thread, so the main thread (and user interface) remains responsive.

**Summary**
`JavaScript is single-threaded in terms of executing code.`

`JavaScript uses an Event Loop and asynchronous mechanisms (like callbacks, promises, setTimeout, etc.) to avoid blocking the main thread.`

`For multi-threading, JavaScript can use Web Workers to offload tasks to separate threads.
So, while JavaScript is single-threaded by design, it has ways to simulate multi-threading using asynchronous behavior and Web Workers for parallel execution.`

**What is the Event Loop in JavaScript?**
The Event Loop is one of the core concepts of JavaScript that allows asynchronous programming. It is responsible for managing the execution of code, events, and message handling in JavaScript. It ensures that JavaScript can run asynchronously and handle tasks like user input, network requests, and timers without blocking the execution of other code.

JavaScript is a single-threaded language, meaning it executes one operation at a time. However, by using the Event Loop, JavaScript can handle asynchronous operations in a way that does not block the main thread.

**How the Event Loop Works**
The Event Loop works by managing two important components:

**Call Stack**
**Callback Queue**(also called the Task Queue)
Together, these components help JavaScript execute synchronous and asynchronous code efficiently.

Key Components in the Event Loop
**Call Stack:**
This is where all the currently executing functions are stored.
The call stack follows the Last In, First Out (LIFO) principle: the last function called is the first one to be executed.
When a function is called, it is pushed onto the stack, and when it finishes executing, it is popped off.

**Callback Queue:**

The callback queue holds all the asynchronous callbacks (e.g., setTimeout, I/O operations, or fetch requests) that are waiting to be executed.
When an asynchronous operation completes, its callback is added to the callback queue.

**Event Loop:**
The event loop constantly monitors both the call stack and the callback queue.
If the call stack is empty, the event loop will take the first task from the callback queue and push it onto the call stack to be executed.
The event loop ensures that asynchronous code doesn't block the synchronous code, allowing JavaScript to remain non-blocking.

**Web APIs (provided by the browser or Node.js):**

These are the built-in APIs like setTimeout, fetch, or DOM events that handle asynchronous tasks in the background. When these tasks finish, they push their respective callback functions to the callback queue.
How the Event Loop Handles Asynchronous Code
Let's break down how the event loop manages the execution flow using an example:

Example Code:

```js
console.log("Start");

setTimeout(function () {
  console.log("This is an asynchronous task.");
}, 1000);

console.log("End");
```

Step-by-Step Execution Flow
Execution starts:

console.log("Start") is called and executed immediately, printing "Start" to the console.
setTimeout is called:

The setTimeout function is called with a 1-second delay. setTimeout is a Web API that is handled outside the JavaScript engine. It schedules the callback to be executed after 1000 milliseconds and hands the callback over to the browser's timer.
The callback function is not immediately executed. Instead, it's sent to the callback queue after the specified time.
console.log("End"):

After setTimeout, the next synchronous line of code (console.log("End")) is executed immediately. It prints "End" to the console.
Asynchronous Task (setTimeout):

After 1 second, the timer finishes, and the callback from setTimeout is placed in the callback queue.
However, this callback will only be executed when the call stack is empty.
Event Loop picks up the callback:

The event loop checks the call stack. Since it’s empty (all synchronous code has been executed), the event loop moves the callback from the callback queue to the call stack.
The callback (console.log("This is an asynchronous task.")) is executed, and "This is an asynchronous task." is printed.
Final Output:

```js
Start
End
This is an asynchronous task.
```

Event Loop with Multiple Asynchronous Tasks
To better understand how the Event Loop handles multiple asynchronous tasks, consider the following example with both setTimeout and a Promise:

```js
console.log("Start");

setTimeout(function () {
  console.log("This is a setTimeout callback.");
}, 0);

Promise.resolve().then(function () {
  console.log("This is a Promise callback.");
});

console.log("End");
```

Step-by-Step Breakdown:
console.log("Start") is executed immediately, so "Start" is printed.

setTimeout is called with a 0-millisecond delay. The callback is added to the callback queue after 0 milliseconds.

Promise.resolve().then() is called. Promises are handled in a special phase known as the microtask queue. The Promise callback is placed into the microtask queue, which has higher priority than the callback queue.

console.log("End") is executed next, printing "End".

The microtask queue is processed next. The Promise callback is moved to the call stack and executed, printing "This is a Promise callback.".

The callback queue is checked next, and the setTimeout callback is executed, printing "This is a setTimeout callback.".

Final Output:

```js
Start
End
This is a Promise callback.
This is a setTimeout callback.
```

Notice that the Promise callback is executed before the setTimeout callback, even though both were scheduled at nearly the same time. This is because:

**Microtasks** (like Promises) have higher priority than macrotasks (like setTimeout), and are processed first before the event loop moves to the callback queue.

**Key Points About the Event Loop**
`Single-Threaded:` JavaScript executes code on a single thread, which means it can only run one operation at a time.
`Non-blocking:` The event loop allows asynchronous tasks to be performed without blocking the main thread of execution.
`Call Stack:` Contains the currently executing function. If a function is currently running, it is at the top of the stack.
`Callback Queue:` Holds the callbacks of asynchronous operations that are ready to be executed after the current stack is empty.
`Microtask Queue:` Holds tasks like promises that have higher priority than regular callbacks. This queue is processed before the callback queue.

**Summary**
The Event Loop allows JavaScript to perform asynchronous tasks without blocking the main thread, making it non-blocking and enabling things like smooth UIs and server responsiveness.

The Call Stack executes synchronous code, while the Callback Queue and Microtask Queue handle asynchronous tasks, with the event loop prioritizing microtasks before macrotasks.

By understanding the event loop, we can better grasp how JavaScript handles concurrency and asynchronous operations, making our code more efficient and responsive.

In JavaScript, **callbacks**, **promises**, and **async/await** all play important roles in handling asynchronous code execution, but they interact with the **event loop** in different ways. Understanding how each of these affects the event loop is crucial for writing efficient, non-blocking JavaScript code.

Let's break down how each of these works and affects the event loop.

### 1. **Event Loop in JavaScript**

Before diving into the specifics of callbacks, promises, and async/await, it's important to understand how the **JavaScript event loop** works.

- **Call Stack**: The call stack keeps track of function calls that need to be executed. Functions that are executed directly (synchronously) are placed on the call stack.
- **Event Queue**: Once an asynchronous operation (e.g., `setTimeout`, event handler, or an asynchronous function) completes, its callback is added to the event queue.
- **Web APIs**: These are provided by the browser or Node.js to handle tasks like I/O, timers, or network requests asynchronously. They allow JavaScript to run asynchronous tasks without blocking the main thread.
- **Event Loop**: The event loop constantly checks the call stack and event queue. If the call stack is empty, the event loop will move tasks from the event queue to the call stack for execution.

### 2. **Callbacks and the Event Loop**

A **callback** is a function passed into another function as an argument and is executed when the asynchronous operation completes. When you use callbacks, the callback function is placed in the event queue after the task completes and waits for the call stack to be empty before it is executed.

#### Example: Callback

```javascript
console.log("Start");

setTimeout(function () {
  console.log("Callback executed");
}, 1000);

console.log("End");
```

**How the event loop works here**:

- The synchronous code (`console.log('Start')` and `console.log('End')`) is pushed to the call stack and executed immediately.
- The `setTimeout` function is handled by the **Web API** (timer).
- After 1 second, the callback function (`console.log('Callback executed')`) is pushed to the event queue.
- The event loop checks the call stack, and when it is empty, the callback is moved from the event queue to the call stack and executed.

**Output**:

```plaintext
Start
End
Callback executed
```

**Effect on the Event Loop**:

- The callback waits in the event queue until the call stack is empty.
- This means that even though the asynchronous operation (`setTimeout`) completes after 1 second, the callback won't execute until all synchronous code is finished.

### 3. **Promises and the Event Loop**

A **promise** represents a value that may not be available yet but will be resolved (fulfilled or rejected) at some point in the future. Promises allow you to handle asynchronous results in a more structured way compared to callbacks. Promises use the **microtask queue** to handle `.then()` and `.catch()` callbacks.

#### Example: Promise

```javascript
console.log("Start");

new Promise((resolve, reject) => {
  setTimeout(() => resolve("Promise resolved"), 1000);
}).then((message) => {
  console.log(message);
});

console.log("End");
```

**How the event loop works here**:

- The synchronous code (`console.log('Start')` and `console.log('End')`) is executed first.
- The `setTimeout` function inside the promise executor is handled by the Web API.
- After 1 second, the promise is resolved, and the `.then()` callback is placed into the **microtask queue**.
- The event loop checks the microtask queue after the current stack is empty and processes all microtasks (like `.then()`, `.catch()`, etc.) before moving to the next task in the event queue.

**Output**:

```plaintext
Start
End
Promise resolved
```

**Effect on the Event Loop**:

- Promises are always executed **after** the current call stack is cleared but **before** any events in the event queue.
- This means that even though the promise is resolved after 1 second, the `.then()` callback executes **immediately after** the synchronous code has finished, before the next event queue item (e.g., a `setTimeout` callback).

### 4. **Async/Await and the Event Loop**

The **async/await** syntax is built on top of promises, providing a more readable and structured way to work with asynchronous code. The `async` function returns a promise, and `await` pauses the function execution until the promise resolves, without blocking the main thread. When using `await`, the execution of the async function is paused, and the event loop can continue running other tasks in the meantime.

#### Example: Async/Await

```javascript
console.log("Start");

async function asyncFunction() {
  console.log("Before await");
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("After await");
}

asyncFunction();

console.log("End");
```

**How the event loop works here**:

- The synchronous code (`console.log('Start')` and `console.log('End')`) is executed first.
- `asyncFunction` is called, and the first `console.log('Before await')` is executed.
- The `await` pauses the execution of `asyncFunction` and returns control to the event loop.
- After 1 second, the promise is resolved, and the continuation of `asyncFunction` (`console.log('After await')`) is placed in the microtask queue.
- The event loop processes the microtask queue after the call stack is empty.

**Output**:

```plaintext
Start
Before await
End
After await
```

**Effect on the Event Loop**:

- The `await` expression pauses the async function execution, but it does not block the entire thread.
- The code following the `await` (like `console.log('After await')`) is placed in the microtask queue, which will be processed after all synchronous code has executed but before any event queue items.
- This allows for non-blocking asynchronous code with a more synchronous-like flow.

### Key Differences Between Callbacks, Promises, and Async/Await in Relation to the Event Loop

| Concept         | Event Loop Handling                                                                                        | Execution Order                                                                          | Microtasks or Event Queue? |
| --------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------- |
| **Callback**    | Callback is added to the event queue after the task completes.                                             | Callback executes after the call stack is empty and after synchronous code.              | Event Queue                |
| **Promise**     | `.then()` or `.catch()` callbacks are added to the microtask queue after promise resolves/rejects.         | `.then()` or `.catch()` executes before the next event queue task.                       | Microtask Queue            |
| **Async/Await** | `await` pauses execution, and the continuation (after promise resolution) is added to the microtask queue. | The code after `await` is placed in the microtask queue and runs after synchronous code. | Microtask Queue            |

### Summary

- **Callbacks**: Synchronous code is executed first, then callbacks (which can be placed in the event queue) are executed. They might cause callback hell if not managed well.
- **Promises**: Provide a cleaner way to handle asynchronous tasks. `.then()` and `.catch()` callbacks are added to the **microtask queue** and execute before the event queue tasks.
- **Async/Await**: Syntactic sugar over promises. `await` pauses execution of the function, but other tasks (including microtasks) continue to execute. This improves readability and maintains non-blocking behavior.

Each of these approaches is designed to handle asynchronous tasks, and their interaction with the event loop ensures that JavaScript remains non-blocking and responsive.

********************************

# **JavaScript Event Loop — Complete Review and Senior Interview Notes**

Your `event loop.md` document covers the fundamentals of JavaScript concurrency, the Event Loop, callbacks, Promises, `async/await`, and Web Workers.

The overall structure is good. However, some explanations simplify browser and Node.js behavior too much. Below are the corrections and an interview-ready version.

## **1. Is JavaScript single-threaded or multi-threaded?**

**JavaScript execution on the main thread is generally single-threaded, but the JavaScript runtime and host environment can use multiple threads.**

For example:

- The main JavaScript thread executes application code.
- Browser APIs handle timers, networking, and other asynchronous operations.
- Web Workers execute JavaScript in separate threads.
- Node.js uses libuv and its worker pool for certain operations.

An important distinction:

| Concept                   | Meaning                                                                       |
| ------------------------- | ----------------------------------------------------------------------------- |
| Single-threaded execution | One JavaScript execution thread processes one piece of code at a time.        |
| Asynchronous programming  | Allows operations to complete later without blocking the current execution.   |
| Concurrency               | Multiple operations make progress during overlapping periods.                 |
| Parallelism               | Multiple operations execute simultaneously on different processing resources. |
| Web Workers               | Allow JavaScript execution in separate browser threads.                       |

**Interview answer:** JavaScript is single-threaded in its normal main-thread execution model, but its runtime supports asynchronous operations and parallel execution through mechanisms such as Web Workers.

## **2. Event Loop architecture**

Your document identifies four important components:

1. Call Stack
2. Web APIs
3. Callback Queue
4. Event Loop

We should expand this to include the microtask queue.

[Why Your Cart Updates So Fast — The Secret Trick Behind It (Optimistic Update) | by Prasiddha Khadka | Apr, 2026 | Medium](https://images.openai.com/static-rsc-4/qTpdDXrQLpUuizMkj0ZGB4-BUO0ziTD7YhVLOB3zfostEkP3N6Y2KFGX8AIc-YTZPgSgcL79lKPrgDYO-M1abWF-ZnD6zWAD48hYoZCVWehPWux4qZnXo-agZrsgrslq10ZDal-rIHYYeonm3bwVgVqL-TkBKA8bwfrXF8B9NqQ?purpose=inline)

[medium.com](https://medium.com/%40prasiddhak77/why-your-cart-updates-so-fast-the-secret-trick-behind-it-optimistic-update-ea9142fa63ea?utm_source=chatgpt.com)

| Component       | Responsibility                                                           |
| --------------- | ------------------------------------------------------------------------ |
| Call Stack      | Executes synchronous JavaScript functions.                               |
| Web APIs        | Browser-provided capabilities such as timers, fetch, and DOM events.     |
| Microtask Queue | Holds Promise reactions and `queueMicrotask()` callbacks.                |
| Task Queue      | Holds eligible tasks such as timer callbacks and user interaction tasks. |
| Event Loop      | Coordinates task execution and microtask checkpoints.                    |

### **How the Event Loop works**

1. JavaScript executes synchronous code on the call stack.
2. An asynchronous operation is initiated through a host API.
3. The host environment handles the operation.
4. When the operation is ready, its callback or Promise reaction becomes eligible for scheduling.
5. After the current task finishes, the runtime performs a microtask checkpoint.
6. Once microtasks are drained, the runtime can select another task.
7. The browser may perform rendering work at an appropriate opportunity.

**Important correction:** The callback queue is not one universal queue. Browser task sources can have different scheduling behavior. The simplified task queue is useful for interviews, but it is not a complete representation of the HTML Event Loop specification.

## **3. Synchronous vs asynchronous execution**

Your original example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("This is asynchronous!");
}, 1000);

console.log("End");
```

Output:

```plaintext
Start
End
This is asynchronous!
```

Explanation:

- `Start` executes immediately.
- `setTimeout()` registers a timer with the host environment.
- `End` executes without waiting for the timer.
- When the timer becomes eligible, its callback is scheduled as a task.
- The callback executes when the runtime gets an opportunity to process it.

**Interview trap:** A 1000 ms timeout does not guarantee execution exactly after 1000 ms. It specifies a minimum delay subject to runtime scheduling and other constraints.

## **4. Call Stack — LIFO execution**

The call stack follows Last In, First Out (LIFO).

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

Output:

```plaintext
First
Second
Third
```

Execution:

**Call Stack progression**

1\. `first()` called

Stack: first

2\. `second()` called

Stack: first → second

3\. `third()` called

Stack: first → second → third

4\. Functions return in reverse order

third → second → first

The function at the top of the stack executes first and is removed when it returns.

## **5. Microtask vs task (macrotask) queue**

This is one of the most important interview topics.

| Microtasks                   | Tasks (often called macrotasks) |
| ---------------------------- | ------------------------------- |
| `Promise.then()`             | `setTimeout()`                  |
| `Promise.catch()`            | `setInterval()`                 |
| `Promise.finally()`          | DOM event callbacks             |
| `queueMicrotask()`           | Many browser event callbacks    |
| Async function continuations | Other host-scheduled tasks      |

Example from your document:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("This is a setTimeout callback.");
}, 0);

Promise.resolve().then(() => {
  console.log("This is a Promise callback.");
});

console.log("End");
```

Output:

```plaintext
Start
End
This is a Promise callback.
This is a setTimeout callback.
```

Why?

1. Synchronous statements execute first.
2. The timer callback becomes eligible as a task.
3. The Promise reaction is queued as a microtask.
4. Synchronous execution finishes.
5. Microtasks are drained.
6. The timer task executes afterward.

**Important:** Microtasks are not simply a higher-priority task queue that is checked once. The runtime drains the microtask queue completely, including microtasks added while it is being drained.

## **6. Callbacks and the Event Loop**

A callback is a function passed as an argument to another function.

A callback can execute synchronously or asynchronously. **Not every callback goes into the task queue.**

### **Synchronous callback**

```javascript
function greet(callback) {
  console.log("Hello");

  callback();
}

greet(() => {
  console.log("Welcome");
});

console.log("End");
```

Output:

```plaintext
Hello
Welcome
End
```

The callback executes immediately as part of the current synchronous execution.

### **Asynchronous callback**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Callback executed");
}, 1000);

console.log("End");
```

Output:

```plaintext
Start
End
Callback executed
```

The timer callback is scheduled for later execution.

**Interview takeaway:** A callback describes a programming pattern, not a specific Event Loop queue.

## **7. Promises and the Event Loop**

A Promise represents the eventual completion or failure of an asynchronous operation.

A Promise has three states:

- Pending
- Fulfilled
- Rejected

Example from your notes:

```javascript
console.log("Start");

new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved");
  }, 1000);
}).then((message) => {
  console.log(message);
});

console.log("End");
```

Output:

```plaintext
Start
End
Promise resolved
```

Execution flow:

1. `Start` executes.
2. The Promise executor executes synchronously.
3. The timer is registered.
4. `End` executes.
5. The timer callback executes when eligible and resolves the Promise.
6. The `.then()` callback is scheduled as a microtask.
7. The Promise callback executes at the next microtask checkpoint.

### **Important interview question**

Does the Promise executor execute asynchronously?

**No.** The Promise executor executes synchronously.

```javascript
console.log("Start");

const promise = new Promise((resolve) => {
  console.log("Inside Promise Executor");

  resolve("Success");
});

promise.then((result) => {
  console.log(result);
});

console.log("End");
```

Output:

```plaintext
Start
Inside Promise Executor
End
Success
```

This is a frequently asked JavaScript interview question.

## **8. Async/Await and the Event Loop**

`async/await` is syntax built on top of Promises.

- An `async` function always returns a Promise.
- `await` suspends the execution of the current async function.
- It does not block the main JavaScript thread.
- The continuation after `await` is scheduled asynchronously.

Example:

```javascript
console.log("Start");

async function asyncFunction() {
  console.log("Before await");

  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  console.log("After await");
}

asyncFunction();

console.log("End");
```

Output:

```plaintext
Start
Before await
End
After await
```

### **Important:&#x20;**`await`**&#x20;with an already fulfilled Promise**

```javascript
console.log("A");

async function test() {
  console.log("B");

  await Promise.resolve();

  console.log("C");
}

test();

Promise.resolve().then(() => {
  console.log("D");
});

console.log("E");
```

Output:

```plaintext
A
B
E
C
D
```

Why?

- `A`, `B`, and `E` execute synchronously.
- `await` schedules the continuation of `test()`.
- The subsequent `.then()` schedules another microtask.
- `C` was queued first, so it executes before `D`.

## **9. Callbacks vs Promises vs Async/Await**

| Feature           | Callbacks                                          | Promises                        | Async/Await                          |
| ----------------- | -------------------------------------------------- | ------------------------------- | ------------------------------------ |
| Programming style | Function-based                                     | Chain-based                     | Synchronous-looking syntax           |
| Error handling    | Error-first callback convention or custom handling | `.catch()`                      | `try/catch`                          |
| Scheduling        | Depends on API                                     | Promise handlers use microtasks | Continuations use Promise scheduling |
| Chaining          | Can become nested                                  | `.then()`                       | Sequential `await`                   |
| Readability       | Can become difficult                               | Better structured               | Usually easier to follow             |

### **Real-world React API example**

```javascript
import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("/api/users");

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Senior interview explanation:**

The network operation does not block the JavaScript main thread. Once the response is available, Promise continuations execute asynchronously. React state updates then schedule React work, which eventually produces and commits the updated UI.

React's scheduler and the JavaScript Event Loop are related, but they are not the same mechanism.

## **10. Web Workers — JavaScript parallel execution**

Web Workers allow JavaScript to execute in a separate background thread.

They are useful for CPU-intensive operations such as:

- Large data processing.
- Complex calculations.
- Image processing.
- Parsing large files.
- Data transformations.

[Boosting React App Performance with Web Workers and Offloading Tasks | by Abhishek Pragada | Medium](https://images.openai.com/static-rsc-4/2aS-hKKZscvcFxVLFZbfysZrLtVwvSGBXPJmSqWRDV_txPdjRVuSxZVVatVXSW_F8yk_3oKQT_FH7mmfFf6wCC0E5OnB0jTyz3dD_Gq8XOwu8MC3NGwtpRqI6G23vrx0nNNosfn_mRLxE_5-lC1-gxCtuu0mbdpESVEnuSWrHSs?purpose=inline)

[medium.com](https://medium.com/%40abhi.venkata54/boosting-react-app-performance-with-web-workers-and-offloading-tasks-c45de476b707?utm_source=chatgpt.com)

**main.js**

```javascript
const worker = new Worker("./worker.js");

worker.postMessage({
  numbers: [10, 20, 30, 40, 50],
});

worker.onmessage = (event) => {
  console.log("Result from worker:", event.data);
};
```

**worker.js**

```javascript
self.onmessage = (event) => {
  const numbers = event.data.numbers;

  const total = numbers.reduce((sum, value) => {
    return sum + value;
  }, 0);

  self.postMessage(total);
};
```

Output:

```plaintext
Result from worker: 150
```

### **Important Web Worker interview points**

| Question                                  | Answer                                                                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Does a worker share the main thread?      | No, it runs in a separate thread.                                                                                                     |
| Can it directly access the DOM?           | No, ordinary Web Workers cannot access the document DOM.                                                                              |
| How do threads communicate?               | Through messages using `postMessage()` and message events.                                                                            |
| Can objects be shared?                    | Usually data is structured-cloned or transferred; `SharedArrayBuffer` provides shared memory under appropriate security requirements. |
| Does a worker improve CPU-intensive work? | Yes, by moving computation off the main thread.                                                                                       |

## **11. Advanced interview output questions**

These are useful for senior JavaScript interviews.

**Test your Event Loop knowledge**

4/4 answered

**Question 1. What is the output?**

console.log("1");\
\
setTimeout(() => console.log("2"), 0);\
\
Promise.resolve().then(() => console.log("3"));\
\
console.log("4");

**Output: 1 → 4 → 3 → 2**

Synchronous code runs first, followed by Promise microtasks, then the timer task.

**Question 2. What is the output?**

Promise.resolve().then(() => {\
&#x20; console.log("A");\
&#x20; Promise.resolve().then(() => console.log("B"));\
});\
\
Promise.resolve().then(() => console.log("C"));

**Output: A → C → B**

The first Promise callback queues B behind the already queued C microtask.

**Question 3. What is the output?**

console.log("Start");\
\
async function test() {\
&#x20; console.log("Inside");\
&#x20; return "Done";\
}\
\
test().then(console.log);\
console.log("End");

**Output: Start → Inside → End → Done**

The async function body runs synchronously until completion. Its returned Promise handler runs asynchronously.

**Question 4. What is the output?**

console.log("A");\
\
queueMicrotask(() => {\
&#x20; console.log("B");\
&#x20; queueMicrotask(() => console.log("C"));\
});\
\
queueMicrotask(() => console.log("D"));\
console.log("E");

**Output: A → E → B → D → C**

New microtasks are appended to the queue. D was already queued before C.

Reset answers

## **12. Final interview revision sheet**

| Topic                | One-line explanation                                                  |
| -------------------- | --------------------------------------------------------------------- |
| JavaScript execution | Main-thread JavaScript normally executes one operation at a time.     |
| Event Loop           | Coordinates execution of tasks and microtasks.                        |
| Call Stack           | Tracks active function execution using LIFO.                          |
| Web APIs             | Host environment facilities for asynchronous operations.              |
| Callback             | Function passed to another function for later or immediate execution. |
| Promise              | Represents eventual fulfillment or rejection.                         |
| Microtask            | Runs at a microtask checkpoint before another task is selected.       |
| Macrotask            | Informal name for a task, such as a timer callback.                   |
| `async/await`        | Promise-based syntax for asynchronous programming.                    |
| Web Worker           | Executes JavaScript on a separate thread.                             |
| `setTimeout(0)`      | Schedules a timer callback, not immediate execution.                  |
| `queueMicrotask()`   | Explicitly schedules a microtask.                                     |

### **What to prioritize for a senior React interview**

1. Event Loop execution-order output questions.
2. Promise executor vs `.then()` execution.
3. Microtasks vs tasks.
4. `async/await` and Promise chaining.
5. Timer behavior and microtask starvation.
6. React state batching and asynchronous API updates.
7. Web Workers and main-thread performance.

**Final recommendation:** Your `event loop.md` is a good fundamentals chapter. Keep it as the introductory explanation and use your previous `custom event loop simulation.md` as the advanced implementation chapter. Together, they cover both conceptual understanding and practical implementation.&#x20;
