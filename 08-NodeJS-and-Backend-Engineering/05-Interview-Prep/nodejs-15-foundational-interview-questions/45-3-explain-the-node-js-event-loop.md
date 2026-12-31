# **3. Explain the Node.js Event Loop.**

### **Definition**

The Event Loop is the mechanism that allows Node.js to handle asynchronous operations without blocking the main JavaScript thread while waiting for I/O operations.

Node.js uses:

- V8 to execute JavaScript.
- The Event Loop to coordinate callbacks.
- libuv to provide event-loop and asynchronous I/O infrastructure.
- Operating-system facilities and a thread pool for certain operations.

### **Event Loop phases**

The main phases are:

**1. Timers**

**2. Pending callbacks**

**3. Idle / Prepare**

**4. Poll**

I/O callbacks and waiting for I/O

**5. Check**

setImmediate callbacks

**6. Close callbacks**

The loop continues while there is work to process.

### **Example**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

setImmediate(() => {
  console.log("Immediate");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

process.nextTick(() => {
  console.log("Next Tick");
});

console.log("End");
```

For this CommonJS example, the typical output is:

```plaintext
Start
End
Next Tick
Promise
Timeout / Immediate
```

The relative order of `setTimeout(..., 0)` and `setImmediate()` at the top level is not guaranteed. It can depend on runtime conditions and Node.js version.

### **Important interview concept: Microtasks**

After the current JavaScript execution completes, Node.js processes:

- The `process.nextTick()` queue.
- Promise microtasks.

In ordinary CommonJS execution, the next-tick queue is processed before Promise microtasks.

Be aware that ES module evaluation can produce different ordering in some examples.

### **Real-world scenario**

A Node.js API receives 10,000 requests.

Most requests spend time waiting for database and network I/O. Node.js can continue processing other work while those operations are pending instead of assigning a separate JavaScript thread to each request.

However, long-running synchronous JavaScript blocks the event loop and delays other requests.

### **Interview answer**

The Event Loop is responsible for coordinating asynchronous execution in Node.js. JavaScript runs on the main thread, while asynchronous I/O operations are handled through libuv and operating-system facilities or its thread pool.

The main Event Loop phases are Timers, Pending Callbacks, Idle and Prepare, Poll, Check and Close Callbacks.

Node.js also processes the next-tick queue and Promise microtasks. The main advantage is that Node.js can handle many I/O-bound requests efficiently without blocking the JavaScript thread while waiting for I/O.

