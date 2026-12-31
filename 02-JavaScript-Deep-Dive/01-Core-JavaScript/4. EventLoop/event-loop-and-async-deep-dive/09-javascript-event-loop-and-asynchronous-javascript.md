# **JavaScript Event Loop and Asynchronous JavaScript**

The **Event Loop** is one of the most important JavaScript concepts for understanding asynchronous execution, browser behavior, React rendering, API calls, and application performance.

JavaScript executes synchronous code using the Call Stack. However, operations such as timers, network requests, and user interactions can take time.

Instead of blocking the main thread while waiting, JavaScript uses asynchronous mechanisms and the Event Loop to coordinate when callbacks execute.

Understanding this topic helps answer senior-level interview questions such as:

- Why does `setTimeout(fn, 0)` not execute immediately?
- Why do Promises execute before `setTimeout` callbacks?
- What is the difference between Microtasks and Macrotasks?
- How does `async/await` work internally?
- Why can a Promise callback delay browser rendering?
- How does React schedule rendering and updates?

## **1. What is the JavaScript Event Loop?**

The **Event Loop** is a mechanism that coordinates synchronous execution, asynchronous callbacks, and rendering opportunities.

A simplified browser JavaScript architecture contains:

1. Call Stack
2. Web APIs / Browser APIs
3. Task Queue (commonly called Macrotask Queue)
4. Microtask Queue
5. Event Loop
6. Browser Rendering

