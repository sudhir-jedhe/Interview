# **Senior Node.js Interview Preparation — Microservices, Queues, Memory & Security**

These are senior-level backend scenarios. The key is to explain not only _what technology you would use_, but also how you handle failures, concurrency, recovery and production observability.

# **Part 1 — 🔗 Microservices**

## **14. Service A depends on Service B, but Service B is unavailable. How do you prevent cascading failures?**

**Problem:** Service A continuously calls Service B. If B becomes unavailable, A's requests start waiting, consuming connections and resources. Eventually A may also become unavailable.

This is called a **cascading failure**.

### **Step 1: Understand the problem**

**Without resilience**

Service A

**Service B**

Unavailable

Requests keep waiting

Service A becomes overloaded

### **Step 2: Implement a timeout**

Never allow requests to wait indefinitely.

```javascript
async function callServiceB() {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 2000);

  try {
    const response = await fetch("http://service-b/api/users", {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Service B returned ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
```

The request is aborted after two seconds.

### **Step 3: Implement a Circuit Breaker**

If Service B repeatedly fails, temporarily stop calling it.

### **Step 4: Add fallback behavior**

If Service B is unavailable:

- Return cached data if it is safe to do so.
- Return partial information if the business requirement permits.
- Return a controlled error.
- Queue work for later if asynchronous processing is appropriate.

### **Step 5: Isolate resources**

Use:

- Bulkheads.
- Connection limits.
- Separate worker pools.
- Request concurrency limits.

**Interview answer:**

"I would protect Service A using strict timeouts, a circuit breaker, bounded retries and bulkhead isolation. I would provide a fallback only where business correctness permits. This prevents one unavailable dependency from consuming all the resources of dependent services."

## **15. What is the Circuit Breaker pattern, and why is it useful?**

A Circuit Breaker prevents repeated requests to an unhealthy service.

It has three states.

CLOSED

**Normal operation**

Requests pass through. Failures are monitored.

OPEN

**Service failing**

Requests are rejected quickly without calling the dependency.

HALF-OPEN

**Recovery check**

A limited number of test requests are allowed.

Success returns the breaker to CLOSED; repeated failure returns it to OPEN.

### **Example using Opossum**

Opossum is a Node.js circuit-breaker library.

```bash
npm install opossum
```

```javascript
const CircuitBreaker = require("opossum");

async function callServiceB() {
  const response = await fetch("http://service-b/api/users", {
    signal: AbortSignal.timeout(2000),
  });

  if (!response.ok) {
    throw new Error("Service B failed");
  }

  return response.json();
}

const breaker = new CircuitBreaker(callServiceB, {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 10000,
  volumeThreshold: 10,
});

breaker.fallback(() => ({
  message: "Service temporarily unavailable",
}));

breaker.on("open", () => {
  console.log("Circuit opened");
});

breaker.on("halfOpen", () => {
  console.log("Circuit half-open");
});

breaker.on("close", () => {
  console.log("Circuit closed");
});

module.exports = breaker;
```

### **Important configuration**

| Configuration    | Meaning                                      |
| ---------------- | -------------------------------------------- |
| Timeout          | Maximum operation duration                   |
| Error threshold  | Failure percentage that opens the breaker    |
| Reset timeout    | Time before recovery testing                 |
| Volume threshold | Minimum calls before evaluating failure rate |

**Senior follow-up:** Should every error open the circuit?

No. A client-side `400 Bad Request` usually shouldn't count as a dependency failure. Classify retryable failures, timeouts and server errors separately.

## **16. How do you improve resilience between microservices?**

I use multiple complementary patterns.

| Pattern            | Purpose                             |
| ------------------ | ----------------------------------- |
| Timeout            | Prevent indefinite waiting          |
| Circuit breaker    | Stop calling unhealthy dependencies |
| Retry with backoff | Recover from temporary failures     |
| Bulkhead           | Isolate resource consumption        |
| Fallback           | Maintain limited functionality      |
| Idempotency        | Make duplicate requests safe        |
| Health checks      | Detect unhealthy instances          |
| Rate limiting      | Control excessive traffic           |
| Service discovery  | Find healthy service instances      |

### **Example architecture**

