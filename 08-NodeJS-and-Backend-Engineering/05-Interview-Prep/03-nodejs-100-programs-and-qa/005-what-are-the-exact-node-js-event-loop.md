# What are the exact Node.js event loop phases?

### 5. What are the exact Node.js event loop phases?

**Deep Dive:**
Each iteration ("tick") of `uv_run` executes six distinct macrotask phases in strict order, with **microtask checkpoints** (`process.nextTick` followed by `Promise` / `queueMicrotask`) running after *every* individual callback in modern Node (Node 11+):

| Order | Phase                 | Internal Mechanism                                                                                                                                         |
| ----- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | **Timers**            | Executes `setTimeout` and `setInterval` callbacks whose `now - start >= delay` threshold has elapsed (stored in a min-heap).                               |
| **2** | **Pending Callbacks** | Executes system-level deferred I/O callbacks (e.g., `ECONNREFUSED` TCP errors on Linux).                                                                   |
| **3** | **Idle, Prepare**     | Internal libuv housekeeping used before polling for I/O.                                                                                                   |
| **4** | **Poll**              | Calculates how long to block for I/O (bounded by nearest timer or `0` if `setImmediate` is queued), polls OS kernel, and executes completed I/O callbacks. |
| **5** | **Check**             | Executes `setImmediate()` callbacks immediately after the poll phase completes or unblocks.                                                                |
| **6** | **Close Callbacks**   | Executes abrupt destruction handlers (e.g., `socket.on('close')`, `server.close()`).                                                                       |

```javascript
// phase-ordering.mjs
import fs from "node:fs";

fs.readFile(import.meta.filename, () => {
  // We are now inside the POLL phase
  setTimeout(() => console.log("1. Timers phase (next loop iteration)"), 0);
  setImmediate(() => console.log("2. Check phase (immediately follows Poll)"));
  Promise.resolve().then(() => console.log("3. Promise microtask"));
  process.nextTick(() => console.log("4. nextTick microtask"));
});
// Guaranteed Output: 4 -> 3 -> 2 -> 1

```

---

