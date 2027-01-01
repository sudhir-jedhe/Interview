# Solution 2: Use Worker Threads for CPU-intensive work

### **Solution 2: Use Worker Threads for CPU-intensive work**

For heavy calculations, use worker threads.

**server.js**

```javascript
const express = require("express");
const { Worker } = require("node:worker_threads");

const app = express();

app.get("/generate-report", (req, res) => {
  const worker = new Worker("./report-worker.js");

  worker.once("message", (result) => {
    res.json({ result });
  });

  worker.once("error", (error) => {
    console.error(error);

    if (!res.headersSent) {
      res.status(500).json({
        message: "Report generation failed"
      });
    }
  });

  worker.once("exit", (code) => {
    if (code !== 0 && !res.headersSent) {
      res.status(500).json({
        message: "Worker exited unexpectedly"
      });
    }
  });
});

app.listen(3000);
```

**report-worker.js**

```javascript
const {
  parentPort
} = require("node:worker_threads");

function generateReport() {
  let result = 0;

  for (let i = 0; i < 100000000; i++) {
    result += i;
  }

  return result;
}

parentPort.postMessage(generateReport());
```

This demonstrates moving CPU-intensive JavaScript away from the main event loop.

For production, I would not create a new worker for every request. I would use a bounded worker pool with:

- A maximum number of workers.
- A bounded task queue.
- Task timeouts.
- Error handling.
- Worker replacement.
- Queue limits and overload handling.