[Service Resilience Architecture](https://images.openai.com/static-rsc-4/t5Xzc36TAZ6P_TLwxpypnNycQeNO5tAy_ry4Wl42KpjXs5IJdj1N7_J83O7UGjfSl1omkmOcfxKvRdHaAy_37CtzktmvXxWFTfjtlveejinW0hcBRqU_a_J8K2EqHShDwVLisuPm8S2FZEi_naM6d2iaSdIHrcuUGy-sYJnYkNg?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/service-resilience-architecture-mahesh-prasad-mbdzc?utm_source=chatgpt.com)

### **Example: Bulkhead isolation**

Suppose an application depends on:

- Payment Service.
- Notification Service.
- Reporting Service.

If reporting becomes slow, it should not consume all resources needed by payment processing.

I would use separate concurrency limits and queues for each dependency.

```javascript
import pLimit from "p-limit";

const paymentLimit = pLimit(20);
const notificationLimit = pLimit(5);
const reportLimit = pLimit(2);

async function processPayment(data) {
  return paymentLimit(() => paymentService(data));
}

async function sendNotification(data) {
  return notificationLimit(() => notificationService(data));
}

async function generateReport(data) {
  return reportLimit(() => reportService(data));
}
```

These are illustrative per-process limits; distributed deployments need capacity planning across instances.

**Interview answer:**

"I improve service resilience through timeouts, circuit breakers, bounded retries, bulkhead isolation, health checks and graceful degradation. I also design service communication so temporary dependency failures don't automatically become application-wide failures."

## **17. How do you handle retries, timeouts, and fallback mechanisms?**

These three mechanisms solve different problems.

- Timeout: How long should I wait?
- Retry: Should I try again?
- Fallback: What should happen if the operation still fails?

### **Step 1: Configure timeout**

```javascript
const response = await fetch(url, {
  signal: AbortSignal.timeout(3000),
});
```

### **Step 2: Retry with exponential backoff**

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const delay = Math.min(1000 * 2 ** attempt, 8000) * (0.5 + Math.random());

      await sleep(delay);
    }
  }
}
```

This uses exponential backoff with jitter.

### **Step 3: Add fallback**

```javascript
async function getUserProfile(userId) {
  try {
    return await retry(() => fetchUserFromService(userId), 2);
  } catch (error) {
    const cached = await getCachedUser(userId);

    if (cached) {
      return cached;
    }

    throw new Error("User profile temporarily unavailable");
  }
}
```

### **Important production considerations**

1. Retry only transient errors.
2. Avoid retrying non-idempotent operations blindly.
3. Set an overall request deadline.
4. Use jitter to prevent synchronized retries.
5. Avoid retry multiplication across multiple service layers.
6. Monitor retry counts and circuit-breaker state.

For payment operations, use idempotency keys and reliable transaction handling rather than simply retrying a POST request.

# **Part 2 — 📩 Queues & Asynchronous Processing**

## **18. Why should emails and notifications be processed asynchronously?**

Imagine a user registers in your React application.

The API needs to:

1. Validate registration.
2. Save the user.
3. Send a welcome email.
4. Send a notification.
5. Record analytics.

If email delivery takes five seconds, should the user wait five seconds for registration to complete?

Usually not.

### **Synchronous approach**

**Synchronous processing**

Registration request

Save user

Send email — 5 seconds

Return response

### **Asynchronous approach**

**Asynchronous processing**

Registration request

Save user + enqueue email job

Return response quickly

Background worker processes email

### **Node.js implementation using BullMQ**

Install:

```bash
npm install bullmq ioredis
```

Producer:

```javascript
const { Queue } = require("bullmq");

const emailQueue = new Queue("emails", {
  connection: redisConnection,
});

async function registerUser(req, res) {
  const user = await db.user.create({
    data: req.body,
  });

  await emailQueue.add("welcome-email", {
    userId: user.id,
    email: user.email,
  });

  res.status(201).json({
    message: "Registration successful",
    userId: user.id,
  });
}
```

Worker:

```javascript
const { Worker } = require("bullmq");

