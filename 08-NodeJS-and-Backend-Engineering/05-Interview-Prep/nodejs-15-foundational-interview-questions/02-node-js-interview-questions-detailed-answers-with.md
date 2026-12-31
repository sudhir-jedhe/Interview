# **Node.js Interview Questions – Detailed Answers with Practical Examples**

These are important Node.js interview questions for a senior developer. Below are explanations, practical code examples, real-world scenarios, and important interview points.

## **1. What is the Event Loop in Node.js?**

The **Event Loop** is the mechanism that allows Node.js to handle asynchronous operations without blocking the main JavaScript thread.

Node.js uses:

- V8 engine to execute JavaScript.
- libuv to manage asynchronous I/O and the event loop.
- Operating system facilities or libuv's thread pool for certain I/O operations.

**How it works:**

1. A request comes into the Node.js server.
2. JavaScript executes the request handler.
3. If an asynchronous operation is needed, Node.js delegates it to the OS or libuv.
4. JavaScript continues executing other work.
5. When the operation completes, its callback becomes eligible to execute.
6. The Event Loop executes the callback when the relevant phase is reached.

[Event Loop deep dive | Node.js Global Mentoring Program](https://images.openai.com/static-rsc-4/vgxmgkPmLxdC6BUCyrIATJhD7IDdLGjy-3VyYWlm0O6iYZ-o48i3hA-hv-jDr07ps0oejXL2A0fgbSPcnuUVwmL23-LQ14kDMvLiwe-Y8ohSpd4Usni5cKY_e8sUcuey9TemO_DgvB3GmMm-qNCPtYZEJHJ6MttpAEvoTxRdvtk?purpose=inline)

[ebook.learn.epam.com](https://ebook.learn.epam.com/node-gmp/docs/Intro/eventloop_advanced?utm_source=chatgpt.com)

**Example:**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer completed");
}, 1000);

console.log("End");
```

Output:

```plaintext
Start
End
Timer completed
```

**Real-world scenario:**

Imagine a banking application handling 1,000 customer requests.

One request is waiting for a database response. Node.js can continue processing other requests instead of blocking the JavaScript thread while that database operation is pending.

**Senior-level interview point:** The Event Loop does not make JavaScript execute multiple pieces of JavaScript simultaneously on the main thread. CPU-intensive synchronous operations can still block other requests.

## **2. What are Streams in Node.js?**

Streams allow us to read or write data in smaller chunks instead of loading the entire data into memory.

They are especially useful when processing large files, videos, network responses, and database exports.

**Four types of streams:**

| Stream    | Purpose                    | Example                  |
| --------- | -------------------------- | ------------------------ |
| Readable  | Reads data                 | `fs.createReadStream()`  |
| Writable  | Writes data                | `fs.createWriteStream()` |
| Duplex    | Reads and writes           | TCP socket               |
| Transform | Reads, modifies and writes | Compression              |

**Example: Reading a large file**

```javascript
const fs = require("fs");

const readStream = fs.createReadStream("large-file.txt");

readStream.on("data", (chunk) => {
  console.log("Received chunk:", chunk.length);
});

readStream.on("end", () => {
  console.log("File reading completed");
});

readStream.on("error", (error) => {
  console.error(error);
});
```

**Example: Copying a file using pipe**

```javascript
const fs = require("fs");

const readStream = fs.createReadStream("input.txt");
const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);
```

**Real-world scenario:**

Suppose a banking application allows customers to download a report containing millions of transactions.

Instead of loading all transactions into memory, we can stream the data to the response.

**Senior-level interview point:** Understand backpressure. When a writable stream cannot process data as quickly as it arrives, the readable stream should slow down. `pipe()` handles this automatically.

## **3. Difference between process.nextTick() and setImmediate()**

Both execute callbacks asynchronously, but they execute at different points in Node.js scheduling.

| process.nextTick()                                     | setImmediate()                      |
| ------------------------------------------------------ | ----------------------------------- |
| Executes after the current JavaScript operation        | Executes in the check phase         |
| Runs before the Event Loop continues to its next phase | Runs after the poll phase           |
| Has higher scheduling priority                         | Runs according to Event Loop phases |
| Recursive usage can starve I/O                         | Generally allows I/O progress       |

**Example:**

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

setImmediate(() => {
  console.log("Immediate");
});

console.log("End");
```

Typical output in a CommonJS module:

```plaintext
Start
End
Next Tick
Immediate
```

**Why?**

- `Start` executes first.
- Both callbacks are scheduled.
- `End` executes.
- The next-tick queue is processed.
- The Event Loop eventually reaches the check phase and executes `setImmediate()`.

**Real-world scenario:**

Use `process.nextTick()` when you need to schedule a callback immediately after the current operation, before continuing through Event Loop phases.

Use `setImmediate()` when you want to defer work to a later Event Loop phase, allowing the current I/O cycle to progress.

**Important:** Avoid recursive `process.nextTick()` calls because they can prevent I/O callbacks from executing.

