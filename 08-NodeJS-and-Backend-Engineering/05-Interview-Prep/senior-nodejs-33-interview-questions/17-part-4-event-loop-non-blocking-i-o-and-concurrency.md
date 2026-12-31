# **Part 4: Event Loop, Non-Blocking I/O and Concurrency**

## **11. How does Node.js overcome the problem of blocking I/O operations?**

<details><summary>Show Answer</summary>


Node.js uses a non-blocking, event-driven architecture to handle I/O operations efficiently.

Instead of waiting for an I/O operation to finish before processing other work, Node.js delegates the operation to the operating system or Libuv's thread pool, depending on the type of operation.

When the operation completes, its callback or Promise continuation can be scheduled for execution.


</details>

### **Blocking I/O example**

```javascript
const fs = require("node:fs");

console.log("Start");

const data = fs.readFileSync(
  "users.txt",
  "utf8"
);

console.log(data);

console.log("End");
```

Execution:

```plaintext
Start
File content
End
```

The main JavaScript thread waits until the file is read.

### **Non-blocking I/O example**

```javascript
const fs = require("node:fs");

console.log("Start");

fs.readFile(
  "users.txt",
  "utf8",
  (error, data) => {
    if (error) {
      console.error(error);
      return;
    }

    console.log(data);
  }
);

console.log("End");
```

Execution:

```plaintext
Start
End
File content
```

The main JavaScript thread continues processing other work while the file read is in progress.

### **How does Node.js achieve this?**

## **Non-blocking I/O execution**

**Node.js main thread**

Receives and processes JavaScript requests

**I/O operation initiated**

**Operating system**

Network I/O

**Libuv thread pool**

Certain filesystem and crypto operations

**Event loop schedules completion callbacks**

### **Real-world example**

Suppose a banking API receives 1,000 requests simultaneously.

Each request needs customer information from a database.

Node.js can initiate asynchronous database queries without blocking the JavaScript thread while waiting for the database responses.

It can continue handling other requests.

### **Important distinction**

Node.js does not make every operation non-blocking automatically.

For example:

```javascript
const crypto = require("node:crypto");

console.log("Start");

crypto.pbkdf2Sync(
  "password",
  "salt",
  100000,
  64,
  "sha512"
);

console.log("End");
```

`pbkdf2Sync()` blocks the JavaScript thread.

Use the asynchronous version for a non-blocking approach:

```javascript
const crypto = require("node:crypto");

console.log("Start");

crypto.pbkdf2(
  "password",
  "salt",
  100000,
  64,
  "sha512",
  (error, key) => {
    if (error) {
      console.error(error);
      return;
    }

    console.log("Hash generated");
  }
);

console.log("End");
```

**Senior-level interview answer:**

Node.js handles I/O concurrency using an event-driven, non-blocking architecture. It delegates supported operations to operating-system facilities or the Libuv thread pool. The main JavaScript thread remains available for other work, and callbacks execute when the operations complete. For CPU-intensive JavaScript, I use worker threads or separate processing services because asynchronous I/O alone does not prevent CPU blocking.

## **12. Differentiate between **`process.nextTick()`** and **`setImmediate()`**.**

<details><summary>Show Answer</summary>


Both functions schedule callbacks, but they execute at different points in Node.js execution.

- `process.nextTick()` schedules a callback in the next-tick queue.
- `setImmediate()` schedules a callback in the event loop's check phase.


</details>

### **Example 1: process.nextTick()**

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

console.log("End");
```

Output:

```plaintext
Start
End
Next Tick
```

The next-tick callback executes after the current JavaScript operation completes, before Node.js continues to another event-loop phase.

### **Example 2: setImmediate()**

```javascript
console.log("Start");

setImmediate(() => {
  console.log("Immediate");
});

console.log("End");
```

Output:

```plaintext
Start
End
Immediate
```

The callback executes in the check phase.

### **Example 3: Compare both**

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("nextTick");
});

setImmediate(() => {
  console.log("setImmediate");
});

console.log("End");
```

Typical CommonJS output:

```plaintext
Start
End
nextTick
setImmediate
```

### **Difference between them**

| `process.nextTick()`                                        | `setImmediate()`                                           |
| ----------------------------------------------------------- | ---------------------------------------------------------- |
| Uses Node.js next-tick queue                                | Uses event loop check phase                                |
| Runs before the event loop proceeds to another phase        | Runs in the check phase                                    |
| Can starve I/O if recursively scheduled                     | Allows event loop progress between callbacks               |
| Useful for deferring work until current operation completes | Useful for scheduling work in a later event-loop iteration |

### **Important: Can recursive nextTick block the event loop?**

Yes.

Example:

