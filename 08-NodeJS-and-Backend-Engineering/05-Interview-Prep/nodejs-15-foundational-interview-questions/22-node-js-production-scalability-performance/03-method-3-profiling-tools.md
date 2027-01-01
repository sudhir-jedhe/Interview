# Method 3: Profiling tools

### **Method 3: Profiling tools**

- Node.js built-in profiler.
- Chrome DevTools CPU profiling.
- Clinic.js.
- `blocked-at` package.
- `toobusy-js` package.

### **How do you fix event-loop blocking?**

| Problem                           | Solution                         |
| --------------------------------- | -------------------------------- |
| CPU-heavy calculations            | Worker Threads.                  |
| Large synchronous file operations | Asynchronous file APIs.          |
| Large JSON processing             | Streaming or chunked processing. |
| Expensive report generation       | Background worker or queue.      |
| Slow database operations          | Optimize queries and indexes.    |

**Interview answer:**

I monitor event-loop delay using Node.js perf_hooks, particularly monitorEventLoopDelay. I also monitor CPU utilization, API latency and event-loop utilization.

If I detect high event-loop delay, I profile the application to identify synchronous or CPU-intensive operations. I move CPU-heavy work to Worker Threads or background workers, use asynchronous I/O and streaming where appropriate, and then verify the improvement through load testing.

## **12. How can you ensure data consistency in distributed Node.js services?**

Data consistency means ensuring that related operations across services do not leave the system in an incorrect state.

In a distributed architecture, each service may have its own database, so a single traditional database transaction cannot normally cover all services.

**Common techniques:**

1. Idempotency.
2. Distributed transactions or Saga pattern.
3. Message deduplication.
4. Transactional Outbox pattern.
5. Retries with exponential backoff.
6. Optimistic locking.
7. Reconciliation processes.
8. Distributed locks where genuinely required.

### **Example: Banking money transfer**

Suppose a user transfers ₹5,000 from Account A to Account B.

The system needs to:

1. Debit Account A.
2. Credit Account B.
3. Record the transaction.
4. Publish a transaction-completed event.

If a downstream service fails, we must not incorrectly report the transfer as successful or lose track of its state.

**Example: Idempotency**

```javascript
async function transferMoney(request) {
  const existing = await transactionRepository
    .findByIdempotencyKey(request.idempotencyKey);

  if (existing) {
    return existing;
  }

  return transactionRepository.createTransfer({
    fromAccountId: request.fromAccountId,
    toAccountId: request.toAccountId,
    amount: request.amount,
    idempotencyKey: request.idempotencyKey
  });
}
```

This illustrates the idea, but production safety requires more than a read-before-write check. Enforce a unique database constraint on the idempotency key and perform the transfer and its transaction record atomically. Handle concurrent duplicate requests and uncertain outcomes.

### **Example: Saga pattern**

A distributed transfer workflow might involve multiple services:

1. **Validate transfer**
2. **Debit source account**
3. **Credit destination account**
4. **Publish transfer-completed event**

**If a later step fails**

Use a defined compensation or recovery action, such as reversing a completed debit when the business workflow permits it.

**Important senior-level distinction:**

- Idempotency prevents duplicate effects.
- Distributed locks coordinate access to shared resources in selected cases.
- Saga manages multi-service workflows and compensating actions.
- Eventual consistency allows read models to become consistent over time.
- Reconciliation detects and repairs discrepancies.

For financial transfers, prefer strong consistency within the core ledger transaction. Don't use eventual consistency as an excuse for allowing incorrect account balances.

## **13. How do you handle rate limiting in distributed Node.js systems?**

Rate limiting controls how many requests a client can make within a defined period.

It protects APIs from:

- Excessive traffic.
- Brute-force attempts.
- API abuse.
- Resource exhaustion.
- Accidental request spikes.

### **Problem with in-memory rate limiting**

Imagine four Node.js instances:

**Node Server 1**

Own local counter

**Node Server 2**

Own local counter

**Node Server 3**

Own local counter

**Node Server 4**

Own local counter

Each server maintains its own request counter.

If the limit is 100 requests per minute, a client could potentially make 100 requests to each server and exceed the intended overall limit.

### **Solution: Centralized Redis-based rate limiting**

All Node.js instances use a shared Redis store.

**Node API 1**

**Node API 2**

**Node API 3**

**Node API 4**

**Shared Redis**

Centralized counters / expiry

