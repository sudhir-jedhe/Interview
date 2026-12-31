### The Event Loop and Task Queues in JavaScript

JavaScript is single-threaded, meaning it can only execute one operation at a time. However, JavaScript is also asynchronous, allowing it to handle multiple tasks simultaneously without blocking the main thread. This is where the **Event Loop** and the two types of task queues—**Microtask Queue** and **Macrotask Queue**—come into play.

#### The Key Components

1. **Call Stack**:
   - The **Call Stack** is where all the functions get executed in JavaScript.
   - It is a **LIFO (Last In, First Out)** structure: the last function added to the stack is the first one to execute.
   - When a function is called, it gets pushed onto the stack. When the function finishes, it gets popped off.

2. **Task Queues**:
   - There are two types of queues where tasks (functions) wait to be executed after they are scheduled asynchronously: **Microtask Queue** and **Macrotask Queue**.

   - **Microtask Queue**:
     - It is a queue for **microtasks** like promise `.then()`, `.catch()`, and `.finally()`.
     - Microtasks have **higher priority** over macrotasks and are processed immediately after the current task is completed and before any rendering.

   - **Macrotask Queue**:
     - It is a queue for **macrotasks** like `setTimeout()`, `setInterval()`, `requestAnimationFrame()`, and other I/O-related tasks.
     - Macrotasks are processed after microtasks have been completed.

3. **Event Loop**:
   - The **Event Loop** continuously checks the **Call Stack** and the **Task Queues**.
   - If the Call Stack is empty, the event loop first processes all **Microtasks** in the Microtask Queue, and then processes the **Macrotasks** in the Macrotask Queue.
   - It runs in cycles, ensuring that asynchronous tasks are executed in the right order and that the main thread doesn't get blocked.

#### Example Breakdown

Here’s the JavaScript code snippet you provided and how it works step-by-step:

```javascript
console.log(1);

setTimeout(() => {
  console.log(2);
}, 100);

requestAnimationFrame(() => {
  console.log(3);
});

requestAnimationFrame(() => {
  console.log(4);
  setTimeout(() => {
    console.log(5);
  }, 10);
});

const end = Date.now() + 200;
while (Date.now() < end) {}

console.log(6);
```

#### Step-by-step Execution

1. **`console.log(1)`**:
   - This is a synchronous operation. It is pushed onto the **Call Stack** and executed immediately.
   - Output: `1`.

2. **`setTimeout(() => { console.log(2); }, 100);`**:
   - This schedules a macrotask to log `2` after 100ms. The callback is added to the **Macrotask Queue**, but it won't run until the current script execution is finished and all microtasks are processed.

3. **`requestAnimationFrame(() => { console.log(3); });`**:
   - `requestAnimationFrame` schedules a macrotask to execute the callback in the next animation frame. The callback is added to the **Macrotask Queue** but is prioritized to run before `setTimeout`.

4. **`requestAnimationFrame(() => { console.log(4); setTimeout(() => { console.log(5); }, 10); });`**:
   - Another `requestAnimationFrame` schedules another macrotask. It will log `4` first, then schedules a **setTimeout** with a 10ms delay to log `5`. The timeout callback gets placed in the **Macrotask Queue**.

5. **`const end = Date.now() + 200; while (Date.now() < end) {}`**:
   - This is a **blocking synchronous operation** that keeps the **Call Stack** occupied for 200ms, preventing the event loop from checking the task queues.

6. **`console.log(6)`**:
   - After the blocking operation finishes, `console.log(6)` is executed, as it's still part of the synchronous code.

### Understanding the Execution Order

Let's look at the output sequence.

1. `1` is printed first because it's a synchronous operation.
2. The while loop runs and blocks the thread for 200ms, during which no other tasks can execute.
3. After the loop, `6` is printed.
4. Now, the **Event Loop** will start processing the tasks in the queue:
   - The two `requestAnimationFrame` callbacks (logging `3` and `4`) are **macrotasks** and will be executed before the `setTimeout` callbacks.
   - Therefore, `3` and `4` are printed.
5. `setTimeout` for logging `5` is executed last, since it's in the **Macrotask Queue**.

<details><summary>Show Output</summary>


