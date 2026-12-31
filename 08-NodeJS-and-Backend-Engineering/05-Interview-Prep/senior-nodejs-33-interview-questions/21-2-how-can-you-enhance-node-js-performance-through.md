# **2. How can you enhance Node.js performance through clustering?**

<details><summary>Show Answer</summary>


Node.js application JavaScript normally runs on a single main thread per process.

If we run a Node.js application on a machine with multiple CPU cores, a single process may not fully utilize all available cores for JavaScript execution.

The Cluster module allows us to create multiple Node.js processes that can handle incoming requests.

Each worker process has:

- Its own V8 instance.
- Its own event loop.
- Its own JavaScript memory.
- Its own application execution context.

The cluster primary process manages the worker processes.


</details>

### **Architecture**

[Scaling Node.js Applications with Clustering | Better Stack Community](https://images.openai.com/static-rsc-4/WJXifzzBxht78SHlnEy5zpdYaVmXrTWr37n2Br9qtntmEDk6-PwJhT7laae7IYt1Oa2WAo8Wp4YFi9yyC2wOU2PfjRNPA60DiE4LqT26CliOVu_MnrPd138-Pjy5Qe0v5RHemRbFwIqM0BewtavIjR8vNNWpvckayh4o7WSCfBs?purpose=inline)

[betterstack.com](https://betterstack.com/community/guides/scaling-nodejs/node-clustering/?utm_source=chatgpt.com)

### **Example without clustering**

```javascript
const http = require("node:http");

const server = http.createServer((req, res) => {
  res.end(`Handled by process ${process.pid}`);
});

server.listen(3000);
```

Only one Node.js process handles the application.

### **Example with clustering**

**server.js**

```javascript
const cluster = require("node:cluster");
const os = require("node:os");
const http = require("node:http");

if (cluster.isPrimary) {
  const cpuCount = os.availableParallelism();

  console.log(`Primary process: ${process.pid}`);

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} exited`);

    // Basic demonstration only.
    // Production deployments need restart limits,
    // backoff and shutdown coordination.
    if (!shuttingDown) {
      cluster.fork();
    }
  });

  let shuttingDown = false;

  process.on("SIGTERM", () => {
    shuttingDown = true;

    for (const worker of Object.values(cluster.workers)) {
      worker?.process.kill("SIGTERM");
    }
  });

} else {
  const server = http.createServer((req, res) => {
    res.end(
      `Request handled by worker ${process.pid}`
    );
  });

  server.listen(3000);

  console.log(`Worker started: ${process.pid}`);
}
```

The example illustrates the primary/worker model. In a production system, also coordinate server draining, worker shutdown deadlines and restart backoff.

### **How does clustering improve performance?**

Suppose we have a server with four available CPU cores.

**One process**

