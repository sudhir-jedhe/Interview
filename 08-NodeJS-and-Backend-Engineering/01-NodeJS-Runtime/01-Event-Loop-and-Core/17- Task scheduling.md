# **JavaScript Event Loop and Browser Task Scheduling**

This is one of the most important topics for senior JavaScript and React interviews.

It connects several concepts:

- JavaScript execution and the call stack.
- Tasks and microtasks.
- Browser rendering opportunities.
- Timers and asynchronous APIs.
- `requestAnimationFrame()`.
- `requestIdleCallback()`.
- Long tasks and main-thread blocking.
- React Fiber and concurrent rendering.

The central idea:

**JavaScript usually executes on the browser's main thread, and the browser must coordinate JavaScript execution with rendering and other work.**

If JavaScript blocks the main thread for too long, the browser cannot respond smoothly to user interactions or update the screen.

# **Part 1. JavaScript execution fundamentals**

## **1. What is the JavaScript event loop?**

JavaScript is commonly described as single-threaded because each JavaScript execution context has one call stack.

The browser provides additional facilities for asynchronous operations, such as:

- Timers.
- Network requests.
- DOM events.
- Web APIs.
- Workers.

The event loop coordinates when queued JavaScript callbacks can execute.

[The Event Loop Algorithm: A Step-by-Step Breakdown | by Gerardo Perrucci | Javascript & Render | Medium](https://images.openai.com/static-rsc-4/i_mir7XlOE3ksX8lHop4_iNQx5uWCr-Hk-Ers5xGPXa1aCYzbIyhu7zbvK9_KrtDoiqboi2S8sqj4TubmRaKRSkRAk97ZlTaQQY_U3PkjuIyFsiR1FjUmFVeGDDxLvlSYl2i08o0T57U_QJcUgYJ-LnFrqGAPw7Qqh2oYIFmvR8?purpose=inline)

[medium.com](https://medium.com/javascript-render/the-event-loop-algorithm-a-step-by-step-breakdown-5529728db56b?utm_source=chatgpt.com)

Conceptually:

```plaintext
             JavaScript Main Thread
                      |
                 Call Stack
                      |
              Executes JavaScript
                      |
                Event Loop
                 /       \
                /         \
          Task Queue   Microtask Queue
                \         /
                 \       /
              Browser APIs
```

This is a teaching model. Browser scheduling is more sophisticated and includes multiple task sources, rendering work and prioritization.

## **2. Call stack**

The call stack tracks currently executing function calls.

Example:

```javascript
function first() {
  second();
}

function second() {
  third();
}

function third() {
  console.log("Hello");
}

first();
```

Execution:

```plaintext
first()
   |
   v
second()
   |
   v
third()
   |
   v
console.log()
```

Stack operations:

```plaintext
Push first
Push second
Push third
Execute console.log
Pop third
Pop second
Pop first
```

JavaScript executes the current stack until it finishes or throws an exception.

This is why a long synchronous function can freeze the page.

## **3. Synchronous vs asynchronous execution**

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

Why?

1. `console.log("A")` executes immediately.
2. `setTimeout` registers a timer.
3. `console.log("C")` executes immediately.
4. The timer callback becomes eligible for scheduling after its delay.
5. It runs when the event loop can process its task.

Important: `setTimeout(fn, 0)` does not mean execute immediately. It means the callback can become eligible after the minimum delay, subject to scheduling and browser throttling.

# **Part 2. Tasks and microtasks**

## **4. What is a task?**

A task is a unit of work scheduled for the event loop.

Common sources include:

- `setTimeout()`.
- `setInterval()`.
- User input events.
- Message events.
- Some browser API callbacks.
- Script execution.

Example:

```javascript
setTimeout(() => {
  console.log("Timer task");
}, 0);

console.log("Synchronous code");
```

Output:

```plaintext
Synchronous code
Timer task
```

A browser has multiple task sources, not simply one universal FIFO task queue.

## **5. What is a microtask?**

Microtasks are used for work that should run after the current JavaScript execution finishes, before the event loop proceeds to its next task.

Common microtask sources:

- `Promise.then()`.
- `Promise.catch()`.
- `Promise.finally()`.
- `queueMicrotask()`.
- MutationObserver callbacks.

Example:

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
```

Output:

```plaintext
A
D
C
B
```

Explanation:

1. Execute synchronous code: A.
2. Register timer task.
3. Queue promise reaction as a microtask.
4. Execute synchronous code: D.
5. Current JavaScript stack completes.
6. Drain microtasks: C.
7. Process a later eligible task: B.

## **6. Task vs microtask**

| Feature               | Task                                       | Microtask                                         |
| --------------------- | ------------------------------------------ | ------------------------------------------------- |
| Examples              | Timers, user events                        | Promises, `queueMicrotask`                        |
| When it runs          | When selected by event loop                | At a microtask checkpoint                         |
| Priority              | Depends on task scheduling                 | Drained before moving to the next task            |
| Rendering             | May be followed by a rendering opportunity | Microtasks run before that opportunity            |
| Can starve rendering? | Long or repeatedly scheduled tasks can     | Yes, an endlessly replenished microtask queue can |

## **7. Important interview example**

Predict the output:

```javascript
console.log("1");

setTimeout(() => {
  console.log("2");

  Promise.resolve().then(() => {
    console.log("3");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("4");
});

queueMicrotask(() => {
  console.log("5");
});

console.log("6");
```

**Execution output**

# **1 → 6 → 4 → 5 → 2 → 3**

The first microtask checkpoint runs 4 and 5. The timer task later queues another microtask, 3.

Why does 3 execute after 2?

Because the timer callback itself is a task. Its promise callback is queued as a microtask and runs after that task completes.

## **8. Microtask starvation**

Consider:

```javascript
function repeat() {
  queueMicrotask(repeat);
}

repeat();
```

This continuously schedules more microtasks.

Because the microtask queue keeps replenishing, the browser may never get a rendering opportunity or process another task.

This is called microtask starvation.

A similar problem can occur with recursively chained resolved promises:

```javascript
function repeat() {
  Promise.resolve().then(repeat);
}

repeat();
```

**Senior-level lesson:** Microtasks are not automatically harmless just because they are asynchronous.

For large workloads, divide the work into separate tasks or use a Web Worker.

# **Part 3. Browser rendering opportunities**

## **9. When does the browser render?**

The browser does not necessarily paint after every JavaScript statement or every event-loop task.

It tries to coordinate rendering with the display's refresh cycle.

For example:

- 60 Hz display: approximately 16.67 ms per frame.
- 90 Hz display: approximately 11.11 ms per frame.
- 120 Hz display: approximately 8.33 ms per frame.

These are frame intervals, not guaranteed JavaScript execution budgets. The browser also needs time for style calculation, layout, paint and compositing.

[Что ты такое, Event Loop? Или как устроен цикл событий в браузере Chrome / Хабр](https://images.openai.com/static-rsc-4/urZXpZLFLJZMub2aeTFd_rojgX6fPuIprg2uoEu1dhtuXPwUYtCJBlY9kGDzIhNMZKTgmnaMJZpHjC2w-eagqSxtnU-snzOh3IvIIi7qydiWTpRnW70f9nGQv2-XsPyPxenrNTgSdR3Lk6UPC16uXMEDxfIB_qM4L_uaVllpRO0?purpose=inline)

[habr.com](https://habr.com/ru/articles/461401/?utm_source=chatgpt.com)

A simplified conceptual cycle:

```plaintext
JavaScript Task
      |
      v
Microtask Checkpoint
      |
      v
Rendering Opportunity?
      |
      +---- No ---> Next eligible task
      |
      +---- Yes
              |
              v
      requestAnimationFrame
              |
              v
       Style Calculation
              |
              v
            Layout
              |
              v
             Paint
              |
              v
          Composite
              |
              v
        Displayed Frame
```

This is a simplified teaching sequence. Actual rendering updates have additional browser-defined steps, and the browser may skip rendering when there is no need or opportunity.

## **10. Why can JavaScript block rendering?**

JavaScript executing on the main thread prevents the browser from doing other main-thread work until that execution yields.

Example:

```javascript
function expensiveCalculation() {
  const start = performance.now();

  while (performance.now() - start < 500) {
    // Simulate expensive synchronous work
  }
}

expensiveCalculation();
```

During this calculation:

- The browser cannot process normal main-thread JavaScript events.
- User interactions may feel delayed.
- Rendering opportunities are missed.
- Animations may become choppy.

Even if React has completed a state update, the browser cannot paint the result while a long synchronous task occupies the main thread.

## **11. What is a rendering opportunity?**

A rendering opportunity is a point at which the browser may update the displayed page.

For example, after JavaScript and relevant microtasks finish, the browser may perform rendering work before continuing with later tasks.

But rendering is not guaranteed after every task.

Consider:

```javascript
setTimeout(() => {
  document.body.style.background = "red";
}, 0);

setTimeout(() => {
  document.body.style.background = "blue";
}, 0);
```

The browser may process both tasks before presenting a frame. The user might only see the blue background.

This is why changing styles multiple times does not guarantee multiple visible frames.

# **Part 4. requestAnimationFrame()**

## **12. What is requestAnimationFrame?**

`requestAnimationFrame()` schedules a callback for the browser's next animation frame, before the browser performs the associated rendering update.

Syntax:

```javascript
const id = requestAnimationFrame(callback);

cancelAnimationFrame(id);
```

It is useful for:

- Smooth animations.
- Canvas rendering.
- Visual DOM updates.
- Synchronizing JavaScript animation with display refresh.

Example:

```javascript
const box = document.querySelector(".box");

let position = 0;

function animate(timestamp) {
  position += 2;

  box.style.transform = `translateX(${position}px)`;

  if (position < 300) {
    requestAnimationFrame(animate);
  }
}

requestAnimationFrame(animate);
```

The callback receives a high-resolution timestamp.

## **13. Why use requestAnimationFrame instead of setInterval?**

Consider this approach:

```javascript
setInterval(() => {
  element.style.transform = "translateX(100px)";
}, 16);
```

Problems:

- Timer execution is not synchronized with screen refresh.
- The callback may run when the browser is not ready to paint.
- Timers can be throttled.
- The browser may perform unnecessary work.

With `requestAnimationFrame()`:

```javascript
function animate(timestamp) {
  // Update visual state.

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
```

The browser schedules the callback around its rendering cycle.

## **14. Frame-rate independent animation**

A common mistake is moving an element by a fixed amount per frame.

Incorrect:

```javascript
position += 2;
```

At 120 Hz, this moves approximately twice as fast as at 60 Hz.

Better:

```javascript
let previousTime = 0;
let position = 0;

function animate(timestamp) {
  if (previousTime === 0) {
    previousTime = timestamp;
  }

  const deltaTime = timestamp - previousTime;
  previousTime = timestamp;

  const speed = 120; // pixels per second

  position += speed * (deltaTime / 1000);

  element.style.transform = `translateX(${position}px)`;

  if (position < 300) {
    requestAnimationFrame(animate);
  }
}

requestAnimationFrame(animate);
```

Now movement is based on elapsed time rather than the number of frames.

In a production animation, you may also cap unusually large `deltaTime` values after a background-tab pause.

## **15. requestAnimationFrame and browser visibility**

Browsers generally pause or heavily throttle animation-frame callbacks in background tabs.

Example:

```javascript
let frameId;

function animate() {
  updateAnimation();

  frameId = requestAnimationFrame(animate);
}

frameId = requestAnimationFrame(animate);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    cancelAnimationFrame(frameId);
  } else {
    frameId = requestAnimationFrame(animate);
  }
});
```

This can avoid wasting resources on animations the user cannot see.

For React, use an effect to manage the animation-frame lifecycle and cancel it during cleanup.

# **Part 5. requestIdleCallback()**

## **16. What is requestIdleCallback?**

`requestIdleCallback()` schedules low-priority work when the browser determines that it has idle time.

Example:

```javascript
const id = requestIdleCallback((deadline) => {
  while (deadline.timeRemaining() > 0) {
    performSmallUnitOfWork();
  }
});
```

Cancellation:

```javascript
cancelIdleCallback(id);
```

It is useful for work that does not need to happen immediately.

Examples:

- Preparing noncritical data.
- Background analytics preparation.
- Building a search index in small chunks.
- Nonessential cache maintenance.

It is not suitable for work that must happen immediately or at a precise time.

## **17. Understanding IdleDeadline**

The callback receives an `IdleDeadline` object.

| Property          | Meaning                                               |
| ----------------- | ----------------------------------------------------- |
| `timeRemaining()` | Approximate remaining idle time in the current period |
| `didTimeout`      | Whether the callback ran because its timeout expired  |

Example:

```javascript
function processItems(deadline) {
  while (
    items.length > 0 &&
    (deadline.timeRemaining() > 0 || deadline.didTimeout)
  ) {
    processOneItem(items.shift());
  }

  if (items.length > 0) {
    requestIdleCallback(processItems, {
      timeout: 1000,
    });
  }
}

requestIdleCallback(processItems);
```

The timeout means the browser should make the callback eligible even if an idle period has not occurred, subject to scheduling.

**Compatibility note:** `requestIdleCallback()` is not uniformly supported across all browsers. Feature-detect it and provide a fallback. It is not a replacement for Web Workers when computation is expensive.

## **18. requestAnimationFrame vs requestIdleCallback vs setTimeout**

| Feature               | `requestAnimationFrame` | `requestIdleCallback`       | `setTimeout`           |
| --------------------- | ----------------------- | --------------------------- | ---------------------- |
| Purpose               | Visual updates          | Noncritical background work | Schedule a future task |
| Timing                | Before rendering update | During available idle time  | After minimum delay    |
| Frame synchronization | Yes                     | No                          | No                     |
| Urgency               | Frame-related           | Low priority                | Depends on use         |
| Best use              | Animation               | Optional work               | General delayed tasks  |

Remember:

- `requestAnimationFrame` is for visual work.
- `requestIdleCallback` is for nonurgent work.
- `setTimeout` is for scheduling a task after a delay.

# **Part 6. Long tasks and main-thread performance**

## **19. What is a long task?**

A long task is a main-thread task that takes more than 50 milliseconds.

For example:

```javascript
function processLargeArray(items) {
  return items.map((item) => {
    return expensiveTransformation(item);
  });
}
```

If this takes 300 ms, it can block input processing and rendering.

**Illustrative 300 ms main-thread task**

**JavaScript**

# **300 ms**

Main thread occupied

Missed rendering and interaction opportunities

A 50 ms threshold is a diagnostic threshold, not a claim that every task below 50 ms is harmless. Several smaller tasks can also produce poor responsiveness.

## **20. How to identify long tasks**

Use Chrome DevTools Performance panel.

[Tác vụ JavaScript dài có làm chậm Thời gian tương tác của bạn không?  |  Articles  |  web.dev](https://images.openai.com/static-rsc-4/c1ogrZPA_0Ro-2tHwawVuP8_WF4WRdQKYKf3Yzd4MjOgy4356vIGCvVmj2RFrgk4nKxDSxg_gq5KWq3Cgo73Xg2N2Lp_Fc2VIBgMr9PAt_oOcOYi7gf8Hb2E9YFoNxUbjVlwHfIHVdEwGhoUahupRunehIifI5_teNMEV1RVFNU?purpose=inline)

[web.dev](https://web.dev/articles/long-tasks-devtools?hl=vi&utm_source=chatgpt.com)

Look for:

- Long JavaScript execution blocks.
- Repeated style recalculation.
- Expensive layout.
- Large paint operations.
- Forced synchronous layout.
- Excessive event handlers.

You can also observe long tasks programmatically where supported:

```javascript
if (PerformanceObserver.supportedEntryTypes?.includes("longtask")) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      console.log({
        duration: entry.duration,
        startTime: entry.startTime,
      });
    }
  });

  observer.observe({
    type: "longtask",
    buffered: true,
  });
}
```

Long Task API support varies. For broader real-user performance monitoring, combine it with the Performance API and Web Vitals instrumentation.

## **21. How to break up long tasks**

Suppose you need to process 100,000 records.

Incorrect:

```javascript
function processAll(records) {
  records.forEach((record) => {
    expensiveTransformation(record);
  });
}

