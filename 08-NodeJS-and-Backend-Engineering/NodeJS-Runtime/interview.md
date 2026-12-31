𝗗𝗮𝘁𝗮𝗯𝗮𝘀𝗲 6. Database connection pools are exhausted in production. How would you investigate and fix the issue? 7. A MongoDB query that was fast yesterday is now taking several seconds. What would you check? 8. Production database CPU suddenly reaches 90%. How would you perform root-cause analysis? 9. How would you identify and fix N+1 query problems? 10. What database optimization techniques have you used in high-traffic systems?

𝗖𝗮𝗰𝗵𝗶𝗻𝗴 11. Users are seeing stale data after updates while Redis caching is enabled. What could be wrong? 12. How would you design cache invalidation for frequently updated data? 13. When should you avoid using caching?

𝗠𝗶𝗰𝗿𝗼𝘀𝗲𝗿𝘃𝗶𝗰𝗲𝘀 14. Service A depends on Service B, and Service B is down. How would you prevent Service A from failing? 15. What is a Circuit Breaker, and where have you used it? 16. How do you prevent cascading failures between microservices? 17. How do you handle retries and timeouts when calling external services?

𝗠𝗲𝘀𝘀𝗮𝗴𝗶𝗻𝗴 & 𝗤𝘂𝗲𝘂𝗲𝘀 18. Why should email sending or notification processing be moved to a queue? 19. A queue backlog keeps increasing. How would you investigate? 20. What is a Dead Letter Queue (DLQ), and why is it important? 21. How do you prevent duplicate message processing?

𝗠𝗲𝗺𝗼𝗿𝘆 & 𝗗𝗲𝗯𝘂𝗴𝗴𝗶𝗻𝗴 22. A Node.js application's memory usage keeps increasing and eventually crashes. How would you debug it? 23. How do you identify memory leaks in production? 24. What tools have you used for heap analysis and performance troubleshooting?

𝗦𝗲𝗰𝘂𝗿𝗶𝘁𝘆 25. How would you secure a Node.js API running in production? 26. How do you prevent brute-force attacks on login APIs? 27. How do you protect against SQL Injection and NoSQL Injection attacks? 28. How do you securely manage secrets, API keys, and database credentials?

𝗠𝗼𝗻𝗶𝘁𝗼𝗿𝗶𝗻𝗴 & 𝗟𝗼𝗴𝗴𝗶𝗻𝗴 29. A production issue occurred at 2 AM. How would you investigate it? 30. What metrics should every Node.js application expose? 31. How would you implement centralized logging in a microservices architecture? 32. What alerts would you configure for a critical production service?

• How would you prevent API abuse? → Rate Limiting

• How would you reduce response time? → Caching, CDN, Edge Caching

• How would you handle millions of requests? → Load Balancer, Autoscaling, Horizontal Scaling

• What happens if one service goes down? → Circuit Breaker, Retries, Timeouts

• How do microservices communicate? → Message Queues, Pub/Sub, Event-Driven Architecture

• How do you keep distributed data consistent? → Saga Pattern, Distributed Transactions, Eventual Consistency

• How do you scale databases? → Indexing, Read Replicas, Sharding, Partitioning, Replication

• How do you avoid duplicate payments? → Idempotency

• How do you handle concurrent updates? → Optimistic Locking, Pessimistic Locking, Distributed Locks

• How do you deploy without downtime? → Blue-Green, Canary, Rolling Deployments, Rollbacks

• How do you know production is healthy? → Monitoring, Logging, Metrics, Distributed Tracing, Alerting

• How do you secure your APIs? → OAuth, JWT Rotation, IAM, TLS, WAF, CORS, CSRF, XSS, SQL Injection, SSRF

• How do you recover from failures? → Backups, Disaster Recovery, Failover, Multi-Region Deployment

• How do you measure performance? → Latency, Throughput, P99 Latency, Tail Latency

![alt text](image.png)

Here are some of the topics every Senior React + Node.js developer should prepare:

✅ Load Balancing & Scalability

- How does a load balancer work?
- Layer 4 vs Layer 7 load balancing
- Stateless vs stateful applications
- Sticky sessions—when should you use them?
- Scaling Node.js applications horizontally
- WebSockets behind a load balancer
- Reverse proxy (Nginx) and API Gateway concepts

✅ Error Handling

- Designing a centralized error handling strategy
- Standard API error response structure
- Handling async errors in Express/Fastify
- Validation vs business vs system exceptions
- Logging errors without exposing sensitive information
- Global React error handling using Error Boundaries

✅ Production Backend (Node.js)

- JWT/OAuth authentication
- Authorization (RBAC)
- Structured logging & correlation IDs
- Health checks
- Graceful shutdown
- Rate limiting
- Redis caching
- Message queues (RabbitMQ/Kafka)
- Database transactions
- Connection pooling
- API versioning
- Swagger/OpenAPI
- Monitoring & observability
- Performance optimization
- Security best practices (Helmet, CORS, input validation)

✅ Production Frontend (React)

- React performance optimization
- React.memo, useMemo & useCallback
- Code splitting & lazy loading
- Suspense & Error Boundaries
- State management (Redux Toolkit, Zustand, Context API)
- React Query/RTK Query
- Authentication flow
- Protected routes
- Optimistic UI updates
- Virtualization for large lists
- Accessibility (a11y)
- Micro Frontends (basic understanding)

✅ Real-World Development & Maintenance

- How do you debug production issues?
- How do you investigate slow APIs?
- What would you monitor in production?
- How do you deploy with zero downtime?
- How do you handle backward compatibility?
- How do you migrate legacy applications?
- How do you identify memory leaks in React and Node.js?
- What is your incident response process?
- How do you conduct effective code reviews?
- How do you improve application performance after release

✅ Load Balancing

- How does a load balancer distribute traffic?
- What is the difference between Layer 4 and Layer 7 load balancing?
- Sticky sessions vs stateless applications.
- How do WebSockets work behind a load balancer?
- How would you scale a NestJS application horizontally?

✅ Error Handling

- How do you implement centralized exception handling in NestJS?
- What should the standard API error response look like?
- How do you handle validation errors consistently?
- How do you differentiate between business, validation, and system errors?
- How do you ensure sensitive information never reaches the client?

✅ Production Backend (NestJS)

- Authentication & Authorization (JWT/OAuth/Auth0)
- Logging with correlation IDs
- Health checks & readiness/liveness probes
- Graceful shutdown
- Request validation
- Rate limiting
- Caching with Redis
- Background jobs & queues
- API versioning
- Swagger/OpenAPI
- Monitoring & metrics
- Database transactions
- Connection pooling
- Performance optimization

✅ Production Frontend (Angular)

- Lazy loading & standalone components
- Route guards & interceptors
- State management (Signals/NgRx)
- Performance optimization
- Memory leak prevention
- Change detection strategies
- Error boundaries & global error handling
- HTTP retry strategies
- Authentication flow
- Role-based access
- Feature flags
- Environment configuration

✅ Real-World Maintenance Questions

- How do you debug production issues with limited logs?
- How do you safely deploy without downtime?
- How do you investigate a sudden spike in API latency?
- How do you handle backward compatibility?
- What happens when one microservice is unavailable?
- How do you migrate a legacy application with minimal risk?
- How do you identify and fix memory leaks?
- What would you monitor in production?
- How do you handle incidents and root cause analysis?
- What is your code review approach for junior developers?

. How would you stream an AI response from Node.js to Angular or React? 2. What is the difference between Server-Sent Events, WebSockets, and a normal HTTP response? 3. How would you display streamed text gradually on the frontend? 4. How would you implement a “Stop Generating” button? 5. How would you cancel an AI request using AbortController? 6. How would you handle an interrupted or incomplete streaming response? 7. Which HTTP status codes can an AI-enabled API return? 8. How would you handle a 400 Bad Request response? 9. What should the application do when it receives a 401 or 403 response? 10. What does a 429 response mean in an AI application? 11. How would you handle rate-limit and quota errors? 12. What is exponential backoff, and when should it be used? 13. How would you handle 500, 502, 503, and 504 errors? 14. Why should API keys never be exposed in Angular or React code? 15. How would you protect an AI endpoint using authentication, authorization, and rate limiting?

