# What is the process object in Node.js and how do lifecycle events work?

### 21. What is the `process` object in Node.js and how do lifecycle events work?

**Deep Dive:**
`process` is a global singleton `EventEmitter` instance providing an interface to the underlying OS process descriptor. Beyond exposing `env`, `argv`, `pid`, `ppid`, and standard streams (`stdin`, `stdout`, `stderr`), it manages low-level process termination lifecycle hooks:

* **`beforeExit`:** Emitted when libuv empties its event loop and has no additional scheduled work. Scheduling new async work inside `beforeExit` keeps the process alive. It is **not** emitted on explicit `process.exit()` or uncaught exceptions.
* **`exit`:** Emitted synchronously right before the OS terminates the process. Only synchronous operations run here; any async work queued inside `exit` is abandoned.
* **POSIX Signals (`SIGTERM`, `SIGINT`, `SIGHUP`):** Container orchestrators (Docker, Kubernetes) send `SIGTERM` first, wait `terminationGracePeriodSeconds` (typically 30s), and then send `SIGKILL` (which cannot be caught).

```javascript
// process-lifecycle.mjs
import process from "node:process";

process.on("beforeExit", (code) => {
  console.log(`[beforeExit] Event loop drained (code: ${code}). Can still run async cleanup.`);
});

process.on("exit", (code) => {
  // Strictly synchronous operations only
  console.log(`[exit] Process terminating with exit code: ${code}`);
});

for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => {
    console.log(`[${signal}] Received shutdown signal. Closing resources...`);
    process.exitCode = 0; // Prefer setting exitCode over abrupt process.exit() so stdout flushes
  });
}

```

---