processAll(records);
```

This can block the main thread.

A better approach is to process a limited batch, then schedule another task.

```javascript
function processInChunks(records, chunkSize = 500) {
  let index = 0;

  function processChunk() {
    const end = Math.min(index + chunkSize, records.length);

    while (index < end) {
      expensiveTransformation(records[index]);
      index++;
    }

    if (index < records.length) {
      setTimeout(processChunk, 0);
    }
  }

  processChunk();
}
```

Why does this help?

```plaintext
Task 1: Process records 0–499
        |
        v
Browser gets scheduling opportunity
        |
        v
Task 2: Process records 500–999
        |
        v
Browser gets scheduling opportunity
        |
        v
Task 3: Process records 1000–1499
```

The browser can handle other work between chunks.

The chunk size should be measured and tuned; 500 records may be too many or too few depending on the cost of each transformation.

## **22. Yielding with scheduler.yield()**

Where supported, the Prioritized Task Scheduling API provides `scheduler.yield()`.

```javascript
async function processRecords(records) {
  for (let i = 0; i < records.length; i++) {
    processRecord(records[i]);

    if (i % 100 === 0) {
      await scheduler.yield();
    }
  }
}
```

This lets the browser resume other scheduled work before continuing.

Feature-detect this API and provide a fallback for browsers that do not support it.

A fallback can use task scheduling such as `setTimeout`, although its scheduling characteristics are not identical.

# **Part 7. Web Workers and the main thread**

## **23. What is a Web Worker?**

A Web Worker allows JavaScript to run on a separate worker thread rather than the browser's main thread.

This is useful for CPU-intensive operations.

Examples:

- Large data transformations.
- Complex calculations.
- Parsing large datasets.
- Preparing exports.
- Searching large in-memory datasets.

[Boosting React App Performance with Web Workers and Offloading Tasks | by Abhishek Pragada | Medium](https://images.openai.com/static-rsc-4/2aS-hKKZscvcFxVLFZbfysZrLtVwvSGBXPJmSqWRDV_txPdjRVuSxZVVatVXSW_F8yk_3oKQT_FH7mmfFf6wCC0E5OnB0jTyz3dD_Gq8XOwu8MC3NGwtpRqI6G23vrx0nNNosfn_mRLxE_5-lC1-gxCtuu0mbdpESVEnuSWrHSs?purpose=inline)

[medium.com](https://medium.com/%40abhi.venkata54/boosting-react-app-performance-with-web-workers-and-offloading-tasks-c45de476b707?utm_source=chatgpt.com)

Example:

**main.js**

```javascript
const worker = new Worker(new URL("./worker.js", import.meta.url), {
  type: "module",
});

