# **Senior Node.js Interview Preparation – Production Troubleshooting**

These 12 questions focus on diagnosing real production incidents in Node.js and Express applications. The key senior-level skill is not just knowing an API, but identifying the root cause, mitigating the incident safely, fixing it and proving that the fix works.

I'll use Express.js and banking application examples, with practical code and interview-ready answers.

## **1. How do you capture diagnostics safely without taking down the service?**

<details><summary>Show Answer</summary>


In production, diagnostics help us investigate CPU spikes, memory leaks, event-loop blocking and application crashes.

However, diagnostic operations can themselves consume CPU, memory and disk space. So we should capture them carefully.


</details>

### **Types of diagnostics**

| Diagnostic         | What it helps identify            |
| ------------------ | --------------------------------- |
| CPU profile        | CPU-intensive functions           |
| Heap snapshot      | Memory leaks and retained objects |
| Heap profile       | Memory allocation hotspots        |
| Event-loop metrics | Event-loop blocking               |
| Process report     | Runtime and process information   |
| Application logs   | Errors and request flow           |
| APM traces         | Slow database and external calls  |

### **A. Capture CPU profiles**

Start Node.js with CPU profiling enabled:

```bash
node --cpu-prof server.js
```

This generates a CPU profile that can be inspected using Chrome DevTools.

For an existing process, Node.js also supports diagnostic signals and the Inspector API. Use controlled access and avoid exposing the inspector publicly.

### **B. Capture heap snapshots**

Node.js provides the V8 heap snapshot API.

```javascript
const v8 = require("node:v8");

function captureHeapSnapshot() {
  const filename = v8.writeHeapSnapshot();

  console.log("Heap snapshot:", filename);
}
```

You can also use:

```bash
node --heapsnapshot-signal=SIGUSR2 server.js
```

Then, on supported operating systems:

```bash
kill -USR2 <PID>
```

This asks the process to write a heap snapshot.

Important

 Heap snapshots can temporarily require substantial additional memory and pause JavaScript execution. On a memory-constrained production instance, this can cause an outage. Prefer capturing on a controlled replica or staging environment with representative traffic when possible.

### **C. Monitor event-loop delay**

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
    p99: histogram.percentile(99) / 1e6,
    max: histogram.max / 1e6
  });

  histogram.reset();
}, 10000);
```

### **D. Capture process diagnostics**

Node.js can generate diagnostic reports:

```javascript
const process = require("node:process");

process.report.writeReport();
```

These reports can contain useful information about:

- JavaScript stack traces.
- Heap information.
- Native handles.
- Runtime environment.
- Loaded libraries.

Protect diagnostic files because they may contain sensitive information.

### **Safe production strategy**

1. Check existing metrics and logs first.
2. Identify the affected instance.
3. Capture lightweight metrics across instances.
4. Use a controlled replica for expensive diagnostics where possible.
5. Limit diagnostic frequency.
6. Store artifacts securely.
7. Redact sensitive information.
8. Avoid restarting the entire service unnecessarily.

### **Senior-level interview answer**

I start with low-overhead observability such as CPU, memory, event-loop delay and APM traces. If I need deeper analysis, I capture CPU profiles or heap snapshots on a controlled instance. I pay particular attention to heap snapshot memory overhead because it can temporarily increase memory consumption and pause the process. I also secure diagnostic artifacts because they may contain sensitive production information.

## **2. A route randomly returns "Cannot set headers after they are sent." What causes this and how do you fix it?**

<details><summary>Show Answer</summary>


This error occurs when an Express route attempts to send more than one HTTP response for the same request.

Once the response has been sent, its headers cannot be modified.


</details>

### **Common causes**

1. Missing `return` after sending a response.
2. Multiple asynchronous callbacks sending responses.
3. Sending a response in both `try` and `catch`.
4. Calling `next()` after sending a response.
5. Multiple Promise branches attempting to respond.
6. Error middleware attempting to send another response.

### **Example: Incorrect code**

```javascript
app.get("/user", async (req, res) => {
  const user = await findUser(req.query.id);

  if (!user) {
    res.status(404).json({
      message: "User not found"
    });
  }

  res.json(user);
});
```

What's wrong?

If the user doesn't exist, the code sends a 404 response but continues executing.

Then it attempts to send another response using `res.json(user)`.

### **Correct implementation**

```javascript
app.get("/user", async (req, res, next) => {
  try {
    const user = await findUser(req.query.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.json(user);

  } catch (error) {
    return next(error);
  }
});
```

### **Another common mistake: Calling next after responding**

Incorrect:

```javascript
app.get("/accounts", (req, res, next) => {
  res.json({
    message: "Success"
  });

  next();
});
```

The next middleware might attempt to send another response.

Correct:

```javascript
app.get("/accounts", (req, res) => {
  return res.json({
    message: "Success"
  });
});
```

### **Error-handling middleware**

```javascript
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);

  return res.status(500).json({
    message: "Internal server error"
  });
});
```

### **How would you debug this in production?**

I would:

- Inspect the stack trace to find both response paths.
- Check early-return conditions.
- Review Promise chains and callback execution.
- Check whether `next()` is called after a response.
- Add request correlation IDs to trace the request.
- Write tests for success, failure and not-found scenarios.

### **Senior-level interview answer**

This error generally means multiple execution paths are trying to respond to the same request. I look for missing returns, duplicate callbacks, asynchronous race conditions and incorrect `next()` calls. I ensure every branch has a single response path, use centralized error handling, and check `res.headersSent` in the error middleware before attempting another response.

## **3. How do you isolate work using separate processes, queues, or worker threads?**

<details><summary>Show Answer</summary>


Work isolation means moving expensive or failure-prone operations away from the main HTTP request-processing path.

The objective is to prevent one workload from affecting the responsiveness and availability of other workloads.

There are three common approaches.


</details>

### **A. Worker Threads**

Use Worker Threads for CPU-intensive JavaScript operations.

Example:

- PDF generation.
- Image processing.
- Large calculations.
- Data transformations.

[Node.js Worker Threads: Unlocking Server-Side Parallel Processing | by Artem Khrienov | Medium](https://images.openai.com/static-rsc-4/xyuHCuL1JOF3WttNajFUsd8ySKJjbdToJm6gBOfxkt0GO8eUzk8pe29sjheaxi25U1WhNj1bKHlM2vyVkFKkxB279i5RiCZm4TMKaONVXPcnJ0Wk5I8SXED-_LDA0ZDvVowq-PvjNC7Ujmex_SkrQc9yDm2c_jWmmRI-cZdZzfQ?purpose=inline)

[medium.com](https://medium.com/%40artemkhrenov/node-js-worker-threads-unlocking-server-side-parallel-processing-8713b6814bf4?utm_source=chatgpt.com)

```javascript
const {
  Worker
} = require("node:worker_threads");