```text
1
6
3
4
2
5
```


</details>

### Explanation of Task Queue Priorities

- **Microtasks** (like promises and mutations) have higher priority than **Macrotasks** (like `setTimeout()`).
- The **Microtask Queue** is processed **before** the **Macrotask Queue**, even if the microtasks were added after the macrotasks.
- Even though `setTimeout` is set to 0ms, it will only run after the current script execution (and any microtasks) completes, which means it will run **after** all the `requestAnimationFrame` callbacks.

### Event Loop Summary

- **Script Execution**: JavaScript starts executing synchronously until the call stack is empty.
- **Microtasks**: After the current task finishes, JavaScript processes all microtasks before continuing to macrotasks.
- **Macrotasks**: Once microtasks are processed, JavaScript moves on to processing macrotasks like `setTimeout`, `setInterval`, and `requestAnimationFrame`.

#### The Priority of Queues

1. **Call Stack**: The first place where functions are executed.
2. **Microtask Queue**: Microtasks (e.g., Promises) are processed first, before macrotasks.
3. **Macrotask Queue**: Macrotasks (e.g., `setTimeout`, `setInterval`, `requestAnimationFrame`) are processed after all microtasks are done.
4. **Rendering**: UI updates happen in between tasks (though not during the microtask execution).

### Important Notes

- The second argument of `setTimeout()` only specifies the minimum delay. It doesn’t guarantee that the callback will execute exactly after the specified time, as it will depend on when the event loop reaches the **Macrotask Queue**.
- `requestAnimationFrame()` callbacks are part of the **Macrotask Queue** but run **before** `setTimeout()` or other macrotasks.

This breakdown helps clarify how JavaScript schedules and executes different types of tasks in a non-blocking, asynchronous manner using the Event Loop, **Microtask Queue**, and **Macrotask Queue**.

In JavaScript, the event loop and task queue mechanism determine the order in which different asynchronous tasks are executed, including `Promises` and `setTimeout`. The priority of `Promises` over `setTimeout` arises due to how the JavaScript runtime handles the event loop and task queues, specifically **microtasks** and **macrotasks**. Let's break down the reasons why Promises get higher priority than `setTimeout`:

### 1. **Microtasks and Macrotasks:**

- **Microtasks** are tasks that are scheduled to be executed after the currently executing script completes and before the next event loop iteration begins. Promises (via `Promise.then()` or `Promise.catch()`) are handled in the **microtask queue**.
- **Macrotasks** are tasks like `setTimeout`, `setInterval`, and I/O tasks (e.g., network requests, DOM rendering). These tasks are handled in the **macrotask queue**.

### 2. **Event Loop Execution Order:**

JavaScript uses an event loop that processes the call stack and then looks for tasks to execute. Here's how it works in general:

1. **Execute any code in the call stack.**
2. **Execute all the microtasks** that were scheduled (e.g., from resolved Promises).
3. **Execute one macrotask** (e.g., `setTimeout`, `setInterval`).
4. Repeat.

Since microtasks (Promises) are processed **before** macrotasks (e.g., `setTimeout`), Promises get higher priority.

### 3. **Why Do Promises Get Higher Priority?**

The priority of Promises over `setTimeout` can be attributed to the following points:

- **Microtasks (Promises) are processed first**: When a Promise is resolved or rejected, the callback (e.g., `then()`, `catch()`) is queued in the microtask queue. The event loop ensures that all microtasks are processed before moving on to the next macrotask.

- **Event loop design**: The event loop is designed to execute all microtasks before returning to macrotasks. This is done to avoid the potential for indefinite delay in processing Promise resolutions and to ensure that tasks such as UI updates (often triggered by Promises) are handled as soon as possible.

### 4. **Order of Execution Example:**

Consider the following example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

**Execution order:**

1. `'Start'` is logged from the initial code execution.
2. The `setTimeout` callback is added to the macrotask queue, but it doesn't run yet.
3. The Promise is resolved immediately, and its `then()` callback is added to the microtask queue.
4. `'End'` is logged from the initial code execution.
5. All **microtasks** are executed now, so the `Promise` callback runs and `'Promise'` is logged.
6. Finally, the event loop moves to the **macrotask queue** and executes the `setTimeout` callback, logging `'setTimeout'`.

