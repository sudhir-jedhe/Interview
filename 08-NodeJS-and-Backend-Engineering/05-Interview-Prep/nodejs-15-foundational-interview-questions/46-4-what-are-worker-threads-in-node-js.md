# **4. What are Worker Threads in Node.js?**

### **Definition**

Worker Threads allow Node.js to execute JavaScript in multiple threads.

They are especially useful for CPU-intensive tasks that would otherwise block the main event loop.

Examples:

- Large calculations.
- Image processing.
- Data compression.
- Encryption.
- Report generation.

### **Why do we need Worker Threads?**

Consider this API:

```javascript
app.get("/calculate", (req, res) => {
  let result = 0;

  for (let i = 0; i < 1e10; i++) {
    result += i;
  }

  res.json({ result });
});
```

The CPU-intensive loop blocks the main thread.

Other API requests handled by that process are delayed.

### **Solution: Worker Threads**

**Main Node.js Thread**

HTTP requests and Event Loop

**Worker Thread 1**

CPU task A

**Worker Thread 2**

CPU task B

### **Example implementation**

**main.js**

```javascript
const { Worker } = require("node:worker_threads");

const worker = new Worker("./worker.js", {
  workerData: { number: 100000000 }
});

worker.on("message", (result) => {
  console.log("Result:", result);
});

worker.on("error", (error) => {
  console.error(error);
});

worker.on("exit", (code) => {
  if (code !== 0) {
    console.error(`Worker stopped: ${code}`);
  }
});
```

**worker.js**

```javascript
const {
  parentPort,
  workerData
} = require("node:worker_threads");

let result = 0;

for (let i = 0; i < workerData.number; i++) {
  result += i;
}

parentPort.postMessage(result);
```

### **Worker Threads vs Cluster vs Child Process**

| Feature       | Worker Threads                         | Cluster                      | Child Process                 |
| ------------- | -------------------------------------- | ---------------------------- | ----------------------------- |
| Execution     | Multiple threads                       | Multiple processes           | Separate process              |
| Memory        | Separate JS contexts; can share memory | Separate process memory      | Separate process memory       |
| Communication | Messages, shared memory                | IPC                          | IPC                           |
| Best use      | CPU-intensive JS                       | Multi-process server scaling | Separate commands or programs |

### **Senior-level point**

Do not create a new Worker for every HTTP request. Worker creation has overhead.

For production, use a worker pool with a bounded task queue, concurrency limits and backpressure.

### **Interview answer**

Worker Threads allow Node.js to execute JavaScript in separate threads, making them useful for CPU-intensive operations such as image processing, encryption and large calculations.

They prevent heavy computation from blocking the main event loop. Workers can communicate through message passing or shared memory.

In production, I prefer using a worker pool rather than creating a new worker for every request. I also control concurrency and task queues to avoid exhausting CPU and memory resources.

