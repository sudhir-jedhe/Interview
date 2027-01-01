# Solution 3: Pessimistic locking

### **Solution 3: Pessimistic locking**

For more complex transactions:

```sql
BEGIN;

SELECT *
FROM orders
WHERE id = $1
FOR UPDATE;

-- Validate current state.
-- Apply the permitted transition.

COMMIT;
```

The second transaction waits for the first transaction's lock to be released.

### **Which approach should you choose?**

| Approach                       | Best suited for                              |
| ------------------------------ | -------------------------------------------- |
| Conditional update             | Simple state transitions                     |
| Optimistic locking             | Low-conflict concurrent updates              |
| Pessimistic locking            | Complex transactions requiring serialization |
| Queue partitioning by order ID | Preserving per-order processing order        |

**Important:** SQS Standard queues can deliver duplicate messages and do not guarantee strict ordering. FIFO queues offer message-group ordering, but database-level correctness is still important.

**Interview answer:** I would enforce concurrency control in the database using atomic conditional updates, optimistic locking or row-level locks. I would also use message idempotency so duplicate delivery does not create duplicate business effects.

## **5. Node.js API has low CPU utilization but very high latency. What would you investigate?**

**Key concept: High latency does not necessarily mean high CPU usage.**

Low CPU with high latency often indicates that requests are waiting for something.

### **Investigation checklist**

| Possible bottleneck | What to investigate                         |
| ------------------- | ------------------------------------------- |
| Database            | Slow queries, locks, connection pool waits  |
| External API        | Response times, timeouts, connection delays |
| Connection pool     | Waiting requests and exhausted connections  |
| Event loop          | Event-loop delay and blocked callbacks      |
| Network             | DNS, TLS, packet loss, connection reuse     |
| Thread pool         | Saturated libuv thread pool                 |
| Application locks   | Mutexes, distributed locks, contention      |
| Queue               | Time spent waiting before processing        |

### **Step 1: Break down request latency**

Instrument request timing:

```typescript
const start = performance.now();

const user = await userService.getUser(userId);

const dbDuration = performance.now() - start;

console.log({
  operation: "getUser",
  dbDuration,
});
```

In production, use structured metrics and tracing instead of relying on console logs.

Measure:

- Request duration: p50, p95, p99.
- Database query duration.
- External API duration.
- Connection acquisition wait.
- Event-loop delay.
- Time spent waiting in queues.

### **Step 2: Check event-loop delay**

```typescript
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({
  resolution: 20,
});

histogram.enable();

setInterval(() => {
  console.log({
    eventLoopDelayMs: histogram.mean / 1e6,
  });

  histogram.reset();
}, 5000);
```

A high delay indicates that callbacks are not being executed promptly.

### **Step 3: Investigate database waits**

For example:

- Requests wait for an available connection.
- Queries are blocked by locks.
- Missing indexes cause slow scans.
- Transactions remain open too long.

### **Step 4: Investigate downstream dependencies**

Use distributed tracing to identify which dependency consumes the most time.

**Example:**

```plaintext
API request                 3000 ms
  Authentication              20 ms
  Database connection wait  1800 ms
  Database query             100 ms
  External API               900 ms
  Serialization              180 ms
```

The CPU may remain low because the application spends most of its time waiting.

**Interview answer:** I would investigate waiting time rather than assume CPU is the bottleneck. I would break down p95/p99 latency using tracing, then inspect database pool waits, query performance, downstream APIs, event-loop delay and network behavior.

## **6. Database connection pool is exhausted. How do you identify the root cause?**

**Key concept: Connections are resources that must be acquired and released efficiently.**

A connection pool may be exhausted because:

- Too many concurrent requests.
- Connections are not released.
- Slow queries hold connections too long.
- Long-running transactions.
- Pool size is too small for the workload.
- Too many application instances each have their own pool.

### **Step 1: Inspect pool metrics**

Monitor:

- Maximum pool size.
- Active connections.
- Idle connections.
- Waiting requests.
- Connection acquisition time.
- Connection timeout count.

### **Step 2: Check for leaked connections**

Incorrect pattern:

```typescript
const client = await pool.connect();

const result = await client.query("SELECT * FROM users");

// Missing client.release()
```

Correct pattern:

```typescript
const client = await pool.connect();

try {
  const result = await client.query("SELECT * FROM users");

  return result.rows;
} finally {
  client.release();
}
```