```javascript
function recursiveTask() {
  process.nextTick(() => {
    console.log("Executing");

    recursiveTask();
  });
}

recursiveTask();

setTimeout(() => {
  console.log("Timer executed");
}, 1000);
```

The timer may never execute because the next-tick queue is continuously replenished.

### **Better approach**

Use `setImmediate()` to yield between batches of work.

```javascript
let count = 0;

function processBatch() {
  for (let i = 0; i < 1000; i++) {
    count++;
  }

  if (count < 100000) {
    setImmediate(processBatch);
  } else {
    console.log("Processing completed");
  }
}

processBatch();
```

This gives the event loop opportunities to process other work between batches.

### **What is the difference between **`setTimeout(fn, 0)`** and **`setImmediate(fn)`**?**

At the top level, their execution order is not guaranteed.

Inside an I/O callback, `setImmediate()` generally executes before a zero-delay timer scheduled from that callback.

**Senior-level interview answer:**

`process.nextTick()` schedules work in Node.js's next-tick queue, which is processed before the event loop continues to another phase. `setImmediate()` schedules work in the check phase. I avoid recursively scheduling `process.nextTick()` because it can starve I/O and timers. For yielding between batches of CPU work, I prefer `setImmediate()` or worker threads depending on the workload.

## **13. If Node.js is single-threaded, how does it handle concurrency?**

<details><summary>Show Answer</summary>


Node.js handles concurrency using its event-driven, non-blocking I/O architecture.

Although application JavaScript normally executes on a single main thread per Node.js process, Node.js can manage many outstanding asynchronous operations concurrently.


</details>

### **What is concurrency?**

Concurrency means multiple tasks can make progress during overlapping periods.

It does not necessarily mean they execute JavaScript instructions simultaneously.

### **Example**

Suppose three API requests arrive:

```plaintext
Request 1 → Fetch customer details
Request 2 → Fetch transactions
Request 3 → Fetch account balance
```

Node.js starts the asynchronous operations.

While they are waiting for I/O, the main JavaScript thread can process other requests.

When results become available, their callbacks or Promise continuations execute.

### **Example code**

```javascript
const fs = require("node:fs");

console.log("Request 1 started");

fs.readFile("file1.txt", "utf8", () => {
  console.log("Request 1 completed");
});

console.log("Request 2 started");

fs.readFile("file2.txt", "utf8", () => {
  console.log("Request 2 completed");
});

console.log("Request 3 started");
```

The application doesn't wait for the first file read to finish before initiating the second one.

### **How does Node.js support parallelism?**

Node.js has multiple mechanisms:

| Mechanism              | Purpose                                 |
| ---------------------- | --------------------------------------- |
| Main JavaScript thread | Executes normal application JavaScript  |
| Libuv thread pool      | Handles certain asynchronous operations |
| Worker threads         | Execute JavaScript in separate threads  |
| Cluster                | Runs multiple Node.js processes         |
| Child processes        | Runs separate processes                 |

### **Example: Worker threads**

**main.js**

```javascript
const {
  Worker
} = require("node:worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (result) => {
  console.log("Result:", result);
});

worker.on("error", console.error);
```

**worker.js**

```javascript
const {
  parentPort
} = require("node:worker_threads");

let total = 0;

for (let i = 0; i < 100000000; i++) {
  total += i;
}

parentPort.postMessage(total);
```

The worker performs CPU-intensive JavaScript separately from the main thread.

### **Example: Cluster**

Cluster creates multiple Node.js processes that can serve incoming requests.

```javascript
const cluster = require("node:cluster");
const os = require("node:os");
const http = require("node:http");

if (cluster.isPrimary) {
  const cpuCount = os.availableParallelism();

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }
} else {
  const server = http.createServer((req, res) => {
    res.end(`Handled by process ${process.pid}`);
  });

  server.listen(3000);
}
```

This is a basic demonstration. In containerized deployments, the number of workers should be based on the container's CPU quota and deployment architecture, not blindly on the host's CPU count.

### **Concurrency vs Parallelism**

| Concurrency                                           | Parallelism                                               |
| ----------------------------------------------------- | --------------------------------------------------------- |
| Multiple tasks make progress over overlapping periods | Multiple tasks execute simultaneously                     |
| Can occur on one JavaScript thread                    | Requires multiple execution resources                     |
| Event loop supports I/O concurrency                   | Worker threads and multiple processes support parallelism |

### **Real-world banking scenario**

Suppose an API handles:

- 500 customer profile requests.
- 300 transaction requests.
- 200 account balance requests.

These operations spend much of their time waiting for database responses.

Node.js can handle these requests concurrently without creating one JavaScript thread for every request.

However, database connection pools, downstream service limits and application memory still need to be controlled.

**Senior-level interview answer:**

