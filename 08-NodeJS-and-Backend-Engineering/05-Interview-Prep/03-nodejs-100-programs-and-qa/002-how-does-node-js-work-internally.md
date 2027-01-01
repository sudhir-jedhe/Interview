# How does Node.js work internally?

### 2. How does Node.js work internally?

**Deep Dive:**
Node.js operates on an **event-driven, non-blocking I/O reactor pattern**:

1. **Initialization:** Node initializes V8, creates the global context, initializes the `uv_loop_t` default event loop, and executes the entry script synchronously to completion.
2. **Syscall Delegation:** When an async operation is called (e.g., `fs.readFile` or `net.connect`), Node creates a request struct (`uv_fs_t` or `uv_connect_t`) and hands it to libuv.

* **Network sockets** register file descriptors with OS kernel event notification mechanisms (`epoll`/`kqueue`/`IOCP`). Zero threads are blocked waiting for packets.
* **File I/O & CPU-bound C++ ops** are queued onto libuv's worker thread pool (`UV_THREADPOOL_SIZE`).

1. **Completion & Callback Queuing:** Once the kernel or thread pool completes the task, libuv places the completion handle into the corresponding event loop phase queue.
2. **Execution:** When the V8 call stack empties, the event loop dequeues the callback and pushes it onto the V8 call stack.

```javascript
// lifecycle-trace.mjs
import fs from "node:fs";
import crypto from "node:crypto";

console.log("[1] Synchronous top-level start");

// Delegated to OS kernel epoll/kqueue via libuv (no thread pool)
const timer = setTimeout(() => console.log("[4] Timers phase"), 10);

// Delegated to libuv worker thread pool
crypto.pbkdf2("secret", "salt", 100_000, 64, "sha512", () => {
  console.log("[5] Thread pool crypto completion (Poll phase)");
});

// Delegated to libuv thread pool
fs.readFile(import.meta.filename, "utf8", () => {
  console.log("[6] Thread pool fs completion (Poll phase)");
});

console.log("[2] Synchronous top-level end — Call Stack is now empty");
// Next tick / microtasks drain here before entering the event loop phases
queueMicrotask(() => console.log("[3] Microtask queue drained"));

```

---

