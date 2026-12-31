# **5 Advanced Senior Full-Stack Interview Questions – Distributed Systems**

These scenarios cover job scheduling, fault tolerance, API gateway architecture, distributed caching, and reliable order processing.

## **1. Design a distributed job scheduler using Node.js, Redis, and BullMQ**

### **Real-world scenario**

Imagine an e-commerce application that needs to process:

- Order confirmation emails.
- Payment verification.
- Scheduled reports.
- Invoice generation.
- Subscription renewals.
- Failed payment retries.
- Data synchronization.

You have multiple Node.js servers, and jobs must be processed reliably even if one server crashes.

### **Step 1: Understand the architecture**

**Node.js API**

Accepts requests and schedules jobs

**Redis**

Queue state · Delayed jobs · Locks

**Worker 1**

Node.js

**Worker 2**

Node.js

**Worker 3**

Node.js

**External services**

Email · Payment · Reports · Database

### **Step 2: Install BullMQ**

```bash
npm install bullmq ioredis
```

BullMQ uses Redis to coordinate jobs and worker processes.

### **Step 3: Create a queue**

```javascript
// queue.js

import { Queue } from 'bullmq';
import IORedis from 'ioredis';

export const connection = new IORedis(
    process.env.REDIS_URL,
    {
        maxRetriesPerRequest: null
    }
);

export const emailQueue = new Queue('email-queue', {
    connection
});
```

### **Step 4: Add jobs**

```javascript
// producer.js

import { emailQueue } from './queue.js';

async function scheduleEmail() {
    const job = await emailQueue.add(
        'welcome-email',
        {
            userId: 101,
            email: 'user@example.com'
        },
        {
            attempts: 5,

            backoff: {
                type: 'exponential',
                delay: 1000
            },

            removeOnComplete: 1000,
            removeOnFail: 5000
        }
    );

    return job.id;
}

scheduleEmail()
    .then(console.log)
    .catch(console.error);
```

BullMQ supports retries, delayed jobs, repeatable jobs, priorities, and job retention policies.

### **Step 5: Create a worker**

```javascript
// worker.js

import { Worker } from 'bullmq';
import { connection } from './queue.js';

const worker = new Worker(
    'email-queue',

    async job => {
        const { userId, email } = job.data;

        console.log('Processing:', job.id);

        await sendWelcomeEmail(email, userId);

        return {
            success: true,
            userId
        };
    },

    {
        connection,
        concurrency: 10
    }
);

worker.on('completed', job => {
    console.log('Completed:', job.id);
});

worker.on('failed', (job, error) => {
    console.error('Failed:', job?.id, error.message);
});

worker.on('error', error => {
    console.error('Worker error:', error);
});
```

`concurrency: 10` means this worker can process up to ten jobs concurrently. Multiple worker processes can increase the total processing capacity.

### **Step 6: Schedule delayed jobs**

Example: Send a reminder after 30 minutes.

```javascript
await emailQueue.add(
    'payment-reminder',
    {
        orderId: 5001
    },
    {
        delay: 30 * 60 * 1000
    }
);
```

### **Step 7: Schedule recurring jobs**

Example: Generate a daily report.

```javascript
await emailQueue.add(
    'daily-report',
    {
        reportType: 'sales'
    },
    {
        repeat: {
            pattern: '0 9 * * *'
        }
    }
);
```

This example schedules the job at 9 AM according to the scheduler's configured timezone. Define timezone behavior explicitly in production.

### **Step 8: Handle duplicate jobs**

Suppose an API request is submitted twice.

You can use a deterministic job ID:

```javascript
await emailQueue.add(
    'welcome-email',
    {
        userId: 101
    },
    {
        jobId: 'welcome-user-101'
    }
);
```

This helps prevent duplicate queued jobs while the existing job remains in the queue.

However, it does not guarantee that an external operation executes exactly once. The worker must still use idempotency controls.

### **Step 9: Production failure handling**

