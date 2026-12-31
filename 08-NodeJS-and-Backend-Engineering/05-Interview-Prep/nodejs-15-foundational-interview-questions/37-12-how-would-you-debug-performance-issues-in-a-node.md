# **12. How would you debug performance issues in a Node.js API under heavy load?**

### **Real-world scenario**

Suppose a banking application has a Node.js API:

`GET /api/accounts`

Under normal traffic, the response time is 200 ms.

During peak traffic:

- Response time increases to 5 seconds.
- CPU utilization reaches 95%.
- Memory usage continuously increases.
- Some API requests return HTTP 500.
- Users report that the application is slow.

As a senior developer, I would follow a systematic debugging approach rather than immediately increasing server resources.

### **Step 1. Identify the symptoms**

First, check monitoring dashboards.

| Metric           | What to investigate                               |
| ---------------- | ------------------------------------------------- |
| CPU              | High CPU or CPU saturation.                       |
| Memory           | Memory growth, heap usage and garbage collection. |
| Event-loop delay | Blocking synchronous JavaScript.                  |
| API latency      | p50, p95 and p99 response times.                  |
| Error rate       | HTTP 500, 502, 503 and timeout errors.            |
| Database         | Slow queries and connection-pool exhaustion.      |
| Network          | Downstream latency and connection failures.       |

### **Step 2. Check event-loop blocking**

Example of problematic code:

```javascript
app.get("/report", (req, res) => {
  const start = Date.now();

  // Blocks the Node.js event loop
  while (Date.now() - start < 5000) {}

  res.send("Report generated");
});
```

While this operation executes, the process cannot execute other JavaScript callbacks.

**How to detect it?**

Use Node.js `perf_hooks`:

```javascript
const {
  monitorEventLoopDelay
} = require("node:perf_hooks");

const histogram = monitorEventLoopDelay({
  resolution: 20
});

histogram.enable();

setInterval(() => {
  console.log({
    mean: histogram.mean / 1e6,
    p99: histogram.percentile(99) / 1e6
  });

  histogram.reset();
}, 5000);
```

High event-loop delay indicates that callbacks are not being scheduled promptly. It is a symptom to investigate, not proof that CPU is the only cause.

### **Step 3. Profile CPU usage**

Use:

- Node.js Inspector.
- Chrome DevTools CPU profiler.
- Clinic.js.
- Node.js built-in CPU profiling.

For example:

```bash
node --inspect server.js
```

Then open Chrome DevTools and connect to the Node.js debugging target.

You can inspect:

- CPU-intensive functions.
- Synchronous loops.
- Expensive JSON serialization.
- Repeated calculations.
- Inefficient algorithms.

For production, use controlled profiling and secure the inspector endpoint. Never expose it publicly.

### **Step 4. Investigate memory leaks**

Check memory:

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: Math.round(memory.rss / 1024 / 1024),
    heapUsed: Math.round(
      memory.heapUsed / 1024 / 1024
    ),
    heapTotal: Math.round(
      memory.heapTotal / 1024 / 1024
    ),
    external: Math.round(
      memory.external / 1024 / 1024
    )
  });
}, 5000);
```

Look for:

- Unbounded in-memory caches.
- Event listeners not removed.
- Timers not cleared.
- Large objects retained in closures.
- Unreleased database resources.
- Memory retained by buffers.

Use heap snapshots to identify objects that remain in memory unexpectedly.

### **Step 5. Investigate database queries**

Suppose the API executes:

```javascript
const accounts = await Account.find({
  customerId
});
```

If the database does not have an appropriate index, performance can degrade as the collection grows.

Possible improvements:

```javascript
db.accounts.createIndex({
  customerId: 1
});
```

Also investigate:

- Query execution plans.
- N+1 queries.
- Unnecessary fields returned.
- Missing pagination.
- Database connection-pool exhaustion.
- Slow downstream services.

### **Step 6. Apply the appropriate fix**

| Bottleneck            | Possible solution                                       |
| --------------------- | ------------------------------------------------------- |
| CPU-heavy work        | Worker Threads or separate workers.                     |
| Slow database queries | Indexing and query optimization.                        |
| Repeated reads        | Redis caching.                                          |
| Memory leaks          | Heap snapshots and object-retention fixes.              |
| Event-loop blocking   | Remove synchronous work and chunk processing.           |
| Too many requests     | Rate limiting and horizontal scaling.                   |
| Slow external API     | Timeouts, circuit breakers and asynchronous processing. |

### **Practical debugging sequence**

1. **Measure** — Check CPU, memory, latency and error rates.
2. **Identify** — Find whether the bottleneck is Node.js, database, network or downstream service.
3. **Profile** — Use Inspector, Clinic.js and heap snapshots.
4. **Optimize** — Fix the actual bottleneck.
5. **Validate** — Repeat load testing and compare p95/p99 latency.

### **Interview-ready answer**

When debugging performance issues under heavy load, I first check production metrics such as CPU, memory, event-loop delay, API p95 and p99 latency, error rates and database connection usage.

I then profile the application using Node.js Inspector or Clinic.js to identify CPU-intensive functions and blocking synchronous operations. I also investigate memory leaks using heap snapshots and analyze slow database queries using execution plans.

Based on the bottleneck, I optimize queries, introduce caching, move CPU-intensive tasks to Worker Threads or background workers, and scale horizontally if required. Finally, I validate the improvement through load testing rather than relying only on local measurements.

