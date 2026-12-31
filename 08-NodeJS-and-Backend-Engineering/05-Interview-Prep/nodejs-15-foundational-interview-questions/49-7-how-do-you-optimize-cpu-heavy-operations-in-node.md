# **7. How do you optimize CPU-heavy operations in Node.js?**

### **Real-world scenario**

Suppose a financial application generates a large portfolio report involving:

- Complex calculations.
- Thousands of investment records.
- Tax computations.
- PDF generation.

The calculation takes 10 seconds.

If executed on the main JavaScript thread, it blocks other requests handled by that process.

### **Recommended approaches**

| Approach               | Use case                                      |
| ---------------------- | --------------------------------------------- |
| Worker Threads         | CPU-intensive JavaScript calculations.        |
| Child Processes        | Separate process or external executable.      |
| Background queues      | Long-running asynchronous business jobs.      |
| Native C++ addons      | Specialized performance-critical computation. |
| Algorithm optimization | Reduce unnecessary computation.               |

### **Example: Move computation to Worker Threads**

```javascript
const { Worker } = require("node:worker_threads");

function calculatePortfolio(data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./portfolio-worker.js", {
      workerData: data
    });

    worker.once("message", resolve);
    worker.once("error", reject);

    worker.once("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker exited: ${code}`));
      }
    });
  });
}
```

**portfolio-worker.js**

```javascript
const {
  parentPort,
  workerData
} = require("node:worker_threads");

const result = workerData.investments.reduce(
  (total, investment) => {
    return total + investment.quantity * investment.price;
  },
  0
);

parentPort.postMessage(result);
```

### **Important optimization sequence**

1. Profile before optimizing.
2. Identify the CPU-intensive function.
3. Improve the algorithm and data structures.
4. Move CPU-heavy JavaScript to Worker Threads.
5. Use a worker pool for repeated tasks.
6. Limit concurrent work.
7. Load-test the solution.

### **Interview answer**

For CPU-intensive operations, I first profile the application to identify the actual bottleneck. I optimize the algorithm where possible and move heavy JavaScript computation to Worker Threads.

For independent background tasks such as report generation, I may use a durable job queue with separate worker processes. I would use a worker pool, control concurrency and monitor CPU utilization so that offloading the work does not simply move the bottleneck elsewhere.