worker.postMessage({
  type: "PROCESS",
  records: largeDataset,
});

worker.onmessage = (event) => {
  console.log("Result:", event.data);
};

worker.onerror = (error) => {
  console.error("Worker failed:", error);
};
```

**worker.js**

```javascript
self.onmessage = (event) => {
  const { type, records } = event.data;

  if (type === "PROCESS") {
    const result = records.map((record) => ({
      ...record,
      normalized: record.name.toLowerCase(),
    }));

    self.postMessage(result);
  }
};
```

The main thread remains available for user interactions while the worker performs its computation.

## **24. Main thread vs Web Worker**

| Capability                | Main thread  | Web Worker                       |
| ------------------------- | ------------ | -------------------------------- |
| DOM access                | Yes          | No                               |
| React component rendering | Yes          | No                               |
| JavaScript execution      | Yes          | Yes                              |
| Network requests          | Yes          | Yes, subject to API restrictions |
| `postMessage`             | Yes          | Yes                              |
| UI interaction handling   | Yes          | No                               |
| Heavy computation         | Can block UI | Keeps main thread free           |

Workers have their own execution context and global scope. They do not have access to `window` or the DOM.

### **Important: Structured cloning**

When using `postMessage`, data is commonly copied using the structured clone algorithm.

For large datasets, copying can itself be expensive.

For suitable data, transferable objects such as `ArrayBuffer` can transfer ownership instead of copying the underlying memory.

```javascript
const buffer = new ArrayBuffer(1024);

