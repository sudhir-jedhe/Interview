# Globals (globalThis), Buffer, and AsyncLocalStorage

### 20. Globals (`globalThis`), `Buffer`, and `AsyncLocalStorage`

**Deep Dive:**
While `globalThis` holds runtime globals (`process`, `Buffer`, `fetch`, `crypto`, `structuredClone`), storing per-request state on `globalThis` causes race conditions across concurrent async requests. Production Node apps use **`AsyncLocalStorage`** (`node:async_hooks`) to propagate request-scoped context (like `requestId` or `userId`) across async boundaries without threading arguments through every function.

```javascript
// request-context.mjs
import { AsyncLocalStorage } from "node:async_hooks";
import crypto from "node:crypto";
import http from "node:http";

const requestContext = new AsyncLocalStorage();

function log(message) {
  const store = requestContext.getStore();
  console.log(JSON.stringify({ reqId: store?.reqId ?? "system", message }));
}

async function queryDatabase() {
  await new Promise((r) => setTimeout(r, 20));
  log("Executed SQL query"); // Automatically inherits reqId!
}

http.createServer((req, res) => {
  requestContext.run({ reqId: crypto.randomUUID() }, async () => {
    log(`Incoming ${req.method} ${req.url}`);
    await queryDatabase();
    res.end("Done");
  });
}).listen(4000);

```

---

## Part 2: Process Lifecycle, Core Modules, Module Systems & Routing Architecture (Questions 21–45)

