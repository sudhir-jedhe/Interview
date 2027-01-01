# Graceful Shutdown Mechanics: Keep-Alive Draining & Dependency Teardown

### 73. Graceful Shutdown Mechanics: Keep-Alive Draining & Dependency Teardown

**Deep Dive:**
Calling `server.close()` stops accepting new TCP connections, **but** existing HTTP/1.1 Keep-Alive sockets remain open and idle until `keepAliveTimeout` expires—delaying container shutdown until Kubernetes sends `SIGKILL`.

* **Modern Solution (`server.closeIdleConnections()` & `server.closeAllConnections()`):** Introduced in Node 18.2+, `server.closeIdleConnections()` immediately closes idle Keep-Alive sockets while allowing active in-flight requests to finish cleanly.

```javascript
// zero-downtime-shutdown.mjs
import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("ok");
});

let isShuttingDown = false;

export async function gracefulShutdown(signal, { pgPool, redisClient } = {}) {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log(`[${signal}] Starting graceful shutdown...`);

  const forceTimer = setTimeout(() => {
    console.error("Graceful shutdown timed out after 25s; forcing exit.");
    process.exit(1);
  }, 25_000);
  forceTimer.unref();

  // 1. Stop accepting new connections & drop idle Keep-Alive sockets
  const closePromise = new Promise((resolve) => server.close(resolve));
  server.closeIdleConnections();
  await closePromise;

  // 2. Close downstream database & cache connections
  if (pgPool) await pgPool.end();
  if (redisClient) await redisClient.quit();

  clearTimeout(forceTimer);
  console.log("Clean shutdown complete.");
  process.exit(0);
}

```

---

