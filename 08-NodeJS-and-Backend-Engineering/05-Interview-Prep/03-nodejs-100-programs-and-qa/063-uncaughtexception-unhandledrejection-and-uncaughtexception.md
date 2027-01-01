# uncaughtException, unhandledRejection, and uncaughtExceptionMonitor

### 63. `uncaughtException`, `unhandledRejection`, and `uncaughtExceptionMonitor`

**Deep Dive:**

* **`uncaughtException`:** Emitted when a synchronous exception bubbles all the way out of the event loop without being caught. Continuing execution after `uncaughtException` is explicitly unsafe per Node documentation because internal C++ bindings or module states may be left partially mutated.
* **`uncaughtExceptionMonitor`:** Fires *before* `uncaughtException` and lets observability agents (Sentry, OpenTelemetry) record metrics/logs without overriding Node's default crash-and-print-stack behavior.
* **`unhandledRejection`:** Since Node 15+, an unhandled Promise rejection terminates the process by default (matching `uncaughtException`).

```javascript
// global-error-guards.mjs
import process from "node:process";

process.on("uncaughtExceptionMonitor", (err, origin) => {
  // Safe hook for telemetry/metrics without swallowing the fatal exit
  console.error(JSON.stringify({ fatal: true, origin, error: err.message, stack: err.stack }));
});

process.on("unhandledRejection", (reason) => {
  // Re-throw so it routes through unified uncaughtException / crash reporting
  throw reason instanceof Error ? reason : new Error(String(reason));
});

```

---

