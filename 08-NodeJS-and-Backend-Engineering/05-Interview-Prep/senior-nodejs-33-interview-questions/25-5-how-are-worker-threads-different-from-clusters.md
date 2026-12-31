# **5. How are Worker Threads different from Clusters?**

<details><summary>Show Answer</summary>


Both Worker Threads and Cluster help Node.js utilize multiple CPU cores, but they use different execution models.

- **Worker Threads:** Run multiple JavaScript threads within a single Node.js process.
- **Cluster:** Runs multiple independent Node.js processes.


</details>

### **Architecture comparison**

**Worker Threads**

Main process

Worker 1

Worker 2

Threads within one process

**Cluster**

Primary process

Worker 1

Worker 2

Separate processes

### **Detailed comparison**

| Feature              | Worker Threads                                    | Cluster                           |
| -------------------- | ------------------------------------------------- | --------------------------------- |
| Execution model      | Multiple threads                                  | Multiple processes                |
| JavaScript execution | Parallel across threads                           | Parallel across processes         |
| Memory               | Separate thread heaps, with shared-memory options | Separate process memory           |
| Communication        | Message passing                                   | IPC                               |
| Shared memory        | `SharedArrayBuffer` and transferable objects      | Not directly shared               |
| Isolation            | Less than separate processes                      | Stronger process isolation        |
| Startup overhead     | Generally lower                                   | Generally higher                  |
| Main use case        | CPU-intensive tasks                               | Scaling HTTP servers across cores |
| Failure isolation    | Thread-level                                      | Process-level                     |

### **Example 1: Worker Threads**

**main.js**

```javascript
const {
  Worker
} = require("node:worker_threads");

const worker = new Worker("./worker.js", {
  workerData: {
    number: 100
  }
});

worker.on("message", (result) => {
  console.log("Result:", result);
});

worker.on("error", console.error);

worker.on("exit", (code) => {
  console.log("Worker exited:", code);
});
```

**worker.js**

```javascript
const {
  workerData,
  parentPort
} = require("node:worker_threads");

const result = workerData.number * 100;

parentPort.postMessage(result);
```

Output:

```plaintext
Result: 10000
Worker exited: 0
```

The worker executes JavaScript independently from the main thread.

### **Example 2: Shared memory with Worker Threads**

Worker threads can communicate using `SharedArrayBuffer`.

**main.js**

```javascript
const {
  Worker
} = require("node:worker_threads");

const sharedBuffer = new SharedArrayBuffer(4);

const sharedArray = new Int32Array(sharedBuffer);

const worker = new Worker("./worker.js", {
  workerData: sharedBuffer
});

worker.on("message", () => {
  console.log(
    "Updated value:",
    Atomics.load(sharedArray, 0)
  );
});
```

**worker.js**

```javascript
const {
  workerData,
  parentPort
} = require("node:worker_threads");

const sharedArray = new Int32Array(workerData);

Atomics.add(sharedArray, 0, 10);

parentPort.postMessage("Completed");
```

Output:

```plaintext
Updated value: 10
```

`Atomics` helps coordinate access to shared memory safely.

### **When should you use Worker Threads?**

Use worker threads for:

- Large calculations.
- Image processing.
- PDF generation.
- Data compression.
- CPU-intensive JavaScript processing.
- Computationally expensive report generation.

### **When should you use Cluster?**

Use cluster when you want to:

- Run multiple Node.js server processes.
- Utilize multiple CPU cores.
- Increase HTTP request handling capacity.
- Isolate application workers at the process level.

### **Real-world banking scenario**

Suppose customers generate large financial reports.

If the report calculation runs synchronously on the main JavaScript thread, it can delay all other requests handled by that process.

We can move the calculation into a bounded worker-thread pool.

On the other hand, if we want more independent HTTP server processes, we can use cluster or multiple application instances.

### **Important senior-level point**

Don't create a new Worker for every incoming request.

Creating workers has overhead. For production, maintain a bounded worker pool and queue tasks when all workers are busy. The official Node.js documentation also recommends worker pools for repeated CPU-intensive tasks. 

[image](https://www.google.com/s2/favicons?domain=https://nodejs.org\&sz=32)

Node.js v26.15.1 Documentation+1

**Senior-level interview answer:**

I use Worker Threads for CPU-intensive tasks that need parallel JavaScript execution within an application process. I use Cluster or multiple application instances when I want to scale the HTTP server across CPU cores using independent processes. The choice depends on the workload, memory requirements, isolation and deployment architecture.