1️⃣ You have a large legacy React application built with class components. How would you migrate it to functional components and hooks incrementally?

2️⃣ Would you recommend a complete rewrite or gradual modernization? What factors would influence your decision?

3️⃣ How would you apply the Strangler Fig Pattern to a frontend application?

4️⃣ How would you allow legacy and modern React modules to coexist during the migration?

5️⃣ How would you identify feature boundaries before breaking a large monolithic frontend into independently maintainable modules?

6️⃣ How would you migrate lifecycle methods such as componentDidMount, componentDidUpdate and componentWillUnmount to hooks?

7️⃣ What problems can occur when replacing lifecycle methods with useEffect?

8️⃣ How would you prevent infinite renders, stale closures and incorrect effect dependencies?

9️⃣ How would you migrate legacy state management based on prop drilling, global variables or event emitters?

🔟 When would you choose Context API, Redux Toolkit, Zustand or server-state libraries?

1️⃣1️⃣ How would you separate client state from server state during modernization?

Here are some practical interview questions for senior Node.js and NestJS developers:

1️⃣ You have a large legacy Node.js application built with Express.js. How would you migrate it to NestJS without rewriting everything at once?

2️⃣ Would you choose a complete rewrite or an incremental migration? What factors would influence your decision?

3️⃣ How would you use the Strangler Fig Pattern to gradually replace legacy modules?

4️⃣ How would you identify module boundaries when converting a monolithic application into NestJS modules or microservices?

5️⃣ How would you reuse existing Express middleware inside a NestJS application?

6️⃣ How would you migrate legacy authentication and authorization to NestJS Guards, Passport strategies and role-based access control?

7️⃣ How would you replace scattered validation logic with DTOs, ValidationPipe and class-validator?

8️⃣ How would you introduce dependency injection when the legacy codebase relies heavily on global objects and tightly coupled services?

9️⃣ How would you migrate database access from raw SQL or an older ORM to Prisma, TypeORM or another modern solution?

🔟 How would you maintain backward compatibility for existing API consumers during the migration?

1️⃣1️⃣ How would you version APIs while old and new endpoints operate simultaneously?

1️⃣2️⃣ How would you migrate scheduled jobs, queues and background processes to BullMQ or a message-driven architecture?

1️⃣3️⃣ How would you prevent duplicate processing while migrating events between the legacy and modern systems?

# **Node.js Backend Development – Senior Interview Preparation**

## **Part 1: Microservices Resilience (Questions 14–17)**

These questions test how you design Node.js services that continue operating when another service or external dependency fails.

Let's use a financial application as an example:

- Service A: Transaction Service
- Service B: Notification Service
- Service C: Payment Service
- Redis: Cache and rate limiting
- PostgreSQL: Database
- BullMQ: Background job processing

# **14. Service A depends on Service B, and Service B is down. How would you prevent Service A from failing?**

### **Problem**

Imagine a transaction service calls a notification service whenever a transaction is completed.

```plaintext
Transaction Service
        |
        v
Notification Service
        |
        X
     Service Down
```

If Transaction Service waits indefinitely for Notification Service, several problems can occur:

- Requests become slow.
- Connections remain occupied.
- Memory usage increases.
- Incoming requests accumulate.
- Transaction Service may eventually become unavailable.

### **Solution**

Use these resilience techniques:

1. Timeout
2. Circuit Breaker
3. Fallback
4. Retry with limits
5. Message Queue
6. Bulkhead isolation

### **Approach 1: Timeout**

Never wait indefinitely for another service.

```javascript
async function callNotificationService(payload) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 3000);

  try {
    const response = await fetch("http://notification-service/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
```

If Notification Service does not respond within three seconds, the request is aborted.

Note: Aborting the HTTP request does not guarantee that the downstream service stopped processing it.

### **Approach 2: Fallback**

If notifications fail, the transaction should not necessarily fail.

```javascript
async function completeTransaction(transaction) {
  const savedTransaction = await saveTransaction(transaction);

  try {
    await callNotificationService({
      transactionId: savedTransaction.id,
    });
  } catch (error) {
    console.error("Notification failed", error);

    // Record for later processing.
  }

  return savedTransaction;
}
```

The transaction is saved independently of notification delivery.

**Important:** For reliable notifications, don't simply swallow the error. Persist a notification job using a transactional outbox or durable queue.

### **Approach 3: Use a Message Queue**

A better production architecture:

**Transaction Service**

Save transaction and notification event

**Message Queue**

Durable storage

Notification job waits here

**Notification Worker**

Processes pending messages

**Email / SMS Provider**

Notification delivered when available

Example with BullMQ:

```javascript
import { Queue } from "bullmq";

const notificationQueue = new Queue("notifications", {
  connection: {
    host: "localhost",
    port: 6379,
  },
});

async function completeTransaction(transaction) {
  const saved = await saveTransaction(transaction);

  await notificationQueue.add(
    "transaction-completed",
    {
      transactionId: saved.id,
    },
    {
      jobId: `transaction-${saved.id}`,
      attempts: 5,
      backoff: {
        type: "exponential",
        delay: 1000,
      },
    },
  );

  return saved;
}
```

This is a basic queue example. For production reliability, use a transactional outbox so a database commit cannot succeed while the corresponding queue publication is silently lost.

**Interview answer:**

> I would isolate Service A from Service B using timeouts, circuit breakers and bulkheads. For non-critical operations such as email notifications, I would use asynchronous messaging so Service A doesn't depend on Service B being immediately available. I would also persist failed jobs and retry them safely.

# **15. What is a Circuit Breaker, and where have you used it?**

A Circuit Breaker prevents an application from repeatedly calling an unhealthy dependency.

It works similarly to an electrical circuit breaker.

When failures increase, it temporarily stops requests to that service.

### **Three states**

CLOSED

**Normal operation**

Requests pass through. Failures are monitored.

Failure threshold exceeded

OPEN

**Dependency considered unhealthy**

Requests fail fast or use a fallback. No normal calls are sent.

After recovery interval

HALF-OPEN

**Recovery testing**

A limited number of test requests are allowed.

Success → Closed; failure → Open

### **Example using Opossum**

Install:

```bash
npm install opossum
```

Implementation:

```javascript
import CircuitBreaker from "opossum";

async function getPaymentStatus(paymentId) {
  const response = await fetch(`http://payment-service/payments/${paymentId}`, {
    signal: AbortSignal.timeout(3000),
  });

  if (!response.ok) {
    throw new Error("Payment service failed");
  }

  return response.json();
}

const breaker = new CircuitBreaker(getPaymentStatus, {
  timeout: 4000,
  errorThresholdPercentage: 50,
  resetTimeout: 10000,
  volumeThreshold: 10,
});

breaker.fallback(() => ({
  status: "temporarily-unavailable",
}));

const result = await breaker.fire("payment-101");
```

The configuration is illustrative; tune thresholds using real traffic and latency.

### **Important senior-level considerations**

- Don't count every HTTP 4xx response as a dependency failure.
- Retry only transient failures.
- Avoid retrying inside an already open circuit.
- Monitor circuit state changes.
- Configure separate breakers for separate dependencies.
- Don't return a fake successful payment result as a fallback.

**Interview answer:**

> I use Circuit Breakers to prevent repeated calls to unhealthy downstream services. When failures cross a configured threshold, the circuit opens and requests fail fast. After a recovery interval, it enters half-open and allows limited test requests. This protects resources and prevents cascading failures.

# **16. How do you prevent cascading failures between microservices?**

A cascading failure happens when one service failure spreads to dependent services.

Example:

```plaintext
API Gateway
    |
    v
Order Service
    |
    v
Payment Service (slow)
    |
    v
Inventory Service
    |
    v
Notification Service
```

If Payment Service becomes slow, requests may accumulate across the entire system.

### **Prevention techniques**

| Technique          | Purpose                                 |
| ------------------ | --------------------------------------- |
| Timeout            | Prevent indefinite waiting              |
| Circuit Breaker    | Stop calling unhealthy services         |
| Retry with backoff | Recover from temporary failures         |
| Bulkhead           | Isolate resource pools                  |
| Rate Limiting      | Control incoming traffic                |
| Queue              | Decouple processing                     |
| Load Shedding      | Reject low-priority work under pressure |
| Caching            | Reduce repeated dependency calls        |
| Health Checks      | Detect unhealthy instances              |

### **What is Bulkhead isolation?**

Imagine your application calls three independent services.

If all requests share one concurrency pool, a slow service could consume every available slot.

Instead, allocate separate limits:

```javascript
import pLimit from "p-limit";

