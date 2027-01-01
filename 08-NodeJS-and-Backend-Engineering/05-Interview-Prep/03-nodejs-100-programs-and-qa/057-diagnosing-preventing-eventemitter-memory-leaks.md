# Diagnosing & Preventing EventEmitter Memory Leaks

### 57. Diagnosing & Preventing `EventEmitter` Memory Leaks

**Deep Dive:**
By default, `EventEmitter.defaultMaxListeners` is `10`. Exceeding 10 listeners on a single event triggers `MaxListenersExceededWarning`, which almost always indicates a per-request listener attached to a long-lived singleton (such as `process`, a database pool, or a pub/sub client).

* **Remediation:** Always pair `emitter.on(event, fn)` with `emitter.off(event, fn)` in `finally` / `close` cleanup blocks, or pass an `AbortSignal` directly to `emitter.on(event, fn, { signal })` (supported in modern Node) so aborting the signal detaches all listeners automatically.

```javascript
// abortable-event-listener.mjs
import { EventEmitter, on } from "node:events";

const jobBus = new EventEmitter();
const controller = new AbortController();

// Modern Node pattern: listener is automatically removed when controller.abort() fires
jobBus.on("tick", (data) => console.log("Received:", data), {
  signal: controller.signal,
});

jobBus.emit("tick", 1);
controller.abort();
jobBus.emit("tick", 2); // Listener already detached; nothing logged

```

---

