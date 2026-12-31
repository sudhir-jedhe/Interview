# **5. Node.js Concurrency and Worker Threads**

## **1️⃣8️⃣ Node.js is single-threaded. How does it handle multiple operations concurrently?**

Node.js uses an event-driven, non-blocking architecture.

JavaScript execution normally happens on the main thread, while Node.js delegates certain operations to the operating system or libuv's thread pool.

### **How it works**

Consider these operations:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer completed");
}, 1000);

const fs = require("fs");

fs.readFile("data.txt", "utf8", (err, data) => {
  console.log("File reading completed");
});

console.log("End");
```

Possible output:

```plaintext
Start
End
File reading completed
Timer completed
```

The exact order of the asynchronous callbacks depends on when each operation completes.

### **Node.js architecture**

**JavaScript Main Thread**

Call Stack · Event Loop

**Operating System**

Network I/O, sockets

**libuv Thread Pool**

File system, selected DNS and crypto operations

**Completion callbacks**

Scheduled for execution by the event loop

### **Important concepts**

| Component   | Responsibility                                              |
| ----------- | ----------------------------------------------------------- |
| Call Stack  | Executes JavaScript                                         |
| Event Loop  | Coordinates callback execution                              |
| libuv       | Handles asynchronous I/O coordination                       |
| Thread Pool | Executes selected blocking or CPU-related native operations |
| OS          | Handles many network operations asynchronously              |

By default, libuv's thread pool has four threads.

You can configure it using:

```bash
UV_THREADPOOL_SIZE=8 node server.js
```

This setting must be applied before the thread pool is initialized.

**Interview answer:** Node.js handles concurrent requests using non-blocking I/O and the event loop. It delegates operations to the operating system or libuv thread pool, allowing the main JavaScript thread to process other work while those operations are pending.

## **1️⃣9️⃣ How can you execute CPU-intensive tasks without blocking the event loop?**

CPU-intensive tasks include:

- Large mathematical calculations.
- Image processing.
- PDF generation.
- Data compression.
- Large data transformations.
- Complex encryption or computation.

If these tasks execute synchronously on the main thread, other requests cannot be processed until the computation finishes.

### **Problem example**

```javascript
app.get("/calculate", (req, res) => {
  let result = 0;

  for (let i = 0; i < 1e9; i++) {
    result += i;
  }

  res.json({ result });
});
```

This blocks the event loop.

### **Solution: Worker Threads**

Move CPU-intensive work to another JavaScript thread.

Other options include:

- A background worker service.
- A job queue such as BullMQ.
- A separate processing service.
- Native libraries that perform work outside the main JS thread.

Use Worker Threads for CPU-intensive JavaScript computations within a Node.js process.

## **2️⃣0️⃣ What are Worker Threads, and when should you use them?**

Worker Threads allow Node.js to execute JavaScript in multiple threads.

Each worker has its own:

- JavaScript execution thread.
- V8 isolate.
- Event loop.
- JavaScript execution context.

### **Main thread example**

`main.js`

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (result) => {
  console.log("Result:", result);
});

worker.on("error", (error) => {
  console.error("Worker error:", error);
});

worker.on("exit", (code) => {
  console.log("Worker exited:", code);
});

worker.postMessage(10);
```

### **Worker file**

`worker.js`

```javascript
const { parentPort } = require("worker_threads");

parentPort.on("message", (number) => {
  let result = 0;

  for (let i = 0; i < number * 1000000; i++) {
    result += i;
  }

  parentPort.postMessage(result);
});
```

The main thread continues processing other work while the worker calculates.

### **When should you use Worker Threads?**

| Scenario                   | Worker Threads?     |
| -------------------------- | ------------------- |
| CPU-heavy calculations     | Yes                 |
| Image processing           | Yes                 |
| Large data transformations | Yes                 |
| PDF generation             | Potentially         |
| Normal HTTP requests       | Usually unnecessary |
| Database queries           | Usually unnecessary |
| Network API calls          | Usually unnecessary |

**Senior-level point:** Creating a new worker for every request is expensive. For production workloads, use a worker pool that reuses a limited number of workers.

## **2️⃣1️⃣ If JavaScript runs on a main thread, where do additional worker threads come from?**

JavaScript normally executes on the main thread, but Node.js runs on top of native runtime components including:

- V8 JavaScript engine.
- libuv.
- Native operating-system threading facilities.

When you create a Worker Thread:

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");
```

Node.js creates a separate native operating-system thread and initializes a separate V8 isolate for that worker.

### **Main thread vs Worker Thread**

**Main Thread**

V8 isolate

JavaScript execution

HTTP requests

Event loop

**Worker Thread**

Separate V8 isolate

JavaScript execution

CPU calculations

Own event loop

Message passing / SharedArrayBuffer

**Important distinction:**

- The libuv thread pool is used for selected native asynchronous operations.
- Worker Threads execute JavaScript in separate threads.
- They are different mechanisms.

**Interview answer:** Node.js can create additional native threads through the Worker Threads API. Each worker runs JavaScript in its own V8 isolate, enabling parallel CPU execution.

## **2️⃣2️⃣ How can multiple worker threads communicate and coordinate within a Node.js process?**

Node.js provides several communication mechanisms.