const paymentLimit = pLimit(20);
const notificationLimit = pLimit(10);
const profileLimit = pLimit(30);

const payment = () => paymentLimit(() => callPaymentService());

const notification = () => notificationLimit(() => callNotificationService());

const profile = () => profileLimit(() => callProfileService());
```

Now notification traffic cannot consume the entire payment concurrency allocation.

For a distributed deployment, these limits must be considered across all application instances, not just one Node.js process.

### **Recommended architecture**

```plaintext
                 API Gateway
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Payment     Profile    Notification
       Service     Service     Service
          |           |           |
       Breaker     Breaker     Queue
          |           |           |
       Timeout     Timeout     Worker
          |
       Database
```

**Interview answer:**

> I prevent cascading failures through failure isolation. I configure timeouts, circuit breakers, bulkheads, rate limits and bounded retries. I move non-critical work to queues and monitor dependency latency, error rates and resource saturation. I also make sure one service cannot exhaust the connection or concurrency capacity of another.

# **17. How do you handle retries and timeouts when calling external services?**

External services can fail due to:

- Network problems.
- Temporary server errors.
- Rate limits.
- Slow responses.
- Service outages.
- DNS problems.

### **Timeout**

```javascript
const response = await fetch(url, {
  signal: AbortSignal.timeout(3000),
});
```

This limits how long the caller waits.

### **Retry with exponential backoff**

Instead of retrying immediately, increase the delay after each failure.

Example:

| Attempt | Delay     |
| ------- | --------- |
| 1       | Immediate |
| 2       | 1 second  |
| 3       | 2 seconds |
| 4       | 4 seconds |
| 5       | 8 seconds |

Add random jitter to avoid many clients retrying simultaneously.

### **Node.js implementation**

```javascript
import { setTimeout as sleep } from "node:timers/promises";

async function retryRequest(request, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await request();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const baseDelay = 500 * 2 ** attempt;
      const jitter = Math.random() * 300;

      await sleep(baseDelay + jitter);
    }
  }
}
```

This is a basic retry loop. A production implementation must classify retryable failures and handle cancellation and total deadlines.

### **Which errors should be retried?**

| Error           | Retry?                                          |
| --------------- | ----------------------------------------------- |
| Network timeout | Usually                                         |
| HTTP 500        | Sometimes                                       |
| HTTP 502        | Usually, subject to policy                      |
| HTTP 503        | Usually                                         |
| HTTP 429        | Respect `Retry-After`                           |
| HTTP 400        | No                                              |
| HTTP 401        | Only through an appropriate authentication flow |
| HTTP 403        | No                                              |
| HTTP 404        | Usually no                                      |

### **Important: Idempotency**

Suppose a payment request times out.

You don't know whether:

- The payment failed.
- The payment succeeded but the response was lost.

Blindly retrying could create duplicate payments.

Use an idempotency key:

```http
POST /api/payments
Idempotency-Key: payment-request-123
```

The backend must store and atomically enforce the key so repeated requests return the original result rather than repeating the business operation.

**Senior-level answer:**

> I use bounded retries with exponential backoff and jitter, explicit request timeouts and a total operation deadline. I retry only transient errors and use idempotency keys for operations that may create side effects. For rate-limited APIs, I respect Retry-After. I also avoid retry amplification across multiple service layers.

# **Part 2: Messaging & Queues (Questions 18–21)**

These questions focus on asynchronous processing, reliable message delivery, background workers, and duplicate prevention.

We'll use a Node.js application with **BullMQ + Redis + PostgreSQL**.

# **18. Why should email sending or notification processing be moved to a queue?**

## **Problem: Synchronous processing**

Imagine a user completes a transaction.

Your API performs three operations:

1. Save transaction in PostgreSQL.
2. Send confirmation email.
3. Send SMS notification.

Without a queue:

```plaintext
Client
  |
  v
Transaction API
  |
  +----> PostgreSQL
  |
  +----> Email Provider
  |
  +----> SMS Provider
  |
  v
Response to Client
```

Suppose:

- Database takes 100 ms.
- Email provider takes 2 seconds.
- SMS provider takes 1 second.

The user waits approximately 3 seconds or more for the entire operation.

If the email provider is unavailable, the transaction API may also fail unnecessarily.

## **Solution: Asynchronous processing**

Move non-critical operations into a background queue.

**Client**

Completes transaction

**Transaction API**

Save transaction and notification event

**BullMQ / Redis Queue**

Durable background job

**Email Worker**

**SMS Worker**

**External Providers**

Process notifications independently

The API can return a successful transaction response without waiting for email delivery.

### **Implementation using BullMQ**

Install:

```bash
npm install bullmq ioredis
```

**Step 1: Create a queue**

`queues/notificationQueue.js`

```javascript
import { Queue } from "bullmq";
import IORedis from "ioredis";

export const connection = new IORedis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null,
});

export const notificationQueue = new Queue("notifications", { connection });
```

**Step 2: Add a job**

`services/transactionService.js`

```javascript
import { notificationQueue } from "../queues/notificationQueue.js";

export async function completeTransaction(data) {
  const transaction = await db.transaction.create({
    data,
  });

  await notificationQueue.add(
    "send-transaction-email",
    {
      transactionId: transaction.id,
      userId: transaction.userId,
    },
    {
      jobId: `transaction-email-${transaction.id}`,
      attempts: 5,
      backoff: {
        type: "exponential",
        delay: 1000,
      },
      removeOnComplete: 1000,
      removeOnFail: false,
    },
  );

  return transaction;
}
```

**Step 3: Create a worker**

`workers/notificationWorker.js`

```javascript
import { Worker } from "bullmq";
import { connection } from "../queues/notificationQueue.js";

const worker = new Worker(
  "notifications",
  async (job) => {
    const { transactionId, userId } = job.data;

    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    await sendEmail({
      to: user.email,
      subject: "Transaction completed",
      text: `Transaction ${transactionId} completed`,
    });

    return { success: true };
  },
  {
    connection,
    concurrency: 10,
  },
);

worker.on("completed", (job) => {
  console.log("Completed:", job.id);
});

worker.on("failed", (job, error) => {
  console.error("Failed:", job?.id, error.message);
});
```

### **Advantages**

- Faster API responses.
- Independent worker scaling.
- Retry support.
- Better failure isolation.
- Handles traffic spikes.
- Easier monitoring.
- Background processing.

### **Important production issue: Transactional Outbox**

There is a potential failure:

```plaintext
1. PostgreSQL transaction saved successfully.
2. Redis is unavailable.
3. Queue job was not created.
```

Now the transaction exists, but the notification event is lost.

A production solution is the **Transactional Outbox Pattern**:

1. Save the transaction.
2. Save an outbox event in the same database transaction.
3. A separate publisher reads unpublished outbox events.
4. Publisher sends them to BullMQ, Kafka or another broker.
5. Mark the event as published after successful publication.

The publisher and consumer must tolerate duplicate delivery.

**Interview answer:**

> I move non-critical operations such as email and notifications to queues so that the main API doesn't wait for external providers. I use BullMQ workers with bounded concurrency, retry policies and monitoring. For reliable event creation, I use the transactional outbox pattern to avoid losing events between database commits and queue publication.

# **19. A queue backlog keeps increasing. How would you investigate?**

## **What is a queue backlog?**

A queue backlog occurs when jobs arrive faster than workers can process them.

Example:

| Metric                    | Value       |
| ------------------------- | ----------- |
| Incoming jobs per second  | 100         |
| Processed jobs per second | 60          |
| Backlog growth            | 40 jobs/sec |

The backlog increases continuously.

If the problem continues, job delays become unacceptable.

## **Step 1: Check queue metrics**

Monitor:

- Waiting jobs.
- Active jobs.
- Completed jobs.
- Failed jobs.
- Delayed jobs.
- Oldest waiting job age.
- Job processing duration.
- Incoming job rate.
- Processing rate.

Example:

```javascript
const counts = await notificationQueue.getJobCounts(
  "waiting",
  "active",
  "completed",
  "failed",
  "delayed",
);