When using a transaction, release the connection even if the transaction fails.

### **Step 3: Check long-running queries**

For PostgreSQL, investigate active queries:

```sql
SELECT
  pid,
  state,
  wait_event_type,
  wait_event,
  query_start,
  query
FROM pg_stat_activity
WHERE state <> 'idle';
```

Look for:

- Queries running for too long.
- Transactions idle in transaction.
- Lock waits.
- Repeated expensive queries.

### **Step 4: Calculate total connection demand**

Suppose:

- 5 application instances.
- Pool maximum = 20 per instance.

Then:

\\[ 5 \times 20 = 100 \\]

Your application can request up to 100 database connections, not 20.

Include other services, migrations and background workers when calculating the database's total connection budget.

### **Step 5: Fix the root cause**

- Release connections reliably.
- Optimize slow queries.
- Reduce unnecessary concurrency.
- Set transaction timeouts.
- Use connection pooling infrastructure such as PgBouncer when appropriate.
- Increase pool size only if the database can support it.

**Interview answer:** I would inspect active, idle and waiting connections, then identify connection leaks, slow queries, long transactions and excessive application concurrency. Increasing pool size without investigating can simply overload the database.

## **7. Application memory increases after every deployment. How do you prove whether it is a memory leak?**

**Key concept: Distinguish normal memory growth from retained memory.**

A memory increase after deployment does not automatically prove a leak.

Possible explanations:

- More traffic.
- Larger caches.
- Increased workload.
- V8 heap growth.
- Native memory allocation.
- Unreleased references.
- Actual memory leak.

### **Step 1: Monitor different memory measurements**

```typescript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rssMB: Math.round(memory.rss / 1024 / 1024),
    heapUsedMB: Math.round(memory.heapUsed / 1024 / 1024),
    heapTotalMB: Math.round(memory.heapTotal / 1024 / 1024),
    externalMB: Math.round(memory.external / 1024 / 1024),
  });
}, 10000);
```

Understand the measurements:

| Metric       | Meaning                                         |
| ------------ | ----------------------------------------------- |
| RSS          | Total resident process memory                   |
| heapUsed     | JavaScript heap currently used                  |
| heapTotal    | Allocated V8 heap                               |
| external     | Memory associated with native objects           |
| arrayBuffers | Memory used by ArrayBuffers and related buffers |

### **Step 2: Compare memory under controlled conditions**

Use the same workload before and after deployment.

Observe:

1. Start application and record baseline.
2. Run a representative workload.
3. Allow garbage collection to occur naturally.
4. Record memory after traffic subsides.
5. Repeat the same workload several times.

A concerning pattern is that post-workload memory keeps increasing rather than stabilizing.

### **Step 3: Take heap snapshots**

Use Node.js inspector or Chrome DevTools to capture snapshots.

Compare snapshots and investigate:

- Growing arrays and Maps.
- Retained closures.
- Event listeners.
- Unreleased timers.
- Cached request objects.
- Objects retaining large buffers.

For example:

```typescript
const cache = new Map();

function storeRequest(request: object) {
  cache.set(Date.now(), request);
}
```

If entries are never removed, the Map can grow indefinitely.

### **Step 4: Check non-heap memory too**

A JavaScript heap snapshot does not explain every memory problem.

Investigate native allocations, Buffer usage, external libraries and ArrayBuffers when RSS or external memory grows independently of heap usage.

**Important:** Do not force garbage collection in a live production process just to collect diagnostic data. Use a controlled staging or diagnostic environment where possible.

**Interview answer:** I would reproduce the workload, compare post-GC memory trends, inspect heap snapshots and identify retained object references. A leak is demonstrated by memory that continues growing under comparable workload instead of stabilizing.

## **8. Queue backlog increases even after adding consumers. What could be the bottleneck?**

**Key concept: Increasing consumer count does not guarantee increasing throughput.**

A queue system has multiple stages:

```plaintext
Producer
   |
   v
Message Queue
   |
   v
Consumer Workers
   |
   v
Database / External APIs
   |
   v
Completed
```

If the database or an external API is the bottleneck, adding consumers can make the situation worse.

### **Common bottlenecks**

| Bottleneck           | Symptoms                            |
| -------------------- | ----------------------------------- |
| Database             | Slow queries, pool exhaustion       |
| External API         | High response times, rate limits    |
| CPU                  | High CPU utilization                |
| Message visibility   | Messages repeatedly become visible  |
| Lock contention      | Consumers wait for the same records |
| Consumer concurrency | Worker capacity is limited          |
| Network              | Slow connections or throughput      |
| Message size         | Serialization and transfer overhead |

