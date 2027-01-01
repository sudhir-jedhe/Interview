# Offloading CPU-Intensive Tasks: Workers, Queues & Cooperative Chunking

### 74. Offloading CPU-Intensive Tasks: Workers, Queues & Cooperative Chunking

**Deep Dive:**
Because V8 executes JavaScript on a single thread per isolate, any synchronous task exceeding ~10–50ms degrades p99 API latency across all concurrent users.

* **Decision Matrix:**
* **Synchronous request response needed (`< 500ms` compute, e.g., password hashing, image thumbnailing):** Offload to a fixed-size `worker_threads` pool (`piscina`).
* **Asynchronous background workflow (`> 500ms` compute, PDF generation, bulk exports, emails):** Enqueue onto a persistent Redis-backed job queue (**BullMQ**) processed by dedicated worker containers.
* **Untrusted code or native CLI binaries:** Spawn an isolated `child_process` with cgroup memory/CPU limits.

```javascript
// worker-pool-dispatcher.mjs
import { Worker } from "node:worker_threads";

export class FixedWorkerPool {
  #workers = [];
  #idleWorkers = [];
  #queue = [];

  constructor(workerScriptUrl, size = 4) {
    for (let i = 0; i < size; i++) {
      const worker = new Worker(workerScriptUrl);
      this.#workers.push(worker);
      this.#idleWorkers.push(worker);
    }
  }

  runTask(payload) {
    return new Promise((resolve, reject) => {
      const execute = (worker) => {
        const onMessage = (res) => {
          cleanup();
          this.#release(worker);
          resolve(res);
        };
        const onError = (err) => {
          cleanup();
          this.#release(worker);
          reject(err);
        };
        const cleanup = () => {
          worker.off("message", onMessage);
          worker.off("error", onError);
        };

        worker.on("message", onMessage);
        worker.on("error", onError);
        worker.postMessage(payload);
      };

      const idle = this.#idleWorkers.pop();
      if (idle) execute(idle);
      else this.#queue.push(execute);
    });
  }

  #release(worker) {
    const nextTask = this.#queue.shift();
    if (nextTask) nextTask(worker);
    else this.#idleWorkers.push(worker);
  }

  async destroy() {
    await Promise.all(this.#workers.map((w) => w.terminate()));
  }
}

```

---