## **4. Difference between spawn() and fork() in Node.js?**

Both functions belong to Node.js's `child_process` module.

| spawn()                                      | fork()                            |
| -------------------------------------------- | --------------------------------- |
| Executes an external command or executable   | Starts a new Node.js process      |
| General-purpose child process                | Specialized for Node.js scripts   |
| Supports streaming through stdout and stderr | Supports IPC communication        |
| Does not automatically establish Node.js IPC | Creates an IPC channel by default |

**Example: spawn()**

```javascript
const { spawn } = require("child_process");

const child = spawn("ls", ["-lh"]);

child.stdout.on("data", (data) => {
  console.log(`Output: ${data}`);
});

child.stderr.on("data", (data) => {
  console.error(`Error: ${data}`);
});

child.on("close", (code) => {
  console.log(`Process exited: ${code}`);
});
```

**Example: fork()**

Parent file: `parent.js`

```javascript
const { fork } = require("child_process");

const child = fork("./child.js");

child.send({ message: "Hello from parent" });

child.on("message", (data) => {
  console.log("Parent received:", data);
});
```

Child file: `child.js`

```javascript
process.on("message", (data) => {
  console.log("Child received:", data);

  process.send({
    message: "Hello from child"
  });
});
```

**Real-world scenario:**

In a banking application:

- `spawn()` could execute an external PDF-generation utility.
- `fork()` could start a separate Node.js process to perform an independent background task and communicate with the parent process.

**Senior-level interview point:** `fork()` is not the same as `worker_threads`. A forked process has its own V8 instance and memory space, whereas worker threads run in the same process and can share memory using supported mechanisms.

## **5. What is the Cluster module in Node.js?**

The Cluster module allows Node.js to create multiple worker processes that can handle incoming requests across multiple CPU cores.

By default, a Node.js application runs JavaScript on a single main thread.

Clustering helps utilize multiple CPU cores through separate processes.

[Implementing Node.js Cluster for Improved Performance | by Amjad Rehman A | Medium](https://images.openai.com/static-rsc-4/nHzH8dU6MpuizwBdqpoxa3EQobBo5hGa_4ZoFKbdsax8fwxybDkxSRS_aeQ_GbPk-qQ-TgfD7THtMl0HtQmychzIyL7E026MA4hmbu2HTD6OagCFWRhEOjFEd7UeseIk5bUrMm7-h6dzvY_itf2jTNGwFuVBXcfrnrOdgghLmzw?purpose=inline)

[medium.com](https://medium.com/%40mjdrehman/implementing-node-js-cluster-for-improved-performance-f800146e58e1?utm_source=chatgpt.com)

**Example:**

```javascript
const cluster = require("cluster");
const http = require("http");
const os = require("os");

if (cluster.isPrimary) {
  const cpuCount = os.availableParallelism();

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} exited`);
    cluster.fork();
  });

} else {
  http.createServer((req, res) => {
    res.end(`Worker ID: ${process.pid}`);
  }).listen(3000);
}
```

**Real-world scenario:**

Suppose your banking application receives thousands of requests.

Instead of running one Node.js process, you can run multiple worker processes to distribute incoming connections.

**Senior-level interview point:**

| Cluster                          | Worker Threads                            |
| -------------------------------- | ----------------------------------------- |
| Multiple processes               | Multiple threads                          |
| Separate V8 instances            | Threads within one process                |
| Separate process memory          | Can share memory                          |
| Useful for process-level scaling | Useful for CPU-intensive JavaScript tasks |

In modern production systems, process management may also be handled by containers and orchestration platforms such as Kubernetes.

## **6. Difference between require() and import in Node.js?**

Node.js supports two module systems:

- CommonJS (CJS)
- ECMAScript Modules (ESM)

| require()                                             | import                                                                             |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------- |
| CommonJS                                              | ES Modules                                                                         |
| Uses `module.exports`                                 | Uses `export`                                                                      |
| Synchronous module loading                            | Static imports are resolved and loaded through ESM's asynchronous module machinery |
| Can be used conditionally                             | Static imports must be at module top level                                         |
| CommonJS default in many traditional Node.js projects | Enabled using `.mjs` or `"type": "module"`                                         |

**CommonJS example:**

```javascript
// math.js
function add(a, b) {
  return a + b;
}

module.exports = add;
```

```javascript
// app.js
const add = require("./math");

console.log(add(10, 20));
```

**ES Module example:**

```javascript
// math.js
export function add(a, b) {
  return a + b;
}
```

```javascript
// app.js
import { add } from "./math.js";

