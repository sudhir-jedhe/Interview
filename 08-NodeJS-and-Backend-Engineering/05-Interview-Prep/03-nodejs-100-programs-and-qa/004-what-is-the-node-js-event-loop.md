# What is the Node.js event loop?

### 4. What is the Node.js event loop?

**Deep Dive:**
The event loop (`uv_run` in `src/unix/core.c` / `src/win/core.c`) is an infinite C loop inside libuv that coordinates asynchronous I/O callbacks and timers. It remains alive as long as there are **active referenced handles** (`uv_ref`) or active requests (`uv_req_t`)—such as listening sockets, pending timers, or active file reads. Calling `.unref()` on a timer or server tells libuv not to keep the process alive solely for that handle.

```javascript
// unref-daemon-heartbeat.mjs
// A background metrics flusher that should NOT block graceful process exit
const heartbeat = setInterval(() => {
  console.log("Flushing telemetry metrics...");
}, 5_000);

// Allow Node to exit naturally once main work finishes
heartbeat.unref();

setTimeout(() => {
  console.log("Main task finished; process will exit despite active interval.");
}, 1_500);

```

---

