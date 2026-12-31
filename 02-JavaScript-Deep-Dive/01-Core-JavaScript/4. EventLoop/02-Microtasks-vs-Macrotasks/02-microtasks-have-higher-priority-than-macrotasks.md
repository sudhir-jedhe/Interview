**Microtasks have higher priority than macrotasks.**

Whenever the synchronous Call Stack finishes running, the Event Loop will **always drain the entire Microtask Queue first** before it even touches a single task from the Macrotask (Task) Queue.

---

### Priority Execution Order

The Event Loop follows this strict sequence on every turn:

$$\text{Synchronous Code} \longrightarrow \text{ALL Microtasks (Drain to 0)} \longrightarrow \text{UI Render (if due)} \longrightarrow \text{ONE Macrotask}$$

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Synchronous Code (Call Stack)                           │
│    └─► Runs to completion first.                            │
└──────────────────────────────┬──────────────────────────────┘
                               │ (Stack is now empty)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Microtask Queue (HIGHEST ASYNC PRIORITY)                 │
│    └─► Promise.then/catch/finally, queueMicrotask,          │
│        MutationObserver, process.nextTick (Node.js)         │
│    └─► ALL pending microtasks run until queue is EMPTY (0). │
└──────────────────────────────┬──────────────────────────────┘
                               │ (Microtasks completely drained)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Macrotask Queue (LOWER ASYNC PRIORITY)                   │
│    └─► setTimeout, setInterval, setImmediate, I/O, UI events│
│    └─► Picks and runs EXACTLY ONE macrotask.                │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               └─► Loops back to check Microtasks!

```

---

### Code Execution Proof

```javascript
console.log('1. Sync Start');

setTimeout(() => {
  console.log('4. Macrotask (setTimeout)');
}, 0);

Promise.resolve().then(() => {
  console.log('3. Microtask (Promise)');
});

console.log('2. Sync End');

```

#### Step-by-Step Execution Trace

1. **`1. Sync Start`** logs immediately (Synchronous).
2. `setTimeout` registers its callback in the **Macrotask Queue**.
3. `Promise.then` registers its callback in the **Microtask Queue**.
4. **`2. Sync End`** logs immediately (Synchronous).
5. The Call Stack is now empty. The Event Loop checks the **Microtask Queue first** $\rightarrow$ logs **`3. Microtask (Promise)`**.
6. Microtask Queue is empty. The Event Loop picks 1 item from the **Macrotask Queue** $\rightarrow$ logs **`4. Macrotask (setTimeout)`**.

<details><summary>Show Output</summary>


```text
1. Sync Start
2. Sync End
3. Microtask (Promise)
4. Macrotask (setTimeout)

```

---


</details>

### Key Behavioral Differences

| Feature             | Microtask Queue                                                     | Macrotask (Task) Queue                                           |
| ------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **Priority**        | **Higher**                                                          | **Lower**                                                        |
| **Batch Size**      | **All items** in the queue are executed in one go until empty.      | **Only 1 task** is executed per turn of the event loop.          |
| **Starvation Risk** | **High** (Adding endless microtasks will freeze the UI completely). | **Low** (Yields control back to the event loop after each task). |
| **Common APIs**     | `Promise.then()`, `queueMicrotask()`, `MutationObserver`            | `setTimeout()`, `setInterval()`, `setImmediate()`, DOM events    |

*************************

# **JavaScript — Microtasks Have Higher Priority Than Macrotasks**

Your explanation is correct as a simplified browser Event Loop model. The most important concept is:

**After a JavaScript task finishes, the browser performs a microtask checkpoint and drains the microtask queue before selecting another task.**

However, for senior-level interviews, there are a few important distinctions.

## **1. Understanding execution priority**

The simplified execution model is:

**1. Synchronous JavaScript**

Call Stack executes until the current task completes.

**2. Microtask checkpoint**

Drain until empty

Promises, queueMicrotask, MutationObserver.

**3. Browser rendering opportunity**

If rendering is due, process animation callbacks and rendering updates.

**4. Select another eligible task**

Timer callbacks, UI events, and other task sources.

**Repeat**

**Correction to your diagram:** Rendering should not be shown as an operation that always happens before exactly one macrotask. Rendering opportunities are browser-controlled, and a browser may select another task without rendering first.

Also, browsers have multiple task sources rather than one universal FIFO macrotask queue.

## **2. Code execution proof**

Your example is correct.

```javascript
console.log("1. Sync Start");

setTimeout(() => {
  console.log("4. Macrotask (setTimeout)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask (Promise)");
});