| Failure              | Solution                                                       |
| -------------------- | -------------------------------------------------------------- |
| Worker crashes       | BullMQ detects stalled jobs and can recover them               |
| Redis restart        | Redis persistence and suitable high-availability configuration |
| External API failure | Retry with backoff                                             |
| Duplicate job        | Deterministic job ID and business idempotency                  |
| Long-running job     | Job progress and suitable lock settings                        |
| Poison job           | Failed-job handling and dead-letter workflow                   |
| Too many jobs        | Worker concurrency and horizontal scaling                      |
| Graceful shutdown    | Stop accepting work and close workers cleanly                  |

**Senior-level consideration:** A distributed scheduler generally provides reliable, retryable job execution—not a guarantee that an external side effect happens exactly once. Design every worker to tolerate duplicate execution.

**Interview takeaway:** BullMQ manages scheduling and queue coordination; Redis stores queue state; Node.js workers execute jobs; external operations need independent idempotency.

## **2. Implement a circuit breaker in JavaScript with closed, open, and half-open states**

### **Real-world scenario**

Your React application calls a backend service through Node.js.

The service becomes unavailable.

If every incoming request continues calling it, the system may become overloaded.

A circuit breaker prevents repeated requests to an unhealthy service.

### **Understand the three states**

## **CLOSED**

Requests are allowed. Failures are counted.

Failure threshold reached

## **OPEN**

Requests fail fast without calling the service.

Recovery timeout expires

## **HALF-OPEN**

Allow a limited number of test requests.

Success

Return to CLOSED

Failure

Return to OPEN

### **Implementation**

```javascript
class CircuitBreaker {
    constructor(options = {}) {
        this.failureThreshold = options.failureThreshold ?? 3;
        this.resetTimeout = options.resetTimeout ?? 5000;
        this.halfOpenMaxCalls = options.halfOpenMaxCalls ?? 1;

        this.state = 'CLOSED';
        this.failureCount = 0;
        this.halfOpenCalls = 0;
        this.nextAttempt = 0;
    }

    async execute(fn) {
        if (this.state === 'OPEN') {
            if (Date.now() < this.nextAttempt) {
                throw new Error('Circuit breaker is OPEN');
            }

            this.state = 'HALF_OPEN';
            this.halfOpenCalls = 0;
        }

        if (this.state === 'HALF_OPEN') {
            if (this.halfOpenCalls >= this.halfOpenMaxCalls) {
                throw new Error('Circuit breaker is HALF_OPEN');
            }

            this.halfOpenCalls++;
        }

        try {
            const result = await fn();

            this.onSuccess();

            return result;
        } catch (error) {
            this.onFailure();

            throw error;
        }
    }

    onSuccess() {
        this.failureCount = 0;

        if (this.state === 'HALF_OPEN') {
            this.state = 'CLOSED';
            this.halfOpenCalls = 0;
        }
    }

    onFailure() {
        this.failureCount++;

        if (
            this.state === 'HALF_OPEN' ||
            this.failureCount >= this.failureThreshold
        ) {
            this.state = 'OPEN';
            this.nextAttempt = Date.now() + this.resetTimeout;
            this.halfOpenCalls = 0;
        }
    }
}
```

### **Usage**

```javascript
const breaker = new CircuitBreaker({
    failureThreshold: 3,
    resetTimeout: 5000,
    halfOpenMaxCalls: 1
});

async function getUsers() {
    return breaker.execute(async () => {
        const response = await fetch('/api/users');

        if (!response.ok) {
            throw new Error('User service failed');
        }

        return response.json();
    });
}
```

### **Dry run**

Assume:

```javascript
failureThreshold = 3;
resetTimeout = 5000;
```

| Request | Result                               | Circuit state |
| ------- | ------------------------------------ | ------------- |
| 1       | Failure                              | CLOSED        |
| 2       | Failure                              | CLOSED        |
| 3       | Failure                              | OPEN          |
| 4       | Rejected immediately                 | OPEN          |
| 5       | After timeout, test request succeeds | CLOSED        |

### **Important improvements for production**