console.log(counts);
```

## **Step 2: Identify the bottleneck**

Possible causes:

| Problem              | Investigation                              |
| -------------------- | ------------------------------------------ |
| Worker count too low | Check active worker instances              |
| Slow email provider  | Check external API latency                 |
| Database slow        | Inspect query duration and pool usage      |
| CPU saturation       | Check CPU utilization and event loop delay |
| Memory pressure      | Inspect heap and RSS                       |
| Excessive retries    | Inspect failed and delayed jobs            |
| Redis overloaded     | Check Redis CPU, memory and latency        |
| Large job payloads   | Inspect payload size                       |

## **Step 3: Increase worker concurrency carefully**

```javascript
const worker = new Worker("notifications", processNotification, {
  connection,
  concurrency: 20,
});
```

You can also run multiple worker processes or containers.

However, blindly increasing concurrency can overload:

- Database connection pools.
- External APIs.
- Redis.
- CPU.
- Downstream services.

Scale based on the actual bottleneck.

## **Step 4: Measure processing time**

```javascript
const worker = new Worker(
  "notifications",
  async (job) => {
    const start = performance.now();

    try {
      await processNotification(job.data);
    } finally {
      const duration = performance.now() - start;

      console.log({
        jobId: job.id,
        duration,
      });
    }
  },
  { connection },
);
```

For production, export these timings to your metrics platform rather than relying only on console logs.

## **Step 5: Calculate required workers**

Suppose:

- Incoming jobs = 100/sec.
- Average processing time = 0.5 seconds.
- Desired utilization = 70%.

Approximate worker concurrency:

\\[ C = \frac{\lambda \times T}{U} \\]

Where:

- \\(\lambda\\) = arrival rate.
- \\(T\\) = average processing time.
- \\(U\\) = target utilization.

\\[ C = \frac{100 \times 0.5}{0.7} \approx 72 \\]

You need approximately 72 concurrent job-processing slots under these assumptions.

This is an estimate, not a capacity guarantee. Validate using actual latency distributions, downstream limits and load testing.

**Interview answer:**

> I first compare the incoming job rate with the processing rate. Then I inspect queue depth, oldest job age, worker utilization, processing duration, retries, CPU, memory and downstream API latency. I identify the bottleneck before scaling workers. I also check whether repeated failures are creating unnecessary retries.

# **20. What is a Dead Letter Queue (DLQ), and why is it important?**

A Dead Letter Queue stores messages that could not be successfully processed according to the retry policy.

Imagine:

```plaintext
Notification Queue
       |
       v
Notification Worker
       |
       X
    Processing Failed
       |
       v
    Retry 1
       |
       v
    Retry 2
       |
       v
    Retry 3
       |
       v
      DLQ
```

## **Why do we need a DLQ?**

Without a DLQ:

- Failed jobs may retry indefinitely.
- Important errors may go unnoticed.
- Queue processing becomes inefficient.
- Debugging becomes difficult.
- Poison messages may repeatedly block processing.

A poison message is a message that consistently fails because of invalid data, unsupported format or another persistent problem.

## **Example**

Suppose a notification job contains:

```json
{
  "userId": null,
  "transactionId": "TX1001"
}
```

The worker cannot find the recipient.

After the configured retries, the message should be moved to a failed-message workflow for investigation.

## **BullMQ implementation**

BullMQ supports retry attempts and failed job retention. It does not automatically create a separate DLQ merely because `attempts` is configured.

You can implement a separate DLQ queue.

```javascript
import { Queue, Worker } from "bullmq";
import { connection } from "./redis.js";

const dlq = new Queue("notification-dlq", { connection });

const worker = new Worker(
  "notifications",
  async (job) => {
    await processNotification(job.data);
  },
  {
    connection,
    concurrency: 10,
  },
);

worker.on("failed", async (job, error) => {
  if (!job) return;

  const attemptsExhausted = job.attemptsMade >= (job.opts.attempts ?? 1);

  if (attemptsExhausted) {
    await dlq.add(
      "failed-notification",
      {
        originalJobId: job.id,
        originalName: job.name,
        originalData: job.data,
        error: error.message,
      },
      {
        jobId: `dlq-${job.id}`,
      },
    );
  }
});
```

This illustrates the concept. In production, make DLQ transfer durable and idempotent, preserve diagnostic metadata, and account for the possibility of failure between publishing to the DLQ and acknowledging or retaining the original job.

## **What should happen to DLQ messages?**

1. Alert the engineering team.
2. Investigate the failure reason.
3. Determine whether the payload is invalid or the dependency failed.
4. Correct the underlying problem.
5. Replay messages safely if appropriate.
6. Record replay attempts and outcomes.

Do not blindly replay all DLQ messages.

**Interview answer:**

> A DLQ isolates messages that repeatedly fail after the retry policy is exhausted. It prevents poison messages from endlessly consuming worker capacity. I retain the original payload, error details and correlation ID, alert on DLQ growth, and provide a controlled replay mechanism with idempotent processing.

# **21. How do you prevent duplicate message processing?**

This is one of the most important distributed-systems questions.

## **Why do duplicate messages happen?**

Message systems commonly provide at-least-once delivery.

This means a message can be delivered more than once.

Example:

```plaintext
1. Worker receives message.
2. Worker processes payment.
3. Worker crashes before acknowledging message.
4. Queue redelivers message.
5. Worker processes payment again.
```

This could cause duplicate business operations.

## **Solution 1: Idempotent consumer**

An idempotent operation produces the same final result when the same operation is repeated.

Example:

```plaintext
Process message TX1001
Process message TX1001 again