[JavaScript and the event queue! - DEV Community](https://images.openai.com/static-rsc-4/NuWZDTi3U5FG8wZxvc0D-atmvsxs69Q4UhI6jdjWBGl1FR7H33Zm__nDMVADmLnw8-qB5IrEX8_Apkun3SRZlKnnEGjqRCNtd4S0D_hiMERnZ2Ha4Ay4TdUyNuFwrNVYowrsSoquJqkLjOCZp5TWr66rPk-BrJygjp9RbW1g4RU?purpose=inline)

[dev.to](https://dev.to/darken/javascript-and-the-event-loop-5dpb?utm_source=chatgpt.com)

### **Responsibilities**

| Component       | Responsibility                                                          |
| --------------- | ----------------------------------------------------------------------- |
| Call Stack      | Executes synchronous JavaScript                                         |
| Web APIs        | Provide browser capabilities such as timers, DOM events, and networking |
| Microtask Queue | Holds Promise reaction jobs and other microtasks                        |
| Task Queue      | Holds tasks such as timer callbacks and many DOM event callbacks        |
| Event Loop      | Coordinates task execution and microtask checkpoints                    |
| Rendering       | Updates the browser's visual output when a rendering opportunity occurs |

**Important:** The Event Loop is not a mechanism that makes JavaScript code execute in parallel on the same main thread. It coordinates when JavaScript callbacks run.

## **2. Call Stack**

The Call Stack executes JavaScript functions using the Last-In, First-Out (LIFO) principle.

Example:

```js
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

console.log("End");
```

Output:

```text
First
Second
Third
End
```

Execution:

```text
Global Execution Context
       |
       v
first()
       |
       v
second()
       |
       v
third()
       |
       v
third() completes
       |
       v
second() completes
       |
       v
first() completes
       |
       v
Global code continues
```

All synchronous operations complete according to the normal call-stack execution order before queued asynchronous callbacks get their turn.

## **3. Web APIs (Browser APIs)**

Web APIs are browser-provided capabilities that JavaScript can use.

Examples:

- `setTimeout()`
- `setInterval()`
- `fetch()`
- DOM event listeners
- `localStorage`
- `IntersectionObserver`
- `MutationObserver`

These APIs are not all implemented as JavaScript functions running on the Call Stack.

The browser manages the underlying operations and schedules callbacks or other asynchronous results according to the relevant API.

### **Example: **`setTimeout()`

```js
console.log("Start");

setTimeout(() => {
  console.log("Timer callback");
}, 2000);

console.log("End");
```

Output:

```text
Start
End
Timer callback
```

Execution:

```js
1. Execute console.log("Start")
2. Register the timer
3. Continue executing synchronous code
4. Execute console.log("End")
5. Timer becomes eligible to queue its callback
6. Event Loop allows callback execution when the main thread can process it
```

The timer does not block JavaScript execution.

**Important:** A 2-second timeout specifies a minimum delay before the callback can become eligible to run. It does not guarantee execution at exactly 2 seconds.

## **4. Synchronous vs Asynchronous JavaScript**

| Synchronous                                             | Asynchronous                                         |
| ------------------------------------------------------- | ---------------------------------------------------- |
| Executes sequentially                                   | Completion is handled later                          |
| Blocks further synchronous execution until it completes | Allows other work to proceed while waiting           |
| Uses the Call Stack                                     | Uses APIs and scheduling mechanisms where applicable |
| Example: calculations                                   | Example: timers and network requests                 |

### **Synchronous example**

```js
console.log("A");

console.log("B");

console.log("C");
```

Output:

```text
A
B
C
```

### **Asynchronous example**

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");
```

Output:

```text
A
C
B
```

Even with a delay of zero, the timer callback is scheduled as a task. It cannot interrupt the currently executing synchronous code.

## **5. Task Queue (Macrotask Queue)**

The **Task Queue** contains tasks waiting to be executed by the Event Loop.

It is commonly called the Macrotask Queue in JavaScript learning materials, although the HTML specification generally uses the term *task queues* and organizes tasks into task sources.

Examples of operations that schedule tasks include:

- `setTimeout()` callbacks
- `setInterval()` callbacks
- DOM event callbacks
- Some message-channel callbacks
- Some browser scheduling APIs

### **Example**

```js
console.log("Start");

setTimeout(() => {
  console.log("Timer 1");
}, 0);

setTimeout(() => {
  console.log("Timer 2");
}, 0);

console.log("End");
```

Output:

```text
Start
End
Timer 1
Timer 2
```

The synchronous statements execute first. The timer callbacks run later as tasks.

## **6. Microtask Queue**

The **Microtask Queue** stores work that should run at a microtask checkpoint.

Common microtask sources include:

- `Promise.then()`
- `Promise.catch()`
- `Promise.finally()`
- `queueMicrotask()`
- `MutationObserver` callbacks in browsers

Microtasks are generally processed after the current JavaScript task finishes and before the browser proceeds to the next task or rendering opportunity.

### **Example**

```js
console.log("Start");

setTimeout(() => {
  console.log("setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```text
Start
End
Promise
setTimeout
```

Why?

1. `"Start"` executes synchronously.
2. Timer callback is scheduled as a task.
3. Promise callback is scheduled as a microtask.
4. `"End"` executes synchronously.
5. Current task completes.
6. Microtask queue is processed.
7. Timer task executes when selected.

[JavaScript Event Loop Explained: Macrotasks, Microtasks, and Async/Await Made Simple - DEV Community](https://images.openai.com/static-rsc-4/ulPodlGgPQ7WCThnOCtWlC6ZICdUFLymayvdGcPNowx1XlCLa0kZxhNgaU0XfVVjntZmAXMAPHvKr7jRT_ztW2pUMp96DF0dgpghPgQGvP-kcbR9Wb-A9qNQKa99157aHdJ_KF2JrHOGJ6KY_bo9qBd5YaAKu0ZfmdEqg7gc95U?purpose=inline)

[dev.to](https://dev.to/satishjaiswal/javascript-event-loop-explained-macrotasks-microtasks-and-asyncawait-made-simple-22cd?utm_source=chatgpt.com)

### **Microtask vs Task Queue**

| Feature         | Microtask Queue                                            | Task Queue                                  |
| --------------- | ---------------------------------------------------------- | ------------------------------------------- |
| Common examples | Promise callbacks, `queueMicrotask`                        | Timers, DOM events                          |
| Processing      | At microtask checkpoints                                   | One task at a time                          |
| Priority        | Drained before the next task                               | Selected by the event loop                  |
| Rendering       | Microtasks run before rendering at the relevant checkpoint | Rendering opportunities occur between tasks |
| Risk            | Endless microtasks can starve rendering                    | Long tasks can block the main thread        |

**Important:** Do not assume all asynchronous operations use the same queue. Different browser APIs have different scheduling rules.

## **7. Promise Execution and Microtasks**

A Promise represents the eventual completion or failure of an asynchronous operation.

Promise states:

1. Pending
2. Fulfilled
3. Rejected

A Promise can settle only once.

### **Example**

```js
const promise = new Promise((resolve, reject) => {
  console.log("Promise executor");

  resolve("Success");
});

promise.then(result => {
  console.log(result);
});

console.log("End");
```

Output:

```text
Promise executor
End
Success
```

Why?

- The Promise executor runs immediately and synchronously.
- Calling `resolve()` fulfills the Promise.
- The `.then()` reaction is scheduled as a microtask.
- Synchronous code continues.
- The reaction runs at the next microtask checkpoint.

### **Promise chaining**

```js
Promise.resolve()
  .then(() => {
    console.log("First");

    return "Hello";
  })
  .then(value => {
    console.log(value);
    console.log("Second");
  });

console.log("Third");
```

Output:

```text
Third
First
Hello
Second
```

Each `.then()` creates a new Promise. The next reaction becomes eligible after the previous reaction settles the Promise returned by the preceding chain.

## **8. **`setTimeout()`** vs **`Promise.then()`

This is a common senior JavaScript interview question.

```js
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");
});

Promise.resolve().then(() => {
  console.log("Promise 2");
});

console.log("End");
```

Output:

```text
Start
End
Promise 1
Promise 2
Timeout
```

### **Why does Promise execute first?**

- `setTimeout()` schedules a task.
- Promise `.then()` schedules a microtask.
- After synchronous execution, the microtask queue is processed before the next task is selected.

This is the normal browser scheduling behavior for this example.

## **9. **`async`** and **`await`

The `async` and `await` keywords provide a cleaner way to write Promise-based asynchronous code.

### `async`

An `async` function always returns a Promise.

```js
async function getUser() {
  return "John";
}

const result = getUser();

console.log(result);
```

The returned value is fulfilled through a Promise.

Conceptually:

```js
function getUser() {
  return Promise.resolve("John");
}
```

This is a useful simplified illustration, not a complete transformation of all async-function semantics.

### `await`

The `await` keyword pauses the execution of the async function until the awaited value settles.

It does not block the entire JavaScript thread.

```js
async function getData() {
  console.log("Start");

  const result = await Promise.resolve("Data received");

  console.log(result);

  console.log("End");
}

getData();

console.log("Outside");
```

Output:

```text
Start
Outside
Data received
End
```

Execution:

1. `getData()` starts executing synchronously.
2. `"Start"` is printed.
3. The function reaches `await`.
4. Its continuation is scheduled to resume asynchronously.
5. Control returns to the caller.
6. `"Outside"` is printed.
7. The async function resumes and prints the remaining statements.

**Important:** Even if the awaited Promise is already fulfilled, execution after `await` resumes asynchronously.

## **10. **`async/await`** vs Promise **`.then()`

Both approaches use Promises. `async/await` is syntax that makes asynchronous code easier to read.

### **Using **`.then()`

```js
function getUser() {
  return fetch("/api/user")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }

      return response.json();
    })
    .then(user => {
      console.log(user);
      return user;
    })
    .catch(error => {
      console.error(error);
    });
}
```

### **Using **`async/await`

```js
async function getUser() {
  try {
    const response = await fetch("/api/user");

    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }

    const user = await response.json();

    console.log(user);

    return user;
  } catch (error) {
    console.error(error);
  }
}
```

| Promise `.then()`                | `async/await`                           |
| -------------------------------- | --------------------------------------- |
| Uses Promise chaining            | Uses sequential-looking syntax          |
| Can become deeply nested         | Often easier to read                    |
| Handles errors with `.catch()`   | Commonly uses `try/catch`               |
| Returns a Promise from `.then()` | Async function always returns a Promise |
| Callback-based continuation      | Continuation resumes after `await`      |

**Interview point:** `await` does not make an operation synchronous. It suspends the current async function's continuation while allowing other JavaScript work to proceed.

## **11. Detailed Event Loop Execution Example**

Consider this frequently asked interview question:

```js
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve().then(() => {
  console.log("3");
});

