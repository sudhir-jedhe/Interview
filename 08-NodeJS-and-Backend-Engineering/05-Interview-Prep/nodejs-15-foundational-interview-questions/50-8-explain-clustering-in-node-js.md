# **8. Explain clustering in Node.js.**

### **Definition**

Node.js runs JavaScript on a main thread within each process. The Cluster module allows us to create multiple Node.js processes that can share a server port.

This helps utilize multiple CPU cores.

### **Architecture**

**Cluster Primary Process**

Creates and manages workers

**Worker 1**

Independent Node process

**Worker 2**

Independent Node process

**Worker 3**

Independent Node process

**Worker 4**

Independent Node process

**Shared server port**

Incoming HTTP connections distributed to workers

### **Example**

```javascript
const cluster = require("node:cluster");
const os = require("node:os");
const http = require("node:http");

if (cluster.isPrimary) {
  const cpuCount = os.availableParallelism();

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code) => {
    console.log(`Worker ${worker.process.pid} exited`);

    if (code !== 0) {
      cluster.fork();
    }
  });

} else {
  http.createServer((req, res) => {
    res.end(`Handled by ${process.pid}`);
  }).listen(3000);
}
```

This is a simplified example. Production code should avoid endless restart loops and implement backoff, graceful shutdown and readiness handling.

### **Advantages**

- Utilizes multiple CPU cores.
- Improves throughput for suitable workloads.
- Provides process isolation.
- A worker crash does not automatically crash the other workers.

### **Limitations**

- Each worker has its own memory.
- In-memory sessions are not shared.
- More workers increase database connection usage.
- CPU-intensive work can still block an individual worker.
- Cluster does not automatically solve distributed coordination.

### **Cluster vs Worker Threads**

| Cluster                                | Worker Threads                          |
| -------------------------------------- | --------------------------------------- |
| Creates multiple processes.            | Creates multiple threads.               |
| Separate process memory.               | Separate JavaScript execution contexts. |
| Useful for multi-process HTTP scaling. | Useful for CPU-intensive tasks.         |
| Communicates through IPC.              | Supports messaging and shared memory.   |

**Interview answer:**

Clustering allows Node.js to create multiple worker processes that can share the same server port. Each worker has its own event loop and memory space.

It helps utilize multiple CPU cores and increases the capacity of an application. However, shared state such as sessions should be stored externally, for example in Redis. I would also monitor worker health and implement controlled worker restarts and graceful shutdown.