Final result: One transaction record
```

Use a unique message ID.

## **Solution 2: Database uniqueness constraint**

Create a table:

```sql
CREATE TABLE processed_messages (
    message_id VARCHAR(100) PRIMARY KEY,
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Example Node.js implementation using PostgreSQL:

```javascript
async function processMessage(message) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `INSERT INTO processed_messages(message_id)
       VALUES($1)
       ON CONFLICT DO NOTHING
       RETURNING message_id`,
      [message.id],
    );

    if (result.rowCount === 0) {
      await client.query("ROLLBACK");
      return { duplicate: true };
    }

    await client.query(
      `UPDATE transactions
       SET status = $1
       WHERE id = $2`,
      ["COMPLETED", message.transactionId],
    );

    await client.query("COMMIT");

    return { success: true };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
```

The deduplication record and business update must happen in the same database transaction.

If processing fails, both are rolled back.

## **Solution 3: Idempotency key for external providers**

Suppose a worker calls an external payment provider.

Send the same idempotency key for retries:

```http
POST /payments
Idempotency-Key: transaction-1001
```

The provider should recognize the repeated key and return the original operation result rather than creating another payment.

Only rely on this if the provider documents and supports idempotency.

## **Important distinction**

| Technique                  | What it solves                                 |
| -------------------------- | ---------------------------------------------- |
| Unique message ID          | Identifies duplicate delivery                  |
| Database unique constraint | Prevents duplicate database processing         |
| Transaction                | Keeps deduplication and business update atomic |
| Provider idempotency key   | Helps prevent duplicate external side effects  |
| Outbox pattern             | Helps reliably publish events                  |
| Inbox pattern              | Helps deduplicate consumed events              |

**Senior-level interview answer:**

> I assume messages can be delivered more than once. I make consumers idempotent using unique message IDs and database constraints. I store the deduplication record and business changes in one transaction. For external side effects, I use provider-supported idempotency keys and reconciliation. I don't claim exactly-once delivery just because a queue supports acknowledgments.

# **Part 3: Memory & Debugging (Questions 22–24)**

These questions test how you investigate Node.js production crashes, memory leaks, CPU bottlenecks and performance degradation.

# **22. A Node.js application's memory usage keeps increasing and eventually crashes. How would you debug it?**

## **First understand Node.js memory**

Node.js applications use several types of memory.

| Memory metric | Meaning                                                   |
| ------------- | --------------------------------------------------------- |
| RSS           | Total resident memory used by the process                 |
| Heap Used     | JavaScript heap currently occupied                        |
| Heap Total    | Heap memory allocated by V8                               |
| External      | Memory associated with native objects outside the V8 heap |
| ArrayBuffers  | Memory used by ArrayBuffer and Buffer allocations         |

Example:

```javascript
console.log(process.memoryUsage());
```

Sample output:

```javascript
{
  rss: 180000000,
  heapTotal: 90000000,
  heapUsed: 65000000,
  external: 15000000,
  arrayBuffers: 10000000
}
```

Values are in bytes.

### **What does increasing memory indicate?**

A common problem is a memory leak.

A memory leak occurs when objects are no longer needed but remain reachable, preventing garbage collection from reclaiming them.

## **Common causes**

### **A. Unbounded arrays**

```javascript
const users = [];

app.post("/users", (req, res) => {
  users.push(req.body);

  res.sendStatus(201);
});
```

Every request adds another object.

Nothing removes old objects.

Over time, memory keeps increasing.

Better approach:

- Store persistent application data in a database.
- Use bounded caches.
- Apply expiration policies.
- Remove temporary references.

### **B. Event listener leaks**

```javascript
function initialize() {
  process.on("message", () => {
    console.log("Message received");
  });
}
```

If `initialize()` is repeatedly called, listeners accumulate.

Better:

```javascript
function initialize() {
  const handler = () => {
    console.log("Message received");
  };

  process.on("message", handler);

  return () => {
    process.off("message", handler);
  };
}
```

### **C. Unbounded Map or cache**

```javascript
const cache = new Map();

function getUser(id, user) {
  cache.set(id, user);
}
```

If entries are never removed, memory grows indefinitely.

Use:

- Maximum cache size.
- TTL expiration.
- LRU eviction.
- Appropriate cache invalidation.

### **D. Timers not cleared**

```javascript
function startTask() {
  setInterval(() => {
    console.log("Running");
  }, 1000);
}
```

If intervals are repeatedly created without cleanup, they continue running.

Better:

```javascript
const timer = setInterval(() => {
  console.log("Running");
}, 1000);

clearInterval(timer);
```

### **E. Large request or response objects**

Other causes include:

- Reading huge files entirely into memory.
- Processing large JSON payloads.
- Buffer accumulation.
- Keeping unnecessary request objects in closures.
- Creating too many concurrent tasks.

For large files, prefer streams and backpressure.

## **Step-by-step debugging approach**

**Step 1: Check production metrics**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: Math.round(memory.rss / 1024 / 1024),
    heapUsed: Math.round(memory.heapUsed / 1024 / 1024),
    heapTotal: Math.round(memory.heapTotal / 1024 / 1024),
    external: Math.round(memory.external / 1024 / 1024),
  });
}, 10000);
```

**Step 2: Identify the memory pattern**

- Heap steadily increasing: investigate retained JavaScript objects.
- RSS increasing but heap stable: investigate native memory, Buffers and fragmentation.
- External memory increasing: investigate Buffer and native allocations.
- Sudden memory spikes: investigate large requests, batch jobs and concurrency.

**Step 3: Capture heap snapshots**

Start Node.js with:

```bash
node --inspect app.js
```

Open Chrome DevTools and connect to the Node.js process.

Go to:

```plaintext
Memory → Heap Snapshot
```

Take a snapshot after initial startup.

Run a representative workload.

Take another snapshot after the workload and compare them.

Look for:

- Increasing object counts.
- Retained arrays.
- Large Maps.
- Event listeners.
- Unexpected closures.
- Detached objects.

**Step 4: Find retaining paths**

A retaining path explains why an object is still reachable.

For example:

```plaintext
Global Variable
     |
     v
Map
     |
     v
User Object
     |
     v
Large Profile Data
```

If the global Map keeps references to every user, garbage collection cannot reclaim those objects.

**Step 5: Fix and verify**

After fixing the issue:

1. Run the same workload.
2. Capture new heap snapshots.
3. Compare object counts.
4. Observe memory after garbage collection.
5. Confirm memory stabilizes rather than increasing indefinitely.

**Interview answer:**

> I first inspect RSS, heap used, external memory and garbage collection behavior. Then I capture heap snapshots before and after a representative workload and compare retaining paths. I investigate unbounded caches, global references, event listeners, timers and large buffers. Finally, I reproduce the issue, fix the retention source and verify memory stability under load.

# **23. How do you identify memory leaks in production?**

In production, you should not rely only on manually inspecting heap snapshots.

Use continuous monitoring and controlled diagnostics.

## **Important monitoring metrics**

| Metric           | Why monitor it?               |
| ---------------- | ----------------------------- |
| RSS              | Total process memory          |
| Heap Used        | JavaScript memory usage       |
| Heap Total       | Allocated V8 heap             |
| External Memory  | Native memory usage           |
| GC Frequency     | Garbage collection activity   |
| GC Duration      | Time spent collecting garbage |
| Event Loop Delay | Detects event-loop stalls     |
| Process Restarts | May reveal OOM crashes        |

## **Detect garbage collection behavior**

Node.js exposes performance monitoring APIs.

```javascript
import { PerformanceObserver, constants } from "node:perf_hooks";

const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log({
      duration: entry.duration,
      kind: entry.detail?.kind,
    });
  }
});

observer.observe({
  entryTypes: ["gc"],
});
```

This can help investigate garbage collection activity.

## **Detect event-loop delay**

```javascript
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({
  resolution: 20,
});

histogram.enable();

setInterval(() => {
  console.log({
    meanMs: histogram.mean / 1e6,
    maxMs: histogram.max / 1e6,
  });

  histogram.reset();
}, 10000);
```

High event-loop delay can indicate CPU-heavy synchronous work or other event-loop blocking.

## **Production memory leak investigation workflow**

```plaintext
Production Alert
      |
      v
Check Memory Metrics
      |
      v
Heap or External Memory?
      |
      v
Compare Snapshots
      |
      v
Identify Retaining Path
      |
      v
Reproduce in Test Environment
      |
      v
Fix and Load Test
      |
      v
Deploy and Monitor
```

### **Important production safety considerations**

Heap snapshots can:

- Consume substantial memory.
- Pause or slow the process.
- Contain sensitive application data.

Prefer reproducing the issue in staging or a controlled diagnostic environment. If production snapshots are necessary, use approved, access-controlled procedures and monitor resource impact.

**Interview answer:**

> I monitor memory trends rather than relying on one memory reading. I correlate heap growth with traffic, deployment versions, job execution and garbage collection. If a leak is suspected, I capture controlled heap snapshots and compare retaining paths. I also monitor container memory and restart events to identify OOM-related failures.

# **24. What tools have you used for heap analysis and performance troubleshooting?**

A senior Node.js developer should understand which tool is useful for which problem.

| Tool                    | Main purpose                         |
| ----------------------- | ------------------------------------ |
| Chrome DevTools         | Heap snapshots, allocation profiling |
| Node.js Inspector       | Debugging and profiling              |
| Clinic.js               | Node.js performance diagnostics      |
| V8 Profiler             | CPU profiling                        |
| `perf_hooks`            | Runtime performance measurements     |
| `process.memoryUsage()` | Memory monitoring                    |
| OpenTelemetry           | Distributed tracing and telemetry    |
| Prometheus              | Metrics collection                   |
| Grafana                 | Metrics visualization                |
| Sentry                  | Error monitoring                     |
| Datadog / New Relic     | APM and production observability     |

### **CPU profiling**

Run:

```bash
node --prof app.js
```

This generates a V8 CPU profile log.

You can process the log using:

```bash
node --prof-process isolate-*.log
```

### **Heap profiling**

```bash
node --heap-prof app.js
```

This helps generate heap allocation profiles.

### **Node Inspector**

```bash
node --inspect app.js
```

Useful for:

- Breakpoints.
- CPU profiling.
- Heap snapshots.
- Inspecting variables.
- Finding expensive functions.

### **Clinic.js**

Install:

```bash
npm install -g clinic
```

Example:

```bash
clinic doctor -- node app.js
```

Clinic.js helps identify event-loop blocking, CPU saturation and other performance issues.

**Senior-level distinction:**

- Heap snapshot: What objects are retained?
- CPU profile: Which functions consume CPU?
- Event-loop delay: Is the main thread blocked?
- Distributed trace: Which service or dependency caused latency?
- APM: How does the application behave over time?

# **Part 4: Node.js API Security (Questions 25–28)**

Security is not just JWT authentication. It includes input validation, authorization, rate limiting, injection prevention, secret management and secure deployment.

# **25. How would you secure a Node.js API running in production?**

I would apply security at multiple layers.

## **1. Authentication**

Use a suitable authentication mechanism:

- Secure server-side sessions.
- Signed JWT access tokens.
- OAuth 2.0 / OpenID Connect where appropriate.

Example JWT verification:

```javascript
function authenticate(req, res, next) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return res.sendStatus(401);
  }

  try {
    const token = header.slice(7);

    const payload = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
      issuer: "https://auth.example.com",
      audience: "financial-api",
    });

    req.user = payload;

    next();
  } catch {
    return res.status(401).json({
      message: "Authentication required",
    });
  }
}
```

Never trust a decoded JWT without verifying its signature and claims.

## **2. Authorization**

Authentication alone is not enough.

Suppose:

```http
GET /api/accounts/101
```

A user changes the ID to:

```http
GET /api/accounts/102
```

The server must verify that the authenticated user is permitted to access account 102.

```javascript
async function getAccount(req, res) {
  const account = await db.account.findFirst({
    where: {
      id: req.params.id,
      userId: req.user.sub,
    },
  });

  if (!account) {
    return res.sendStatus(404);
  }

  res.json(account);
}
```

This helps prevent insecure direct object reference and broken object-level authorization.

## **3. Input validation**

Never trust frontend validation alone.

Use Zod:

```bash
npm install zod
```

```javascript
import { z } from "zod";

const userSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  age: z.number().int().min(18).max(120),
});

function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    req.validatedBody = result.data;
    next();
  };
}
```

Use:

```javascript
app.post("/api/users", validateBody(userSchema), createUser);
```

## **4. Security headers**

Install Helmet:

```bash
npm install helmet
```

```javascript
import helmet from "helmet";

app.use(helmet());
```

Helmet sets several HTTP security headers. Configure Content Security Policy and other policies according to your frontend and deployment architecture.

## **5. Rate limiting**

Install:

```bash
npm install express-rate-limit
```

```javascript
import rateLimit from "express-rate-limit";

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);
```

For multiple application instances, use a shared rate-limit store such as Redis. An in-memory limiter applies independently to each process.

## **6. CORS**

Allow only trusted origins.

```javascript
import cors from "cors";

app.use(
  cors({
    origin: ["https://app.example.com"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
```

CORS is a browser security mechanism, not a replacement for backend authentication and authorization.

## **7. Limit request size**

```javascript
app.use(
  express.json({
    limit: "100kb",
  }),
);
```

This helps reduce the risk of excessively large JSON requests consuming resources.

## **8. Database security**

- Parameterized SQL queries.
- Least-privilege database accounts.
- No database credentials in source code.
- Secure connection settings.
- Encryption in transit.
- Proper tenant and user isolation.

## **9. Other production protections**

- HTTPS everywhere.
- CSRF protection for cookie-authenticated state-changing requests.
- XSS prevention.
- Dependency vulnerability scanning.
- Audit logging for sensitive actions.
- Avoid exposing stack traces to clients.
- Restrict administrative APIs.
- Apply secure cookie settings.
- Use secrets management.

**Interview answer:**

> I secure Node.js APIs using authentication, resource-level authorization, schema validation, parameterized database queries, rate limiting, Helmet, strict CORS configuration, request-size limits, secure cookies and HTTPS. I also use least-privilege service accounts, centralized secret management, dependency scanning and security monitoring.

# **26. How do you prevent brute-force attacks on login APIs?**

A brute-force attack repeatedly attempts different passwords against an account.

Credential stuffing uses previously leaked username/password combinations.

## **Prevention techniques**

1. IP-based rate limiting.
2. Account-based attempt monitoring.
3. Progressive delays.
4. Generic authentication errors.
5. MFA.
6. Strong password hashing.
7. Suspicious activity monitoring.
8. CAPTCHA or additional verification when risk is elevated.

## **Express implementation**

```javascript
import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    message: "Too many attempts. Try again later.",
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.post("/api/auth/login", loginLimiter, loginController);
```

This is a basic IP-level limit.

In production, combine IP and account-level controls, and use a distributed store when running multiple instances.

## **Account-based monitoring**

Example concept:

```javascript
async function recordLoginFailure(userId) {
  await redis.incr(`login-failures:${userId}`);

  await redis.expire(`login-failures:${userId}`, 900);
}
```

The application can increase verification requirements when repeated failures are detected.

Avoid permanent account lockouts based only on failed attempts because attackers could use them to deny legitimate users access.

## **Why generic error messages?**

Avoid revealing whether an account exists.

Bad:

```json
{
  "message": "Email does not exist"
}
```

Better:

```json
{
  "message": "Invalid email or password"
}
```

Also consider similar response timing for existing and non-existing accounts to reduce account enumeration.

**Interview answer:**

> I apply distributed rate limiting, account-level monitoring, progressive delays, MFA and suspicious-login detection. Passwords are stored using Argon2id or bcrypt. I use generic error messages and avoid permanent account lockouts that could enable denial-of-service attacks.

# **27. How do you protect against SQL Injection and NoSQL Injection attacks?**

## **A. SQL Injection**

SQL Injection occurs when untrusted input is incorporated into SQL statements as executable SQL.

Unsafe example:

```javascript
const query = `
  SELECT * FROM users
  WHERE email = '${email}'
`;

const result = await db.query(query);
```

The problem is direct string concatenation.

### **Solution: Parameterized queries**

PostgreSQL example:

```javascript
const result = await pool.query("SELECT * FROM users WHERE email = $1", [
  email,
]);
```

The database treats the supplied value as data rather than SQL syntax.

### **ORM example**

```javascript
const user = await prisma.user.findUnique({
  where: {
    email,
  },
});
```

Use safe ORM query APIs rather than constructing raw SQL from user input.

## **B. NoSQL Injection**

NoSQL Injection can occur when untrusted data is treated as a query operator or query structure.

Unsafe MongoDB example:

```javascript
const user = await User.findOne({
  email: req.body.email,
  password: req.body.password,
});
```

If the application accepts arbitrary objects instead of validated strings, an attacker may supply unexpected MongoDB query structures.

### **Solution: Validate input types**

```javascript
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

app.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.sendStatus(400);
  }

  const { email, password } = parsed.data;

  const user = await User.findOne({ email });

  // Verify password using a password hashing library.
});
```

### **Important protections**

| SQL Injection            | NoSQL Injection                            |
| ------------------------ | ------------------------------------------ |
| Parameterized queries    | Strict schema validation                   |
| Safe ORM APIs            | Avoid arbitrary query objects from clients |
| Least privilege          | Restrict query operators                   |
| Input type checking      | Explicit field allowlists                  |
| Safe dynamic identifiers | Avoid unsafe query construction            |

**Senior-level answer:**

> For SQL, I use parameterized queries or safe ORM methods. For NoSQL, I strictly validate input types and never allow clients to supply arbitrary query objects or operators. I also use least-privilege database credentials and security testing.

# **28. How do you securely manage secrets, API keys, and database credentials?**

Never hardcode secrets in application source code.

Bad:

```javascript
const DB_PASSWORD = "my-secret-password";
```

Also avoid committing `.env` files containing real production credentials.

## **Development environment**

Use environment variables:

```env
DATABASE_URL=postgresql://...
JWT_PRIVATE_KEY=...
PAYMENT_API_KEY=...
```

Load them using:

```javascript
import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;
```

Add `.env` to `.gitignore`:

```gitignore
.env
.env.*
!.env.example
```

The `.env.example` file should contain placeholder values, not real credentials.

## **Production environment**

Prefer a dedicated secrets manager.

Examples:

- AWS Secrets Manager.
- AWS Systems Manager Parameter Store.
- HashiCorp Vault.
- Azure Key Vault.
- Google Secret Manager.

### **Production architecture**

**Node.js Application**

Runs with a restricted workload identity

**Secrets Manager**

Checks application identity and permissions

**Database Credentials / API Keys**

Retrieved securely at runtime or through an approved secret injection mechanism

### **Best practices**

1. Use separate credentials for development, QA and production.
2. Apply least privilege.
3. Rotate credentials regularly and after suspected exposure.
4. Never log secrets.
5. Avoid putting secrets in frontend environment variables.
6. Use workload identities instead of long-lived cloud access keys when possible.
7. Audit secret access.
8. Revoke compromised credentials immediately.
9. Use encryption in transit.
10. Restrict access to CI/CD secrets.

**Important React concept:** Variables prefixed with `VITE_` are exposed to the browser bundle. They must never contain private credentials or server secrets.

**Interview answer:**

> In development, I use environment variables and keep real `.env` files out of Git. In production, I prefer AWS Secrets Manager or an equivalent vault. I use workload identities, least-privilege permissions, secret rotation and audit logs. I never expose database credentials, private signing keys or payment provider secrets in frontend code.

# **Part 5: Monitoring & Logging (Questions 29–32)**

Monitoring and logging are essential for identifying production failures, understanding application behavior and resolving incidents.

A senior Node.js developer should know how to investigate an issue even when it happens outside working hours.

# **29. A production issue occurred at 2 AM. How would you investigate it?**

Imagine your financial dashboard suddenly starts returning HTTP 500 errors.

Users cannot access their transaction history.

Your first responsibility is to identify the impact, stabilize the service and then find the root cause.

## **Step 1: Check the alert**

Understand:

- Which service is failing?
- When did the issue start?
- How many users are affected?
- Are all APIs failing or only one endpoint?
- Did a recent deployment happen?
- Is the issue isolated to one region?

## **Step 2: Check application logs**

Example structured log:

```json
{
  "timestamp": "2026-12-31T02:00:00Z",
  "level": "error",
  "service": "transaction-service",
  "requestId": "req-123",
  "userId": "user-101",
  "method": "GET",
  "path": "/api/transactions",
  "statusCode": 500,
  "duration": 2500,
  "message": "Database connection timeout"
}
```

This tells us:

- Which service failed.
- Which request failed.
- How long it took.
- What error occurred.
- Which request can be traced across services.

Avoid logging passwords, access tokens, session cookies or unnecessary personal information.

## **Step 3: Check infrastructure metrics**

| Metric               | What to investigate                      |
| -------------------- | ---------------------------------------- |
| CPU                  | Is the process overloaded?               |
| Memory               | Is memory continuously increasing?       |
| Event loop delay     | Is JavaScript execution blocked?         |
| Database connections | Is the connection pool exhausted?        |
| API latency          | Which endpoints are slow?                |
| Error rate           | Are 5xx responses increasing?            |
| Queue depth          | Are background jobs accumulating?        |
| Redis latency        | Is caching or queue processing degraded? |

## **Step 4: Check database performance**

PostgreSQL example:

```sql
SELECT
    state,
    COUNT(*)
FROM pg_stat_activity
GROUP BY state;
```

Find long-running queries:

```sql
SELECT
    pid,
    state,
    query,
    now() - query_start AS duration
FROM pg_stat_activity
WHERE state = 'active'
ORDER BY duration DESC;
```

Investigate:

- Slow queries.
- Missing indexes.
- Connection pool exhaustion.
- Locks and blocked queries.
- Long-running transactions.

## **Step 5: Check recent deployments**

Ask:

- Was a new version deployed?
- Did an environment variable change?
- Was a database migration executed?
- Was a dependency upgraded?
- Was a feature flag enabled?

If the issue started immediately after a deployment, consider rolling back to the last known healthy version.

## **Step 6: Stabilize production**

Possible actions:

- Roll back the deployment.
- Disable a problematic feature flag.
- Scale healthy application instances.
- Reduce non-critical traffic.
- Temporarily disable expensive background jobs.
- Fail over to a healthy dependency where supported.

For payment or transaction operations, don't blindly retry uncertain operations. Reconcile their actual status first.

## **Step 7: Root cause analysis**

After service recovery, document:

1. What happened?
2. When did it happen?
3. What was the user impact?
4. What was the root cause?
5. How was it fixed?
6. What monitoring or testing was missing?
7. How will recurrence be prevented?

### **Production incident workflow**

1. **Alert received**

   Identify affected service and severity.

2. **Investigate**

   Check logs, metrics, traces and deployment history.

3. **Mitigate**

   Restore service using rollback, failover or traffic control.

4. **Find root cause**

   Analyze application, database and dependency failures.

5. **Prevent recurrence**

   Add tests, alerts, capacity improvements and runbooks.

**Interview answer:**

> I follow an incident-response process. First, I assess impact and severity. Then I correlate logs, metrics and distributed traces to identify the failing component. I check recent deployments, database performance, infrastructure and downstream dependencies. My priority is to restore service safely, followed by root cause analysis and preventive improvements.

# **30. What metrics should every Node.js application expose?**

A production Node.js application should expose metrics covering application health, runtime health, infrastructure, database and external dependencies.

## **A. HTTP metrics**

| Metric          | Description                   |
| --------------- | ----------------------------- |
| Request count   | Total incoming requests       |
| Request rate    | Requests per second           |
| Response time   | API latency                   |
| Error rate      | Failed requests percentage    |
| Status codes    | 2xx, 4xx, 5xx distribution    |
| Active requests | Currently processing requests |

Example:

```plaintext
http_requests_total = 100000
http_request_duration_p95 = 250ms
http_errors_total = 120
http_active_requests = 25
```

Pay particular attention to p50, p95 and p99 latency.

Average latency alone can hide slow requests.

## **B. Node.js runtime metrics**

```javascript
import os from "node:os";

console.log({
  uptime: process.uptime(),
  memory: process.memoryUsage(),
  cpuUsage: process.cpuUsage(),
  platform: os.platform(),
});
```

Important metrics:

- RSS.
- Heap used.
- External memory.
- CPU utilization.
- Event-loop delay.
- Event-loop utilization.
- Garbage collection duration.
- Process uptime.
- Process restarts.

## **C. Database metrics**

Monitor:

- Active connections.
- Idle connections.
- Waiting connections.
- Query latency.
- Slow queries.
- Connection acquisition time.
- Lock waits.
- Database CPU.
- Database storage.

## **D. Queue metrics**

For BullMQ or Kafka:

- Waiting messages.
- Active messages.
- Completed messages.
- Failed messages.
- Delayed messages.
- Consumer lag.
- Processing duration.
- Oldest message age.
- Retry count.
- DLQ size.

## **E. External dependency metrics**

Monitor:

- Payment provider latency.
- Email service availability.
- Redis response time.
- Third-party API error rate.
- Circuit breaker state.
- Timeout count.
- Retry count.

## **Four Golden Signals**

A particularly useful monitoring framework is the four Golden Signals.

**Latency**

How long requests take.

**Traffic**

How much demand the service receives.

**Errors**

How frequently requests fail.

**Saturation**

How close resources are to capacity.

**Interview answer:**

> I expose HTTP traffic, latency percentiles, error rates and active requests. For Node.js, I additionally monitor CPU, RSS, heap usage, garbage collection and event-loop delay. I monitor database pools, slow queries, queue depth and downstream dependency latency. I use these metrics to detect problems before they become incidents.

# **31. How would you implement centralized logging in a microservices architecture?**

## **Problem**

Imagine you have five microservices:

```plaintext
API Gateway
    |
    +----> User Service
    |
    +----> Order Service
    |
    +----> Payment Service
    |
    +----> Notification Service
    |
    +----> Inventory Service
```

Each service generates its own logs.

If a payment fails, investigating the problem across five services becomes difficult.

You need centralized logging.

## **Solution: Structured logging + log aggregation**

Architecture:

API Gateway

JSON logs

User Service

JSON logs

Order Service

JSON logs

Payment Service

JSON logs

Inventory Service

JSON logs

Notification Service

JSON logs

**Log Collector**

Fluent Bit / OpenTelemetry Collector

**Centralized Log Storage**

Elasticsearch / OpenSearch / Loki

**Grafana / Kibana**

Search, dashboards and alerts

## **Step 1: Use structured logging**

Install Pino:

```bash
npm install pino pino-http
```

Create a logger:

```javascript
import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL || "info",

  redact: {
    paths: [
      "password",
      "req.headers.authorization",
      "req.headers.cookie",
      "accessToken",
      "refreshToken",
    ],
    censor: "[REDACTED]",
  },
});
```

Example:

```javascript
logger.info(
  {
    service: "payment-service",
    paymentId: "PAY1001",
    status: "completed",
  },
  "Payment completed",
);
```

The output is structured JSON.

This is easier to search and analyze than plain text logs.

## **Step 2: Add correlation IDs**

Suppose one request travels through several services.

```plaintext
API Gateway
    |
    v
