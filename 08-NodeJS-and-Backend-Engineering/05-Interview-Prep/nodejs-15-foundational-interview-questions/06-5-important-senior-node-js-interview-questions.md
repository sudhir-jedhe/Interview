# **5 Important Senior Node.js Interview Questions – Production-Level Answers**

These five questions are particularly important for a senior Node.js developer because they test how you handle production failures, application stability, security, scalability, and architecture.

I'll explain each with practical Node.js code and banking application scenarios.

## **1. Difference between **`uncaughtException`** and **`unhandledRejection`

Both are related to errors that are not handled properly, but they occur in different situations.

| `uncaughtException`                                                             | `unhandledRejection`                                                                                             |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Occurs when a synchronous exception escapes the call stack without being caught | Occurs when a Promise is rejected without an appropriate rejection handler                                       |
| Related to uncaught JavaScript exceptions                                       | Related to unhandled Promise rejections                                                                          |
| Can leave application state inconsistent                                        | Can indicate missing asynchronous error handling                                                                 |
| Application should generally shut down safely                                   | Depends on Node.js version and rejection configuration; modern Node.js defaults to throwing unhandled rejections |

**Example 1: uncaughtException**

```javascript
setTimeout(() => {
  throw new Error("Unexpected application error");
}, 1000);

console.log("Application started");
```

The exception occurs inside the timer callback and is not caught.

**Example 2: unhandledRejection**

```javascript
Promise.reject(
  new Error("Database connection failed")
);
```

The Promise is rejected without a rejection handler.

**How to monitor them:**

```javascript
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);

  // Start controlled shutdown.
  process.exitCode = 1;
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection:", reason);
});
```

Production warning

Do not treat these process-level handlers as a way to recover and continue normal application operation after an uncaught exception.

An uncaught exception may leave the application in an inconsistent state.

**Recommended production approach:**

1. Log the error.
2. Send the error to monitoring tools.
3. Stop accepting new requests.
4. Attempt bounded graceful shutdown.
5. Let the process manager or container orchestrator restart the application.

**Real-world banking scenario:**

Suppose a payment API encounters an unexpected error while updating transaction state.

If the exception escapes the request handler, I would not assume the application is safe to continue. I would capture diagnostics, initiate controlled shutdown, and rely on transaction integrity and idempotency mechanisms to protect payment processing during recovery.

**Interview-ready answer:**

"I use try/catch and centralized error handling for expected application errors. At the process level, I monitor uncaught exceptions and unhandled Promise rejections. If an uncaught exception occurs, I log it and initiate graceful shutdown rather than continuing in a potentially inconsistent state."

## **2. What happens if an EventEmitter has too many listeners?**

Node.js EventEmitter has a default maximum listener threshold of **10 listeners per event**.

If more than 10 listeners are registered for the same event, Node.js emits a `MaxListenersExceededWarning`.

Important: This is a warning, not a hard limit. Listeners are still registered.

**Example:**

```javascript
const EventEmitter = require("events");

const emitter = new EventEmitter();

for (let i = 0; i < 15; i++) {
  emitter.on("payment", () => {
    console.log("Payment event:", i);
  });
}
```

You may see a warning similar to:

```plaintext
MaxListenersExceededWarning:
Possible EventEmitter memory leak detected.
15 payment listeners added.
```

**Why does this happen?**

Consider this situation:

```javascript
function processPayment(emitter) {
  emitter.on("payment", () => {
    console.log("Payment processed");
  });
}

const emitter = new EventEmitter();

for (let i = 0; i < 1000; i++) {
  processPayment(emitter);
}
```

Every time `processPayment()` executes, it registers another listener.

If those listeners are never removed, memory usage can increase over time.

**How to fix it?**

Approach 1: Use `once()` when an event should be handled only once.

```javascript
emitter.once("payment", () => {
  console.log("Payment processed");
});
```

Approach 2: Remove listeners when they are no longer required.