### **Example using **`rate-limiter-flexible`

Install:

```bash
npm install rate-limiter-flexible ioredis
```

Implementation:

```javascript
const { RateLimiterRedis } =
  require("rate-limiter-flexible");

const Redis = require("ioredis");

const redisClient = new Redis(
  process.env.REDIS_URL
);

const rateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "login_limit",
  points: 5,
  duration: 60
});

app.post("/login", async (req, res, next) => {
  try {
    const key = req.ip;

    await rateLimiter.consume(key);

    // Continue with login authentication
    res.json({ message: "Login request accepted" });
  } catch (error) {
    if (error && error.msBeforeNext !== undefined) {
      return res.status(429).json({
        message: "Too many requests",
        retryAfter: Math.ceil(
          error.msBeforeNext / 1000
        )
      });
    }

    next(error);
  }
});
```

This example demonstrates an IP-based login limit. In production:

- Configure trusted proxy settings correctly before relying on `req.ip`.
- Consider limits by both account identifier and IP.
- Use separate policies for login, search and payment endpoints.
- Apply atomic Redis operations.
- Define fail-open or fail-closed behavior for Redis outages based on risk.
- Use an API gateway or WAF for broader traffic protection.

**Common rate-limiting algorithms:**

| Algorithm      | Explanation                                        |
| -------------- | -------------------------------------------------- |
| Fixed window   | Counts requests in fixed time intervals.           |
| Sliding window | Tracks requests over a rolling time period.        |
| Token bucket   | Allows controlled bursts using replenished tokens. |
| Leaky bucket   | Processes requests at a controlled rate.           |

**Interview answer:**

In a distributed Node.js system, I would avoid relying on in-memory rate-limit counters because each instance maintains its own state.

I would use Redis as a centralized store so that all instances share the same counters. For example, we could allow five login attempts per minute per IP, with additional account-level protection. I would also consider token-bucket or sliding-window algorithms, return HTTP 429 when limits are exceeded, and use an API gateway or WAF for edge-level protection.

## **Quick senior-level revision**

| Topic                            | Key point to remember                                            |
| -------------------------------- | ---------------------------------------------------------------- |
| Production best practices        | Security, reliability, observability and graceful shutdown.      |
| Centralized logging              | Collect logs from multiple instances into one platform.          |
| Docker/Kubernetes monitoring     | Monitor pods, CPU, memory, restarts, latency and errors.         |
| Monitoring vs logging vs tracing | Metrics show health; logs show events; traces show request flow. |
| Serverless                       | Automatic scaling and reduced infrastructure management.         |
| Scalable backend                 | Horizontal scaling, caching, queues and optimized databases.     |
| CQRS                             | Separate command operations from query operations.               |
| Loose coupling                   | Dependency injection, interfaces and event-driven communication. |
| Scaling patterns                 | Clustering, load balancing, microservices and queues.            |
| Performance testing              | k6, Artillery, JMeter and Locust.                                |
| Event-loop delay                 | Detect blocking work using `monitorEventLoopDelay`.              |
| Data consistency                 | Idempotency, transactions, Saga, Outbox and reconciliation.      |
| Distributed rate limiting        | Shared Redis counters and HTTP 429 responses.                    |

## **Test your senior-level understanding**

**5 interview questions**

0/5 answered

**1. You run four Node.js instances. Each has an in-memory rate limiter. What is the main problem?**

Counters are shared automatically

Each instance maintains a separate counter

Node.js cannot process concurrent requests

Redis becomes mandatory for every API

**2. Your payment API is slow. Which observability tool helps identify whether the database caused the delay?**

Centralized logging only

Distributed tracing

CDN

PM2

**3. A Node.js API performs CPU-intensive report generation. What is a suitable solution?**

Use more setTimeout calls

Move computation to Worker Threads or background workers

Increase the JSON body limit

Use CORS

**4. Does CQRS require separate read and write databases?**

Always

Never

No, separate models or paths can use the same database

Only with MongoDB

**5. A database commits a payment, but publishing its event fails. Which pattern helps prevent losing the event?**

Singleton

Transactional Outbox

CORS

Clustering

Submit answers

**Senior interview tip:** Don't just explain what Redis, Kubernetes, CQRS or Kafka does. Explain *why you selected it, what problem it solves, what trade-offs it introduces, and how you monitor whether it is working*. That demonstrates architectural understanding rather than memorized definitions.