The implementation above illustrates the basic state machine. A production circuit breaker should also consider:

1. Concurrent half-open requests and synchronization.
2. Request timeouts.
3. Which errors count as failures.
4. Rolling time windows instead of an unlimited historical failure counter.
5. Slow-call thresholds.
6. Metrics and logging.
7. Fallback responses where appropriate.
8. A way to manually reset or inspect the breaker.

A particularly important detail: a circuit breaker is usually maintained per downstream service or dependency. A single global breaker for unrelated services can cause unnecessary outages.

**Interview takeaway:** Retry tries to recover from temporary failure; a circuit breaker prevents repeated calls when a dependency is unhealthy. They complement each other.

## **3. Design an API gateway with authentication, rate limiting, caching, and request tracing**

### **Real-world scenario**

Imagine an e-commerce application with several backend services:

- User service
- Product service
- Order service
- Payment service
- Inventory service

Instead of allowing React to communicate independently with every backend service, route requests through an API gateway.

### **Step 1: Architecture**

**React frontend**

**API Gateway**

Authentication · Rate limiting · Caching · Tracing

**User service**

**Product service**

**Order service**

**Payment service**

Shared infrastructure

Redis · Observability

### **Step 2: Responsibilities of the gateway**

| Feature         | Responsibility                        |
| --------------- | ------------------------------------- |
| Authentication  | Validate user identity                |
| Authorization   | Enforce gateway-level access policies |
| Rate limiting   | Prevent excessive requests            |
| Caching         | Cache eligible responses              |
| Routing         | Forward requests to services          |
| Request tracing | Track requests across services        |
| Logging         | Record request metadata               |
| Load balancing  | Distribute traffic                    |

### **Step 3: Implement a simple Node.js gateway**

Install:

```bash
npm install express http-proxy-middleware ioredis
```

Example:

```javascript
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

app.use(express.json());

// Authentication
app.use(async (req, res, next) => {
    try {
        const user = await authenticateRequest(req);

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized'
            });
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
});

// Product service routing
app.use(
    '/api/products',
    createProxyMiddleware({
        target: 'http://product-service:3001',
        changeOrigin: true
    })
);

// Order service routing
app.use(
    '/api/orders',
    createProxyMiddleware({
        target: 'http://order-service:3002',
        changeOrigin: true
    })
);

app.listen(3000);
```

This is a simplified starting point. Production middleware ordering, header forwarding, body parsing, timeouts, and proxy error handling need deliberate configuration.

### **Step 4: Add authentication**

The gateway validates the session or access token.

Example conceptual middleware:

```javascript
async function authenticate(req, res, next) {
    const token = extractBearerToken(req);

    if (!token) {
        return res.status(401).json({
            message: 'Missing authentication'
        });
    }

    try {
        req.user = await verifyAccessToken(token);
        next();
    } catch {
        return res.status(401).json({
            message: 'Invalid authentication'
        });
    }
}
```

Security considerations:

- Verify token signature, issuer, audience, and expiration.
- Do not trust user IDs supplied in request headers.
- Use TLS between services.
- Ensure downstream services enforce authorization too, especially when they can be accessed through other paths.
- Avoid logging tokens or sensitive request data.

### **Step 5: Add Redis rate limiting**

Use a shared Redis counter so limits apply across gateway instances.

For example:

```plaintext
User 101 → 100 requests/minute
User 102 → 100 requests/minute
```

The gateway calls the atomic Redis rate-limiting operation discussed in question 2.

If the limit is exceeded:

```javascript
return res.status(429).json({
    message: 'Rate limit exceeded'
});
```

You can apply different limits to different endpoints.

For example, a payment creation endpoint might have a stricter limit than a product listing endpoint.

### **Step 6: Add response caching**

Product catalog responses are often cacheable.

Example:

```javascript
async function productCache(req, res, next) {
    const key = `products:${req.originalUrl}`;

    try {
        const cached = await redis.get(key);

        if (cached) {
            res.set('X-Cache', 'HIT');
            return res.json(JSON.parse(cached));
        }

        const originalJson = res.json.bind(res);

        res.json = async body => {
            await redis.set(
                key,
                JSON.stringify(body),
                'EX',
                60
            );

            res.set('X-Cache', 'MISS');

            return originalJson(body);
        };

        next();
    } catch (error) {
        // Cache failure should not necessarily break
        // an otherwise healthy read request.
        next();
    }
}
```

This is illustrative middleware; asynchronous response interception should be implemented carefully in production. In particular, cache writes should not accidentally delay or corrupt response handling.

**What should not be cached blindly?**

- Payment responses.
- Private customer records.
- User-specific account information.
- Responses containing sensitive data.
- Requests whose authorization context is not represented in the cache key.

Cache keys must include the relevant tenant, user, locale, query parameters, or authorization scope when these affect the response.

### **Step 7: Add distributed tracing**

A request may travel through:

```plaintext
React
  ↓
API Gateway
  ↓
Order Service
  ↓
Inventory Service
  ↓
Payment Service
```

Without tracing, debugging a slow request is difficult.

Use a correlation ID or distributed tracing standard such as OpenTelemetry.

Simplified correlation ID middleware:

```javascript
import { randomUUID } from 'node:crypto';

function requestTracing(req, res, next) {
    const traceId = randomUUID();

    req.traceId = traceId;

    res.setHeader('X-Request-ID', traceId);

    console.log({
        traceId,
        method: req.method,
        path: req.path,
        timestamp: new Date().toISOString()
    });

    next();
}
```

Propagate trace context to downstream services.

For production distributed tracing, use W3C Trace Context headers and OpenTelemetry instrumentation rather than generating unrelated IDs independently at every service.

### **Step 8: Handle gateway failures**

| Problem                    | Solution                   |
| -------------------------- | -------------------------- |
| Backend unavailable        | Circuit breaker            |
| Too many requests          | Redis rate limiter         |
| Slow backend               | Request timeout            |
| Repeated GET requests      | Caching                    |
| Gateway crash              | Multiple gateway instances |
| Unauthorized request       | Authentication middleware  |
| Slow request investigation | Distributed tracing        |
| Cache outage               | Controlled cache bypass    |
| Large request payload      | Request size limits        |

### **Senior-level interview question: Should all business logic live in the gateway?**

No.

The gateway should handle cross-cutting concerns such as routing, authentication, rate limiting, and observability.

Business logic should remain in the relevant domain services.

**Interview takeaway:** An API gateway centralizes access to backend services, but it should not become a monolithic business-logic layer or a single point of failure.

## **4. How would you implement distributed caching with Redis and prevent cache stampedes?**

### **Real-world scenario**

Imagine a product API receives 10,000 requests for the same popular product.

The database query is expensive.

Without caching:

```plaintext
10,000 requests
       ↓
10,000 database queries
       ↓
Database overload
```

With Redis caching:

```plaintext
10,000 requests
       ↓
     Redis
       ↓
Most requests return cached data
       ↓
Only cache misses reach database
```

### **Step 1: Understand cache-aside architecture**

Cache-aside is one of the most common caching strategies.

```plaintext
Request
   ↓
Check Redis
   ↓
Cache hit?
  /     \
Yes      No
 |        |
Return   Query DB
          |
       Store in Redis
          |
        Return
```

### **Step 2: Implement basic cache-aside**

```javascript
async function getProduct(productId) {
    const key = `product:${productId}`;

    // 1. Check Redis
    const cached = await redis.get(key);

    if (cached) {
        return JSON.parse(cached);
    }

    // 2. Query database
    const product = await db.product.findUnique({
        where: {
            id: productId
        }
    });

    if (!product) {
        return null;
    }

    // 3. Store result in Redis
    await redis.set(
        key,
        JSON.stringify(product),
        'EX',
        300
    );

    return product;
}
```

This caches a product for five minutes.

### **Step 3: Understand cache stampede**

Suppose a popular product's cache expires.

At that moment, 10,000 requests arrive.