```javascript
function paymentHandler() {
  console.log("Payment processed");
}

emitter.on("payment", paymentHandler);

// Later
emitter.off("payment", paymentHandler);
```

Approach 3: Investigate whether listeners are being registered repeatedly inside request handlers or recurring functions.

You can also inspect listener counts:

```javascript
console.log(
  emitter.listenerCount("payment")
);
```

**Should we increase the listener limit?**

```javascript
emitter.setMaxListeners(20);
```

Only increase the limit if the application genuinely requires more listeners and you have verified their lifecycle.

Increasing the limit does not fix a memory leak.

**Real-world banking scenario:**

Suppose every customer request registers a payment-success listener on a global EventEmitter.

After thousands of requests, listeners accumulate and consume memory.

I would move listener registration to application initialization where appropriate, use request-scoped emitters when needed, and remove listeners when their lifecycle ends.

**Senior-level interview point:** EventEmitter listeners can retain references to objects through closures, preventing garbage collection. This can cause memory leaks even if the listeners themselves look small.

## **3. How do you implement centralized error handling in Express?**

Centralized error handling means handling application errors in one common place instead of writing separate error-handling logic in every API route.

Express provides error-handling middleware with four parameters:

```javascript
(err, req, res, next)
```

**Why do we need centralized error handling?**

- Avoid duplicate error-handling code.
- Maintain consistent API error responses.
- Log errors in one place.
- Avoid exposing internal implementation details.
- Handle operational and unexpected errors consistently.

### **Step 1: Create a custom error class**

```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.status = "fail";
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
```

### **Step 2: Create a controller**

```javascript
const AppError = require("./AppError");

async function getAccount(req, res, next) {
  try {
    const account = await Account.findById(
      req.params.accountId
    );

    if (!account) {
      return next(
        new AppError("Account not found", 404)
      );
    }

    res.status(200).json({
      success: true,
      data: account
    });

  } catch (error) {
    next(error);
  }
}

module.exports = { getAccount };
```

### **Step 3: Create centralized error middleware**

```javascript
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  console.error({
    message: err.message,
    stack: err.stack,
    path: req.originalUrl
  });

  res.status(statusCode).json({
    success: false,
    message:
      err.isOperational
        ? err.message
        : "Internal server error"
  });
}

module.exports = errorHandler;
```

### **Step 4: Register middleware in Express**

```javascript
const express = require("express");
const app = express();

const { getAccount } = require("./controller");
const errorHandler = require("./errorHandler");

app.use(express.json());

app.get("/accounts/:accountId", getAccount);

// Always register error middleware after routes.
app.use(errorHandler);

app.listen(3000);
```

### **Execution flow**

Incoming request

Route / Controller

Error occurs

next(error)

Centralized error middleware

Consistent JSON error response

**Important senior-level points:**

1. Express 4 requires explicit forwarding of rejected async operations, commonly through `try/catch` or an async wrapper.
2. Express 5 automatically forwards rejected Promises returned by route handlers and middleware to error middleware.
3. Always put error middleware after route registration.
4. If headers have already been sent, delegate to Express's default error handler using `next(err)`.
5. Never expose stack traces, SQL errors, database credentials, or internal implementation details to clients.

**Real-world banking scenario:**

Suppose a customer requests an account that does not exist.

The controller passes a 404 error to the centralized handler. The handler returns a consistent response:

```json
{
  "success": false,
  "message": "Account not found"
}
```

For unexpected database failures, the client receives a generic 500 response while the internal error is securely logged.

**Interview-ready answer:**

"I implement centralized error handling using Express error middleware. Controllers forward errors using next(error), and the error middleware determines the appropriate HTTP status, logs diagnostic information, and returns a consistent response. I also distinguish operational errors from unexpected programming errors."

## **4. How do you prevent memory leaks in a long-running Node.js application?**

A memory leak occurs when an application retains references to objects that are no longer needed.

Because those objects remain reachable, the garbage collector cannot release their memory.