console.log("2. Sync End");
```

<details><summary>Show Output</summary>


```plaintext
1. Sync Start
2. Sync End
3. Microtask (Promise)
4. Macrotask (setTimeout)
```


</details>

### **Execution breakdown**

| Step | Operation            | Result               |
| ---- | -------------------- | -------------------- |
| 1    | `console.log()`      | Logs 1               |
| 2    | `setTimeout()`       | Schedules timer task |
| 3    | `Promise.then()`     | Schedules microtask  |
| 4    | `console.log()`      | Logs 2               |
| 5    | Microtask checkpoint | Logs 3               |
| 6    | Timer task           | Logs 4               |

The Promise callback executes before the timer callback because the microtask checkpoint occurs before the next task is selected.

## **3. Important interview scenario — nested microtasks**

This example tests whether you understand that newly created microtasks are also processed during the same checkpoint.

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");

  queueMicrotask(() => {
    console.log("D");
  });
});

Promise.resolve().then(() => {
  console.log("E");
});

console.log("F");
```

<details><summary>Show Output</summary>


```plaintext
A
F
C
E
D
B
```


</details>

### **Why?**

Initially, the microtask queue contains:

```plaintext
C
E
```

When `C` executes, it adds `D` to the queue.

The queue becomes:

```plaintext
E
D
```

Therefore, `E` executes before `D`, followed by the timer callback `B`.

**Interview takeaway:** Microtasks are processed in FIFO order, including newly scheduled microtasks.

## **4. Microtask starvation — an important performance problem**

Consider this example:

```javascript
function repeatMicrotask() {
  queueMicrotask(() => {
    console.log("Microtask executing");

    repeatMicrotask();
  });
}

repeatMicrotask();

setTimeout(() => {
  console.log("Timer executing");
}, 0);
```

The timer callback may never execute because every microtask schedules another microtask.

The browser cannot finish draining the microtask queue.

Consequences:

- User interactions become unresponsive.
- Browser rendering gets blocked.
- Timers cannot make progress.
- The application may appear frozen.

### **How to solve it?**

Use task-based yielding instead of continuously scheduling microtasks.

```javascript
async function processItems(items) {
  for (let i = 0; i < items.length; i++) {
    heavyComputation(items[i]);

    if (i > 0 && i % 100 === 0) {
      if (globalThis.scheduler?.yield) {
        await scheduler.yield();
      } else {
        await new Promise((resolve) => {
          setTimeout(resolve, 0);
        });
      }
    }
  }
}
```

This allows the browser opportunities to process other work between chunks.

## **5. Important correction — Node.js **`process.nextTick()`

Your table includes `process.nextTick()` under microtasks.

For interview accuracy, keep it separate:

| Browser JavaScript      | Node.js                                 |
| ----------------------- | --------------------------------------- |
| Promise reactions       | Promise reactions                       |
| `queueMicrotask()`      | `queueMicrotask()`                      |
| `MutationObserver`      | Not available as a standard Node.js API |
| No `process.nextTick()` | Separate next-tick queue                |

Node.js processes `process.nextTick()` callbacks separately from Promise microtasks. In typical CommonJS execution, the next-tick queue is processed before Promise microtasks at relevant checkpoints. ES module execution can have different observable ordering.

Do not describe `process.nextTick()` as an ordinary browser microtask.

## **6. Senior-level interview questions**

**Q1. Why do Promise callbacks execute before setTimeout callbacks?**

Because Promise reactions are microtasks, which are processed at a microtask checkpoint before another task is selected.

**Q2. Can a microtask execute before synchronous JavaScript finishes?**

No. The current synchronous JavaScript must complete first.

**Q3. If a microtask creates another microtask, when does it execute?**

During the same microtask checkpoint, after microtasks already waiting in the queue.

**Q4. Does the browser render after all microtasks?**

It may render at an appropriate rendering opportunity. Rendering is not guaranteed after every microtask checkpoint.

**Q5. Can microtasks freeze a React application?**

Yes. An infinite microtask chain can prevent the browser from processing user interactions and rendering updates.

**Q6. Is **`setTimeout(fn, 0)`** guaranteed to execute after exactly zero milliseconds?**

No. It specifies a minimum delay subject to timer rules and scheduling.

**Q7. Is **`requestAnimationFrame()`** a macrotask?**

No. It is associated with browser rendering updates.

**Q8. Does React automatically batch every Promise callback into a microtask?**

No. React automatic batching is a React scheduling feature, not simply a consequence of Promise microtask ordering.

## **7. Quick revision sheet**

| Concept              | Interview answer                            |
| -------------------- | ------------------------------------------- |
| Synchronous code     | Executes first                              |
| Microtasks           | Processed at microtask checkpoints          |
| Microtask ordering   | FIFO                                        |
| Nested microtasks    | Drained during the same checkpoint          |
| Timer callbacks      | Execute as tasks                            |
| Task selection       | Browser chooses among eligible task sources |
| Microtask starvation | Can block rendering and input               |
| `process.nextTick()` | Separate Node.js queue                      |
| `scheduler.yield()`  | Allows cooperative task yielding            |

Remember this

**Microtasks are not simply faster functions. They have a specific scheduling position: they execute at microtask checkpoints before the runtime proceeds to another task.** However, continuously generating microtasks can starve the browser and freeze the UI.
