# PM2 vs Container Orchestration (Docker / Kubernetes)

### 77. PM2 vs Container Orchestration (Docker / Kubernetes)

**Deep Dive:**

* **PM2 (`ecosystem.config.cjs`):** Ideal for bare-metal VMs or single-host VPS deployments. Provides cluster-mode worker supervision, log rotation, crash respawns, and `pm2 reload` zero-downtime rolling restarts (`wait_ready: true` via `process.send('ready')`).
* **Docker / Kubernetes Anti-Pattern:** Do **not** run PM2 cluster mode inside Docker/Kubernetes containers. Container orchestrators expect **one process per container (PID 1)** so they can monitor container health, enforce cgroup memory limits cleanly, stream `stdout`/`stderr` directly to log drivers, and handle horizontal pod autoscaling externally.

```javascript
// pm2-ready-signal.mjs
import http from "node:http";

const server = http.createServer((_req, res) => res.end("ok"));

server.listen(4000, () => {
  // Notify PM2 (when wait_ready: true) that this worker is ready to receive traffic
  if (typeof process.send === "function") {
    process.send("ready");
  }
});

```

---