Over time, memory usage increases and may eventually cause the application to crash with an out-of-memory error.

### **Common causes of memory leaks**

| Cause                | Example                             | Solution                            |
| -------------------- | ----------------------------------- | ----------------------------------- |
| Global variables     | Storing every request globally      | Avoid unnecessary global references |
| Unbounded cache      | Cache grows indefinitely            | TTL, LRU, size limits               |
| Event listeners      | Listeners repeatedly registered     | Remove unused listeners             |
| Timers               | Intervals never cleared             | `clearInterval()`                   |
| Closures             | Retaining large objects             | Release unnecessary references      |
| Large buffers        | Holding file contents unnecessarily | Stream and release references       |
| Unclosed connections | DB or socket resources remain open  | Proper cleanup                      |

### **Example 1: Unbounded cache**

Memory leak risk

```javascript
const cache = new Map();

function storeUser(user) {
  cache.set(user.id, user);
}
```

If millions of users are added and never removed, memory usage keeps growing.

**Solution: Use a bounded cache with expiration.**

For example, using an LRU cache:

```bash
npm install lru-cache
```

```javascript
const { LRUCache } = require("lru-cache");

const cache = new LRUCache({
  max: 1000,
  ttl: 1000 * 60 * 5
});

function storeUser(user) {
  cache.set(user.id, user);
}
```

This limits the number of cached entries and gives them an expiration time.

### **Example 2: Event listener leak**

Problem:

```javascript
function addPaymentListener(emitter) {
  emitter.on("payment", () => {
    console.log("Payment received");
  });
}
```

Calling this repeatedly adds more listeners.

Solution:

```javascript
function paymentHandler() {
  console.log("Payment received");
}

emitter.on("payment", paymentHandler);

// Remove when no longer needed
emitter.off("payment", paymentHandler);
```

### **Example 3: Timer leak**

Problem:

```javascript
function startMonitoring() {
  setInterval(() => {
    console.log("Monitoring application");
  }, 1000);
}
```

If monitoring is started repeatedly without stopping previous timers, they accumulate.

Solution:

```javascript
const timer = setInterval(() => {
  console.log("Monitoring application");
}, 1000);

// When monitoring is no longer needed
clearInterval(timer);
```

### **How do you identify a memory leak in production?**

I would follow this process:

1. **Monitor memory usage**

   Track `heapUsed`, `heapTotal`, `external`, and RSS over time.
2. **Check garbage collection behavior**

   Determine whether memory returns to a stable level after garbage collection.
3. **Capture heap snapshots**

   Use Node.js Inspector or Chrome DevTools to inspect retained objects.
4. **Compare heap snapshots**

   Compare snapshots taken at different times and identify objects whose retained memory keeps increasing.
5. **Identify retaining references**

   Inspect closures, event listeners, caches, timers, and global references.
6. **Fix and verify**

   Apply the fix and repeat the same workload to confirm that memory stabilizes.