worker.postMessage(buffer, [buffer]);
```

After transfer, the sender's buffer is detached.

**Senior-level lesson:** Workers improve responsiveness, but communication, copying and worker startup also have costs.

## **25. When should you use chunks vs Web Workers?**

| Situation                   | Recommended approach    |
| --------------------------- | ----------------------- |
| Small calculation           | Main thread             |
| Moderate calculation        | Chunking and yielding   |
| Large CPU-heavy calculation | Web Worker              |
| DOM manipulation            | Main thread             |
| Large data filtering        | Consider Worker         |
| Animation                   | `requestAnimationFrame` |
| Noncritical preparation     | Idle scheduling         |

Don't use a Worker for every asynchronous operation. Network requests are already asynchronous from the perspective of the main thread.

# **Part 8. How React concurrent rendering interacts with the main thread**

This is the most important React connection.

## **26. What is concurrent rendering?**

Concurrent rendering allows React to prepare UI updates in a more flexible, interruptible way.

React can:

- Start rendering an update.
- Pause rendering.
- Let more urgent work run.
- Resume rendering later.
- Abandon outdated render work.
- Commit the completed result.

This helps keep interactions responsive when rendering a large component tree.

It does not mean React executes component rendering simultaneously on multiple CPU threads.

[React源码学习进阶（二）初识Fiber架构-腾讯云开发者社区-腾讯云](https://images.openai.com/static-rsc-4/fSaQORW7jJnBNlUfFIvLndZgE_zSNvyYsHGIwF1IJLFgh6v3A25jMXOsL3YjN97ty-rROwtWwo65sSi-_bjmavog7n-O4RDu3OoAmO8mxOnTTQSr-IoNXXVa9mdC7D26O1EM1JV4-GcqccG70QHKIrVP2yAeKnO-L_KDfMPTPEU?purpose=inline)

[cloud.tencent.com](https://cloud.tencent.com/developer/article/2195551?utm_source=chatgpt.com)

Conceptually:

```plaintext
User types in search box
          |
          v