async function test() {
  console.log("4");

  await Promise.resolve();

  console.log("5");
}

test();

console.log("6");
```

Expected output

```text
1
4
6
3
5
2
```

### **Step-by-step explanation**

| Step | Operation              | Result                                             |
| ---- | ---------------------- | -------------------------------------------------- |
| 1    | `console.log("1")`     | Prints 1                                           |
| 2    | `setTimeout()`         | Schedules a timer task                             |
| 3    | `Promise.then()`       | Schedules microtask 3                              |
| 4    | `test()` starts        | Executes synchronously                             |
| 5    | `console.log("4")`     | Prints 4                                           |
| 6    | `await`                | Suspends async function and schedules continuation |
| 7    | `console.log("6")`     | Prints 6                                           |
| 8    | Current task completes | Microtask checkpoint begins                        |
| 9    | First Promise reaction | Prints 3                                           |
| 10   | Async continuation     | Prints 5                                           |
| 11   | Microtasks complete    | Event loop can select another task                 |
| 12   | Timer callback         | Prints 2                                           |

Notice that the Promise reaction was registered before the async continuation. Both are microtasks, so their scheduling order matters.

## **12. Nested Microtasks**

A common interview trap is assuming that only one microtask runs before the next task.

In reality, the microtask queue is drained until empty at the microtask checkpoint. Microtasks added by other microtasks can also execute before the next task.

```js
console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise 1");

  Promise.resolve().then(() => {
    console.log("Promise 2");
  });
});