function calculateReport(data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./worker.js", {
      workerData: data
    });

    worker.once("message", resolve);
    worker.once("error", reject);
  });
}
```

Use a bounded worker pool in production rather than creating a worker for every request.

### **B. Separate processes**

Use separate processes when stronger isolation is required.

For example:

```plaintext
Banking Application
       |     |
       | --- |
       |     |
       v                v
Account API       Report Process
       |                |
       v                v
Account DB        Report Storage
```

A crash in the report process does not necessarily bring down the account API.

You can manage separate processes using:

- `child_process`.
- Cluster.
- Containers.
- Separate services.

### **C. Message queues**

Use queues for long-running, asynchronous or durable background work.

Example: Customer requests a monthly account statement.

Instead of generating the statement inside the HTTP request:

```plaintext
Client
  |
  v
Express API
  |
  v
Message Queue
  |
  v
Report Worker
  |
  v
Object Storage
  |
  v
Notification
```

Example using BullMQ:

```javascript
const { Queue } = require("bullmq");

const reportQueue = new Queue("reports", {
  connection: {
    host: "localhost",
    port: 6379
  }
});

app.post("/reports", async (req, res, next) => {
  try {
    const job = await reportQueue.add("generate", {
      accountId: req.body.accountId
    });

    return res.status(202).json({
      jobId: job.id,
      status: "queued"
    });

  } catch (error) {
    next(error);
  }
});
```

A separate worker consumes the job.

```javascript
const { Worker } = require("bullmq");

const worker = new Worker(
  "reports",
  async (job) => {
    return generateReport(job.data.accountId);
  },
  {
    connection: {
      host: "localhost",
      port: 6379
    }
  }
);
```

Production implementation should also configure retries, job retention, concurrency, dead-letter handling and authorization for report downloads.

### **Comparison**

| Approach           | Best use case              | Isolation              |
| ------------------ | -------------------------- | ---------------------- |
| Worker Threads     | CPU-heavy JavaScript       | Thread-level           |
| Separate processes | Independent workloads      | Process-level          |
| Message queues     | Durable asynchronous tasks | Service/workflow-level |

### **Senior-level interview answer**

I choose Worker Threads for CPU-intensive operations, separate processes when I need stronger runtime isolation, and queues for durable background jobs. For a banking statement-generation workflow, I would accept the request, create a durable job and return HTTP 202 with a job ID. A separate worker generates the report and stores it securely. This prevents report generation from blocking account and payment APIs.

## **4. How do you redesign an endpoint using streaming and limits?**

<details><summary>Show Answer</summary>


Suppose a banking application provides an API to download millions of transaction records.

A naive implementation fetches every record, stores it in an array, converts the array to JSON and sends the complete response.

This creates several problems:

- High memory consumption.
- Long garbage collection pauses.
- Slow time to first byte.
- Possible out-of-memory crashes.
- Database overload.

I would redesign the endpoint using streaming, pagination and resource limits.


</details>

### **A. Problematic implementation**

```javascript
app.get("/transactions/export", async (req, res) => {
  const transactions = await Transaction.find({
    accountId: req.query.accountId
  });

  res.json(transactions);
});
```

This loads the entire result into memory.

### **B. Better architecture**

[Node Streams in 2025: Async Iterables that Scale | by Thinking Loop | Medium](https://images.openai.com/static-rsc-4/BTzgr7I3JLK5wWAdo4M4leS3kfH07a8puH5FgIoOKx6188X7dyvDd8JFg9jiAVJAmPl26bZsp0ZxpvgoO9Z2bUmpzBvYn5AoNqYLWYA_pq-Q9i9_4TSml1GqbwrehGo8M6qRBfr_bSNhhCmenVwniXWfkqa6JTm2LfKLuTx6xn8?purpose=inline)

[medium.com](https://medium.com/%40ThinkingLoop/node-streams-in-2025-async-iterables-that-scale-db58ebfda0a2?utm_source=chatgpt.com)

```plaintext
Database Cursor
      |
      v
Readable Stream
      |
      v
