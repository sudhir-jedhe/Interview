# Why is Node.js single-threaded, and what actually runs off the main thread?

### 3. Why is Node.js single-threaded, and what actually runs off the main thread?

**Deep Dive:**
JavaScript execution in V8 is single-threaded to eliminate shared-memory concurrency hazards (deadlocks, race conditions, mutex contention) in application logic. However, the **Node.js process itself is multi-threaded**:

* **Main Thread:** Runs V8 (JS execution + minor GC), the event loop, and synchronous C++ bindings.
* **libuv Thread Pool (Default: 4 threads, max: 1024):** Executes blocking syscalls (`fs.*`, `dns.lookup`), `zlib` compression, and `crypto` (`pbkdf2`, `scrypt`, `randomBytes`).
* **V8 Background Threads:** Concurrent garbage collection marking/sweeping and TurboFan JIT compilation.
* **Explicit `worker_threads`:** User-spawned isolated V8 instances for CPU-intensive JS.

```javascript
// threadpool-contention.mjs
// Run with: UV_THREADPOOL_SIZE=4 node threadpool-contention.mjs
import crypto from "node:crypto";

const start = performance.now();

// Firing 6 heavy PBKDF2 operations against a default 4-thread pool
for (let i = 1; i <= 6; i++) {
  crypto.pbkdf2("password", "salt", 200_000, 64, "sha512", () => {
    const elapsed = (performance.now() - start).toFixed(0);
    console.log(`Hash #${i} completed at ${elapsed}ms`);
  });
}
// Notice Hashes 1–4 finish together (~X ms), while Hashes 5–6 finish at ~2X ms

```

---