### **Step 1: Measure queue metrics**

For SQS, inspect:

- `ApproximateNumberOfMessagesVisible`
- `ApproximateNumberOfMessagesNotVisible`
- `ApproximateAgeOfOldestMessage`
- `NumberOfMessagesReceived`
- `NumberOfMessagesDeleted`

For RabbitMQ, inspect ready messages, unacknowledged messages, consumer utilization and delivery rates.

### **Step 2: Calculate actual throughput**

Suppose:

- 10 consumers.
- Each consumer completes 2 messages per second.

Theoretical throughput:

\\[ 10 \times 2 = 20 \text{ messages/second} \\]

But if each consumer waits 2 seconds for a database connection, actual throughput may be much lower.

### **Step 3: Investigate downstream limits**

Example:

```plaintext
10 consumers
    |
    v
Database pool: 5 connections
    |
    v
Only 5 concurrent database operations
```

Adding another 20 consumers may only increase waiting and contention.

### **Step 4: Apply the appropriate fix**

- Optimize slow database queries.
- Increase downstream capacity where safe.
- Use bounded concurrency.
- Batch operations where appropriate.
- Apply rate limiting for external APIs.
- Increase partitions or message groups when ordering constraints permit.
- Scale consumers based on queue age and processing throughput.

**Senior-level consideration:** If messages for the same order must be processed sequentially, simply increasing parallelism can introduce business consistency problems.

**Interview answer:** I would measure throughput at every stage, especially consumer processing time and downstream dependency capacity. I would scale the actual bottleneck rather than blindly adding consumers.

## **9. Service receives SIGTERM while processing a long-running job. How do you avoid losing the job?**

**Key concept: Graceful shutdown plus durable message processing.**

When a service receives SIGTERM, the container orchestrator is usually asking it to shut down gracefully.

The service should stop accepting new work and allow current work to finish within the available shutdown window.

### **Shutdown lifecycle**

1. **Receive SIGTERM**

   Start the shutdown process.

2. **Mark service unready**

   Stop receiving new HTTP traffic.

3. **Stop accepting new jobs**

   Pause or stop queue consumption.

4. **Drain active jobs**

   Allow current jobs to complete within the grace period.

5. **Close resources**

   Close database connections and broker connections.

6. **Exit**

   Terminate cleanly.

### **Example Node.js implementation**

```typescript
let shuttingDown = false;

process.on("SIGTERM", async () => {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log("Graceful shutdown started");

  try {
    // Stop accepting new HTTP requests.
    server.close();

    // Stop receiving new queue messages.
    await consumer.stop();

    // Wait for currently running jobs.
    await consumer.drain();

    // Close database and broker connections.
    await db.end();
    await consumer.close();

    process.exit(0);
  } catch (error) {
    console.error("Shutdown failed", error);
    process.exit(1);
  }
});
```

This is illustrative. A production implementation needs a shutdown deadline, idempotent cleanup, and careful coordination between HTTP draining and worker draining.

### **What if the job cannot finish before the deadline?**

Do not acknowledge the message.

For SQS:

- Stop receiving new messages.
- Let the unfinished message's visibility timeout expire, or explicitly make it visible again when safe.
- Another consumer can process it.

For RabbitMQ:

- Do not acknowledge unfinished work.
- Close the consumer channel or connection so unacknowledged messages can be redelivered.

### **Important production safeguards**

- Set orchestrator termination grace period appropriately.
- Use idempotent job processing.
- Checkpoint long-running jobs when useful.
- Do not acknowledge before durable completion.
- Handle shutdown signals only once.
- Ensure the shutdown process does not wait forever.

**Interview answer:** I would stop accepting new work, drain active requests and jobs, and close resources gracefully. If a job cannot finish before the shutdown deadline, I would leave it unacknowledged so the broker can redeliver it. Idempotency prevents duplicate business effects.

## **10. External payment provider is unavailable for 15 minutes. How do you keep the rest of the application operational?**

**Key concept: Bulkheads, circuit breakers, timeouts and graceful degradation.**

A payment provider outage should not bring down the entire application.

### **Recommended architecture**

**Application API**

Healthy

**Profile service**

Continues serving requests.