Transform Stream
      |
      v
HTTP Response
```

Example using MongoDB cursor and Node.js streams:

```javascript
const { Readable, Transform } = require("node:stream");
const { pipeline } = require("node:stream/promises");

app.get("/transactions/export", async (req, res, next) => {
  try {
    const accountId = req.user.accountId;

    const cursor = Transaction.find({ accountId })
      .select("date amount type reference")
      .sort({ date: 1, _id: 1 })
      .lean()
      .cursor({ batchSize: 500 });

    const source = Readable.from(cursor);

    const toCsv = new Transform({
      writableObjectMode: true,

      transform(transaction, encoding, callback) {
        const row = [
          transaction.date.toISOString(),
          transaction.amount,
          transaction.type,
          transaction.reference
        ].join(",") + "\n";

        callback(null, row);
      }
    });

    res.setHeader(
      "Content-Type",
      "text/csv; charset=utf-8"
    );

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="transactions.csv"'
    );

    await pipeline(source, toCsv, res);

  } catch (error) {
    if (!res.headersSent) {
      return next(error);
    }

    // The response may already be partially transmitted.
    // Do not attempt to send a second response.
    console.error("Export stream failed", error);
  }
});
```

This is an illustrative MongoDB/Mongoose approach. In production, verify cursor cleanup, CSV escaping, client disconnect behavior and database-driver compatibility.

### **C. Add request limits**

Streaming alone is not enough. We must control how much work a client can request.

For example:

```javascript
const exportSchema = {
  maxDateRangeDays: 90,
  maxConcurrentExports: 3
};
```

Apply controls such as:

- Maximum date range.
- Maximum records.
- Maximum concurrent exports per user.
- Request timeout.
- Database query timeout.
- Rate limits.
- Maximum response size where practical.

For large exports, consider returning HTTP 202 and generating the file asynchronously.

### **D. Pagination alternative**

For interactive transaction screens, cursor-based pagination is often better than exporting everything.

```javascript
const transactions = await Transaction.find({
  accountId,
  ...(lastId ? { _id: { $gt: lastId } } : {})
})
.sort({ _id: 1 })
.limit(100);
```

For a production cursor, use a deterministic indexed ordering and an appropriate composite cursor, such as `(date, _id)`, especially if records can share timestamps.

### **Senior-level interview answer**

I first identify whether the endpoint is interactive or intended for bulk export. For interactive results, I use cursor pagination and enforce page-size limits. For large exports, I use database cursors and Node.js streams with backpressure, or move the work to a background queue. I also enforce date-range, concurrency and timeout limits so that one customer cannot exhaust database or application resources.

## **5. How do you design circuit breakers, bulkheads and fallbacks?**

<details><summary>Show Answer</summary>


These are resilience patterns used to prevent failures in one service from spreading across an entire application.

Suppose our banking API depends on three services:

```plaintext
              Banking API
                  |     |
                  | --- | --- |
                  |     |     |
       v          v          v
   Accounts    Payments   Notifications
```

If the notification service becomes unavailable, we should not allow it to affect account balance or payment operations.


</details>

### **A. Circuit breaker**

A circuit breaker stops calls to a failing downstream service.

It has three states:

[Designing for Failure: Mastering Timeouts, Retries, and Circuit Breakers](https://images.openai.com/static-rsc-4/4JKxNG1nRJ3-6-VtME-4yTyXF5C0fDEdYXnLY40P8ZRsFri0NcqKxLvmz8akOruGivVYu6H9tT8mqSWA6xpPx0-FHNX0MnBwiYaF-bkfeoRA4W7gCmcdNEWBd7TVVY3VWg_2mOf1XvB1veb1Ov79-9odGrdWwb6njkO5ni0Hauc?purpose=inline)

[systemdr.systemdrd.com](https://systemdr.systemdrd.com/p/designing-for-failure-mastering-timeouts?utm_source=chatgpt.com)

| State     | Behavior                       |
| --------- | ------------------------------ |
| Closed    | Requests are allowed           |
| Open      | Calls fail fast                |
| Half-open | Limited test calls are allowed |

Example using the `opossum` package:

```bash
npm install opossum
```

```javascript
const CircuitBreaker = require("opossum");

async function callNotificationService(data) {
  const response = await fetch(
    "https://notification.example.com/send",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(2000)
    }
  );

  if (!response.ok) {
    throw new Error("Notification service failed");
  }

  return response.json();
}

const breaker = new CircuitBreaker(
  callNotificationService,
  {
    timeout: 2500,
    errorThresholdPercentage: 50,
    resetTimeout: 10000,
    volumeThreshold: 10
  }
);

breaker.fallback(() => ({
  status: "notification-deferred"
}));
```

These thresholds are illustrative. They should be tuned using actual traffic patterns and service latency.

### **B. Bulkhead pattern**

Bulkheads isolate resources so that one dependency cannot consume all available capacity.

For example:

```plaintext
Node.js Application
       |     |
       | --- |
       |     |
       v                   v
Payment Pool          Notification Pool
Concurrency: 20       Concurrency: 5
       |                   |
       v                   v
Payment Service       Notification Service
```

If notifications become slow, they cannot consume all the concurrency slots needed for payments.

You can implement bulkheads using:

- Separate worker pools.
- Separate queues.
- Per-dependency concurrency limits.
- Dedicated connection pools.
- Separate application instances.

Example of a simple concurrency limiter:

```javascript
class Semaphore {
  constructor(limit) {
    this.limit = limit;
    this.active = 0;
    this.waiters = [];
  }