Urgent input update
          |
          v
React schedules urgent work
          |
          v
Non-urgent results update
          |
          v
React begins rendering
          |
          v
Can yield to browser
          |
          v
Resume or abandon work
          |
          v
Commit completed update
          |
          v
Browser renders pixels
```

## **27. React Fiber**

Fiber is React's internal architecture for representing units of rendering work.

A Fiber node contains information about:

- A component or host element.
- Its position in the tree.
- Its parent, child and sibling relationships.
- Pending work and priorities.
- Effects and other reconciliation information.

Fiber helps React break rendering into smaller units of work.

The scheduler can choose when to continue processing those units.

Important distinction:

**Fiber is React's reconciliation architecture; the Scheduler coordinates when work is performed.**

The exact scheduling implementation can change between React versions.

## **28. Render phase vs commit phase**

React updates are commonly explained in two phases.

**1. Render phase**

- Execute component functions.
- Calculate the next UI tree.
- Reconcile changes.
- May be interrupted or restarted in concurrent rendering.
- Must be pure.

**2. Commit phase**

- Apply required DOM mutations.
- Attach refs.
- Run layout effects at the appropriate commit stage.
- Complete the commit.
- Is not interrupted in the middle like render work.

**Browser rendering**

Style · Layout · Paint · Composite

A component function can run more than once.

Therefore, do not perform side effects during rendering.

Incorrect:

```typescript
function UserList() {
  fetch("/api/users");

  return <div>Users</div>;
}
```

Better:

```typescript
function UserList() {
  const [users, setUsers] = React.useState([]);

  React.useEffect(() => {
    const controller = new AbortController();

    fetch("/api/users", {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to load users");
        }

        return response.json();
      })
      .then(setUsers)
      .catch(error => {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, []);

  return <div>{users.length} users</div>;
}
```

This is a simplified fetching example; production code should also handle loading and error states.

## **29. React priority and lanes**

Modern React uses a lane-based model to represent pending work and scheduling priorities.

Conceptually, not all updates have the same urgency.

| Update                          | Relative urgency                               |
| ------------------------------- | ---------------------------------------------- |
| Typing into an input            | Urgent                                         |
| Clicking a button               | Usually urgent                                 |
| Updating search results         | Can be non-urgent                              |
| Rendering a large filtered list | Can be non-urgent                              |
| Updating an animation           | Often better handled by browser animation APIs |

The exact priority depends on how the update is scheduled.

React uses these priorities to determine which work should be processed first.

## **30. useTransition()**

`useTransition()` allows you to mark certain state updates as non-urgent.

Example: a search box filtering a large list.

Without a transition:

```typescript
function Search({ items }) {
  const [query, setQuery] = React.useState("");

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(
      query.toLowerCase()
    )
  );

  return (
    <>
      <input
        value={query}
        onChange={event => setQuery(event.target.value)}
      />

      <LargeList items={filtered} />
    </>
  );
}
```

The input update and the expensive results update are coupled to the same state change.

With a transition:

```typescript
function Search({ items }) {
  const [input, setInput] = React.useState("");
  const [query, setQuery] = React.useState("");

  const [isPending, startTransition] =
    React.useTransition();

  function handleChange(event) {
    const value = event.target.value;

    // Urgent update
    setInput(value);

    // Non-urgent update
    startTransition(() => {
      setQuery(value);
    });
  }

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(
      query.toLowerCase()
    )
  );

  return (
    <>
      <input
        value={input}
        onChange={handleChange}
      />

      {isPending && <span>Updating results...</span>}

      <LargeList items={filtered} />
    </>
  );
}
```

Now:

- Input state updates urgently.
- Search results are updated as a transition.
- React can prioritize more urgent work over the transition.

Important: `useTransition()` does not make the filtering computation faster. It makes the associated rendering work interruptible and lower priority.

If the filter itself blocks the main thread in one large synchronous calculation, use indexing, chunking or a Worker.

## **31. useDeferredValue()**

`useDeferredValue()` allows a part of the UI to lag behind a more urgent value.

Example:

```typescript
function Search({ items }) {
  const [query, setQuery] = React.useState("");

  const deferredQuery =
    React.useDeferredValue(query);

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(
      deferredQuery.toLowerCase()
    )
  );

  const isStale = query !== deferredQuery;

  return (
    <>
      <input
        value={query}
        onChange={event => setQuery(event.target.value)}
      />

      <div style={{ opacity: isStale ? 0.6 : 1 }}>
        <LargeList items={filtered} />
      </div>
    </>
  );
}
```

The input can update immediately while the results render using a deferred value.

### **useTransition vs useDeferredValue**

| `useTransition`                    | `useDeferredValue`              |
| ---------------------------------- | ------------------------------- |
| Marks a state update as non-urgent | Defers a value for rendering    |
| Uses `startTransition`             | Accepts a value                 |
| Useful when you control the update | Useful when you receive a value |
| Returns `isPending`                | Does not return `isPending`     |

Both help React prioritize rendering work. Neither moves JavaScript computation to another thread.

## **32. Can React interrupt every kind of work?**

No.

React can yield between units of render work, but it cannot interrupt arbitrary synchronous JavaScript in the middle of a function call.

For example:

```typescript
function HugeComponent() {
  const result = performHugeCalculation();

  return <div>{result}</div>;
}
```

If `performHugeCalculation()` takes 500 ms, React cannot magically pause that function halfway through and continue later.

Also:

- React's render phase can be interruptible.
- Commit work is synchronous.
- `useLayoutEffect` runs in the commit process and can delay paint.
- `useEffect` generally runs after the browser has had an opportunity to paint, but exact timing depends on the update and scheduling circumstances.

This is a frequent senior-level interview distinction.

# **Part 9. Advanced browser scheduling scenarios**

## **33. Why Promise.resolve() does not yield to rendering**

Consider:

```javascript
function process() {
  for (let i = 0; i < 100000; i++) {
    // Expensive processing
  }

  Promise.resolve().then(() => {
    console.log("Microtask completed");
  });
}

