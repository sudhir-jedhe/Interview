# Scenario: Offloading CPU Work with Worker Pools, Queue Caps & Timeouts

### 93. Scenario: Offloading CPU Work with Worker Pools, Queue Caps & Timeouts

**Architecture Breakdown:**
An unbounded worker queue under a DDoS or traffic spike will still exhaust RAM if 50,000 requests queue up waiting for 4 worker threads. Production worker dispatchers enforce **load shedding** (`maxQueueSize`), returning `503 Service Unavailable` with `Retry-After` immediately when the queue saturates, plus per-job execution timeouts.

```javascript
// load-shedding-worker-queue.mjs
export class BoundedJobDispatcher {
  #maxQueue;
  #pending = [];
  #activeCount = 0;
  #concurrency;
  #executor;

  constructor(executor, { concurrency = 4, maxQueue = 100 } = {}) {
    this.#executor = executor;
    this.#concurrency = concurrency;
    this.#maxQueue = maxQueue;
  }

  submit(jobPayload) {
    if (this.#activeCount >= this.#concurrency && this.#pending.length >= this.#maxQueue) {
      const err = new Error("Server busy — worker queue saturated");
      err.statusCode = 503;
      return Promise.reject(err);
    }

    return new Promise((resolve, reject) => {
      this.#pending.push({ jobPayload, resolve, reject });
      this.#pump();
    });
  }

  #pump() {
    while (this.#activeCount < this.#concurrency && this.#pending.length > 0) {
      const { jobPayload, resolve, reject } = this.#pending.shift();
      this.#activeCount++;

      this.#executor(jobPayload)
        .then(resolve, reject)
        .finally(() => {
          this.#activeCount--;
          this.#pump();
        });
    }
  }
}

```

---