const worker = new Worker(
  "emails",
  async (job) => {
    await sendWelcomeEmail(job.data.email);
  },
  {
    connection: redisConnection,
    concurrency: 5,
  },
);
```

### **Benefits**

- Faster API response.
- Independent scaling of workers.
- Automatic retry capabilities.
- Better handling of temporary email-provider failures.
- Reduced coupling between services.

**Important:** If saving the user succeeds but publishing the job fails, the email can be lost. For critical workflows, use the transactional outbox pattern.

## **19. A message queue backlog keeps growing. How would you investigate it?**

**Problem:** Messages are entering the queue faster than workers can process them.

For example:

- Producer adds 1,000 messages/second.
- Workers process 300 messages/second.
- Backlog grows by 700 messages/second.

### **Step 1: Check queue metrics**

| Metric              | What to investigate        |
| ------------------- | -------------------------- |
| Queue depth         | Number of pending messages |
| Enqueue rate        | Incoming message rate      |
| Processing rate     | Completed message rate     |
| Consumer count      | Number of active workers   |
| Processing duration | Time per message           |
| Failed messages     | Repeated failures          |
| Oldest message age  | How long messages wait     |

### **Step 2: Identify the bottleneck**

Common causes:

1. Too few workers.
2. Slow database queries inside workers.
3. External APIs responding slowly.
4. Failed messages being retried repeatedly.
5. Worker crashes.
6. Excessive message payload processing.
7. Database connection pool exhaustion.

### **Step 3: Scale workers**

```javascript
const worker = new Worker(
  "notifications",
  async (job) => {
    await sendNotification(job.data);
  },
  {
    connection: redisConnection,
    concurrency: 10,
  },
);
```

You can also run more worker instances.

However, increasing concurrency without considering database capacity can make the problem worse.

### **Step 4: Optimize processing**

- Batch database operations.
- Avoid unnecessary API calls.
- Add timeouts.
- Use bounded concurrency.
- Investigate poison messages.
- Separate slow and fast jobs into different queues.

### **Step 5: Monitor backlog recovery**

The processing rate must exceed the incoming rate long enough to drain the backlog.

For example:

Illustrative queue backlog recovery after increasing worker capacity.

0 messages3.5K messages7K messages10.5K messages14K messages10:0010:0510:1010:1510:2010:25

**Interview answer:**

"I would compare producer and consumer throughput, inspect queue depth and oldest message age, and check worker health, processing duration and failure rates. Then I would identify whether the bottleneck is worker capacity, database performance or an external dependency. I would scale consumers carefully and monitor whether the backlog is recovering."

## **20. What is a Dead Letter Queue (DLQ), and when would you use one?**

A Dead Letter Queue stores messages that cannot be successfully processed after the configured retry policy.

### **Example**

Imagine an order-processing queue.

A message repeatedly fails because its payload is invalid.

Instead of retrying forever, move it to a DLQ.

Order Queue

Worker processes message

Processing fails

Retry with backoff

Maximum attempts exceeded

**Dead Letter Queue**

Failed messages retained for investigation

### **Example using BullMQ**

```javascript
const worker = new Worker(
  "orders",
  async (job) => {
    await processOrder(job.data);
  },
  {
    connection: redisConnection,
  },
);
```

Producer configuration:

```javascript
await orderQueue.add("process-order", orderData, {
  attempts: 3,
  backoff: {
    type: "exponential",
    delay: 1000,
  },
  removeOnComplete: true,
});
```

BullMQ doesn't automatically create a separate DLQ just because retries are configured. You can listen for terminal failures and move or record failed jobs in a dedicated queue using an idempotent failure handler.

### **When to use DLQ?**

- Invalid message payloads.
- Repeated processing failures.
- External service failures beyond retry limits.
- Data validation failures.
- Messages requiring manual investigation.

### **What happens after a message reaches DLQ?**

1. Alert the operations team.
2. Inspect the failure reason.
3. Fix the underlying problem.
4. Correct or validate the message.
5. Replay it safely when appropriate.

**Senior-level point:** Never blindly replay all DLQ messages. First check whether the original business operation partially succeeded.

## **21. How do you ensure messages aren't processed multiple times?**

First, understand an important queue concept:

**Most queue systems provide at-least-once delivery rather than guaranteed exactly-once business execution.**

A worker can process a message successfully and crash before acknowledging it. The queue may then deliver that message again.

### **Step 1: Use an idempotency key**

Every message should have a unique business operation ID.

```javascript
{
  messageId: "msg-123",
  orderId: "order-456",
  operation: "PROCESS_ORDER"
}
```

### **Step 2: Track processed messages**

Example using PostgreSQL:

```sql
CREATE TABLE processed_messages (
  message_id VARCHAR(100) PRIMARY KEY,
  processed_at TIMESTAMP DEFAULT NOW()
);
```

Worker:

```javascript
async function processMessage(message) {
  await db.$transaction(async (tx) => {
    const existing = await tx.processedMessage.findUnique({
      where: {
        messageId: message.messageId,
      },
    });

    if (existing) {
      return;
    }

    await tx.order.update({
      where: {
        id: message.orderId,
      },
      data: {
        status: "PROCESSED",
      },
    });

    await tx.processedMessage.create({
      data: {
        messageId: message.messageId,
      },
    });
  });
}
```

The business operation and processed-message record are committed together.

A unique constraint protects against concurrent duplicate deliveries.

### **Step 3: Use acknowledgement correctly**

A message should be acknowledged only after successful processing.

Otherwise, the queue may lose messages before the business operation completes.

### **Step 4: Handle external side effects**

Database transactions cannot atomically include an external email or payment provider.

For those operations:

- Pass an idempotency key to providers that support it.
- Maintain a durable operation state.
- Use an outbox/inbox pattern.
- Reconcile uncertain outcomes rather than blindly retrying.

**Interview answer:**

"I design consumers to be idempotent using unique message IDs, database constraints and transactional processing. I acknowledge messages only after successful processing. For external side effects, I use provider-supported idempotency keys and durable operation tracking."

# **Part 3 — 🧠 Memory & Debugging**

## **22. Memory usage keeps increasing until the application crashes. How would you debug it?**

Possible memory leak

A memory leak occurs when an application retains objects that are no longer needed.

### **Step 1: Monitor memory**

Node.js:

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: Math.round(memory.rss / 1024 / 1024),
    heapUsed: Math.round(memory.heapUsed / 1024 / 1024),
    heapTotal: Math.round(memory.heapTotal / 1024 / 1024),
    external: Math.round(memory.external / 1024 / 1024),
  });
}, 5000);
```