  async acquire() {
    if (this.active < this.limit) {
      this.active++;
      return;
    }

    await new Promise(resolve => {
      this.waiters.push(resolve);
    });

    this.active++;
  }

  release() {
    this.active--;

    const next = this.waiters.shift();

    if (next) next();
  }
}
```

This is a simplified illustration. A production limiter also needs bounded waiting queues, acquisition timeouts, cancellation and careful release in `finally`.

### **C. Fallback**

A fallback provides an alternative behavior when a dependency is unavailable.

Examples:

| Dependency failure         | Possible fallback                                    |
| -------------------------- | ---------------------------------------------------- |
| Notification service       | Queue notification for later                         |
| Product recommendation API | Return no recommendations                            |
| Analytics service          | Skip analytics temporarily                           |
| Currency conversion API    | Use a validated cached rate if business rules permit |
| Payment provider           | Return pending/unknown status and reconcile          |

**Important:** A payment fallback must never falsely report success. If the payment provider times out, the transaction may still have succeeded. Return an appropriate pending or unknown state and reconcile using the provider's transaction status.

### **Circuit breaker vs bulkhead vs fallback**

| Pattern         | Purpose                         |
| --------------- | ------------------------------- |
| Circuit breaker | Stop calling unhealthy services |
| Bulkhead        | Isolate resources               |
| Fallback        | Provide alternative behavior    |

### **Senior-level interview answer**

I use circuit breakers to prevent repeated calls to failing dependencies, bulkheads to isolate concurrency and resource usage, and fallbacks to preserve non-critical functionality. For example, if notifications fail after a payment succeeds, I would persist the notification event and retry it asynchronously. I would never allow a notification failure to roll back a successfully completed payment.

## **6. How do you check event-loop delay, thread pool starvation or a stuck DB pool?**

<details><summary>Show Answer</summary>


These problems can all cause slow API responses, but their root causes are different.

A senior engineer should distinguish them instead of assuming every slow endpoint is caused by the event loop.


</details>

### **A. Event-loop delay**

The event loop may be blocked by CPU-intensive JavaScript.

Measure it using:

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
    p50Ms: histogram.percentile(50) / 1e6,
    p99Ms: histogram.percentile(99) / 1e6,
    maxMs: histogram.max / 1e6
  });

  histogram.reset();
}, 5000);
```

Symptoms:

- Multiple unrelated endpoints become slow.
- Timers and callbacks execute late.
- CPU profiles show expensive JavaScript functions.
- Event-loop delay increases.

### **B. Thread pool starvation**

Node.js uses libuv's thread pool for certain operations, including:

- Many filesystem operations.
- Some cryptographic operations.
- Compression operations.
- DNS `lookup()`.

The default thread pool size is typically four and can be configured through `UV_THREADPOOL_SIZE` before Node initializes the pool.

Example:

```bash
UV_THREADPOOL_SIZE=8 node server.js
```

However, increasing the pool size is not automatically the solution. It can increase CPU and memory contention.

**How do I identify starvation?**

- Compare latency of thread-pool-backed operations.
- Check whether filesystem or crypto operations are queued.
- Profile the process.
- Measure task completion latency.
- Compare with network I/O and event-loop metrics.

Node.js does not expose one universal built-in metric that directly reports libuv thread-pool queue depth. Instrument the relevant operations or use appropriate tracing/profiling.

### **C. Database connection pool exhaustion**

Suppose the application has a database pool with ten connections.

All ten connections are busy executing slow queries.

New requests must wait for an available connection.

Symptoms:

- Database connection acquisition time increases.
- Queries may be slow or blocked.
- Pool active connections reach the configured maximum.
- Waiting requests accumulate.
- Event-loop delay may remain normal.

Example with a generic pool metric:

```javascript
setInterval(() => {
  console.log({
    totalConnections: pool.totalCount,
    idleConnections: pool.idleCount,
    waitingRequests: pool.waitingCount
  });
}, 5000);
```

The exact metric names depend on the database driver.

### **How to distinguish the three**

| Observation                                           | Likely problem                   |
| ----------------------------------------------------- | -------------------------------- |
| Event-loop delay high                                 | Main-thread blocking             |
| CPU-intensive JavaScript profile                      | Event-loop blocking              |
| Filesystem/crypto operations slow, event loop healthy | Possible thread-pool contention  |
| DB acquisition wait high                              | Database pool exhaustion         |
| DB query duration high                                | Slow database queries            |
| Network request duration high                         | Downstream network/service issue |

### **Practical diagnostic sequence**

1. Check API p95 and p99 latency.
2. Check event-loop delay and utilization.
3. Check CPU profile.
4. Check database pool usage and acquisition time.
5. Check DB query latency.
6. Check filesystem, crypto and DNS operation timings.
7. Compare with external dependency latency.

### **Senior-level interview answer**

I separate these bottlenecks using independent measurements. I monitor event-loop delay and utilization for main-thread blocking, measure thread-pool-backed operations such as filesystem and crypto calls, and inspect database connection acquisition time, active connections and query latency. I correlate these metrics with request traces to identify where time is actually being spent before changing pool sizes or scaling infrastructure.

## **7. How do you confirm a memory leak vs cache growth vs GC pressure?**

<details><summary>Show Answer</summary>


These three conditions can all result in high memory usage, but their causes and solutions are different.


</details>

### **A. Memory leak**