Node.js handles concurrency through its event loop and non-blocking I/O. The main JavaScript thread initiates asynchronous operations and continues processing other work while those operations are pending. Libuv and the operating system handle supported I/O operations. For CPU-intensive workloads, I use worker threads, while multiple processes or application instances help scale across CPU cores.

## **14. What is an Event Loop in Node.js?**

<details><summary>Show Answer</summary>


The event loop is the mechanism that allows Node.js to execute JavaScript callbacks and coordinate asynchronous operations without blocking the main JavaScript thread while waiting for I/O.

It continuously checks whether callbacks are ready to execute and processes them according to the event-loop phases.


</details>

### **Node.js event-loop phases**

There are six commonly described phases:

1. Timers
2. Pending callbacks
3. Idle, prepare
4. Poll
5. Check
6. Close callbacks

[UNDER THE LIBUV HOOD: HOW THE NODE.JS EVENT LOOP WORKS](https://images.openai.com/static-rsc-4/q4h39vpT3-KeJDUbCZjlbmAf3P8H8Q23JG_gX6G7i2gtwdYSwdfzpHUeco9KgAG4-2N6wMU1seJbv76Rdj0UJgulwMA4MJpTAQQ2MlFDoe65Y9R_iIJiOxxu56WDupff3kNS3e1Z172GP3pFedQPgW7fBKwCrMJPpfhyK8TXFnI?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/under-libuv-hood-how-nodejs-event-loop-works-koyejo-adinlewa-m9qvf?utm_source=chatgpt.com)

### **1. Timers phase**

Executes eligible callbacks scheduled through:

```javascript
setTimeout();
setInterval();
```

### **2. Pending callbacks phase**

Executes certain system-level callbacks deferred from previous operations.

### **3. Idle and prepare**

Used internally by Node.js and Libuv.

### **4. Poll phase**

Handles I/O-related callbacks.

The poll phase is important because it processes many completed I/O operations.

### **5. Check phase**

Executes callbacks scheduled using:

```javascript
setImmediate();
```

### **6. Close callbacks phase**

Executes certain close-event callbacks.

Example:

```javascript
socket.on("close", () => {
  console.log("Socket closed");
});
```

### **Example: Understanding event-loop execution**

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

Typical output in a CommonJS module:

```plaintext
Start
End
Next Tick
Promise
Timeout / Immediate
```

The relative order of the timer and immediate callbacks at top level is not guaranteed.

The important order here is:

1. Synchronous JavaScript.
2. `process.nextTick()` queue.
3. Promise microtasks.
4. Event-loop callbacks.

The initial ordering of next-tick and Promise microtasks can differ when code is evaluated as an ES module, because module evaluation itself occurs in a microtask context.

### **Event loop vs Call Stack**

| Call stack                                      | Event loop                                |
| ----------------------------------------------- | ----------------------------------------- |
| Tracks currently executing JavaScript functions | Coordinates when callbacks can execute    |
| Executes synchronous JavaScript                 | Schedules asynchronous callback execution |
| Uses stack-based execution                      | Coordinates phases and queues             |

### **What happens if the event loop is blocked?**

Consider:

```javascript
const http = require("node:http");

const server = http.createServer((req, res) => {
  let total = 0;

  for (let i = 0; i < 10_000_000_000; i++) {
    total += i;
  }

  res.end(String(total));
});

server.listen(3000);
```

The long synchronous loop blocks the main JavaScript thread.

Consequences:

- Other requests are delayed.
- Timers cannot execute promptly.
- I/O callbacks wait.
- API response times increase.
- Event-loop delay increases.

### **How do you monitor event-loop delay?**

Node.js provides `monitorEventLoopDelay()`.

```javascript
const {
  monitorEventLoopDelay
} = require("node:perf_hooks");

const histogram = monitorEventLoopDelay({
  resolution: 20
});

histogram.enable();

setInterval(() => {
  console.log({
    p99: histogram.percentile(99) / 1e6,
    max: histogram.max / 1e6
  });

  histogram.reset();
}, 10000);
```

Values are converted from nanoseconds to milliseconds.

### **How do you fix event-loop blocking?**

- Identify CPU-intensive JavaScript.
- Use worker threads for CPU-intensive calculations.
- Use asynchronous APIs instead of synchronous I/O.
- Process large datasets in batches.
- Use `setImmediate()` to yield between batches.
- Optimize expensive serialization and parsing.
- Monitor event-loop delay and API p95/p99 latency.

### **Important senior-level follow-up: Does **`await`** block the event loop?**

No.

Example:

```javascript
async function getData() {
  console.log("Inside async");

  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  console.log("After await");
}

console.log("Start");

getData();

console.log("End");
```

Output:

```plaintext
Start
Inside async
End
After await
```

The async function suspends at `await`, allowing other JavaScript work to execute.

However, `await` does not make CPU-intensive synchronous code non-blocking.