<details><summary>Show Output</summary>


```
Start
End
Promise
setTimeout
```


</details>

### 5. **Why Does This Matter?**

The higher priority of Promises ensures that:

- Promises are executed as soon as possible after the synchronous code has finished running, making the code more responsive.
- Using Promises allows asynchronous logic (such as fetching data, handling user input, etc.) to be processed before other macrotasks like `setTimeout`, which may be used to delay certain actions.
- This design ensures that promise resolutions do not get blocked or delayed by longer-running tasks, allowing for more efficient, predictable asynchronous behavior.

### 6. **SetTimeout and Delays:**

Even if `setTimeout` is given a delay of `0ms`, it still has to wait for the current call stack to clear and for all microtasks (like Promises) to finish executing before it is executed.

### Conclusion

To summarize, **Promises** get higher priority than **`setTimeout`** in JavaScript because Promises are handled in the **microtask queue**, which is processed before the **macrotask queue** (which handles tasks like `setTimeout`). This ensures that Promises are resolved as soon as possible after the synchronous code execution, without being delayed by macrotasks.

*******************

# **eventLoop11.md — Review and Senior-Level Corrections**

This note introduces an important additional topic: `requestAnimationFrame()`** and browser rendering scheduling**.

Your Promise vs `setTimeout` explanation is mostly correct. However, the biggest issue is the execution-order explanation involving `requestAnimationFrame()`. There are also a few inaccuracies around macrotasks and rendering.

## **1. Important corrections**

| Your explanation                                             | Correct explanation                                                                                                                 |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| JavaScript handles multiple tasks simultaneously.            | JavaScript can coordinate asynchronous operations concurrently, but main-thread JavaScript executes one operation at a time.        |
| `requestAnimationFrame()` is a macrotask.                    | Incorrect. It uses a separate animation-frame callback mechanism associated with the browser's rendering update.                    |
| `requestAnimationFrame()` always runs before `setTimeout()`. | Not guaranteed. Its execution depends on rendering opportunities and timer eligibility.                                             |
| All microtasks execute before rendering.                     | Generally, the browser performs microtask checkpoints before rendering opportunities. Microtasks can also run at other checkpoints. |
| Event Loop processes one macrotask after all microtasks.     | A useful simplified model, but browsers have multiple task sources and more detailed scheduling rules.                              |
| Rendering happens after macrotasks.                          | Rendering is not a normal task queue. The browser gets rendering opportunities between tasks when appropriate.                      |

## **2. Understanding **`requestAnimationFrame()`

`requestAnimationFrame()` (commonly called rAF) schedules a callback to run before the browser performs a rendering update.

It is commonly used for:

- Animations.
- Updating visual elements.
- Canvas drawing.
- Synchronizing visual changes with browser refresh cycles.

Example:

```javascript
console.log("Start");

requestAnimationFrame(() => {
  console.log("Animation Frame");
});

console.log("End");
```

Typical output:

```plaintext
Start
End
Animation Frame
```

Why?

1. Synchronous JavaScript executes first.
2. The browser schedules the animation-frame callback.
3. The current JavaScript execution completes.
4. The callback runs during a rendering update, before the associated paint.

**Important:** rAF is not simply another macrotask and should not be placed in the same queue as `setTimeout()`.

