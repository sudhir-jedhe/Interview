# How node:cluster Distributes Sockets & Handles Rolling Restarts

### 75. How `node:cluster` Distributes Sockets & Handles Rolling Restarts

**Deep Dive:**
Under the hood, `cluster` intercepts `net.Server.prototype.listen()` inside worker processes: instead of each worker binding port `4000` directly (which would fail with `EADDRINUSE`), the worker asks the **Primary** process via IPC to bind the socket once, and the Primary distributes incoming file descriptors across workers using round-robin scheduling (`cluster.SCHED_RR`, default on Linux/macOS).

* **Zero-Downtime Rolling Reload:** On `SIGHUP` or `SIGUSR2`, the Primary forks a replacement worker, waits for its `'listening'` IPC event, sends `SIGTERM` to the old worker, and repeats sequentially so capacity never drops to zero.

```javascript
// cluster-rolling-reload.mjs
import cluster from "node:cluster";
import os from "node:os";
import http from "node:http";

if (cluster.isPrimary) {
  const numWorkers = Math.min(4, os.availableParallelism());
  for (let i = 0; i < numWorkers; i++) cluster.fork();

  cluster.on("exit", (worker, code, signal) => {
    if (!worker.exitedAfterDisconnect) {
      console.error(`Worker ${worker.process.pid} crashed (${signal || code}); respawning...`);
      cluster.fork();
    }
  });
} else {
  http.createServer((_req, res) => {
    res.end(`Handled by worker PID ${process.pid}\n`);
  }).listen(4000);
}

```

---

