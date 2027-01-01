# console Buffering vs High-Throughput Structured Logging

### 32. `console` Buffering vs High-Throughput Structured Logging

**Deep Dive:**
In Node.js, `console.log` writes to `process.stdout`, which is **synchronous** when connected to files or pipes on POSIX systems and **asynchronous** when connected to Windows pipes or TTYs. Under high request concurrency (thousands of req/sec), synchronous `console.log` calls block the event loop waiting on stdout pipe buffers.

* **Production Standard:** High-performance loggers like **Pino** format structured JSON strings with minimal serialization overhead and write asynchronously via worker threads (`pino.transport`) or non-blocking ring buffers (`sonic-boom`), automatically redacting sensitive headers (`authorization`, `cookie`).

```javascript
// structured-logger.mjs
import util from "node:util";

// Inspecting deep nested objects cleanly during local debugging
const nestedState = { level1: { level2: { level3: { items: [1, 2, 3] } } } };
console.dir(nestedState, { depth: null, colors: true });

// Minimal zero-dependency structured JSON logger with redaction
const REDACTED_KEYS = new Set(["password", "token", "authorization", "cookie"]);

function sanitize(obj) {
  if (!obj || typeof obj !== "object") return obj;
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [
      k,
      REDACTED_KEYS.has(k.toLowerCase()) ? "[REDACTED]" : v,
    ])
  );
}

export function logInfo(msg, meta = {}) {
  process.stdout.write(
    JSON.stringify({ level: "info", ts: new Date().toISOString(), msg, ...sanitize(meta) }) + "\n"
  );
}

logInfo("User authenticated", { userId: "u_123", authorization: "Bearer secret_jwt" });

```

---