process();
```

Moving work into a promise callback does not make the original synchronous loop nonblocking.

Another common mistake:

```javascript
async function process() {
  for (let i = 0; i < 100000; i++) {
    doWork();
  }

  await Promise.resolve();

  console.log("Finished");
}
```

`await Promise.resolve()` resumes through a microtask. It does not necessarily give the browser a rendering opportunity.

To yield to a later task, use an appropriate task-scheduling mechanism, such as:

```javascript
const yieldToBrowser = () => new Promise((resolve) => setTimeout(resolve, 0));

async function process(items) {
  for (let i = 0; i < items.length; i++) {
    doWork(items[i]);

    if (i % 100 === 0) {
      await yieldToBrowser();
    }
  }
}
```

For more controlled scheduling, consider `scheduler.yield()` where supported.

## **34. Why can requestAnimationFrame still cause jank?**

Because the callback itself executes JavaScript on the main thread.

Bad:

```javascript
requestAnimationFrame(() => {
  performHugeCalculation();
  updateDOM();
});
```

If the calculation takes 100 ms, the browser cannot complete the frame on time.

Better:

```javascript
const result = performCalculationInWorker();

requestAnimationFrame(() => {
  updateDOMWithResult(result);
});
```

Use the animation-frame callback for the visual update, not for heavy computation.

## **35. A subtle requestIdleCallback issue**

Consider:

```javascript
requestIdleCallback((deadline) => {
  while (deadline.timeRemaining() > 0) {
    processNextItem();
  }
});
```

This is a reasonable basic pattern, but the timeout case needs care.

Avoid this:

```javascript
while (deadline.timeRemaining() > 0 || deadline.didTimeout) {
  processNextItem();
}
```

If `didTimeout` is true, the condition can remain true indefinitely and accidentally create another long task.

Instead, impose a maximum amount of work per callback:

```javascript
function processIdle(deadline) {
  const maxItems = 100;
  let processed = 0;

  while (
    processed < maxItems &&
    items.length > 0 &&
    (deadline.timeRemaining() > 1 || (deadline.didTimeout && processed === 0))
  ) {
    processNextItem(items.shift());
    processed++;
  }

  if (items.length > 0) {
    requestIdleCallback(processIdle, {
      timeout: 1000,
    });
  }
}
```

The important principle is to keep each callback bounded, even when its timeout expires.

# **Part 10. Real-world senior React implementation**

## **36. Scenario: Search 50,000 transactions without freezing the UI**

Requirements:

- User types into the search field.
- Input must remain responsive.
- Results should update without blocking typing.
- Expensive filtering should not monopolize the main thread.

A useful architecture:

```plaintext
User Input
    |
    v