[Что ты такое, Event Loop? Или как устроен цикл событий в браузере Chrome / Хабр](https://images.openai.com/static-rsc-4/urZXpZLFLJZMub2aeTFd_rojgX6fPuIprg2uoEu1dhtuXPwUYtCJBlY9kGDzIhNMZKTgmnaMJZpHjC2w-eagqSxtnU-snzOh3IvIIi7qydiWTpRnW70f9nGQv2-XsPyPxenrNTgSdR3Lk6UPC16uXMEDxfIB_qM4L_uaVllpRO0?purpose=inline)

[habr.com](https://habr.com/ru/articles/461401/?utm_source=chatgpt.com)

## **3. Your advanced example — correct interpretation**

Original code:

```javascript
console.log(1);

setTimeout(() => {
  console.log(2);
}, 100);

requestAnimationFrame(() => {
  console.log(3);
});

requestAnimationFrame(() => {
  console.log(4);

  setTimeout(() => {
    console.log(5);
  }, 10);
});

const end = Date.now() + 200;

while (Date.now() < end) {}

console.log(6);
```

### **Step-by-step execution**

**Step 1: Synchronous execution**

```javascript
console.log(1);
```

Output:

```plaintext
1
```

**Step 2: Schedule timer**

```javascript
setTimeout(() => {
  console.log(2);
}, 100);
```

The timer callback becomes eligible after its delay, subject to browser scheduling.

**Step 3: Schedule animation-frame callbacks**

```javascript
requestAnimationFrame(() => {
  console.log(3);
});

requestAnimationFrame(() => {
  console.log(4);
});
```

Both callbacks are registered for a future rendering update.

**Step 4: Block the main thread**

```javascript
const end = Date.now() + 200;

while (Date.now() < end) {}
```

This blocks JavaScript execution for approximately 200 milliseconds.

During this time:

- Timer callbacks cannot execute on the main thread.
- Animation-frame callbacks cannot execute.
- Promise callbacks cannot execute.
- The browser cannot paint an updated frame.

**Step 5: Continue synchronous execution**

```javascript
console.log(6);
```

Output:

```plaintext
6
```

At this point, the synchronous script has completed.

### **What happens next?**

The browser can process eligible work and provide a rendering opportunity.

The two rAF callbacks are normally invoked together during the same rendering update, in registration order:

```plaintext
3
4
```

The second callback schedules another timer:

```javascript
setTimeout(() => {
  console.log(5);
}, 10);
```

The original timer for `2` became eligible during the blocking period, while the timer for `5` starts its delay only when the second rAF callback executes.

### **Is the final output guaranteed?**

Important interview distinction

Your proposed output:

```plaintext
1
6
3
4
2
5
```

is a possible outcome, but it is **not guaranteed by browser scheduling rules**.

The actual ordering of the timer callbacks and animation-frame callbacks depends on rendering opportunities and timer scheduling. The browser may also delay rendering, for example when a page is in the background.

Do not memorize `3, 4, 2, 5` as a universal rule.

## **4. Promise vs setTimeout vs requestAnimationFrame**

This is the most useful comparison from this note.

| Feature              | Promise `.then()`             | `setTimeout()`                                       | `requestAnimationFrame()`         |
| -------------------- | ----------------------------- | ---------------------------------------------------- | --------------------------------- |
| Scheduling mechanism | Microtask                     | Timer task                                           | Animation-frame callback          |
| Execution            | At a microtask checkpoint     | When timer becomes eligible and its task is selected | During a browser rendering update |
| Main use             | Async continuation            | Delayed execution                                    | Visual updates                    |
| Exact execution time | No                            | No                                                   | No                                |
| Can block UI?        | Yes, if callback is expensive | Yes, if callback is expensive                        | Yes, if callback is expensive     |

### **Combined example**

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

Output begins with:

```plaintext
Start
End
Promise
```

After that, the animation-frame callback and timer callback depend on browser scheduling.

Two possible outcomes are:

```plaintext
Start
End
Promise
Animation Frame
Timeout
```

Or:

```plaintext
Start
End
Promise
Timeout
Animation Frame
```

The important interview answer is that Promise microtasks are processed at the microtask checkpoint, whereas rAF callbacks are associated with rendering updates and timers use task scheduling.

## **5. Why Promise callbacks execute before setTimeout**

Your explanation here is correct.

Consider:

```javascript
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

```plaintext
Start
End
Promise
setTimeout
```

Execution order:

```plaintext
Synchronous JavaScript
        ↓
Start
End
        ↓
Microtask Checkpoint
        ↓
Promise
        ↓
Next Eligible Timer Task
        ↓
setTimeout
```

The Promise is already fulfilled, so its `.then()` reaction is queued as a microtask.

The timer callback cannot execute until the current task completes and the browser selects its timer task.

**One important detail:** Promises do not execute faster because they are inherently faster than timers. They use a different scheduling mechanism.

## **6. Additional important browser scheduling examples**

### **Example 1: Promise inside requestAnimationFrame**

```javascript
console.log("A");

requestAnimationFrame(() => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });

  console.log("D");
});

