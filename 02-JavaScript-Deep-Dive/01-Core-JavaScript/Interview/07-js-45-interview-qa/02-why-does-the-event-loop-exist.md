# Why does the event loop exist?

#### 2. Why does the event loop exist?

Because JavaScript is single-threaded, synchronous operations block the execution thread until they complete. To perform non-blocking asynchronous operations (network requests, timers, disk I/O), JavaScript delegates these operations to the host environment (the Browser or Node.js via C++ APIs/libuv).

The **Event Loop** exists to monitor the Call Stack and task queues. When the Call Stack is empty, it pushes pending asynchronous callbacks onto the stack for execution.

```text
 ┌────────────────────────────────────────────────────────┐
 │                      CALL STACK                        │
 └───────────────────────────┬────────────────────────────┘
                             │
                             ▼
 ┌────────────────────────────────────────────────────────┐
 │                      EVENT LOOP                        │
 └──────┬──────────────────────────────────────────▲──────┘
        │                                          │
        ▼                                          │
 ┌───────────────┐                          ┌──────┴──────┐
 │ Microtask Queue│                          │ Macrotask   │
 │ (Promises)    │                          │ Queue       │
 └───────────────┘                          └─────────────┘

```

```javascript
console.log('Start');

setTimeout(() => {
  console.log('Macrotask (Timer)');
}, 0);

Promise.resolve().then(() => {
  console.log('Microtask (Promise)');
});

console.log('End');

// Output order:
// 1. Start
// 2. End
// 3. Microtask (Promise)
// 4. Macrotask (Timer)

```

---

