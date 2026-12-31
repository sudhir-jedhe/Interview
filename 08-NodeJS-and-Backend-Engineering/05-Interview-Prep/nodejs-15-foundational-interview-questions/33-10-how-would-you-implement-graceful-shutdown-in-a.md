# **10. How would you implement graceful shutdown in a production Node.js service?**

### **Scenario**

Suppose a Node.js application is running in Kubernetes.

During a deployment, Kubernetes wants to terminate an existing pod and start a new one.

If the Node.js application immediately exits, active requests may fail and database operations may be interrupted.

Graceful shutdown allows the application to finish ongoing work before terminating.

### **Expected shutdown flow**

1. **Receive SIGTERM or SIGINT**
2. **Mark application as not ready**
3. **Stop accepting new requests**
4. **Allow active requests to complete**
5. **Stop background job consumers**
6. **Close database and Redis connections**
7. **Exit the process**

### **Example implementation**

```javascript
const express = require("express");
const http = require("node:http");

const app = express();
const server = http.createServer(app);

let isShuttingDown = false;

app.get("/health/ready", (req, res) => {
  if (isShuttingDown) {
    return res.status(503).json({
      status: "shutting down"
    });
  }

  res.json({ status: "ready" });
});

server.listen(3000);

async function shutdown(signal) {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log(`${signal} received`);

  const forceExit = setTimeout(() => {
    console.error("Shutdown timed out");
    process.exit(1);
  }, 30000);

  forceExit.unref();

  try {
    // Stop accepting new HTTP connections.
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    // Stop background consumers and finish active jobs.
    await worker.close();

    // Close shared connections.
    await redis.quit();
    await database.disconnect();

    clearTimeout(forceExit);

    process.exitCode = 0;
  } catch (error) {
    console.error("Shutdown error", error);
    process.exitCode = 1;
  }
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
```

Here, `worker`, `redis` and `database` represent application-specific resources. Replace them with the actual clients and lifecycle methods used in your application.

### **Important production considerations**

1. Set readiness to false before shutdown.
2. Stop accepting new connections.
3. Drain active HTTP requests.
4. Handle keep-alive connections, WebSockets and HTTP/2 explicitly.
5. Stop queue consumers without abandoning active jobs.
6. Close database and Redis connections.
7. Set a shutdown deadline.
8. Configure Kubernetes `terminationGracePeriodSeconds` to allow enough time.

**Important:** `server.close()` alone does not guarantee that every long-lived connection or background task has been handled. WebSocket connections and queue consumers need their own shutdown procedures.

**Interview answer:**

I implement graceful shutdown by listening for SIGTERM and SIGINT. When the application receives the signal, I mark it as not ready so that it stops receiving new traffic. Then I stop accepting new HTTP connections and allow active requests to finish.

After that, I stop background workers, close database and Redis connections, and exit within a configured timeout. This is especially important during Kubernetes rolling deployments because it prevents unnecessary request failures and incomplete processing.