A memory leak occurs when objects that are no longer needed remain reachable and cannot be garbage-collected.

Example:

```javascript
const cache = [];

app.get("/data", (req, res) => {
  const data = new Array(100000).fill({
    transaction: "banking"
  });

  cache.push(data);

  res.send("Stored");
});
```

The global array continuously retains data.

### **B. Cache growth**

Cache growth is not necessarily a memory leak.

For example:

```javascript
const cache = new Map();

function getCustomer(id, customer) {
  if (!cache.has(id)) {
    cache.set(id, customer);
  }

  return cache.get(id);
}
```

If the application stores every customer indefinitely, memory grows because the cache has no eviction policy.

This may be an intentional caching design with poor capacity management rather than an accidental leak.

Solutions include:

- TTL expiration.
- LRU eviction.
- Maximum cache size.
- Cache invalidation.
- External caching using Redis.

### **C. Garbage collection pressure**

Garbage collection pressure occurs when the application frequently allocates and releases objects.

Example:

```javascript
app.get("/report", (req, res) => {
  for (let i = 0; i < 10000; i++) {
    const data = new Array(10000).fill(i);
    JSON.stringify(data);
  }

  res.send("Completed");
});
```

This may create substantial temporary allocation pressure, even if objects eventually become eligible for garbage collection.

### **How do you distinguish them?**

| Observation      | Memory leak                    | Cache growth             | GC pressure                 |
| ---------------- | ------------------------------ | ------------------------ | --------------------------- |
| Heap usage       | Keeps increasing               | Grows with cache entries | May fluctuate               |
| Retained objects | Unexpected retained references | Cache-owned entries      | Often temporary allocations |
| After GC         | Baseline keeps rising          | Cache remains retained   | Often falls substantially   |
| Main solution    | Fix references                 | Bound and expire cache   | Reduce allocations          |

### **Diagnostic process**

**Step 1: Monitor heap and RSS**

```javascript
const memory = process.memoryUsage();

console.log({
  heapUsed: memory.heapUsed,
  heapTotal: memory.heapTotal,
  rss: memory.rss,
  external: memory.external
});
```

**Step 2: Compare heap snapshots**

Capture snapshots at different times under similar traffic and compare retained objects.

**Step 3: Inspect retaining paths**

Look for references from:

- Global variables.
- Maps and arrays.
- Event listeners.
- Timers.
- Closures.
- Long-lived request contexts.

**Step 4: Inspect garbage collection**

Use supported Node.js GC tracing or performance instrumentation to understand collection frequency and duration.

For controlled testing, Node can expose the GC API using:

```bash
node --expose-gc server.js
```

Then:

```javascript
global.gc();
```

Do not force garbage collection as a routine production fix. It can introduce pauses and distort normal behavior.

### **Important senior-level point**

A rising RSS value alone does not prove a JavaScript memory leak. RSS includes native and external memory, and V8 may retain allocated heap space for reuse.

### **Senior-level interview answer**

I compare memory usage before and after garbage collection under comparable workloads. If the post-GC heap baseline keeps increasing, I investigate retained references using heap snapshots. If memory growth is associated with cache entries, I review TTL and eviction policies. If heap usage fluctuates with frequent GC activity, I investigate allocation hotspots and reduce unnecessary temporary objects.

## **8. How do you identify infinite loops, regex backtracking, JSON.stringify hotspots or tight polling?**

<details><summary>Show Answer</summary>


All four can cause performance degradation, especially because they can execute synchronously on the Node.js main thread.


</details>

### **A. Infinite loops**

Example:

```javascript
app.get("/loop", (req, res) => {
  while (true) {
    // Never terminates
  }
});
```

This blocks the event loop.

Other requests handled by the same process may stop responding.

**How to identify:**

- CPU utilization becomes very high.
- Event-loop delay increases.
- CPU profile shows the same function consuming time.
- Requests stop completing.

**Fix:** Correct the loop termination condition, enforce iteration limits and move expensive computation to a worker.

### **B. Catastrophic regular-expression backtracking**

Some regular expressions can take exponentially longer to process certain input strings.

Example of a risky pattern:

```javascript
const regex = /^(a+)+$/;

regex.test("aaaaaaaaaaaaaaaaaaaaaaaaaaaa!");
```

The regex engine may explore many possible combinations before determining that the string does not match.

This is called Regular Expression Denial of Service (ReDoS).

**How to prevent it:**

- Avoid nested ambiguous quantifiers.
- Limit input length.
- Use simpler regular expressions.
- Use safe parsing libraries where appropriate.
- Review untrusted regex patterns.
- Test worst-case input, not only normal input.

### **C. JSON.stringify hotspots**

Consider:

```javascript
app.get("/export", async (req, res) => {
  const records = await getMillionsOfRecords();

  const json = JSON.stringify(records);

  res.send(json);
});
```

This creates a large serialized string in memory and performs synchronous CPU work.

It can:

- Block the event loop.
- Increase memory usage.
- Cause large garbage collection pauses.

**Fix:**

- Use pagination.
- Stream output.
- Avoid returning unnecessary fields.
- Move heavy transformations to a worker.
- Use a background export job.

### **D. Tight polling**

Problematic:

```javascript
while (true) {
  const status = checkStatus();

  if (status.completed) {
    break;
  }
}
```

This continuously consumes CPU.

Better:

```javascript
async function waitForCompletion() {
  while (true) {
    const status = await checkStatus();

    if (status.completed) {
      return status;
    }

    await new Promise(resolve => {
      setTimeout(resolve, 1000);
    });
  }
}
```

For real production workflows, prefer event-driven notifications, message queues or bounded polling with cancellation and a maximum deadline.

### **How do you diagnose all four?**

| Problem            | Diagnostic clue                                     | Solution                         |
| ------------------ | --------------------------------------------------- | -------------------------------- |
| Infinite loop      | CPU near 100%, profile stuck in function            | Fix loop                         |
| Regex backtracking | Certain inputs cause extreme latency                | Rewrite regex and limit input    |
| JSON stringify     | CPU profile shows serialization                     | Stream, paginate or offload      |
| Tight polling      | Repeated checks and unnecessary CPU/network traffic | Event-driven approach or backoff |

### **Senior-level interview answer**

I use CPU profiling and event-loop delay monitoring to identify synchronous hotspots. I inspect stack traces and profiles for infinite loops and expensive serialization. For regex issues, I test worst-case inputs and check for ReDoS patterns. For polling, I look for repeated unnecessary work and replace it with event-driven processing, bounded intervals or exponential backoff.

## **9. Users report inconsistent results due to caching. How do you set correct cache headers and invalidation?**

<details><summary>Show Answer</summary>


Caching improves performance by avoiding repeated database queries and network requests.

However, incorrect caching can return stale or even another user's data.

For a banking application, customer-specific account information must be handled very carefully.


</details>

### **A. Understand cache layers**