All requests observe a cache miss and query the database simultaneously.

This is called a cache stampede.

Without protection

**Cache expires**

Request 1

**DB query**

Request 2

**DB query**

Request 3

**DB query**

Many simultaneous misses can overload the database.

### **Step 4: Solution 1 – Distributed lock using Redis**

Allow only one request to rebuild the cache.

Other requests wait briefly or use a stale value.

Acquire a lock:

```javascript
const lockKey = `lock:product:${productId}`;

const lockValue = crypto.randomUUID();

const acquired = await redis.set(
    lockKey,
    lockValue,
    'NX',
    'PX',
    10000
);
```

- `NX`: Set only if the key does not exist.
- `PX`: Lock expiry in milliseconds.

If acquired:

1. Query the database.
2. Update the cache.
3. Release the lock.

Release the lock safely using a Lua script:

```lua
if redis.call('GET', KEYS[1]) == ARGV[1] then
    return redis.call('DEL', KEYS[1])
end

return 0
```

The comparison prevents one process from deleting a lock that another process acquired after the original lock expired.

### **Step 5: Complete cache rebuild example**

```javascript
async function getProductWithLock(productId) {
    const key = `product:${productId}`;
    const lockKey = `lock:${key}`;
    const cached = await redis.get(key);

    if (cached) {
        return JSON.parse(cached);
    }

    const lockValue = crypto.randomUUID();

    const acquired = await redis.set(
        lockKey,
        lockValue,
        'NX',
        'PX',
        10000
    );

    if (acquired) {
        try {
            // Check again after acquiring the lock.
            const secondCheck = await redis.get(key);

            if (secondCheck) {
                return JSON.parse(secondCheck);
            }

            const product = await db.product.findUnique({
                where: { id: productId }
            });

            if (product) {
                await redis.set(
                    key,
                    JSON.stringify(product),
                    'EX',
                    300
                );
            }

            return product;
        } finally {
            await redis.eval(
                `
                if redis.call('GET', KEYS[1]) == ARGV[1] then
                    return redis.call('DEL', KEYS[1])
                end
                return 0
                `,
                1,
                lockKey,
                lockValue
            );
        }
    }

    // Another process is rebuilding the cache.
    // Wait briefly for its result.
    for (let i = 0; i < 10; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));

        const value = await redis.get(key);

        if (value) {
            return JSON.parse(value);
        }
    }

    throw new Error('Cache rebuild is taking too long');
}
```

This example needs production safeguards:

- The lock lifetime must cover the expected rebuild duration.
- A lock may expire while its owner is still querying the database.
- The waiting requests need a fallback or timeout policy.
- Use a database timeout and bounded retries.
- For long-running rebuilds, consider lock renewal or fencing tokens.

### **Step 6: Solution 2 – Stale-while-revalidate**

This approach serves an older cached value while a background task refreshes it.

Example:

```javascript
{
    data: {
        id: 101,
        name: 'Laptop'
    },
    expiresAt: 1800000000000,
    staleUntil: 1800000060000
}
```

Behavior:

| Cache state      | Action                                     |
| ---------------- | ------------------------------------------ |
| Fresh            | Return cached value                        |
| Stale but usable | Return old value and refresh in background |
| Fully expired    | Rebuild cache                              |

This is useful for product catalogs, dashboards, and other data where a short period of staleness is acceptable.

Do not use stale data for operations that require current financial balances, authorization decisions, or inventory reservations.

### **Step 7: Other stampede-prevention techniques**

| Technique              | Description                                |
| ---------------------- | ------------------------------------------ |
| Distributed locking    | One process rebuilds a key                 |
| TTL jitter             | Randomize expiration times                 |
| Stale-while-revalidate | Serve older data during refresh            |
| Request coalescing     | Combine concurrent misses in one process   |
| Prewarming             | Populate cache before expiry               |
| Negative caching       | Cache selected not-found responses briefly |

TTL jitter example:

