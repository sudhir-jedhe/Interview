# EventEmitter Internals, Synchronous Dispatch & events.once()

### 56. `EventEmitter` Internals, Synchronous Dispatch & `events.once()`

**Deep Dive:**
`EventEmitter` stores listener functions in an internal `_events` null-prototype dictionary (a single function reference when `count === 1`, promoted to an array when `count > 1` to save memory).

* **Synchronous Execution:** `emitter.emit('event', payload)` invokes every registered listener **synchronously** in registration order on the current call stack.
* **Promisifying Events Safely:** `events.once(emitter, 'ready', { signal })` returns a Promise that resolves on the first `'ready'` emission, automatically rejects if the emitter emits `'error'` first, and cleans up both listeners to prevent leaks.

```javascript
// events-once-timeout.mjs
import { EventEmitter, once } from "node:events";

const broker = new EventEmitter();

setTimeout(() => broker.emit("connected", { host: "redis-primary" }), 40);

const [connectionInfo] = await once(broker, "connected", {
  signal: AbortSignal.timeout(500),
});
console.log("Broker ready:", connectionInfo);

```

---