Promise.resolve().then(() => {
  console.log("Promise 3");
});

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");
```

Output:

```text
Start
End
Promise 1
Promise 3
Promise 2
Timeout
```

Why?

1. `Promise 1` and `Promise 3` are initially queued.
2. `Promise 1` runs and queues `Promise 2` at the end.
3. `Promise 3` runs.
4. `Promise 2` runs.
5. The timer task can run afterward.

### **Microtask starvation**

If microtasks keep scheduling more microtasks, the browser may not get an opportunity to render or process other tasks.

```js
function repeatMicrotask() {
  queueMicrotask(repeatMicrotask);
}

repeatMicrotask();
```

This creates an endless chain of microtasks.

**Enterprise impact:** Excessive Promise chains or repeated microtask scheduling can make the UI unresponsive even though individual callbacks are small.

## **13. Browser Rendering and the Event Loop**

The browser does more than execute JavaScript. It also needs to update the screen.

A simplified rendering pipeline includes:

1. JavaScript execution
2. Style calculation
3. Layout
4. Paint
5. Compositing

[Talking about Front-end and Performance | by Alan Sosa (Argentina GMT-3) | Globant | Medium](https://images.openai.com/static-rsc-4/NNdFnOoyqxsNJArXDUDdVRjziiVWxiHK6nkWU9f59pMH8n2dPTO1lMkw_V2Apc1wc1-nCm-137pd96aIzFiK6BkT3n_aOl8UVKce3gHvnpTkW1LG3FZp_0l9A-EFBZ3BGH2PmSSE6XcearJcDA02u2ZGLD7MPyjXlWglfQjKBXI?purpose=inline)

[medium.com](https://medium.com/globant/talking-about-front-end-and-performance-bf6a634fcaca?utm_source=chatgpt.com)

### **When does rendering happen?**

A simplified browser sequence is:

```text
Execute a task
      |
      v
Complete synchronous JavaScript
      |
      v
