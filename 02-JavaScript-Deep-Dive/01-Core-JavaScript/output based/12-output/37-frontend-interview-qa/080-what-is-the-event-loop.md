# What is the Event Loop?

### 1. What is the Event Loop?

JavaScript is a single-threaded runtime with a single call stack. The **Event Loop** is the continuous orchestration process that coordinates code execution, Web APIs, and task queues to enable non-blocking asynchronous behavior.

Its core job is straightforward: **monitor the Call Stack**. When the Call Stack is completely empty, it takes tasks from the queues and pushes them onto the Call Stack to execute.

```js
       +---------------------------------------------+
       |                  CALL STACK                 |
       |  (Executes functions synchronously LIFO)    |
       +----------------------+----------------------+
                              |
                              | Delegates async jobs
                              v
       +---------------------------------------------+
       |               WEB APIS / C++                |
       |  (Timers, Fetch/XHR, DOM Events, IO)        |
       +----------------------+----------------------+
                              |
                              | When ready, queues callbacks
                              v
       +---------------------------------------------+
       |             MICROTASK QUEUE (High)          |
       |  (Promise.then/catch/finally, queueMicrotask)|
       +---------------------------------------------+
       |              MACROTASK QUEUE (Low)          |
       |  (setTimeout, setInterval, setImmediate)    |
       +----------------------+----------------------+
                              |
                     [ THE EVENT LOOP ]
      (If Call Stack is empty: drain Microtasks -> 1 Macrotask)
                              |
                              +---> Pushes back to Call Stack

```

* **Execution Order Priority:**

1. Synchronous code in the **Call Stack** runs to completion.
2. All jobs in the **Microtask Queue** are processed until completely empty (including microtasks queued by other microtasks).
3. The browser optionally performs a **Render/Repaint** pass.
4. The oldest job from the **Macrotask Queue** is picked and pushed to the Call Stack.

---