```javascript
const baseTTL = 300;
const jitter = Math.floor(Math.random() * 60);

await redis.set(
    key,
    JSON.stringify(product),
    'EX',
    baseTTL + jitter
);
```

This helps avoid many unrelated cache entries expiring at the same time.

### **Step 8: Cache invalidation**

Suppose a product is updated.

You must prevent the cache from continuing to serve an outdated product.

Simple strategy:

```javascript
async function updateProduct(productId, updates) {
    const product = await db.product.update({
        where: { id: productId },
        data: updates
    });

    await redis.del(`product:${productId}`);

    return product;
}
```

For critical systems, consider transactional outbox events or versioned cache keys so that a database update and cache invalidation cannot silently become inconsistent.

### **Cache strategy comparison**

| Strategy      | Main characteristic                          |
| ------------- | -------------------------------------------- |
| Cache-aside   | Application controls cache reads and writes  |
| Write-through | Update cache as part of the write path       |
| Write-behind  | Write to cache first, persist asynchronously |
| Read-through  | Cache layer loads missing data               |
| Refresh-ahead | Refresh before expiry                        |

**Interview takeaway:** Redis improves read performance, but production caching requires a deliberate strategy for stampedes, invalidation, stale data, lock expiry, and Redis failure.

## **5. Design an order-processing system using Kafka, database transactions, outbox, and saga patterns**

### **Real-world scenario**

Imagine an e-commerce application where a customer places an order.

The system must:

1. Create the order.
2. Reserve inventory.
3. Process payment.
4. Confirm the order.
5. Send a confirmation notification.

The challenge is that each operation belongs to a different service and potentially a different database.

You cannot depend on one traditional database transaction to cover all services.

### **Step 1: Understand the architecture**

**React application**

Customer places an order

**Order service**

Order database + transactional outbox

**Kafka**

Order events

**Inventory service**

Reserve stock

**Payment service**

Authorize payment

**Notification service**

Send confirmation

**Order coordinator**

Manage workflow

### **Step 2: Define the order lifecycle**

Example order states:

```javascript
const ORDER_STATUS = {
    PENDING: 'PENDING',
    INVENTORY_RESERVED: 'INVENTORY_RESERVED',
    PAYMENT_PROCESSING: 'PAYMENT_PROCESSING',
    CONFIRMED: 'CONFIRMED',
    FAILED: 'FAILED',
    CANCELLED: 'CANCELLED'
};
```

Possible flow:

```plaintext
PENDING
   |
   v
INVENTORY_RESERVED
   |
   v
PAYMENT_PROCESSING
   |
   +------ Payment success ------> CONFIRMED
   |
   +------ Payment failure ------> CANCELLED
                                     |
                                     v
                              Release inventory
```

### **Step 3: Create the order and outbox event in one transaction**

A common problem is the dual-write problem.

Consider:

```javascript
await db.orders.create(order);

await kafka.send({
    topic: 'order-events',
    messages: [...]
});
```

What if the database succeeds but Kafka fails?

The order exists, but downstream services never receive the event.

What if Kafka succeeds but the database transaction fails?

Downstream services receive an event for an order that does not exist.

The transactional outbox pattern solves this.

Example database tables:

```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    status VARCHAR(50) NOT NULL,
    total_amount DECIMAL(12, 2) NOT NULL
);

CREATE TABLE outbox_events (
    event_id VARCHAR(100) PRIMARY KEY,
    aggregate_id BIGINT NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    payload JSONB NOT NULL,
    published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Create both records in one transaction:

```sql
BEGIN;

INSERT INTO orders (
    id,
    user_id,
    status,
    total_amount
)
VALUES (
    5001,
    101,
    'PENDING',
    5000
);

INSERT INTO outbox_events (
    event_id,
    aggregate_id,
    event_type,
    payload
)
VALUES (
    'evt-1001',
    5001,
    'ORDER_CREATED',
    '{"orderId":5001,"totalAmount":5000}'
);