[Caching Strategies: How We Broke Checkout By Caching Everything | Medium](https://images.openai.com/static-rsc-4/1dhfhV9SpkrJc02FpUqzhqK2xNM4pabXrYOHU9d2IX8xfUGBzaaHeI5msySr61D_bJlBAbVREgt161uSphUZjf8Pyco24fCXbG1W6lLzVdvb8OtGCJeKkE_R7zX5QGpxhLhOlReOBORZs9_2ZvE5BMlpwBOnxz_XZ6AeuUfsmZo?purpose=inline)

[medium.com](https://medium.com/%40anas-issath/we-cached-everything-and-made-it-worse-87c7522abcfc?utm_source=chatgpt.com)

Common caching layers:

1. Browser cache.
2. CDN cache.
3. Reverse proxy cache.
4. Application memory cache.
5. Redis or distributed cache.
6. Database cache.

### **B. HTTP cache headers**

For publicly cacheable static content:

```javascript
app.get("/public/products", (req, res) => {
  res.setHeader(
    "Cache-Control",
    "public, max-age=300"
  );

  res.json({
    products: []
  });
});
```

This allows shared caches to store the response for up to five minutes, subject to HTTP caching rules.

For sensitive account data:

```javascript
app.get("/accounts/:id", authenticate, async (req, res) => {
  res.setHeader(
    "Cache-Control",
    "private, no-store"
  );

  const account = await getAuthorizedAccount(
    req.user.id,
    req.params.id
  );

  res.json(account);
});
```

`no-store` instructs caches not to store the response.

### **Important Cache-Control directives**

| Directive         | Meaning                                            |
| ----------------- | -------------------------------------------------- |
| `public`          | Shared caches may store the response               |
| `private`         | Response is intended for a private cache           |
| `no-cache`        | May be stored but must be revalidated before reuse |
| `no-store`        | Do not store the response                          |
| `max-age=300`     | Freshness lifetime of 300 seconds                  |
| `s-maxage=300`    | Freshness lifetime for shared caches               |
| `must-revalidate` | Revalidation is required when stale                |

### **C. ETag and conditional requests**

ETags help identify whether a resource has changed.

```javascript
app.set("etag", "strong");
```

Express can generate ETags for supported responses and handle conditional requests such as `If-None-Match`.

For an unchanged cacheable resource, the server may return:

```http
HTTP/1.1 304 Not Modified
```

This allows the client to reuse its cached representation.

### **D. Application cache invalidation**

Suppose we cache customer account information in Redis.

```javascript
const key = `account:${accountId}`;
```

After an account update, invalidate or refresh the cache.

```javascript
async function updateAccount(accountId, updates) {
  await Account.updateOne(
    { _id: accountId },
    { $set: updates }
  );

  await redis.del(`account:${accountId}`);
}
```

This is a basic cache-aside invalidation example.

### **E. Prevent stale and cross-user data**

For user-specific data:

- Include the correct user or tenant identifier in cache keys.
- Never use a shared key such as `account:details` for all customers.
- Ensure authorization happens before returning cached data.
- Avoid publicly caching authenticated responses.
- Use appropriate invalidation after updates.

### **F. Cache invalidation strategies**

| Strategy                  | How it works                                 |
| ------------------------- | -------------------------------------------- |
| TTL                       | Automatically expires after a period         |
| Explicit invalidation     | Delete after updates                         |
| Write-through             | Update cache when writing data               |
| Cache-aside               | Read cache, then database on miss            |
| Versioned keys            | New data uses a new key version              |
| Event-driven invalidation | Publish changes to invalidate related caches |

### **Senior-level interview answer**

I first identify which cache layer is responsible: browser, CDN, reverse proxy, application memory or Redis. I configure HTTP cache headers according to the sensitivity and freshness requirements of the resource. For sensitive banking data, I generally use `private, no-store`. For application caching, I use tenant-aware keys, TTLs and explicit invalidation after successful updates. I also test concurrent updates and ensure stale or cross-user data cannot be returned.

## **10. An endpoint is slow under load. How do you separate DB latency vs CPU blocking vs network issues?**

<details><summary>Show Answer</summary>


This is a very common production troubleshooting scenario.

Suppose `/transactions` normally responds in 200 ms but takes 5 seconds under heavy traffic.

I would break the request into measurable stages rather than immediately assuming the database is slow.


</details>

### **A. Understand the request lifecycle**

[System Design Series Part 10: Monitoring & Observability - Wasil Zafar](https://images.openai.com/static-rsc-4/Mermx16W1wLZuJRFgewqDV7oguFzQ3sihuxSbqFiFAjWm3CbN_V3PW2v8GAWMXN0_baBcG2-pau-v1AIA3Xnj1_7Hdbt8m2QahaMeM31S8yW3G19tWllUyjR6qCOLGFfKwj7Nc5V6sSVD_huXHzNX_gszHlyu9zsQx2YUM0aK_8?purpose=inline)

[wasilzafar.com](https://www.wasilzafar.com/pages/series/system-design/system-design-monitoring-observability.html?utm_source=chatgpt.com)

```plaintext
Client Request
     |
     v
Load Balancer
     |
     v
Node.js API
     |
     |---- Authentication
     |
     |---- Business Logic
     |
     |---- Database Query
     |
     |---- External API
     |
     v
Response
```

### **B. Measure each stage**

Use `performance.now()` to measure individual operations.

```javascript
const {
  performance
} = require("node:perf_hooks");

app.get("/transactions", async (req, res, next) => {
  const requestStart = performance.now();

  try {
    const dbStart = performance.now();

    const transactions = await Transaction.find({
      accountId: req.user.accountId
    }).limit(100);

    const dbDuration =
      performance.now() - dbStart;

    const transformStart = performance.now();

    const result = transactions.map(item => ({
      id: item.id,
      amount: item.amount,
      date: item.date
    }));

    const transformDuration =
      performance.now() - transformStart;

    const totalDuration =
      performance.now() - requestStart;

    console.log({
      dbDuration,
      transformDuration,
      totalDuration
    });

    return res.json(result);

  } catch (error) {
    next(error);
  }
});
```

For production, use tracing spans and structured metrics rather than logging every measurement synchronously.

### **C. Identify the bottleneck**

| Metric                              | Possible problem                |
| ----------------------------------- | ------------------------------- |
| High database query duration        | Slow query or database overload |
| High DB connection acquisition time | Connection pool exhaustion      |
| High event-loop delay               | CPU blocking                    |
| High CPU usage                      | Expensive JavaScript processing |
| High external API latency           | Downstream service or network   |
| High DNS lookup time                | DNS resolution issue            |
| High socket/connect time            | Network connection issue        |
| High response transfer time         | Large payload or slow client    |

### **D. Use distributed tracing**

OpenTelemetry can trace a request across multiple services.

For example:

```plaintext
GET /transactions       5000 ms
    |
    |-- Authentication     20 ms
    |
    |-- Database Query    4000 ms
    |
    |-- Transformation    800 ms
    |
    |-- Response          180 ms
```

This example suggests the database query is the biggest bottleneck.

If the database query takes 100 ms but JavaScript transformation takes 4 seconds, the investigation should focus on application CPU rather than the database.

### **E. What would you do after identifying the issue?**

| Bottleneck            | Remediation                                   |
| --------------------- | --------------------------------------------- |
| Slow database query   | Indexing, query optimization                  |
| DB pool exhaustion    | Pool tuning, reduce connection holding time   |
| CPU blocking          | Worker Threads, optimize algorithms           |
| Large response        | Pagination, compression, streaming            |
| Slow external service | Timeouts, circuit breaker, caching where safe |
| Network issues        | Inspect DNS, connection reuse, network path   |

### **Senior-level interview answer**

I break down request latency using distributed tracing and timing instrumentation. I measure database acquisition time, query execution time, external API latency, application processing time and response transfer time. I correlate these with event-loop delay, CPU usage and connection-pool metrics. Once the bottleneck is identified, I optimize that specific layer rather than blindly scaling the Node.js application.

## **11. Your API is getting abused. What's your layered approach?**

<details><summary>Show Answer</summary>


API abuse includes excessive requests, brute-force login attempts, automated scraping, credential stuffing, malicious payloads and denial-of-service attempts.

I use multiple security layers because application-level rate limiting alone cannot stop every type of attack.


</details>

### **Layered API protection**

[API abuse protection: rate limits и quotas](https://images.openai.com/static-rsc-4/wI1cqOj3j2qlbUeAvtLTyv6yyJCJwZTRHYzGMx7mz-7hzZLKkDiQuI8dXLMnGFQdOGghFzT_3jHSCOM69u8dsfFgo31GWNL6rvaMG95CrawjQ_LGaVp-j-DLswgHQ78NJvAzJ1yvGl_y3RsWNb3fBlvt4TrwN0t2TW9aWDRtUek?purpose=inline)

[kingservers.com](https://kingservers.com/blog/api-abuse-protection-rate-limits-i-quotas/?utm_source=chatgpt.com)

### **Layer 1: CDN and WAF**

Use services such as:

- AWS WAF.
- Cloudflare WAF.
- Azure Web Application Firewall.

Protect against:

- Common malicious traffic.
- Known attack patterns.
- Automated bot traffic.
- Some forms of volumetric and application-layer attacks.

### **Layer 2: API Gateway**

Apply:

- Rate limiting.
- Request quotas.
- Authentication enforcement where appropriate.
- IP-based rules.
- Request size restrictions.

### **Layer 3: Express rate limiting**

Install:

```bash
npm install express-rate-limit
```

Example:

```javascript
const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

app.use("/api", apiLimiter);
```

For multiple Node.js instances, use a shared store such as Redis. An in-memory limiter on each instance does not enforce a reliable global limit.

### **Layer 4: Login protection**

Login endpoints need stricter controls.

For example:

```javascript
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    message: "Too many login attempts"
  }
});

app.use("/api/login", loginLimiter);
```

For a real banking system, use multiple signals rather than IP alone:

- Account identifier.
- IP address.
- Device signals.
- Login failure patterns.
- Geographic or behavioral anomalies.

Avoid permanently locking accounts based only on attacker-controlled login attempts, since that can create an account-lockout denial of service.

### **Layer 5: Input validation**

Validate:

- Request body.
- Query parameters.
- Path parameters.
- File uploads.
- Content types.
- Payload sizes.

Reject invalid or oversized requests early.

### **Layer 6: Authentication and authorization**

- Verify token signatures.
- Validate token issuer and audience where applicable.
- Check permissions.
- Enforce resource ownership.
- Apply least-privilege access.

### **Layer 7: Database protection**

- Parameterized queries.
- Query timeouts.
- Connection limits.
- Pagination.
- Proper indexes.
- Restricted database permissions.

### **Layer 8: Monitoring and response**

Monitor:

- Requests per IP and account.
- Authentication failures.
- HTTP 429 responses.
- Unusual traffic spikes.
- High database query rates.
- Suspicious user-agent patterns.
- Error rates.

### **Senior-level interview answer**

I use defense in depth. At the edge, I use CDN and WAF protection. At the API gateway, I enforce quotas and request limits. Inside Express, I apply distributed rate limiting, input validation, authentication and resource-level authorization. For banking endpoints, I also use account-aware abuse detection, transaction limits and anomaly monitoring. Finally, I monitor suspicious patterns and have an incident-response process for blocking abusive traffic.

## **12. You added an auth middleware, but some routes are bypassing it. How do you diagnose middleware order?**

<details><summary>Show Answer</summary>


Express executes middleware in the order in which it is registered.

If authentication middleware is registered after a route, that route may execute without authentication.

This is a common Express production security mistake.


</details>

### **A. Incorrect middleware order**

```javascript
const express = require("express");

const app = express();

app.get("/accounts", (req, res) => {
  res.json({
    message: "Account information"
  });
});

// Registered too late.
app.use(authenticate);
```

The `/accounts` route is registered before the authentication middleware.

Therefore, the authentication middleware does not protect that route.

### **B. Correct middleware order**

```javascript
const app = express();

app.use(express.json());

// Authentication middleware.
app.use("/api", authenticate);

// Protected routes.
app.use("/api/accounts", accountRoutes);
app.use("/api/payments", paymentRoutes);
```

Now authentication runs before those routes.

### **C. Route-level authentication**

Sometimes public and protected routes exist in the same application.

For example:

```javascript
app.get("/api/public/products", getProducts);

app.post(
  "/api/payments",
  authenticate,
  authorize("customer"),
  createPayment
);
```

This is useful when the application has different access requirements for different routes.

### **D. Feature-based routing**

A production application can use centralized route registration.

**app.js**

```javascript
const express = require("express");

const app = express();

const authRoutes = require("./routes/auth.routes");
const accountRoutes = require("./routes/account.routes");
const paymentRoutes = require("./routes/payment.routes");

app.use(express.json());

// Public routes.
app.use("/api/auth", authRoutes);

// Protected routes.
app.use("/api/accounts", authenticate, accountRoutes);
app.use("/api/payments", authenticate, paymentRoutes);

module.exports = app;
```

**routes/payment.routes.js**

```javascript
const express = require("express");

const router = express.Router();

router.post(
  "/",
  authorize("customer"),
  createPayment
);

router.get(
  "/:paymentId",
  authorize("customer", "admin"),
  getPayment
);

module.exports = router;
```

### **E. How do you debug middleware order?**

I would:

1. Check the order of `app.use()` and route registrations.
2. Check whether routers are mounted before authentication.
3. Inspect route-level middleware.
4. Check whether `next()` is called incorrectly.
5. Check whether a middleware sends a response before authentication.
6. Verify that all protected routes are covered.
7. Write integration tests for unauthenticated access.

### **F. Add an integration test**

Using Jest and Supertest:

```javascript
const request = require("supertest");
const app = require("../app");

describe("Account API authentication", () => {
  it("should reject unauthenticated requests", async () => {
    const response = await request(app)
      .get("/api/accounts");

    expect(response.status).toBe(401);
  });
});
```

Also test authenticated users and users without the required resource permissions.

### **Important senior-level security point**

Authentication middleware alone is not sufficient.

Suppose a customer has a valid token and requests:

```plaintext
GET /api/accounts/ACCOUNT-999
```

The user might be authenticated but still not own that account.

The application must check resource-level authorization.

### **Senior-level interview answer**

Express middleware executes in registration order. I first inspect route mounting and middleware placement to identify routes registered before authentication. I then centralize authentication at protected router boundaries and apply authorization at the resource or action level. Finally, I add integration tests to verify that every protected endpoint returns 401 for unauthenticated requests and 403 for authenticated users without the required permissions.