Drain microtask queue
      |
      v
Rendering opportunity (if needed)
      |
      v
Process another task
```

This is a simplified model. The browser decides when rendering opportunities occur; it does not necessarily paint after every task.

### **Example: Promise blocks rendering**

```js
console.log("Start");

Promise.resolve().then(() => {
  console.log("Microtask");

  // Heavy synchronous work
  const start = performance.now();

  while (performance.now() - start < 3000) {
    // Blocking main thread
  }

  console.log("Heavy work completed");
});

console.log("End");
```

The browser cannot paint while the main thread is executing the heavy JavaScript.

Even though the work is inside a Promise callback, it is still synchronous work once that callback starts.

**Important:** Promises do not automatically move JavaScript execution to another thread.

### **How to avoid blocking rendering**

For CPU-intensive work, consider:

- Web Workers for work that can run away from the UI thread.
- Breaking work into smaller chunks.
- Scheduling non-urgent work appropriately.
- Avoiding unnecessary synchronous calculations during rendering.

Example using a timer to split work:

```js
function processItems(items, index = 0) {
  const batchSize = 100;

  const end = Math.min(index + batchSize, items.length);

  for (let i = index; i < end; i++) {
    processItem(items[i]);
  }

  if (end < items.length) {
    setTimeout(() => processItems(items, end), 0);
  }
}