COMMIT;
```

Now the order and its event are stored atomically.

### **Step 4: Publish outbox events to Kafka**

A separate publisher reads unpublished outbox records.

Simplified example:

```javascript
async function publishOutboxEvents() {
    const events = await db.query(`
        SELECT *
        FROM outbox_events
        WHERE published = false
        ORDER BY created_at
        LIMIT 100
    `);

    for (const event of events.rows) {
        await kafkaProducer.send({
            topic: 'order-events',

            messages: [{
                key: String(event.aggregate_id),
                value: JSON.stringify({
                    eventId: event.event_id,
                    eventType: event.event_type,
                    payload: event.payload
                })
            }]
        });

        await db.query(
            `
            UPDATE outbox_events
            SET published = true
            WHERE event_id = $1
            `,
            [event.event_id]
        );
    }
}
```

This is a conceptual implementation. Multiple publishers require safe claiming of rows, for example with `FOR UPDATE SKIP LOCKED`, and a lease or claim mechanism.

There is still a possible duplicate publication if Kafka accepts the event and the publisher crashes before marking it published.

Therefore, downstream consumers must be idempotent.

For higher throughput, the outbox can also be published using change-data capture (CDC), for example through Debezium.

### **Step 5: Inventory service consumes the event**

The inventory service receives:

```javascript
{
    eventId: 'evt-1001',
    eventType: 'ORDER_CREATED',
    payload: {
        orderId: 5001,
        productId: 101,
        quantity: 2
    }
}
```

It reserves inventory.

A safe SQL operation:

```sql
UPDATE inventory
SET available_quantity = available_quantity - 2
WHERE product_id = 101
  AND available_quantity >= 2;
```

If one row is updated, stock was reserved.

If zero rows are updated, there is insufficient stock.

The inventory service should update its own database and write an `INVENTORY_RESERVED` or `INVENTORY_FAILED` outbox event in the same transaction.

### **Step 6: Payment service processes the event**

If inventory reservation succeeds, the order workflow requests payment authorization.

Example:

```javascript
{
    eventId: 'evt-1002',
    eventType: 'INVENTORY_RESERVED',
    payload: {
        orderId: 5001,
        amount: 5000
    }
}
```

The payment service:

1. Validates the event.
2. Checks whether it has already processed the request.
3. Calls the payment provider using a stable idempotency key.
4. Stores the payment result.
5. Publishes `PAYMENT_SUCCESS` or `PAYMENT_FAILED`.

Example:

```javascript
async function processPayment(event) {
    const result = await paymentProvider.authorize({
        amount: event.payload.amount,
        idempotencyKey: `order-${event.payload.orderId}`
    });

    return result;
}
```

The payment provider must support the idempotency mechanism used here. If it does not, the payment service needs another reconciliation strategy to handle uncertain outcomes.

### **Step 7: Understand the Saga pattern**

The Saga pattern coordinates a business transaction across multiple independent services.

Each service performs a local transaction.

If a later operation fails, the workflow executes compensating actions for previously completed steps.

Example:

| Step | Action            | Compensation                             |
| ---- | ----------------- | ---------------------------------------- |
| 1    | Create order      | Cancel order                             |
| 2    | Reserve inventory | Release inventory                        |
| 3    | Authorize payment | Void authorization                       |
| 4    | Confirm order     | Initiate cancellation workflow if needed |

**Successful Saga**

1. Order created
2. Inventory reserved
3. Payment authorized
4. Order confirmed

**Failed Saga**

1. Order created
2. Inventory reserved
3. Payment failed
4. Release inventory
5. Cancel order

Important: A compensation is not necessarily a literal rollback of history.

For example, if a payment has already been captured, the compensation may be a refund rather than deleting the original payment record.

### **Step 8: Choreography vs orchestration**

There are two common Saga implementation approaches.

**A. Choreography**

Each service listens for events and publishes the next event.

```plaintext
Order Service
     |
 ORDER_CREATED
     v
Inventory Service
     |
 INVENTORY_RESERVED
     v
Payment Service
     |
 PAYMENT_SUCCESS
     v
Order Service
     |
 ORDER_CONFIRMED
