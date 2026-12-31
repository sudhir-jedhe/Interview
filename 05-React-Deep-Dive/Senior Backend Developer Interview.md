Senior Backend Developer Interview Preparation
These 18 questions cover the transition from writing backend APIs to designing and operating reliable distributed systems in production.

For a senior-level interview, don't stop at definitions. Explain:

1. What problem are you solving?
2. How does the system work internally?
3. What happens when something fails?
4. How do you prevent data loss and duplicate operations?
5. How do you monitor and troubleshoot it?
6. What trade-offs did you make?
   I'll use a Node.js + TypeScript + AWS architecture for the examples, with RabbitMQ and SQS where their behavior differs.
7. Prevent duplicate message processing in RabbitMQ / AWS SQS
   Question: How do you prevent duplicate message processing?

First understand that most message queues provide at-least-once delivery under common configurations. This means a message can be delivered more than once.

A consumer must therefore be designed to tolerate duplicates.
Solution: Idempotent consumer
An idempotent operation produces the same intended result when the same operation is processed repeatedly.

Example:
Message ID: payment-101

First delivery:
Process payment
Save transaction
Record message ID

Second delivery:
Check message ID
Already processed
Skip duplicate operation

A database table can track processed messages:
CREATE TABLE processed_messages (
message_id VARCHAR(255) PRIMARY KEY,
processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Consumer example:
async function processMessage(message: PaymentMessage) {
await db.transaction(async tx => {
const existing = await tx.processedMessages.findUnique({
where: { messageId: message.id }
});

    if (existing) {
      return;
    }

    await tx.payments.update({
      where: { id: message.paymentId },
      data: { status: "COMPLETED" }
    });

    await tx.processedMessages.create({
      data: { messageId: message.id }
    });

});
}

The unique constraint is essential. A simple check followed by an insert can race when two consumers process the same message concurrently.

A stronger implementation uses an atomic insert or database uniqueness constraint and handles a uniqueness conflict as a duplicate.

Interview point: Don't rely only on the queue to prevent duplicate processing. Enforce idempotency at the consumer and database/business-operation level. 2. What if a consumer processes a message successfully but crashes before acknowledging it?
This is one of the most important distributed-systems questions.

Consider:
Queue
|
v
Consumer receives message
|
v
Database transaction commits
|
v
Consumer crashes
|
X
Acknowledgement never happens
|
v
Queue redelivers message

The message may be processed again.

This is the classic gap between committing business work and acknowledging the message.
RabbitMQ
With manual acknowledgements, an unacknowledged message is normally requeued when its consumer/channel/connection disappears, subject to queue and delivery configuration.
AWS SQS
With SQS, a received message becomes temporarily invisible during its visibility timeout.

If it isn't deleted before the visibility timeout expires, it becomes available for redelivery.
Correct solution
Use:

- Idempotency keys.
- Database transactions.
- Unique constraints.
- Atomic business updates.
- Acknowledgement only after successful processing.
  async function handleMessage(message: Message) {
  try {
  await processMessageIdempotently(message);

      // RabbitMQ example:
      channel.ack(message);

  } catch (error) {
  // Do not acknowledge successful processing prematurely.
  handleProcessingFailure(message, error);
  }
  }

For SQS, the equivalent success action is deleting the message after processing.

Important: Exactly-once business effects are generally achieved through idempotency and transactional design, not by assuming the message broker delivers exactly once. 3. How do you design an idempotent consumer for distributed systems?
An idempotent consumer ensures that repeated delivery of the same business operation doesn't create repeated side effects.

Consider an order-processing system:
Order Created
|
v
RabbitMQ / SQS
|
v
Order Consumer
|
v
Check Idempotency
|
+---- Already processed? ---- Yes → Skip
|
No
|
v
Database Transaction
|
+---- Update order
|
+---- Record message ID
|
v
Commit
|
v
Acknowledge message

Recommended database design
CREATE TABLE message_deduplication (
consumer_name VARCHAR(100),
message_id VARCHAR(255),
processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
PRIMARY KEY (consumer_name, message_id)
);

Use the consumer name as part of the key because different consumers may legitimately process the same event.
TypeScript implementation
async function processOrderEvent(event: OrderEvent) {
await db.transaction(async tx => {
const inserted = await tx.messageDeduplication.createMany({
data: [{
consumerName: "order-consumer",
messageId: event.id
}],
skipDuplicates: true
});

    if (inserted.count === 0) {
      return; // Already processed
    }

    await tx.orders.update({
      where: { id: event.orderId },
      data: { status: "CONFIRMED" }
    });

});
}

The deduplication record and business update must commit in the same transaction.

Otherwise:

- Record first, crash before business update → message is incorrectly considered processed.
- Business update first, crash before record → repeated business operation.
  What about external APIs?
  A database transaction cannot atomically commit a database update and an external payment-provider operation.

Use the external provider's idempotency-key mechanism when available. For more complex workflows, use an outbox/inbox pattern and explicit reconciliation.

Interview takeaway: Idempotency requires stable operation identifiers, atomic persistence, uniqueness constraints and safe handling of external side effects. 4. How do you handle retries, exponential backoff, failed messages and DLQs?
Retries are useful for temporary failures, but unlimited retries can make an outage worse.
Retry strategy
Use exponential backoff:
\[
delay = \min(cap,\ base \times 2^{attempt})
\]

Add jitter to avoid many consumers retrying simultaneously.

For example:
Attempt Approximate delay
1 1 second
2 2 seconds
3 4 seconds
4 8 seconds
5 16 seconds
Message-processing flow
Message received

Process message

Processing successful?

Yes
Acknowledge / Delete

Message completed

No
Retry policy

Temporary failure?

Maximum attempts reached

Dead Letter Queue (DLQ)

Investigate, correct and replay safely

RabbitMQ vs SQS
Feature RabbitMQ AWS SQS
Failure handling Reject/nack, requeue or dead-letter routing Visibility timeout and message redelivery
DLQ Dead-letter exchange and queue Redrive policy and DLQ
Retry delay TTL/DLX or delayed-message approach Visibility timeout or separate retry queues
Acknowledgement Manual ack DeleteMessage
Delivery count Broker delivery metadata ApproximateReceiveCount
Avoid immediately requeueing a permanently failing RabbitMQ message. It can create a hot retry loop.

For SQS, configure a redrive policy with a suitable maxReceiveCount.
Node.js retry example
async function retryOperation<T>(
operation: () => Promise<T>,
maxRetries = 3
): Promise<T> {
for (let attempt = 0; ; attempt++) {
try {
return await operation();
} catch (error) {
if (attempt >= maxRetries) {
throw error;
}

      const baseDelay = 1000 * 2 ** attempt;
      const jitter = Math.random() * 500;

      await new Promise(resolve =>
        setTimeout(resolve, baseDelay + jitter)
      );
    }

}
}

This is a basic example. Production retry logic should classify errors, enforce an overall deadline and avoid retrying non-idempotent operations blindly.

Interview takeaway: Retry temporary failures with bounded exponential backoff, route exhausted or poison messages to a DLQ, and make replay safe. 5. How do you monitor the health and state of a production application in AWS?
Monitoring requires three complementary signals:

- Metrics: What is happening?
- Logs: What happened?
- Traces: Where did the request spend its time?
  AWS monitoring architecture
  Node.js application

API, workers, database clients

CloudWatch + OpenTelemetry

Logs, metrics, traces

Metrics

Logs

Traces

CloudWatch Dashboards + Alarms

SNS / Incident notification

On-call response and investigation

Monitor:
Layer What to monitor
API Request count, error rate, latency
Node.js CPU, memory, event-loop lag
Database Connections, query latency, errors
SQS/RabbitMQ Queue depth, age, unacknowledged messages
Infrastructure CPU, disk, network, instance health
External APIs Availability, latency, timeout rate
AWS services commonly used:

- CloudWatch Metrics and Logs.
- CloudWatch Alarms and Dashboards.
- AWS X-Ray or OpenTelemetry-compatible tracing.
- SNS for notifications.
- CloudWatch Synthetics for availability checks.
- AWS Health Dashboard for AWS service events.
  Don't only monitor whether the process is running. Monitor whether users can successfully complete important operations.

1. Which logs, metrics and alerts would you configure in CloudWatch for a production Node.js application?
   A. Structured logs
   Use JSON logs rather than unstructured console messages.
   logger.info({
   event: "order_created",
   orderId: "ORD-101",
   requestId: "req-123",
   durationMs: 120,
   status: "success"
   });

For errors:
logger.error({
event: "order_creation_failed",
requestId: "req-123",
errorCode: "DATABASE_TIMEOUT",
message: error.message
});

Do not log passwords, authorization headers, access tokens or sensitive customer data.
B. Metrics
I would configure:
Metric Why
Request count Traffic trends
4xx / 5xx count API failure detection
p50 / p95 / p99 latency Performance
CPU utilization Processing pressure
Memory usage Memory leaks
Event-loop lag Node.js blocking
DB connection pool usage Database bottlenecks
Queue message age Processing delays
DLQ message count Failed processing
C. Alerts
Examples:

- 5xx error rate exceeds the agreed threshold.
- p95 latency exceeds the service-level objective.
- Memory continuously increases.
- CPU remains unusually high.
- Queue age increases beyond acceptable processing delay.
- DLQ receives unexpected messages.
- Database connection pool is exhausted.
  Use multiple evaluation periods and appropriate traffic thresholds to avoid noisy alerts.

Senior point: An alert should have an owner, severity, actionable runbook and a clear reason for waking someone up. 7. How would you investigate a sudden increase in API latency or error rate in production?
This question tests your incident investigation and debugging approach.

Imagine:
Normal p95 latency: 150 ms
Current p95 latency: 3,000 ms

Normal error rate: 0.5%
Current error rate: 15%

Step-by-step investigation
Step 1: Confirm the incident

Check:

- When did the problem start?
- Which endpoints are affected?
- Is it affecting all users or a specific region?
- Is latency increasing alongside errors?
  Step 2: Check recent changes

Investigate:

- Recent deployments.
- Configuration changes.
- Database migrations.
- Infrastructure scaling.
- New third-party integrations.
  Step 3: Check application metrics
  High API latency
  |
  v
  Check CPU and memory
  |
  +---- High CPU?
  | |
  | v
  | Event-loop blocking?
  |
  +---- High memory?
  | |
  | v
  | Memory leak / GC?
  |
  +---- Normal resources?
  |
  v
  Investigate DB and APIs

Step 4: Investigate dependencies

For example:
Dependency What to inspect
PostgreSQL Slow queries, locks, connection pool
Redis Latency, connection failures
SQS Queue age, processing throughput
Payment API Timeouts, error rate
DNS/network Resolution and connection latency
Step 5: Use distributed tracing

A trace can show where the request spends time:
GET /api/orders 3,000 ms
|
├── Authentication 20 ms
|
├── Database query 2,700 ms
|
├── Redis 50 ms
|
└── Response 230 ms

Now you know the database is the main bottleneck.

Step 6: Mitigate and verify

Possible actions:

- Roll back a problematic deployment.
- Scale application capacity if CPU-bound.
- Fix a slow query or exhausted connection pool.
- Temporarily disable a failing nonessential dependency.
- Apply rate limiting to protect overloaded systems.
  After mitigation, verify latency, error rates and business transaction success.

Interview takeaway: First mitigate user impact, then identify the root cause, verify recovery and document preventive actions. 8. Explain the Node.js Event Loop and its different phases
Node.js uses an event-driven architecture.

JavaScript generally executes on one main thread per Node.js isolate, while asynchronous I/O can be handled by the operating system or libuv.

The event loop allows Node.js to process other work while asynchronous operations are waiting.
Event loop phases
blog.suprabhat.site

The main phases are:
Phase Responsibility
Timers Execute eligible setTimeout and setInterval callbacks
Pending callbacks Certain deferred system callbacks
Idle / Prepare Internal libuv operations
Poll Retrieve and execute I/O callbacks
Check Execute setImmediate callbacks
Close callbacks Execute certain close-event callbacks
Example
console.log("Start");

setTimeout(() => {
console.log("Timeout");
}, 0);

setImmediate(() => {
console.log("Immediate");
});

Promise.resolve().then(() => {
console.log("Promise");
});

process.nextTick(() => {
console.log("Next Tick");
});

console.log("End");

The guaranteed initial ordering is:
Start
End
Next Tick
Promise

The relative ordering of Timeout and Immediate in this top-level example is not guaranteed across all circumstances.
Important concepts

1. Call stack

Executes synchronous JavaScript.

1. Microtasks

Promise callbacks and other microtask work are processed at appropriate points between event-loop operations.

1. process.nextTick()

Node-specific queue that runs before the event loop proceeds to its next phase, with important starvation implications if recursively scheduled.

1. libuv thread pool

Used for certain operations such as filesystem operations, DNS lookup through getaddrinfo, and some cryptographic tasks.

Not all asynchronous networking operations use this thread pool.

Interview takeaway: Node.js is not simply single-threaded in every sense. JavaScript execution is generally single-threaded per isolate, but I/O and certain operations use OS facilities and worker threads. 9. What happens when a CPU-intensive operation blocks the Node.js event loop?
Consider this API:
app.get("/report", (req, res) => {
const result = calculateLargeReport();

res.json(result);
});

Suppose calculateLargeReport() takes 10 seconds of synchronous CPU time.

During those 10 seconds, the event loop cannot process other JavaScript callbacks on that thread.

Even unrelated requests can be delayed.
Request A → CPU-heavy calculation → 10 seconds
Request B → Waiting
Request C → Waiting
Request D → Waiting

Consequences:

- Increased API latency.
- Request timeouts.
- Poor throughput.
- Delayed health checks and timers.
- Event-loop lag.
  How to detect it
  Monitor:
- Event-loop delay.
- Event-loop utilization.
- CPU utilization.
- Request latency.
  Node.js provides monitorEventLoopDelay:
  import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({
resolution: 20
});

histogram.enable();

setInterval(() => {
const p99Ms = histogram.percentile(99) / 1e6;

console.log({
eventLoopDelayP99Ms: p99Ms
});

histogram.reset();
}, 10_000);

Solution
Move expensive computation off the main request-processing thread.

Possible choices include:

- Worker Threads.
- Separate worker processes.
- Background queues.
- External compute services.

1. How would you handle CPU-heavy tasks without affecting API performance?
   Suppose your application generates large financial reports.

Don't execute the entire computation synchronously inside an HTTP handler.
Option A: Worker Threads
Use worker threads for CPU-intensive JavaScript computation.

Main thread:
import { Worker } from "node:worker_threads";

function generateReport(input: ReportInput) {
return new Promise((resolve, reject) => {
const worker = new Worker(
new URL("./reportWorker.js", import.meta.url),
{ workerData: input }
);

    worker.once("message", resolve);
    worker.once("error", reject);

    worker.once("exit", code => {
      if (code !== 0) {
        reject(new Error(`Worker exited: ${code}`));
      }
    });

});
}

Worker:
import { parentPort, workerData } from "node:worker_threads";

const result = calculateReport(workerData);

parentPort?.postMessage(result);

In production, use a bounded worker pool rather than creating unlimited workers per request.
Option B: Background queue
For tasks that don't need to finish before the HTTP response:
Client
|
v
POST /generate-report
|
v
API validates request
|
v
Publish job to SQS
|
v
Return HTTP 202
|
v
Worker consumes job
|
v
Generate report
|
v
Store result in S3
|
v
Notify user

The API returns:
{
"jobId": "JOB-101",
"status": "PROCESSING"
}

The client can poll a status endpoint or receive a notification.
Which approach should you choose?
Workload Recommended option
CPU-intensive calculation Worker Threads
Independent application process Child Process
Multiple Node.js application instances Cluster or process manager
Durable asynchronous business task SQS / RabbitMQ worker
Large distributed computation External compute service
Important: Worker Threads reduce main-thread blocking but don't create unlimited CPU capacity. You still need resource limits and admission control. 11. When would you use Worker Threads, Child Processes, Cluster, or background workers/queues?
This is a common architecture comparison.
Worker Threads

Separate JavaScript threads inside one process.

Use for CPU-intensive computation, image processing and calculations.

Child Processes

Independent operating-system processes.

Use for running external commands, isolated processes and separate programs.

Cluster

Multiple Node.js processes sharing a server port.

Use for utilizing multiple CPU cores for incoming HTTP traffic.

Background workers / queues

Independently deployed consumers process queued jobs.

Use for durable, asynchronous work, retries, workload isolation and independent scaling.

Comparison
Capability Worker Thread Child Process Cluster Queue Worker
Separate JS thread Yes Yes Yes Usually separate process
Separate OS process No Yes Yes Usually
CPU-heavy work Excellent Good Not its main purpose Good
Durable job storage No No No Yes, with durable broker configuration
Independent scaling Limited to process Yes Yes Yes
Communication Messages/shared memory IPC IPC Broker
A common production architecture is:
Load Balancer
|
┌────────────┼────────────┐
v v v
API 1 API 2 API 3
| | |
└────────────┼────────────┘
|
SQS
|
┌─────────┼─────────┐
v v v
Worker 1 Worker 2 Worker 3

API instances and queue consumers can scale independently. 12. How do you implement production-level error handling in Node.js?
A production application needs consistent error handling at multiple layers.
Define structured application errors
class AppError extends Error {
constructor(
public statusCode: number,
public code: string,
message: string,
public isOperational = true
) {
super(message);
this.name = "AppError";
}
}

Example:
throw new AppError(
404,
"USER_NOT_FOUND",
"User not found"
);

Centralized Express error middleware
import type { Request, Response, NextFunction } from "express";

function errorHandler(
error: Error,
req: Request,
res: Response,
next: NextFunction
) {
if (res.headersSent) {
return next(error);
}

const statusCode =
error instanceof AppError ? error.statusCode : 500;

const code =
error instanceof AppError
? error.code
: "INTERNAL_SERVER_ERROR";

logger.error({
requestId: req.id,
error: error.message,
stack: error.stack,
statusCode
});

res.status(statusCode).json({
success: false,
error: {
code,
message:
statusCode === 500
? "Something went wrong"
: error.message
}
});
}

Register the middleware after routes:
app.use(errorHandler);

Important production rules

1. Handle expected operational failures explicitly.
2. Don't expose internal stack traces to clients.
3. Use structured error codes.
4. Log the original error with a request ID.
5. Validate external input.
6. Handle rejected promises.
7. Treat unrecoverable process errors as a reason to shut down safely.
   For example, an uncaughtException should not be treated as an ordinary recoverable request error. Log it, initiate controlled shutdown and let an external supervisor restart the process.

For unhandled rejections, avoid simply swallowing them. Establish a clear process-level failure policy. 13. How do you handle failures when an external/downstream API becomes slow or unavailable?
Imagine your order API depends on a payment provider.
Client
|
v
Order API
|
v
Payment Provider
|
X
Provider becomes slow

If the application waits indefinitely, requests and connections accumulate.
Recommended protections

1. Timeout

Set a maximum time for the downstream request.
const response = await fetch(paymentUrl, {
method: "POST",
signal: AbortSignal.timeout(3000)
});

1. Circuit breaker

Stop sending requests temporarily when a dependency is consistently failing.

1. Bounded retries

Retry only appropriate transient errors, within a deadline.

1. Bulkhead isolation

Prevent one failing dependency from consuming all application resources.

1. Fallback

Use an alternative response only when it preserves business correctness.

For example, a product catalog might show cached data. A payment system must not claim that a payment succeeded merely because the provider is unavailable.
Circuit breaker states
Closed
Requests allowed

Open
Requests blocked

Half-open
Test requests allowed

Closed → failures exceed threshold → Open → wait recovery interval → Half-open → successful probes → Closed.

Interview takeaway: Protect your application from dependency failures instead of allowing those failures to propagate through every request. 14. How would you use timeouts, retries, exponential backoff and circuit breakers together?
These mechanisms solve different problems and should work together.
Mechanism Purpose
Timeout Stop waiting too long
Retry Recover from temporary failure
Exponential backoff Avoid retry storms
Circuit breaker Stop calling unhealthy dependency
Bulkhead Limit resource consumption
Example combined flow
Incoming Request
|
v
Circuit Breaker
|
+---- OPEN → Fail fast / controlled fallback
|
v
Acquire concurrency slot
|
v
Call downstream API with timeout
|
+---- Success → Return response
|
+---- Failure
|
v
Is retry safe?
|
Yes / No
|
v
Bounded retry
with backoff
|
v
Circuit metrics updated

Important design rule: deadlines
Suppose the incoming request has a 5-second deadline.

You cannot allow:
Attempt 1 = 5 seconds
Retry 1 = 5 seconds
Retry 2 = 5 seconds

The total request would take far too long.

Instead, share one overall deadline between attempts.

For example:
Total budget: 5 seconds

Attempt 1: 1.5 seconds
Backoff: 0.3 seconds
Attempt 2: 1.5 seconds
Remaining: 1.7 seconds

In practice, each attempt must be bounded by the remaining deadline.

Also:

- Don't retry non-idempotent operations without protection.
- Respect Retry-After where appropriate.
- Don't retry permanent validation errors.
- Avoid retrying at every layer simultaneously.
  Senior point: If the API client, service and queue consumer all retry independently, a single failure can multiply into a retry storm.

1. How do you detect and troubleshoot memory leaks in a production Node.js application?
   A memory leak happens when objects that are no longer needed remain reachable and cannot be reclaimed by garbage collection.
   Common causes
   // 1. Unbounded global array
   const requests: unknown[] = [];

app.use((req, res, next) => {
requests.push(req);
next();
});

// 2. Event listener accumulation
function registerListener() {
eventEmitter.on("update", handleUpdate);
}

// 3. Unmanaged interval
setInterval(() => {
performOperation();
}, 1000);

Other common causes:

- Closures retaining large objects.
- Unbounded caches.
- Unreleased sockets.
- Long-lived references to request objects.
- Event listeners not removed.
  How to investigate
  Monitor:
- Heap used.
- Heap total.
- RSS.
- External memory.
- Garbage collection behavior.
- Request volume and uptime.
  Basic metrics:
  import process from "node:process";

setInterval(() => {
const memory = process.memoryUsage();

console.log({
rssMB: Math.round(memory.rss / 1024 / 1024),
heapUsedMB: Math.round(memory.heapUsed / 1024 / 1024),
heapTotalMB: Math.round(memory.heapTotal / 1024 / 1024),
externalMB: Math.round(memory.external / 1024 / 1024)
});
}, 10_000);

Heap snapshot investigation

1. Establish a baseline.
2. Generate representative traffic.
3. Take a heap snapshot.
4. Repeat the workload.
5. Take another snapshot.
6. Compare retained objects.
7. Identify unexpected retaining paths.
   Use Node.js inspector and Chrome DevTools for heap analysis.
   developer.chrome.com

Important: Rising RSS alone does not prove a JavaScript heap leak. Native allocations, buffers, fragmentation and runtime behavior can also affect RSS.

Avoid taking expensive heap snapshots casually in a heavily loaded production process; use a controlled diagnostic process. 16. How do you handle backpressure when incoming work is faster than your application can process it?
Backpressure occurs when work arrives faster than the system can process it.

Example:
Incoming messages: 10,000 / second
Processing capacity: 2,000 / second

Backlog increases by 8,000 / second

Eventually, memory, latency and queue age can become unacceptable.
Solutions

1. Limit concurrency

Don't process unlimited messages simultaneously.

1. Bound the queue

Apply queue limits or admission control.

1. Scale consumers

Add worker instances if the downstream system can handle the increased load.

1. Apply rate limiting

Protect databases and downstream APIs.

1. Use load shedding

Reject or defer low-priority work when capacity is exhausted.

1. Monitor queue age

Queue depth alone isn't enough. The oldest message's age often gives a better indication of user impact.
Node.js stream backpressure
Node streams have a built-in backpressure mechanism.
import { once } from "node:events";

async function writeItems(
writable: NodeJS.WritableStream,
items: string[]
) {
for (const item of items) {
if (!writable.write(item)) {
await once(writable, "drain");
}
}
}

When write() returns false, the producer waits for the drain event rather than continuously adding data to the writable buffer.
Queue consumer backpressure
For SQS, control the number of messages received and the number of concurrent handlers.

For RabbitMQ, use consumer prefetch to limit outstanding unacknowledged deliveries.

Interview takeaway: Backpressure is about controlling the rate at which work enters the system, not merely making processing faster. 17. How would you implement graceful shutdown without losing active requests or queue messages?
Imagine deploying a new Node.js version while requests are still processing.

A dangerous shutdown:
SIGTERM
|
v
Process exits immediately
|
v
Active requests interrupted
|
v
Messages potentially redelivered

A graceful shutdown gives the application time to finish active work.
Shutdown sequence
Receive SIGTERM
|
v
Mark instance as not ready
|
v
Stop accepting new requests
|
v
Stop accepting new queue messages
|
v
Finish in-flight requests and jobs
|
v
Close DB and broker connections
|
v
Exit process

Express example
let shuttingDown = false;

const server = app.listen(3000);

app.get("/health/ready", (req, res) => {
if (shuttingDown) {
return res.sendStatus(503);
}

res.sendStatus(200);
});

async function shutdown() {
if (shuttingDown) return;

shuttingDown = true;

logger.info("Graceful shutdown started");

// Stop accepting new HTTP connections.
server.close(async error => {
try {
// Stop queue consumers.
await consumer.stop();

      // Close dependencies.
      await db.end();
      await redis.quit();

      if (error) throw error;

      process.exitCode = 0;
    } catch (err) {
      logger.error({ err }, "Shutdown failed");
      process.exitCode = 1;
    }

});
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

This is a simplified example. The exact shutdown order depends on the server, queue library and deployment environment.
Important production considerations

- Stop readiness before draining.
- Stop receiving new queue work.
- Finish or safely abandon in-flight messages.
- Acknowledge only completed work.
- Close database and broker connections.
- Set a shutdown deadline.
- Force termination only after the deadline.
- Make message processing idempotent because interrupted work can be redelivered.
  For SQS, don't delete an unfinished message. For RabbitMQ, don't acknowledge unfinished work.

If using a container orchestrator, configure its termination grace period to be longer than your intended drain window. 18. How would you design a scalable, fault-tolerant and observable Node.js service for production?
This is the architecture-design question that connects all 17 previous questions.

Imagine designing an e-commerce backend with:

- User authentication.
- Orders.
- Payments.
- Notifications.
- Report generation.
- High request volume.
  Proposed architecture
  Web / Mobile Clients

CloudFront / AWS WAF / Load Balancer

Edge protection and traffic distribution

Node.js API Instances

Authentication, validation, rate limiting

Business Services

Users, orders, payments

Redis Cache

Caching and coordination

Database

Transactional persistence

Outbox / Message Broker

SQS or RabbitMQ

Email Worker

Payment Worker

Report Worker

CloudWatch + OpenTelemetry

Logs, metrics, traces and alerts

Architecture decisions
Concern Design choice
API scalability Stateless Node.js instances
Traffic distribution Load balancer
Authentication JWT/session strategy with backend authorization
Database Relational DB for transactional data
Caching Redis where appropriate
Async processing SQS / RabbitMQ
Duplicate protection Idempotency and database constraints
CPU-heavy processing Worker Threads or separate workers
External API reliability Timeout, retry, circuit breaker
Monitoring CloudWatch and distributed tracing
Deployment Containers / ECS / EKS or managed compute
Secrets AWS Secrets Manager or Parameter Store
Infrastructure security IAM least privilege, private networking, encryption
Important design patterns

1. Transactional Outbox

When an order is created, save the order and an outgoing event record in the same database transaction.

A separate publisher delivers the event to the broker.

This avoids the dual-write problem where the database commits but publishing the event fails.

1. Idempotent Consumers

Consumers use stable event IDs and atomic deduplication.

1. Circuit Breakers

Protect API instances from unhealthy external dependencies.

1. Rate Limiting

Protect the service and its dependencies from excessive traffic.

1. Horizontal Scaling

Add API and worker instances independently.

1. Observability

Use correlation IDs to follow one operation across API, database and message processing.

1. Graceful Shutdown

Drain requests and queue messages before termination.
What makes this architecture fault-tolerant?
Not the number of services or servers.

It is the combination of:

- Failure isolation.
- Redundant infrastructure.
- Safe retries.
- Idempotency.
- Durable messaging.
- Data consistency.
- Resource limits.
- Monitoring and recovery procedures.
  Final senior interview revision sheet
  These are the concepts I would prioritize before a senior backend interview.
  Priority Topics What you must be able to explain
  Critical Idempotency Duplicate messages, crash after commit, exactly-once effects
  Critical Message queues Acknowledgements, visibility timeout, DLQ, retries
  Critical Reliability Timeout, circuit breaker, backoff, bulkhead
  High Node.js internals Event loop, worker threads, CPU blocking
  High Performance Backpressure, memory leaks, concurrency
  High AWS CloudWatch, SQS, SNS, ECS, IAM
  High Operations Graceful shutdown, incident investigation
  Important Architecture Outbox, observability, horizontal scaling
  10 additional scenario-based questions
  These are useful follow-up questions that interviewers may ask after the original 18.

1. Your SQS consumer processes 100 messages, but 20 fail. How do you acknowledge/delete only the successfully processed messages?
2. Your payment API times out, but the payment provider might have completed the transaction. How do you reconcile the result?
3. Your DLQ suddenly receives 10,000 messages. How do you investigate without causing another production outage?
4. Two consumers process the same order simultaneously. How do you prevent conflicting database updates?
5. Your Node.js API has low CPU utilization but very high latency. What would you investigate?
6. Your database connection pool is exhausted. How do you identify the root cause?
7. Your application memory increases after every deployment. How do you prove whether it is a memory leak?
8. Your queue backlog increases even after adding consumers. What could be the bottleneck?
9. Your service receives SIGTERM while processing a long-running job. How do you avoid losing the job?
10. Your external payment provider is unavailable for 15 minutes. How do you keep the rest of the application operational?
    Suggested practical implementation project
    Build a small order-processing system that demonstrates these concepts together.
    Order Processing System
    Practical backend architecture exercise
    Technology stack

- Node.js + TypeScript + Express
- PostgreSQL
- Redis
- AWS SQS or RabbitMQ
- Docker
- CloudWatch / OpenTelemetry
  Implementation milestones
  Implementation progress
  0/10

[ ] Create order API with validation and authentication
[ ] Implement database transactions and idempotency keys
[ ] Implement transactional outbox
[ ] Publish order events to SQS or RabbitMQ
[ ] Build an idempotent message consumer
[ ] Implement bounded retries and DLQ
[ ] Add timeout and circuit breaker for payment API
[ ] Implement graceful shutdown
[ ] Add structured logging and correlation IDs
[ ] Monitor latency, memory, event-loop lag and queue age

My recommendation: Prioritize questions 1–4, 8–11 and 13–18. These reveal whether you understand distributed systems beyond writing REST APIs.

The strongest senior-level answers always explain the failure scenario, the consistency guarantee, the recovery mechanism and the operational trade-off.

# **10 Senior Node.js Backend Scenario-Based Answers**

These scenarios test more than whether you know a particular API. A strong senior-level answer should explain:

1. **Failure mechanism** — what can go wrong?
2. **Consistency** — how do you prevent incorrect or duplicate results?
3. **Recovery** — how does the system resume safely?
4. **Observability** — how do you detect and investigate the problem?
5. **Trade-offs** — what guarantee can the system actually provide?

## **1. SQS consumer processes 100 messages, but 20 fail. How do you acknowledge/delete only successfully processed messages?**

**Key concept: SQS partial batch response.**

When using SQS with Lambda, enable `ReportBatchItemFailures`. Return only failed message IDs in `batchItemFailures`. Lambda then retries those messages instead of retrying the entire batch.

```typescript
export const handler = async (event: SQSEvent) => {
  const batchItemFailures: {
    itemIdentifier: string;
  }[] = [];

  for (const record of event.Records) {
    try {
      await processMessage(JSON.parse(record.body));
    } catch (error) {
      console.error("Message processing failed", {
        messageId: record.messageId,
        error,
      });

      batchItemFailures.push({
        itemIdentifier: record.messageId,
      });
    }
  }

  return { batchItemFailures };
};
```

**Important distinction:**

- With Lambda event-source mapping, partial batch failure reporting controls which messages are retried.
- With a custom SQS consumer using `ReceiveMessage`, you must explicitly call `DeleteMessage` for each successful message, or `DeleteMessageBatch` for successful messages in groups of up to 10.
- Never delete a message before its business operation has committed successfully.

**Senior-level considerations**

- Make message processing idempotent because SQS provides at-least-once delivery.
- Configure visibility timeout appropriately.
- Configure a DLQ and redrive policy.
- Avoid processing the same message concurrently if it could conflict with business state.

**Interview answer:** I would acknowledge only successfully committed messages. Failed messages remain available for retry, with idempotency protecting against duplicate processing.

## **2. Payment API times out, but the provider might have completed the transaction. How do you reconcile the result?**

**Key concept: Unknown payment outcome.**

A timeout does not mean the payment failed.

**Payment request lifecycle**

Client requests payment

Backend creates payment with idempotency key

Provider processes payment

Response received

Update payment status using provider result.

Timeout

Mark outcome as unknown/pending reconciliation.

### **Implementation approach**

**Step 1: Generate an idempotency key**

```typescript
const idempotencyKey = `payment_${order.id}`;

await paymentProvider.charge({
  amount: order.amount,
  idempotencyKey,
});
```

The provider must support idempotency for this to prevent duplicate charges.

**Step 2: Store payment state**

```typescript
type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "UNKNOWN"
  | "SUCCESS"
  | "FAILED";
```

Store the provider reference, idempotency key, amount, and status.

**Step 3: Reconcile uncertain payments**

When the request times out:

1. Mark the payment `UNKNOWN`.
2. Query the provider using the payment reference or idempotency key.
3. Process provider webhooks.
4. Run a scheduled reconciliation job for unresolved payments.
5. Update the database only after verifying the provider's authoritative result.

**Step 4: Protect against webhook duplication**

Use a unique provider event ID:

```sql
CREATE TABLE processed_provider_events (
  provider_event_id TEXT PRIMARY KEY,
  processed_at TIMESTAMP NOT NULL
);
```

Insert the event ID and update the payment within one database transaction.

**Never do this:** Immediately retry a timed-out payment using a new idempotency key. The original payment might already have succeeded.

**Interview answer:** I treat the timeout as an unknown outcome, not a failure. I use idempotency, provider status checks, webhooks and reconciliation jobs to establish the final payment state without creating duplicate charges.

## **3. DLQ suddenly receives 10,000 messages. How do you investigate without causing another production outage?**

**Key concept: Stop the failure from spreading before replaying messages.**

A DLQ spike usually means a downstream dependency, deployment, message schema, permission, or consumer-processing problem.

### **Step-by-step investigation**

**Step 1: Contain the situation**

- Do not immediately replay all 10,000 messages.
- Pause automatic redrive if it is repeatedly feeding failing messages back into production.
- Keep healthy consumers and unrelated queues operational.
- Preserve the DLQ messages for analysis.

**Step 2: Identify the failure pattern**

Inspect:

| Signal              | What it tells you                     |
| ------------------- | ------------------------------------- |
| Message age         | When failures started                 |
| Receive count       | How often messages were retried       |
| Error type          | Application or dependency failure     |
| Message schema      | Whether a new version caused failures |
| Deployment timeline | Whether a release triggered the spike |
| Queue metrics       | Whether consumers are falling behind  |

Group failures by error type, message version, tenant, and downstream dependency.

**Step 3: Check common causes**

- Recent deployment introduced a bug.
- Database schema changed but consumers were not compatible.
- Database or external API is unavailable.
- IAM permissions changed.
- Messages contain invalid or unexpected data.
- Visibility timeout is too short.
- A poison message repeatedly crashes the consumer.

**Step 4: Fix and test before replaying**

Replay a small sample in a controlled environment or through a limited production replay process.

Then:

- Replay in small batches.
- Rate-limit the replay.
- Monitor database connections, CPU, latency, and queue age.
- Stop replay automatically if error rates or resource utilization exceed safe thresholds.

**Example controlled replay pseudocode:**

```typescript
async function replayMessages(messages: Message[]) {
  for (const message of messages) {
    if (await isSafeToReplay(message)) {
      await replayQueue.send(message);
    }

    await delay(100); // throttle replay
  }
}
```

This is illustrative; production replay should also enforce concurrency limits, track replay progress, and prevent duplicate side effects.

**Interview answer:** I would first identify and contain the root cause, not blindly redrive the DLQ. After fixing the issue, I would replay gradually with rate limits, monitoring and idempotency.

## **4. Two consumers process the same order simultaneously. How do you prevent conflicting database updates?**

**Key concept: Database-level concurrency control.**

Consider two consumers reading the same order:

```plaintext
Consumer A reads order: PENDING
Consumer B reads order: PENDING

Consumer A updates: PROCESSING
Consumer B updates: CANCELLED
```

Both consumers may believe they are allowed to update the order.

Application-level checks alone are insufficient because both consumers can pass the check before either commits.

### **Solution 1: Conditional database update**

Use an atomic conditional update:

```sql
UPDATE orders
SET status = 'PROCESSING',
    version = version + 1
WHERE id = $1
  AND status = 'PENDING';
```

Check the affected row count.

- One row updated: consumer successfully acquired the transition.
- Zero rows updated: another consumer already changed the order or the state is no longer eligible.

### **Solution 2: Optimistic locking**

Use a version column:

```sql
UPDATE orders
SET status = 'COMPLETED',
    version = version + 1
WHERE id = $1
  AND version = $2;
```

If no row is updated, the consumer has a stale version. Reload the record and decide whether to retry or reject the operation.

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