**Useful diagnostic code:**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: memory.rss,
    heapUsed: memory.heapUsed,
    heapTotal: memory.heapTotal,
    external: memory.external
  });
}, 10000);
```

**Important distinction:**

- `heapUsed`: Memory currently used by JavaScript objects.
- `heapTotal`: V8 heap memory allocated.
- `rss`: Total resident memory used by the process.
- `external`: Memory associated with native objects and buffers outside the V8 heap.

Do not assume that high RSS always means a JavaScript memory leak.

**Real-world banking scenario:**

Suppose a banking API runs continuously for several days. Its memory usage increases from 500 MB to 2 GB.

I would compare heap snapshots, check cache growth, inspect EventEmitter listeners, and investigate retained customer transaction objects.

I would not simply increase the container memory limit because that might hide the underlying problem.

**Senior-level interview answer:**

"I monitor heap usage and RSS, compare heap snapshots, and identify retaining references. Common causes include unbounded caches, event listeners, timers, and closures. After fixing the issue, I run load tests to verify that memory usage stabilizes over time."

## **5. How would you design a scalable Node.js API for a banking application?**

This is an important senior-level system design question.

The interviewer expects you to explain how you design a secure, scalable, reliable API that can handle thousands of concurrent requests while protecting financial transactions.

Let's design a banking application with these features:

- Customer registration and login.
- Account details.
- Balance enquiry.
- Fund transfers.
- Transaction history.
- Notifications.

### **Step 1: High-level architecture**

[How to Reduce Latency and Minimize Outages | Redis](https://images.openai.com/static-rsc-4/4KFQ6UbG8onEfxF-jhz6JmyMyoiCpi1IfGF901_DdEisslEy0kUgqibbK15y32JJ34de3LE2nyiTR4JZ4HXBx-xtKTpoFpJHiAH48N6m9G3TqNUpnOBkBegxw7aRqei0mw88XVPNnM1YtKPahe-AxIIuyLz8TxPSul471l91YBI?purpose=inline)

[redis.io](https://redis.io/blog/how-to-reduce-latency-and-minimize-outages/?utm_source=chatgpt.com)

I would consider the following architecture:

| Component              | Responsibility                             |
| ---------------------- | ------------------------------------------ |
| API Gateway            | Routing, rate limiting, request validation |
| Authentication Service | Login, JWT/session validation              |
| Account Service        | Customer accounts and balances             |
| Payment Service        | Fund transfers                             |
| Transaction Service    | Transaction history and records            |
| Notification Service   | Email and SMS notifications                |
| Redis                  | Caching and distributed rate limiting      |
| Database               | Persistent financial data                  |
| Message Broker         | Asynchronous events and notifications      |
| Monitoring             | Logs, metrics, tracing and alerts          |

For a smaller application, I would start with a modular monolith and extract services when independent scaling or deployment genuinely becomes necessary. Microservices are not automatically the best starting point.

### **Step 2: Design API endpoints**

Example REST API structure:

| Method | Endpoint                       | Purpose               |
| ------ | ------------------------------ | --------------------- |
| POST   | `/api/v1/auth/login`           | Customer login        |
| GET    | `/api/v1/accounts`             | Get customer accounts |
| GET    | `/api/v1/accounts/:id/balance` | Get account balance   |
| GET    | `/api/v1/transactions`         | Transaction history   |
| POST   | `/api/v1/transfers`            | Transfer funds        |
| GET    | `/api/v1/transfers/:id`        | Transfer status       |

All account and transaction endpoints must enforce authentication and resource-level authorization.

### **Step 3: Implement authentication and authorization**

I would use a secure authentication mechanism.

Example middleware:

```javascript
async function authenticate(req, res, next) {
  try {
    const token = req.headers.authorization
      ?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        message: "Authentication required"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}
```

For sensitive banking APIs, I would additionally implement:

- Short-lived access tokens.
- Secure refresh-token rotation.
- MFA for sensitive operations.
- Role-based and resource-level authorization.
- Audit logging.

**Important:** Authentication only confirms who the user is. Authorization verifies whether the user can access a particular account or perform a particular transaction.

### **Step 4: Implement a secure fund transfer**

This is the most important part of the banking system design.

Suppose customer A transfers ₹5,000 to customer B.

The system must ensure:

1. The source account exists.
2. The destination account exists.
3. The authenticated customer owns or is authorized to use the source account.
4. The source account has sufficient funds.
5. The transfer is processed exactly once from the business perspective.
6. Both account updates are consistent.
7. The transaction is recorded.

**Example simplified service using a database transaction:**

```javascript
async function transferMoney({
  fromAccountId,
  toAccountId,
  amount,
  customerId,
  idempotencyKey
}) {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Invalid transfer amount");
  }

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // Check whether this request was already processed.
    const existing = await Transfer.findOne({
      idempotencyKey
    }).session(session);

    if (existing) {
      await session.commitTransaction();
      return existing;
    }

    // Verify ownership and lock/serialize account updates
    // using an appropriate database consistency strategy.
    const source = await Account.findOne({
      _id: fromAccountId,
      customerId
    }).session(session);

    if (!source) {
      throw new Error("Source account not found");
    }

    const destination = await Account.findById(
      toAccountId
    ).session(session);

    if (!destination) {
      throw new Error("Destination account not found");
    }

    // Atomic conditional debit.
    const debit = await Account.updateOne(
      {
        _id: fromAccountId,
        customerId,
        balance: { $gte: amount }
      },
      {
        $inc: { balance: -amount }
      },
      { session }
    );

    if (debit.modifiedCount !== 1) {
      throw new Error("Insufficient funds");
    }

    // Credit destination.
    await Account.updateOne(
      { _id: toAccountId },
      { $inc: { balance: amount } },
      { session }
    );

    // Record transfer.
    const [transfer] = await Transfer.create([{
      fromAccountId,
      toAccountId,
      amount,
      idempotencyKey,
      status: "SUCCESS"
    }], { session });

    await session.commitTransaction();

    return transfer;

  } catch (error) {
    await session.abortTransaction();
    throw error;

  } finally {
    await session.endSession();
  }
}
```

Illustrative example

This demonstrates transaction handling, but it is not a complete production payment implementation. Production systems also need unique database constraints for idempotency keys, currency and precision validation, transaction authorization, concurrency control, audit records, reconciliation, and carefully designed failure recovery.

**Why is idempotency important?**

Imagine a customer clicks the transfer button twice because the browser appears frozen.

Without idempotency, the same payment might be processed twice.

With an idempotency key, repeated requests with the same key return the original transaction result instead of creating another transfer.

### **Step 5: Database design**

I would consider the following entities:

**Customers**

- customer_id
- name
- email
- status

  **Accounts**
- account_id
- customer_id
- account_number
- currency
- balance

  **Transactions**
- transaction_id
- from_account_id
- to_account_id
- amount
- currency
- status
- created_at

  **Transfers**
- transfer_id
- idempotency_key
- status
- reference_number

For a real banking system, I would generally choose a relational database such as PostgreSQL for financial transaction processing because of ACID transactions, constraints, and strong consistency guarantees.

I would also consider a double-entry ledger rather than treating a mutable account balance as the only financial record.

For every completed transfer:

- Debit the source account.
- Credit the destination account.
- Ensure total debits and credits balance.
- Maintain immutable, auditable financial entries.

### **Step 6: Performance and scalability**

I would improve application performance using the following techniques:

| Technique          | Benefit                                      |
| ------------------ | -------------------------------------------- |
| Redis caching      | Faster reads for suitable non-sensitive data |
| Database indexing  | Faster queries                               |
| Connection pooling | Efficient database connections               |
| Cursor pagination  | Efficient transaction history                |
| Horizontal scaling | Handle more concurrent requests              |
| Load balancing     | Distribute requests across instances         |
| Worker threads     | Execute CPU-intensive work                   |
| Message queues     | Process background tasks asynchronously      |
| Compression        | Reduce response payload size                 |

**Important banking consideration:** Never blindly cache account balances or use stale cached values for financial authorization. The authoritative balance check must use the appropriate consistent database or ledger state.

### **Step 7: Handle background processing**

Some operations should not delay the main API response.

For example, after a successful transfer:

- Send an SMS.
- Send an email.
- Publish a transaction notification.
- Update analytics.

I would use a message broker such as Kafka or RabbitMQ.

Example:

```javascript
async function publishTransferEvent(transfer) {
  await messageQueue.publish("transfer.completed", {
    transferId: transfer.id,
    amount: transfer.amount,
    status: transfer.status
  });
}
```

For reliable financial workflows, I would use the transactional outbox pattern: save the financial transaction and its event record in the same database transaction, then publish the event asynchronously.

This prevents a successful database commit from being lost simply because publishing to the message broker failed.

### **Step 8: Security and monitoring**

**Security:**

- HTTPS/TLS.
- JWT or secure session authentication.
- MFA for sensitive operations.
- Input validation.
- Parameterized database queries.
- Rate limiting.
- Encryption of sensitive data.
- Audit trails.
- Secrets management.

**Monitoring:**

- API response time (p95 and p99).
- Error rate.
- Database connection pool usage.
- Event Loop delay.
- CPU and memory usage.
- Failed transactions.
- Queue processing delays.
- Payment reconciliation mismatches.

For production monitoring, I would consider OpenTelemetry with centralized logs, metrics, and distributed tracing.

### **Step 9: Deployment architecture**

I would deploy the application using:

- Docker containers.
- Kubernetes or another orchestration platform.
- Load balancer.
- CI/CD pipeline.
- Health checks and readiness checks.
- Horizontal autoscaling.
- Centralized monitoring.

[How to Deploy a Multi-Tier Web Application with Kubernetes](https://images.openai.com/static-rsc-4/UlU3GCo_CJJjfiLv831If4UpiE7Fyu-1JL64ZY0qJwIB9pq_zDfw_V4BV87od3bEN_mRRGFcX9LWSZR_R6fkkj7nir562tF44nQeeD8CvX2rggwcrUsQAw00PiInuQbcODauq64AmHPBgHy9IjEtm0RNNcHGReS7PiMAyAxHc1Y?purpose=inline)

[fairwinds.com](https://www.fairwinds.com/blog/how-to-deploy-multi-tiered-web-application-with-kubernetes?utm_source=chatgpt.com)

## **Interview-ready senior developer answer**

This is a spoken answer you can use as a preparation template. Adapt the claims to your actual project experience.

I would design a scalable Node.js banking API using a modular architecture with clear separation of concerns.

First, I would introduce an API Gateway to handle routing, rate limiting, and request validation. I would implement authentication and authorization middleware to protect customer and account-related APIs.

For the backend, I would organize the application into modules such as Customer, Account, Payment, Transaction, and Notification.

I would use a relational database such as PostgreSQL for financial transactions because data consistency and ACID properties are critical in banking applications. I would use database transactions, proper concurrency control, and idempotency keys to prevent duplicate payments.

For performance, I would introduce Redis caching for suitable read-heavy data, database indexing, connection pooling, and horizontal scaling behind a load balancer.

For background operations such as email and SMS notifications, I would use a message queue so that these tasks do not block the main API response. I would also consider the transactional outbox pattern to ensure reliable event publishing.

For security, I would implement HTTPS, secure authentication, resource-level authorization, input validation, rate limiting, encryption, and audit logging.

Finally, I would use Docker, CI/CD, health checks, centralized logging, monitoring, and distributed tracing to maintain application reliability in production.

My primary focus would be security, financial consistency, fault tolerance, scalability, and maintainability.

## **Senior-level follow-up questions to prepare**

| Interviewer may ask                                                              | What you should explain                                               |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| What happens if the server crashes during a transfer?                            | Database transactions, idempotency, recovery and reconciliation       |
| How do you prevent duplicate payments?                                           | Idempotency keys and unique constraints                               |
| Two customers transfer money from the same account simultaneously. What happens? | Atomic updates, locking and isolation levels                          |
| How do you maintain consistency across microservices?                            | Saga pattern, outbox and compensating transactions                    |
| What if Kafka is unavailable after a successful payment?                         | Transactional outbox and retries                                      |
| How do you handle 10,000 concurrent requests?                                    | Horizontal scaling, load balancing, connection pools and backpressure |
| How do you secure customer account APIs?                                         | Authentication and resource-level authorization                       |
| How do you investigate high API latency?                                         | Distributed tracing, database profiling and Event Loop metrics        |

**My recommendation:** Prepare the fund-transfer flow in particular. Interviewers often go deeper into duplicate payments, concurrent balance updates, database failures, and transaction consistency. Those follow-ups distinguish a senior Node.js developer from someone who only knows the framework.