Urgent Input State
    |
    v
Deferred Search Query
    |
    v
Web Worker
    |
    v
Filtered Results
    |
    v
React State Update
    |
    v
Virtualized List
```

### **Worker implementation**

**search.worker.ts**

```typescript
type SearchMessage = {
  type: "SEARCH";
  query: string;
  records: Transaction[];
  requestId: number;
};

self.onmessage = (event) => {
  const { type, query, records, requestId } = event.data as SearchMessage;

  if (type !== "SEARCH") return;

  const normalized = query.toLowerCase();

  const results = records.filter((record) =>
    record.description.toLowerCase().includes(normalized),
  );

  self.postMessage({
    type: "RESULT",
    requestId,
    results,
  });
};
```

### **React implementation**

```typescript
function TransactionSearch({
  records
}: {
  records: Transaction[];
}) {
  const [input, setInput] = React.useState("");
  const [results, setResults] = React.useState<Transaction[]>([]);
  const [isPending, startTransition] =
    React.useTransition();

  const workerRef = React.useRef<Worker | null>(null);
  const requestIdRef = React.useRef(0);

  React.useEffect(() => {
    const worker = new Worker(
      new URL("./search.worker.ts", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    worker.onmessage = event => {
      const { requestId, results } = event.data;

      // Ignore outdated worker results
      if (requestId !== requestIdRef.current) {
        return;
      }

      startTransition(() => {
        setResults(results);
      });
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = event.target.value;

    setInput(value);

    const requestId = ++requestIdRef.current;

    workerRef.current?.postMessage({
      type: "SEARCH",
      query: value,
      records,
      requestId
    });
  }

  return (
    <>
      <input
        value={input}
        onChange={handleChange}
        placeholder="Search transactions"
      />

      {isPending && <span>Updating...</span>}

      <VirtualizedTransactionList
        transactions={results}
      />
    </>
  );
}
```

This is an architectural teaching example. For production:

- Avoid sending all 50,000 records with every keystroke.
- Send the dataset once and retain it in the Worker.
- Send only query changes afterward.
- Use a dataset version or request ID to prevent stale results.
- Handle Worker errors and restart if necessary.
- Consider transferable data or compact representations.
- Virtualize the displayed results.
- Terminate the Worker when its owner unmounts.

Also, `useTransition` does not move the Worker computation. The Worker is what keeps that computation off the main thread.

# **Part 11. Important interview traps**

| Question                                                  | Correct answer                                                                            |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Does `setTimeout(fn, 0)` execute immediately?             | No. It schedules a future task.                                                           |
| Does `await Promise.resolve()` yield to rendering?        | No. It schedules continuation as a microtask.                                             |
| Do microtasks execute before the next task?               | They are drained at microtask checkpoints before the event loop proceeds to another task. |
| Does the browser paint after every task?                  | No. Rendering opportunities are browser-controlled.                                       |
| Is `requestAnimationFrame` a timer?                       | No. It schedules work for a rendering update.                                             |
| Can rAF block rendering?                                  | Yes, its callback runs JavaScript on the main thread.                                     |
| Does `requestIdleCallback` guarantee immediate execution? | No. It depends on available idle time or timeout scheduling.                              |
| Can React render on multiple threads?                     | Normal React component rendering is not automatically multithreaded.                      |
| Can React interrupt its render phase?                     | Concurrent rendering can yield between units of work.                                     |
| Can React interrupt a long synchronous function?          | No.                                                                                       |
| Is the React commit phase interruptible like render work? | No.                                                                                       |
| Does useTransition make calculations faster?              | No. It changes rendering priority.                                                        |
| What should handle heavy computation?                     | A Web Worker, or carefully chunked and yielded work.                                      |

# **Part 12. Test your understanding**

**Six interview questions**

0/6 answered

**1. What is the output?**

console.log("A");\
setTimeout(() => console.log("B"), 0);\
Promise.resolve().then(() => console.log("C"));\
console.log("D");

A, B, C, D

A, D, C, B

A, C, D, B

D, A, B, C

**2. Which API is designed for frame-synchronized visual updates?**

setTimeout

requestIdleCallback

requestAnimationFrame

queueMicrotask

**3. Why can an infinite microtask chain freeze rendering?**

It blocks DNS

The microtask queue never drains

It keeps the microtask checkpoint from completing

It disables CSSOM

**4. What is the main purpose of a Web Worker?**

Manipulate the DOM faster

Run computation away from the main thread

Replace React Fiber

Paint CSS directly

**5. What does useTransition primarily change?**

Moves React to another thread

Makes CPU calculations faster

Marks updates as non-urgent

Guarantees an immediate paint

**6. Can React interrupt a 500 ms synchronous calculation inside a component?**

Yes, at every loop iteration

No, not in the middle of that synchronous function

Only in StrictMode

Only when using Suspense

Check answers

# **Final revision sheet**

**JavaScript scheduling**

- Call stack executes synchronous JavaScript.
- Tasks execute when selected by the event loop.
- Microtasks drain at microtask checkpoints.
- Excessive microtasks can starve rendering.

**Browser scheduling**

- Rendering opportunities are browser-controlled.
- `requestAnimationFrame` is for visual updates.
- `requestIdleCallback` is for noncritical work.
- Long tasks delay interactions and rendering.

**React scheduling**

- Fiber represents rendering work.
- Concurrent rendering allows work to yield and restart.
- Commit applies completed changes synchronously.
- Transitions prioritize urgent updates.
- Workers handle expensive computation off the main thread.

## **What to study next**

The natural next topic is **React Fiber architecture in depth**, covering:

1. Fiber node structure and alternate trees.
2. Current tree vs work-in-progress tree.
3. Reconciliation and keys.
4. Render and commit phases.
5. Lanes and update priorities.
6. Time slicing and cooperative scheduling.
7. Suspense and transitions.
8. How React avoids committing outdated render work.

That will connect the browser event loop directly to React's internal rendering architecture.