console.log("E");
```

Output:

```plaintext
A
E
B
D
C
```

Explanation:

- `A` and `E` are synchronous.
- `B` and `D` execute inside the animation-frame callback.
- `C` executes at the microtask checkpoint following the callback.

### **Example 2: Promise inside setTimeout**

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("D");
});

console.log("E");
```

Output:

```plaintext
A
E
D
B
C
```

Explanation:

1. `A` and `E` execute synchronously.
2. `D` executes at the initial microtask checkpoint.
3. The timer callback prints `B`.
4. Its Promise reaction prints `C` at the subsequent microtask checkpoint.

### **Example 3: Nested requestAnimationFrame**

```javascript
console.log("Start");

requestAnimationFrame(() => {
  console.log("RAF 1");

  requestAnimationFrame(() => {
    console.log("RAF 2");
  });
});

console.log("End");
```

Typical output:

```plaintext
Start
End
RAF 1
RAF 2
```

However, `RAF 2` is scheduled for a subsequent rendering update, not the same animation-frame callback batch as `RAF 1`.

The browser may skip or delay rendering updates, so do not assume an exact wall-clock interval.

## **7. React interview connection**

`requestAnimationFrame()` is particularly useful in React applications when working with visual updates.

### **Example: Animate an element**

```javascript
import { useEffect, useRef } from "react";

function Animation() {
  const boxRef = useRef(null);

  useEffect(() => {
    let animationId;
    let position = 0;

    function animate() {
      position += 2;

      if (boxRef.current) {
        boxRef.current.style.transform =
          `translateX(${position}px)`;
      }

      if (position < 300) {
        animationId = requestAnimationFrame(animate);
      }
    }

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      style={{
        width: 50,
        height: 50,
        background: "royalblue"
      }}
    />
  );
}
```

**Why use rAF here?**

- Synchronizes visual updates with the browser's rendering cycle.
- Avoids using arbitrary timer intervals for animation.
- Helps create smoother animations.
- `cancelAnimationFrame()` cleans up scheduled callbacks.

In production, consider using the rAF timestamp argument to make animation movement independent of frame rate.

## **8. Senior interview questions**

**Q1. Is **`requestAnimationFrame()`** a macrotask?**

No. It is an animation-frame callback mechanism associated with the browser's rendering update.

**Q2. Does rAF execute before every browser paint?**

It executes during a rendering update before the associated paint, when the browser performs that update. It is not guaranteed to run for every possible paint or at a fixed interval.

**Q3. What is the difference between rAF and setTimeout?**

`setTimeout()` schedules a timer callback after a minimum delay. `requestAnimationFrame()` schedules visual work for a browser rendering update.

**Q4. Can a Promise callback execute before an rAF callback?**

A Promise queued during the current script normally executes at the microtask checkpoint before the browser proceeds to a rendering update.

**Q5. Can rAF improve performance for heavy calculations?**

Not automatically. A long-running rAF callback still blocks the main thread and can cause dropped frames. Use Web Workers for CPU-intensive calculations.

**Q6. Why should we not use setTimeout for animations?**

Timer callbacks are not synchronized with the display refresh cycle. rAF is designed for frame-synchronized visual updates.

**Q7. What happens to rAF in a background tab?**

Browsers commonly throttle or pause animation-frame callbacks in background tabs to conserve resources.

## **9. Final revision notes**

**Three important scheduling mechanisms**

**Microtasks**

Microtask checkpoint

- Promise `.then()`
- Promise `.catch()`
- Promise `.finally()`
- `queueMicrotask()`
- Async function continuations

**Timer and other tasks**

Task scheduling

- `setTimeout()`
- `setInterval()`
- User interaction tasks
- Other browser task sources

**Animation frames**

Rendering update

- `requestAnimationFrame()`
- Visual animation
- Canvas updates
- Frame-synchronized DOM updates

**My recommendation:** Add this note to your previous Event Loop notes as a separate section called **Browser Rendering and requestAnimationFrame**. The most important correction is that rAF is not a macrotask and does not have a guaranteed priority over `setTimeout()`.