function processItem(item) {
  // Perform a small unit of work
}
```

This gives the browser opportunities to process other tasks between batches. For production workloads, `scheduler.yield()` where supported, or other deliberate scheduling strategies, may be preferable.

## **14. **`requestAnimationFrame()`** and Rendering**

`requestAnimationFrame()` schedules a callback to run before the browser's next repaint opportunity.

It is useful for visual updates and animations.

```js
function animate() {
  console.log("Animation frame");

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
```

The callback is normally invoked in sync with the browser's rendering cycle, rather than at a fixed timer interval.

### `setTimeout()`** vs **`requestAnimationFrame()`

| Feature            | `setTimeout()`                          | `requestAnimationFrame()`      |
| ------------------ | --------------------------------------- | ------------------------------ |
| Purpose            | Schedule a timer task                   | Schedule visual work           |
| Timing             | After a minimum delay                   | Before a rendering opportunity |
| Visual animation   | Less suitable for frame synchronization | Designed for animation         |
| Background tabs    | Timer behavior may be throttled         | Commonly paused or throttled   |
| Callback arguments | Optional additional arguments           | Timestamp supplied to callback |

### **Practical animation example**

```js
let startTime;

function animate(timestamp) {
  if (startTime === undefined) {
    startTime = timestamp;
  }

  const elapsed = timestamp - startTime;

  const progress = Math.min(elapsed / 2000, 1);

  console.log("Progress:", progress);

  if (progress < 1) {
    requestAnimationFrame(animate);
  }
}

requestAnimationFrame(animate);
```

This creates a time-based animation progression rather than assuming a fixed number of frames per second.

## **15. **`queueMicrotask()`** vs **`setTimeout()`

Both schedule callbacks, but they use different scheduling mechanisms.

```js
console.log("Start");

queueMicrotask(() => {
  console.log("Microtask");
});

setTimeout(() => {
  console.log("Timer task");
}, 0);

console.log("End");
```

Output:

```text
Start
End
Microtask
Timer task
```

| Feature                      | `queueMicrotask()`               | `setTimeout()`                                     |
| ---------------------------- | -------------------------------- | -------------------------------------------------- |
| Scheduling                   | Microtask                        | Timer task                                         |
| Executes after current stack | Yes                              | Yes                                                |
| Before next task             | Yes, at the microtask checkpoint | No                                                 |
| Minimum delay                | No timer delay                   | Subject to timer delay rules                       |
| Starvation risk              | Can starve tasks and rendering   | Repeated tasks can also monopolize the main thread |

## **16. Event Loop and Fetch API**

The `fetch()` API is asynchronous.

The browser handles the network operation, and the Promise returned by `fetch()` is fulfilled or rejected when the operation reaches the relevant completion state.

```js
console.log("Start");

fetch("/api/users")
  .then(response => response.json())
  .then(data => {
    console.log("Users:", data);
  })
  .catch(error => {
    console.error("Error:", error);
  });

console.log("End");
```

Typical output order:

```text
Start
End
Users: [...]
```

The exact timing depends on network completion and response processing.

**Important:** `fetch()` rejects for certain network-level failures, but HTTP error responses such as 404 or 500 generally fulfill the Promise. Check `response.ok` when handling HTTP errors.

## **17. Event Loop in React Applications**

Understanding the Event Loop is important for React developers because React applications run JavaScript on the browser's main thread for normal UI work.

### **Scenario 1: API call and UI update**

```jsx
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch("/api/users");

        if (!response.ok) {
          throw new Error("Failed to load users");
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default Users;
```

Execution overview:

1. React renders the component.
2. The effect runs after the relevant commit.
3. `fetch()` starts the network operation.
4. The async function suspends at `await`.
5. Browser work continues.
6. The response arrives and the Promise settles.
7. The async continuation resumes.
8. State updates are scheduled.
9. React processes the update and renders as appropriate.

React's scheduling and batching behavior is more sophisticated than a simple one-callback-per-state-update model.

### **Scenario 2: Why does **`setTimeout()`** not guarantee React rendering?**

```jsx
function Example() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(1);

    setTimeout(() => {
      console.log("Timer callback");
    }, 0);

    setCount(2);
  }

  return (
    <button onClick={handleClick}>
      {count}
    </button>
  );
}
```

In this example, React may batch the state updates from the same event handler. The final displayed count will be `2`.

The timer callback is a separate task, but the exact relationship between React's rendering, commit, and browser paint depends on React scheduling and browser rendering opportunities.

### **Scenario 3: Heavy calculation blocks React UI**

```jsx
function Dashboard() {
  function handleClick() {
    const start = performance.now();

    while (performance.now() - start < 5000) {
      // Simulates expensive synchronous work
    }
  }

  return (
    <button onClick={handleClick}>
      Run Calculation
    </button>
  );
}
```

While this calculation runs on the main thread:

- The browser cannot process normal user interactions.
- React cannot perform normal main-thread rendering work.
- The browser cannot paint the next frame.

**Solution:** Move suitable CPU-intensive work to a Web Worker, or split the work into smaller tasks.

### **Scenario 4: React **`useTransition()`

React provides `useTransition()` to mark certain state updates as non-urgent.

```jsx
import { useState, useTransition } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  function handleSearch(value) {
    setQuery(value);

    startTransition(() => {
      setResults(expensiveFilter(value));
    });
  }

  return (
    <>
      <input
        value={query}
        onChange={event => handleSearch(event.target.value)}
      />

      {isPending && <p>Updating results...</p>}

      {results.map(item => (
        <p key={item.id}>{item.name}</p>
      ))}
    </>
  );
}
```

`useTransition()` lets React prioritize urgent updates over transition updates. It does not move `expensiveFilter()` to a background thread. A long synchronous calculation can still block the main thread.

## **18. Browser Event Loop vs Node.js Event Loop**

A senior developer should understand that browser JavaScript and Node.js have different host environments.

Both execute JavaScript using an engine, but their event-loop implementations differ.

| Browser                       | Node.js                                                |
| ----------------------------- | ------------------------------------------------------ |
| Browser event loop            | Node.js event loop                                     |
| Web APIs                      | Node.js APIs                                           |
| DOM events                    | Node.js event and I/O APIs                             |
| `requestAnimationFrame()`     | No browser rendering API by default                    |
| Browser task queues           | Node.js event-loop phases                              |
| Browser microtask checkpoints | Promise microtasks and `process.nextTick()` scheduling |

### **Node.js event-loop phases**

Node.js uses libuv to implement its event loop. Its commonly described phases include:

1. Timers
2. Pending callbacks
3. Idle, prepare
4. Poll
5. Check
6. Close callbacks

`setImmediate()` callbacks run in the Check phase.

`setTimeout()` callbacks are associated with the Timers phase.

Node.js also processes Promise microtasks and `process.nextTick()` callbacks according to its own scheduling rules.

**Interview trap:** Do not assume that the ordering of `setImmediate()` and `setTimeout(fn, 0)` is always identical in every Node.js execution context. It can depend on where they are scheduled.

### **Node.js example**

```js
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