```

Advantages:

- Services communicate through events.
- No central coordinator.
- Teams can own their own workflows.

Disadvantages:

- Workflow becomes difficult to understand as the number of services increases.
- Debugging event chains is harder.
- Business process state can become scattered.

**B. Orchestration**

A central Saga orchestrator manages the workflow.

```plaintext
          Order Saga
              |
       Reserve inventory
              |
       Authorize payment
              |
        Confirm order
              |
         Notify user
```

If payment fails:

```plaintext
Payment failure
       |
Release inventory
       |
Cancel order
       |
Notify user
```

Advantages:

- Centralized workflow visibility.
- Easier to manage compensating actions.
- Clear state transitions.

Disadvantages:

- Orchestrator introduces another service to maintain.
- Workflow design needs careful versioning and recovery.

For a complex order-processing system, orchestration is often easier to operate and troubleshoot.

### **Step 9: Implement a simplified Saga orchestrator**

```javascript
async function processOrder(order) {
    let inventoryReserved = false;
    let paymentAuthorized = false;

    try {
        await inventoryService.reserve(order);
        inventoryReserved = true;

        await paymentService.authorize(order);
        paymentAuthorized = true;

        await orderService.confirm(order.id);

        return {
            status: 'CONFIRMED'
        };

    } catch (error) {
        if (paymentAuthorized) {
            await paymentService.voidAuthorization(order);
        }

        if (inventoryReserved) {
            await inventoryService.release(order);
        }

        await orderService.cancel(order.id);

        throw error;
    }
}
```

This illustrates the business sequence, but it is not a production distributed Saga by itself.

In production, the orchestrator must persist workflow state after each successful step. It must resume after crashes, make commands idempotent, handle timeouts and uncertain responses, and execute compensations with retries.

### **Step 10: Handle failure scenarios**

| Failure                                                   | Solution                                                   |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| Kafka temporarily unavailable                             | Outbox retries publication                                 |
| Duplicate event                                           | Idempotent consumer                                        |
| Inventory unavailable                                     | Retry or reject reservation                                |
| Payment timeout                                           | Query provider using transaction reference before retrying |
| Payment failure                                           | Release inventory and cancel order                         |
| Worker crashes                                            | Resume persisted Saga state                                |
| Compensation fails                                        | Retry and alert operations team                            |
| Events arrive out of order                                | Validate workflow state and event sequence                 |
| Database commit succeeds but event publication fails      | Transactional outbox                                       |
| Consumer processes event but crashes before offset commit | Idempotent processing                                      |

### **Step 11: Use event ordering and partitioning**

For order workflows, events belonging to the same order should generally be keyed by the order ID.

Example:

```javascript
await producer.send({
    topic: 'order-events',

    messages: [{
        key: String(orderId),
        value: JSON.stringify(event)
    }]
});
```

This helps ensure events with the same key are assigned to the same Kafka partition, preserving their partition order.

However, multiple producers and services can still generate logically out-of-order events. Include:

- Event ID.
- Aggregate ID.
- Event type.
- Aggregate version or sequence.
- Timestamp.
- Correlation ID.

Consumers should validate expected state transitions rather than relying only on timestamps.

### **Step 12: Monitor the workflow**

Important production metrics:

| Metric                         | Why it matters                        |
| ------------------------------ | ------------------------------------- |
| Order completion time          | Measures overall workflow performance |
| Kafka consumer lag             | Detects processing delays             |
| Outbox backlog                 | Detects publication problems          |
| Payment failure rate           | Detects payment issues                |
| Inventory reservation failures | Detects stock problems                |
| Compensation failure rate      | Detects incomplete recovery           |
| Duplicate event count          | Detects delivery/retry behavior       |
| Stuck Saga count               | Finds workflows needing intervention  |

**Interview takeaway:** The transactional outbox solves reliable event publication from a database transaction. Idempotent consumers handle duplicate delivery. The Saga pattern coordinates multiple service transactions and compensations when a distributed business operation fails.

