# Advanced Debugging: V8 Inspector Protocol, Core Dumps & NODE_DEBUG

### 33. Advanced Debugging: V8 Inspector Protocol, Core Dumps & `NODE_DEBUG`

**Deep Dive:**

* **Inspector Protocol:** `node --inspect=0.0.0.0:9229` opens a WebSocket debugging server implementing the Chrome DevTools Protocol (CDP), allowing live CPU profiling, heap snapshots, and conditional breakpoints in VS Code or Chrome DevTools. (Never expose port `9229` publicly—it allows arbitrary code execution.)
* **Diagnostic Reports:** `node --report-uncaught-exception --report-on-signal` generates a JSON snapshot containing native C++ stack traces, JS stack traces, libuv active handles, memory usage, and OS resource limits without needing a live debugger attached.
* **Core Module Tracing:** `NODE_DEBUG=http,net,stream node app.mjs` enables internal Node debug logs via `util.debuglog()`.

```javascript
// custom-debuglog.mjs
import util from "node:util";

// Activated only when running: NODE_DEBUG=auth-service node custom-debuglog.mjs
const debug = util.debuglog("auth-service");

export function verifySession(sessionId) {
  debug("Validating session %s at %d", sessionId, Date.now());
  return Boolean(sessionId);
}

verifySession("sess_987");

```

---