Important fields:

| Metric         | Meaning                               |
| -------------- | ------------------------------------- |
| `rss`          | Total resident process memory         |
| `heapUsed`     | JavaScript heap currently used        |
| `heapTotal`    | Allocated JavaScript heap             |
| `external`     | Memory associated with native objects |
| `arrayBuffers` | ArrayBuffer and Buffer-related memory |

### **Step 2: Identify common causes**

**A. Unbounded global arrays**

```javascript
const users = [];

app.get("/users", async (req, res) => {
  const data = await db.user.findMany();

  users.push(...data);

  res.json(data);
});
```

Every request adds more data to the array.

**B. Unremoved event listeners**

```javascript
function handleRequest() {
  process.on("data", () => {
    console.log("Data received");
  });
}
```

Repeatedly registering listeners without removing them can retain closures and referenced objects.

**C. Unbounded caches**

```javascript
const cache = new Map();

function saveData(key, value) {
  cache.set(key, value);
}
```

If entries are never expired or removed, memory can grow indefinitely.

**D. Closures retaining large objects**

A closure can retain objects from its lexical environment for as long as the closure remains reachable.

### **Step 3: Compare heap snapshots**

Take snapshots at different points:

1. After application startup.
2. After a representative workload.
3. After the workload stops and garbage collection has had an opportunity to run.

Compare retained objects and their retaining paths.

### **Step 4: Fix the cause**

- Remove unused listeners.
- Bound caches with TTL or LRU eviction.
- Avoid unnecessarily retaining large objects.
- Stream large files.
- Clean up timers and subscriptions.
- Use pagination instead of loading everything into memory.

**Interview answer:**

"I would monitor RSS, heap usage and external memory, then capture heap snapshots at different stages. I would compare retained objects and inspect their retaining paths. Common causes include unbounded Maps, event listeners, timers, closures and large in-memory collections. After fixing the leak, I would run the same workload again to verify memory stabilizes."

## **23. What approaches help identify memory leaks in production?**

I would combine continuous monitoring with controlled profiling.