Healthy

**Reporting service**

Continues serving requests.

Circuit open

**Payment integration**

Stops sending requests to the unavailable provider.

Payment requests remain pending for controlled reconciliation or retry.

### **Step 1: Set strict timeouts**

Do not allow payment requests to wait indefinitely.

```typescript
const controller = new AbortController();

const timeout = setTimeout(() => controller.abort(), 3000);

try {
  const response = await fetch(paymentProviderUrl, {
    method: "POST",
    signal: controller.signal,
  });

  return response;
} finally {
  clearTimeout(timeout);
}
```

A timeout is not proof that a payment failed. Preserve the unknown-outcome handling described in question 2.

### **Step 2: Implement a circuit breaker**

Three important states:

Closed

Requests are allowed.

Open

Requests fail fast.

Half-open

Limited test requests.

Example behavior:

1. Provider starts returning repeated failures.
2. Circuit opens.
3. New requests stop calling the provider.
4. After a cooldown period, allow limited test requests.
5. If successful, close the circuit.
6. If unsuccessful, open it again.

### **Step 3: Isolate payment resources**

Use separate:

- Connection pools.
- Concurrency limits.
- Request timeouts.
- Worker queues.
- Retry policies.

This prevents payment-provider delays from consuming resources required by unrelated services.

### **Step 4: Handle payment requests safely**

When the provider is unavailable:

- Persist the payment intent.
- Return a truthful `PENDING` or `PROCESSING` state when appropriate.
- Use the same idempotency key for safe retries.
- Process provider webhooks when available.
- Reconcile unresolved transactions.
- Never tell the customer payment succeeded without confirmation.

A payment should not be blindly retried with a new key after a timeout.

### **Step 5: Add bounded retries**

Use exponential backoff with jitter:

\\[ delay = \min(maxDelay,\ baseDelay \times 2^{attempt}) + jitter \\]

Retry only appropriate transient failures. Respect provider rate limits and `Retry-After` where available.

Avoid retrying at every layer because retries can multiply and overwhelm a recovering provider.

### **Step 6: Monitor recovery**

Track:

- Payment success/failure rate.
- Unknown payment outcomes.
- Provider latency.
- Circuit breaker state.
- Retry volume.
- Pending payment age.
- Reconciliation failures.

**Interview answer:** I would isolate the payment integration using a circuit breaker, strict timeouts, bulkheads and bounded retries. Other application services would continue operating. Payment requests would remain in a truthful pending or unknown state until the provider's final result could be established.

## **Final revision: What the interviewer is testing**

| #   | Scenario                   | Core concept                                |
| --- | -------------------------- | ------------------------------------------- |
| 1   | SQS partial failures       | Partial batch acknowledgement               |
| 2   | Payment timeout            | Idempotency and reconciliation              |
| 3   | DLQ spike                  | Incident containment and controlled replay  |
| 4   | Concurrent consumers       | Database locking and optimistic concurrency |
| 5   | Low CPU, high latency      | Latency profiling and dependency tracing    |
| 6   | Connection pool exhaustion | Pool management and query diagnostics       |
| 7   | Memory growth              | Heap snapshots and retained references      |
| 8   | Queue backlog              | Throughput and downstream bottlenecks       |
| 9   | SIGTERM during job         | Graceful shutdown and message redelivery    |
| 10  | Payment provider outage    | Circuit breaker and bulkhead isolation      |

## **Five important senior-level principles**

1. **At-least-once delivery:** Assume messages can be delivered more than once. Make processing idempotent.
2. **Database consistency:** Enforce important business rules at the database level, not only in application code.
3. **Unknown outcomes:** A timeout does not prove an operation failed, particularly for payments.
4. **Bounded resources:** Limit concurrency, retries, connections and queue processing.
5. **Observability:** Use metrics, structured logs and distributed traces to find the actual bottleneck.

## **Additional interview challenge**

Try designing this system end to end:

**Order and Payment Processing System**

React application

Node.js API + PostgreSQL

Transactional Outbox

SQS / RabbitMQ

Payment Worker

Notification Worker

DLQ + Reconciliation Worker

CloudWatch + OpenTelemetry

**Your challenge:** Design how this system handles duplicate messages, concurrent order updates, payment timeouts, provider outages, worker crashes, DLQ replay and graceful shutdown.

This single project can demonstrate most of the senior backend concepts covered in these 10 scenarios.