Order Service
    |
    v
Payment Service
    |
    v
Notification Service
```

Generate or propagate a request correlation ID.

Example:

```javascript
import { randomUUID } from "node:crypto";

app.use((req, res, next) => {
  const requestId = randomUUID();

  req.requestId = requestId;

  res.setHeader("X-Request-ID", requestId);

  next();
});
```

For production, accept a propagated ID only after validating it, or generate a new trusted internal identifier. Use AsyncLocalStorage or OpenTelemetry context propagation to carry trace context across asynchronous operations.

Example log:

```json
{
  "service": "payment-service",
  "requestId": "req-123",
  "traceId": "trace-456",
  "paymentId": "PAY1001",
  "level": "error",
  "message": "Payment provider timeout"
}
```

Now you can search for the same trace or request across services.

## **Step 3: Centralize logs**

Send logs to a centralized platform using a collector or logging agent.

Common technologies:

| Technology    | Purpose                                      |
| ------------- | -------------------------------------------- |
| Pino          | Node.js structured logging                   |
| Winston       | Node.js logging                              |
| Fluent Bit    | Log collection                               |
| OpenTelemetry | Telemetry collection and context propagation |
| Elasticsearch | Searchable log storage                       |
| OpenSearch    | Search and analytics                         |
| Loki          | Log aggregation                              |
| Grafana       | Visualization                                |
| Kibana        | Log exploration                              |

## **Step 4: Use log levels correctly**

| Level | Usage                                 |
| ----- | ------------------------------------- |
| fatal | Application cannot continue           |
| error | Operation failed                      |
| warn  | Unexpected but recoverable situation  |
| info  | Important business/application events |
| debug | Diagnostic information                |
| trace | Very detailed diagnostics             |

Don't log everything at debug level in production. Logs need sensible retention, access controls and cost management.

**Interview answer:**

> I use structured JSON logging with Pino or Winston. Every request receives a correlation ID, and distributed tracing propagates trace context across services. Logs are collected using Fluent Bit or OpenTelemetry Collector and stored in Elasticsearch, OpenSearch or Loki. I use Grafana or Kibana for investigation, with sensitive values redacted and log access controlled.

# **32. What alerts would you configure for a critical production service?**

Monitoring collects information. Alerting notifies the engineering team when action is required.

You should configure alerts around user impact and service health, not simply every metric changing.

## **Important production alerts**

| Alert                   | Example trigger                    |
| ----------------------- | ---------------------------------- |
| High error rate         | 5xx rate above agreed threshold    |
| High latency            | p95 latency exceeds SLO            |
| High CPU                | Sustained CPU saturation           |
| High memory             | Approaching container memory limit |
| Event-loop delay        | Sustained delay above threshold    |
| Database pool exhausted | Waiting connections increasing     |
| Queue backlog           | Oldest job age exceeds target      |
| DLQ growth              | Failed messages accumulating       |
| Dependency failure      | External API error rate increases  |
| Service unavailable     | Health check failures              |
| Disk usage              | Storage approaching capacity       |
| Certificate expiry      | TLS certificate nearing expiration |

These thresholds should be determined from service-level objectives and normal workload behavior.

## **Example: API error-rate alert**

Suppose your target is:

```plaintext
99.9% successful requests
```

If the error rate exceeds your agreed threshold for a sustained period, trigger an alert.

Example Prometheus query:

```promql
sum(rate(http_requests_total{
  status=~"5.."
}[5m]))
/
sum(rate(http_requests_total[5m]))
```

This calculates the proportion of HTTP 5xx requests over the five-minute window.

You can configure an alert when this value exceeds an agreed threshold.

## **Example: High API latency**

```promql
histogram_quantile(
  0.95,
  sum by (le) (
    rate(http_request_duration_seconds_bucket[5m])
  )
)
```

This calculates p95 request latency.

## **Example: High memory**

```promql
process_resident_memory_bytes
```

Compare this against the container's memory limit, rather than relying on one universal memory threshold.

## **Example: Queue backlog**

Monitor the age of the oldest waiting job.

A queue with 10,000 jobs may be healthy if workers process them quickly.

A queue with 100 jobs may be unhealthy if the oldest job has been waiting for 30 minutes.

## **Severity levels**

P1 – Critical

**Major outage**

Entire service unavailable, serious data integrity risk or critical business operation failing.

P2 – High

**Major degradation**

Important API slow or partially unavailable.

P3 – Medium

**Limited impact**

Background processing delayed or non-critical feature failing.

P4 – Low

**Informational**

Capacity warnings or minor issues requiring investigation.

## **Alerting architecture**

```plaintext
Node.js Application
        |
        v
   Prometheus
        |
        v
   Alertmanager
        |
        +------> Email
        |
        +------> Slack
        |
        +------> PagerDuty
        |
        v
   Engineering Team