setTimeout(() => {
  console.log("Timeout");
}, 0);

setImmediate(() => {
  console.log("Immediate");
});

console.log("End");
```

A common output in a typical Node.js CommonJS execution is:

```text
Start
End
Next Tick
Promise
Timeout
Immediate
```

The relative ordering of the timer and immediate callbacks is not guaranteed in all contexts. Also, Node.js version and execution context matter.

## **19. Common Event Loop Interview Traps**

| Misconception                                    | Correct explanation                                                |
| ------------------------------------------------ | ------------------------------------------------------------------ |
| `setTimeout(fn, 0)` executes immediately         | It schedules a timer task                                          |
| Promises execute synchronously                   | Promise executors run synchronously; reactions run as microtasks   |
| `await` blocks JavaScript                        | It suspends the async function's continuation                      |
| Every asynchronous operation uses the same queue | Different APIs use different scheduling mechanisms                 |
| Microtasks execute one at a time before tasks    | The microtask checkpoint drains until empty                        |
| Promises run on another thread                   | Promise callbacks normally execute on the JavaScript thread        |
| Browser paints after every callback              | Rendering happens at browser-controlled opportunities              |
| `useTransition` moves work to a worker           | It changes React update priority, not the execution thread         |
| `setTimeout` guarantees exact timing             | It specifies a minimum delay, subject to scheduling and throttling |
| `fetch()` rejects on HTTP 404                    | HTTP error responses generally fulfill the Promise                 |

## **20. Senior-Level Interview Questions and Answers**

### **Q1. What is the JavaScript Event Loop?**

The Event Loop coordinates synchronous execution, asynchronous callbacks, microtask processing, and browser rendering opportunities. It ensures that queued work can execute when the JavaScript call stack is available.

### **Q2. What is the difference between Microtasks and Macrotasks?**

Microtasks include Promise reactions and `queueMicrotask()` callbacks. Tasks commonly include timer and DOM event callbacks. Microtasks are drained at a microtask checkpoint before the event loop selects the next task.

### **Q3. Why does Promise execute before **`setTimeout()`**?**

Promise reactions are microtasks, whereas `setTimeout()` schedules a timer task. At the end of the current task, the browser processes microtasks before selecting another task.

### **Q4. Does **`await`** block the main thread?**

No. It suspends the current async function's continuation. Other JavaScript tasks and browser work can proceed while the awaited Promise is pending.

### **Q5. What happens when a Promise executor runs?**

The executor runs synchronously when the Promise is constructed. Its `resolve` and `reject` functions settle the Promise, and registered reactions are scheduled as microtasks.

### **Q6. Can Microtasks block browser rendering?**

Yes. The browser normally drains microtasks before proceeding to a rendering opportunity. An endless chain of microtasks can prevent rendering and other tasks from getting a chance to execute.

### **Q7. What is the difference between **`setTimeout()`** and **`requestAnimationFrame()`**?**

`setTimeout()` schedules a timer callback after a minimum delay. `requestAnimationFrame()` schedules a callback before a browser rendering opportunity and is designed for visual updates.

### **Q8. Does Promise make CPU-intensive code asynchronous?**

No. A Promise does not automatically move computation to another thread. CPU-intensive work inside `.then()` still executes synchronously when its callback runs.

### **Q9. How would you prevent UI freezing during a large calculation?**

I would consider Web Workers for CPU-intensive work, or split the calculation into smaller chunks and yield between chunks. I would also profile the operation to identify unnecessary work.

### **Q10. What is the difference between **`queueMicrotask()`** and **`setTimeout()`**?**

`queueMicrotask()` schedules work at the next microtask checkpoint. `setTimeout()` schedules a timer task. Microtasks are processed before the next task is selected.

### **Q11. What happens when multiple Promise callbacks are registered?**

They are scheduled according to their registration and settlement order. Newly queued microtasks are added to the queue and processed during the same checkpoint until it is empty.

### **Q12. Can JavaScript perform multiple tasks simultaneously?**

A normal JavaScript execution agent processes its synchronous JavaScript on one call stack at a time. However, browsers and Node.js support workers and other concurrent mechanisms that can perform work separately.

### **Q13. What is the relationship between Event Loop and React rendering?**

React schedules component work and commits updates. The browser then handles rendering opportunities, including style calculation, layout, paint, and compositing. React scheduling and browser painting are related but separate processes.

### **Q14. Why can a Promise callback delay a UI update?**

Because Promise callbacks execute on the JavaScript thread. If a callback performs a long synchronous operation, the browser cannot process normal main-thread rendering until that work finishes.

### **Q15. What is the difference between **`process.nextTick()`** and Promise microtasks in Node.js?**

`process.nextTick()` uses Node.js's dedicated next-tick queue, which is processed before the ordinary Promise microtask queue in common Node.js execution contexts. It is not a browser API.

## **21. Quick Revision Sheet**

| Concept                 | One-line explanation                             |
| ----------------------- | ------------------------------------------------ |
| Call Stack              | Executes synchronous JavaScript                  |
| Web APIs                | Browser-provided asynchronous capabilities       |
| Event Loop              | Coordinates queued work                          |
| Task Queue              | Holds scheduled tasks                            |
| Microtask Queue         | Holds Promise reactions and other microtasks     |
| Promise                 | Represents eventual completion or failure        |
| `async`                 | Declares a function that returns a Promise       |
| `await`                 | Suspends an async function's continuation        |
| `setTimeout`            | Schedules a timer task                           |
| `queueMicrotask`        | Schedules a microtask                            |
| `requestAnimationFrame` | Schedules work before a rendering opportunity    |
| Web Worker              | Executes JavaScript in a separate worker context |
| Microtask Starvation    | Continuous microtasks delay other work           |
| React `useTransition`   | Marks updates as non-urgent                      |

## **22. Practice: Predict the Output**

Try these before checking the answers.

**Event Loop Coding Quiz**

4/4 answered

**1. What is the output?**

console.log("A");\
setTimeout(() => console.log("B"), 0);\
Promise.resolve().then(() => console.log("C"));\
console.log("D");

A B C D

A D C B

A C D B

A D B C

Correct answer: A D C B

Synchronous statements A and D run first, then the Promise microtask C, then the timer task B.

**2. What is the output?**

console.log("Start");\
\
async function test() {\
  console.log("Inside");\
  await 10;\
  console.log("After await");\
}\
\
test();\
console.log("End");

Start Inside After await End

Start End Inside After await

Start Inside End After await

Start End After await Inside

Correct answer: Start Inside End After await

The async function starts synchronously. Await suspends its continuation, so End runs before After await.

**3. What is the output?**

Promise.resolve().then(() => {\
  console.log("A");\
  queueMicrotask(() => console.log("B"));\
});\
\
Promise.resolve().then(() => console.log("C"));\
\
setTimeout(() => console.log("D"), 0);

A B C D

A C B D

C A D B

A D C B

Correct

A runs first and queues B behind the already queued C. The microtask queue drains before D.

**4. Which statement is correct?**

// A Promise callback performs a 5-second synchronous calculation.

The Promise moves the calculation to another thread

The calculation blocks the main thread while it executes

The browser paints continuously during the calculation

The Event Loop interrupts the calculation

Correct answer: The calculation blocks the main thread while it executes

Promise callbacks execute on the JavaScript thread. Long synchronous work blocks normal main-thread rendering.