console.log(add(10, 20));
```

To use `.js` files as ES modules, configure:

```json
{
  "type": "module"
}
```

**Real-world scenario:**

For a new Node.js application, you might choose ES modules for their standard JavaScript syntax and static analysis capabilities. Existing applications using CommonJS can continue using `require()`.

**Senior-level interview point:** Node.js supports interoperability between CommonJS and ES modules, but there are differences in loading behavior and module resolution.

## **7. Explain Callback Hell and how to avoid it.**

Callback Hell occurs when multiple asynchronous operations are nested inside callbacks, making code difficult to read, maintain, and debug.

**Example of Callback Hell:**

```javascript
getUser(userId, (user) => {
  getOrders(user.id, (orders) => {
    getPayment(orders[0].id, (payment) => {
      sendEmail(payment, (result) => {
        console.log("Email sent");
      });
    });
  });
});
```

Problems:

- Difficult to maintain.
- Difficult to handle errors.
- Deep nesting.
- Difficult to reuse code.

**Solution 1: Promises**

```javascript
getUser(userId)
  .then(user => getOrders(user.id))
  .then(orders => getPayment(orders[0].id))
  .then(payment => sendEmail(payment))
  .then(() => console.log("Email sent"))
  .catch(error => console.error(error));
```

**Solution 2: async/await**

```javascript
async function processOrder(userId) {
  try {
    const user = await getUser(userId);

    const orders = await getOrders(user.id);

    const payment = await getPayment(orders[0].id);

    await sendEmail(payment);

    console.log("Email sent");

  } catch (error) {
    console.error("Error:", error);
  }
}
```

**Real-world scenario:**

Consider a banking application:

1. Fetch customer details.
2. Fetch customer accounts.
3. Fetch transaction history.
4. Generate a statement.
5. Send the statement by email.

Using async/await makes this workflow easier to understand and maintain.

**Senior-level interview point:** If operations are independent, don't unnecessarily execute them sequentially. Use `Promise.all()` where appropriate.

```javascript
const [accounts, notifications] = await Promise.all([
  getAccounts(userId),
  getNotifications(userId)
]);
```

## **8. What are Buffers in Node.js?**

Buffers allow Node.js to work with binary data directly in memory.

JavaScript strings represent text, but files, images, videos, and network packets contain binary data.

Node.js uses Buffers to handle this data.

**Example:**

```javascript
const buffer = Buffer.from("Hello Node.js");

console.log(buffer);
console.log(buffer.toString());
console.log(buffer.length);
```

Output:

```plaintext
<Buffer 48 65 6c 6c 6f 20 4e 6f 64 65 2e 6a 73>
Hello Node.js
13
```

**Creating a buffer:**

```javascript
const buffer = Buffer.alloc(10);

console.log(buffer);
```

`Buffer.alloc()` creates a zero-filled buffer.

**Real-world scenario:**

Suppose a banking application allows customers to upload identity documents.

Node.js can use Buffers to process binary file content before storing it in a file system or object storage.

**Senior-level interview point:** Buffers use memory outside the normal V8 JavaScript heap. Monitor both heap usage and RSS when diagnosing memory issues.

## **9. Difference between \_\_dirname and process.cwd()?**

Both return directory paths, but they represent different locations.

| `__dirname`                                 | `process.cwd()`                                                               |
| ------------------------------------------- | ----------------------------------------------------------------------------- |
| Directory of the current CommonJS module    | Current working directory of the process                                      |
| Associated with the module's file location  | Depends on where the process was started or its working directory was changed |
| Not available directly in native ES modules | Available in both CommonJS and ES modules                                     |

**Example:**

Suppose your project structure is:

```plaintext
my-project/
  app.js
  controllers/
    user.js
```

Inside `controllers/user.js`:

```javascript
const path = require("path");

console.log(__dirname);
console.log(process.cwd());
```

If the application is started from the project root, output could be:

```plaintext
/Users/project/controllers
/Users/project
```

**Real-world scenario:**

Suppose you need to load a configuration file located relative to the current module.

```javascript
const path = require("path");

const configPath = path.join(__dirname, "config.json");
```

This is safer than relying on the current working directory when the module might be executed from different locations.

**Important:** In ES modules, use `import.meta.url` with `fileURLToPath()` to derive the equivalent of `__dirname`.

## **10. What are Node.js Timers?**

Node.js provides timer functions to schedule callbacks.

| Timer            | Purpose                                        |
| ---------------- | ---------------------------------------------- |
| `setTimeout()`   | Executes callback after a specified delay      |
| `setInterval()`  | Repeatedly executes callback after an interval |
| `setImmediate()` | Schedules callback in the check phase          |

**Example: setTimeout()**

```javascript
setTimeout(() => {
  console.log("Executed after approximately 2 seconds");
}, 2000);
```

**Example: setInterval()**

```javascript
const interval = setInterval(() => {
  console.log("Checking application status");
}, 3000);

setTimeout(() => {
  clearInterval(interval);
}, 10000);
```

**Example: setImmediate()**

```javascript
setImmediate(() => {
  console.log("Executed in check phase");
});
```

**Real-world scenario:**

In a banking application:

- `setTimeout()` can schedule a delayed retry.
- `setInterval()` can periodically check application metrics.
- `setImmediate()` can defer work until the check phase of the Event Loop.

**Senior-level interview point:** Timer delays are minimum scheduling thresholds, not guaranteed execution times. A blocked Event Loop can delay timer callbacks.