```

## **Avoid alert fatigue**

Bad monitoring creates too many alerts.

For example:

- CPU increases briefly.
- One request fails.
- A queue gets temporarily busy.

Not every temporary fluctuation requires an urgent notification.

Good alerts should:

- Represent meaningful user impact.
- Include severity.
- Include the affected service.
- Include a dashboard link.
- Include a runbook.
- Have clear ownership.
- Use appropriate duration and thresholds.

**Interview answer:**

> I configure alerts for availability, error rate, latency percentiles, resource saturation, database health, queue backlog and external dependency failures. I use Prometheus and Alertmanager or an APM platform. I define severity levels based on user impact and SLOs, and I attach dashboards and runbooks to alerts to reduce incident investigation time.

# **Part 6: Complete Node.js Production Architecture**

Let's connect all the concepts from Questions 14–32.

## **Production Node.js microservices architecture**

**React Frontend / Mobile Application**

**API Gateway**

Authentication · Rate limiting · Routing

**Transaction Service**

Node.js / Express

Circuit breaker

**Payment Service**

Node.js / Express

Timeout + retries

**User Service**

Node.js / Express

Authorization

**Notification Service**

Node.js workers

Async processing

**PostgreSQL**

Business data and outbox

**Redis / BullMQ**

Cache and background jobs

**Observability Platform**

Prometheus · Grafana · OpenTelemetry · Centralized Logs

## **Senior Node.js interview revision checklist**

**Your revision progress**

# **0%**

Timeouts and Circuit Breakers

Retries and exponential backoff

Bulkhead isolation

BullMQ and background workers

Transactional Outbox

Queue backlog investigation

Dead Letter Queue

Idempotent consumers

Memory leak debugging

Heap snapshots and CPU profiling

JWT and API security

Brute-force protection

SQL and NoSQL Injection

Secrets management

Production incident response

Node.js metrics

Centralized structured logging

Distributed tracing

Production alerting

Reset progress

## **Most important senior-level concepts to remember**

| Topic                | What interviewer expects                      |
| -------------------- | --------------------------------------------- |
| Resilience           | Timeout, circuit breaker, bulkhead            |
| Retries              | Backoff, jitter, idempotency                  |
| Messaging            | Durable queues, outbox, DLQ                   |
| Duplicate prevention | Atomic deduplication and idempotent consumers |
| Memory               | Heap snapshots, retaining paths, GC           |
| Security             | Authentication, authorization, validation     |
| Injection            | Parameterized queries and strict schemas      |
| Secrets              | Vault, rotation, least privilege              |
| Debugging            | Logs, metrics, distributed traces             |
| Monitoring           | Golden Signals, SLOs and actionable alerts    |

**My recommendation for senior Node.js interviews:** Be prepared to implement a complete notification queue with BullMQ, retry handling, DLQ, idempotent consumers and transactional outbox. It combines several of these questions into one realistic production design.
