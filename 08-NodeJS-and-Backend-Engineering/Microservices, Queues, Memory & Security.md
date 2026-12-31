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

### **Approach 1: Memory metrics**

Monitor:

- RSS.
- Heap used.
- Heap growth rate.
- Garbage collection frequency.
- Garbage collection pause duration.
- Container memory utilization.

### **Approach 2: Heap snapshots**

A heap snapshot identifies what objects are retained in memory.

Node.js:

```javascript
const v8 = require("node:v8");

const filename = v8.writeHeapSnapshot();

console.log("Heap snapshot:", filename);
```

Heap snapshots can temporarily increase memory usage and pause execution. Capture them carefully, preferably in a controlled replica or diagnostic environment.

### **Approach 3: Garbage collection monitoring**

Node.js supports performance entries for garbage collection.

```javascript
const { PerformanceObserver } = require("node:perf_hooks");

const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log({
      type: entry.detail?.kind,
      durationMs: entry.duration,
    });
  }
});

observer.observe({
  entryTypes: ["gc"],
});
```

### **Approach 4: Load testing**

Run a representative workload and observe whether memory returns to a stable baseline after requests complete.

### **Approach 5: Compare heap snapshots**

Look for:

- Increasing retained object counts.
- Large arrays.
- Growing Maps and Sets.
- Repeated listener objects.
- Detached objects still referenced.
- Unexpected closure retention.

### **Production tools**

| Tool                | Purpose                         |
| ------------------- | ------------------------------- |
| Chrome DevTools     | Heap snapshots and profiling    |
| Node.js Inspector   | Runtime debugging               |
| Clinic.js           | Node.js performance diagnostics |
| V8 profiler         | CPU and heap analysis           |
| CloudWatch          | Infrastructure monitoring       |
| Datadog / New Relic | APM and memory monitoring       |

## **24. Which tools have you used for heap dumps, profiling, and performance analysis?**

This is partly a practical-experience question. Don't claim you've used tools unless you actually have.

A strong answer can explain the tools and how you would use them.

| Tool                        | Use                                  |
| --------------------------- | ------------------------------------ |
| Chrome DevTools Memory      | Heap snapshots, allocation analysis  |
| Chrome DevTools Performance | CPU profiling and flame charts       |
| Node.js Inspector           | Runtime debugging                    |
| `node --inspect`            | Attach a debugger                    |
| `node --heap-prof`          | Heap allocation profiling            |
| `node --prof`               | V8 CPU profiling                     |
| Clinic.js                   | Node.js performance diagnostics      |
| `perf_hooks`                | Event Loop and application metrics   |
| CloudWatch                  | Production infrastructure monitoring |
| OpenTelemetry               | Distributed tracing and metrics      |

Example:

```bash
node --inspect app.js
```

For CPU profiling:

```bash
node --prof app.js
```

For heap profiling:

```bash
node --heap-prof app.js
```

**Interview-ready answer:**

"I use runtime metrics and profiling to understand memory and CPU behavior. For memory issues, I compare heap snapshots and inspect retained objects. For CPU bottlenecks, I use CPU profiles and flame graphs. For production monitoring, I correlate application metrics with infrastructure metrics and distributed traces. I also reproduce the issue under load before applying a fix."

# **Part 4 — 🔒 Node.js API Security**

## **25. What steps would you take to secure a production Node.js API?**

I would apply security at multiple layers rather than relying on a single middleware.

### **Step 1: Authentication**

Use a secure authentication mechanism.

For example:

- OAuth 2.0 / OpenID Connect.
- Short-lived access tokens.
- Secure refresh-token handling.
- Session-based authentication where appropriate.

JWT example:

```javascript
const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
```

In production, use a securely managed signing key and appropriate key rotation.

### **Step 2: Authorization**

Authentication identifies the user.

Authorization determines what the user can access.

```javascript
function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    next();
  };
}
```

Usage:

```javascript
app.get("/admin/users", authenticate, authorizeRole("ADMIN"), getUsers);
```

For sensitive resources, also check ownership and tenant boundaries. A role check alone is not sufficient.

### **Step 3: Input validation**

Never trust frontend validation.

```javascript
const { z } = require("zod");

const userSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(100),
});

app.post("/users", (req, res) => {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid input",
    });
  }

  // Use result.data for validated input
});
```

### **Step 4: Add security middleware**

```bash
npm install helmet express-rate-limit cors
```

```javascript
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

app.use(helmet());

app.use(
  express.json({
    limit: "100kb",
  }),
);

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    limit: 100,
  }),
);
```

Configure CORS with an explicit allowlist of trusted origins. CORS is a browser access policy, not an authentication mechanism.

### **Step 5: Protect sensitive information**

- Use HTTPS.
- Store secrets in AWS Secrets Manager or an equivalent secret manager.
- Never commit credentials to Git.
- Avoid logging passwords, access tokens or sensitive personal data.
- Encrypt sensitive data at rest where required.
- Use least-privilege database credentials.

### **Step 6: Additional security measures**

| Security risk           | Protection                                        |
| ----------------------- | ------------------------------------------------- |
| XSS                     | Output encoding and appropriate CSP               |
| CSRF                    | CSRF protection for cookie-authenticated requests |
| SQL injection           | Parameterized queries                             |
| NoSQL injection         | Input validation and safe query construction      |
| Brute force             | Rate limiting and progressive protections         |
| DoS                     | Request limits and infrastructure protections     |
| Broken authorization    | Resource-level permission checks                  |
| Vulnerable dependencies | Dependency scanning and patching                  |

**Interview answer:**

"I secure Node.js APIs using authentication, authorization, server-side validation, rate limiting, Helmet, HTTPS, secure secret management and parameterized database queries. I also implement resource-level authorization, audit logging, dependency scanning and monitoring."

## **26. How would you defend login endpoints against brute-force attacks?**

A brute-force attack involves repeatedly attempting authentication with different credentials.

### **Step 1: Apply rate limiting**

```javascript
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.post("/login", loginLimiter, loginController);
```

This example allows ten attempts per IP within 15 minutes.

Production systems should also consider account-level limits and distributed rate limiting.

### **Step 2: Use account-level protections**

IP-based limiting alone is insufficient because attackers may distribute requests across multiple IP addresses.

Consider:

- Per-account attempt monitoring.
- Progressive delays.
- Temporary risk-based restrictions.
- Suspicious login detection.
- Notifications about unusual activity.

Avoid permanent account lockouts that attackers could exploit to deny service to legitimate users.

### **Step 3: Secure password storage**

Never store plaintext passwords.

Use Argon2id or bcrypt with appropriate configuration.

Example using bcrypt:

```javascript
const bcrypt = require("bcrypt");

const hashedPassword = await bcrypt.hash(password, 12);
```

During login:

```javascript
const isValid = await bcrypt.compare(enteredPassword, storedPassword);
```

### **Step 4: Prevent user enumeration**

Avoid responses such as:

```plaintext
User does not exist.
```

or:

```plaintext
Incorrect password.
```

Prefer a generic message:

```json
{
  "message": "Invalid email or password"
}
```

Ensure timing behavior and other responses don't unnecessarily reveal whether an account exists.

### **Step 5: Add additional protections**

- Multi-factor authentication.
- Risk-based authentication.
- CAPTCHA or other challenges when suspicious behavior is detected.
- Credential-stuffing detection.
- Security event monitoring.
- Alerts for unusual login patterns.

**Interview answer:**

"I would combine distributed rate limiting, account-level monitoring, progressive delays, secure password hashing, generic error responses and MFA. I would also monitor suspicious patterns and ensure attackers cannot easily lock legitimate users out of their accounts."

## **27. How do you mitigate SQL Injection and NoSQL Injection vulnerabilities?**

These vulnerabilities occur when untrusted input changes the structure or meaning of a database query.

### **A. SQL Injection**

Consider this unsafe code:

```javascript
const query = `
  SELECT * FROM users
  WHERE email = '${req.body.email}'
`;
```

If untrusted input is inserted directly into SQL, it may alter the intended query.

### **Solution: Parameterized queries**

Using PostgreSQL:

```javascript
const result = await pool.query("SELECT * FROM users WHERE email = $1", [
  req.body.email,
]);
```

The parameter is treated as data, not executable SQL syntax.

With Prisma:

```javascript
const user = await prisma.user.findUnique({
  where: {
    email: validatedEmail,
  },
});
```

Avoid constructing raw SQL using untrusted input, even when using an ORM.

### **B. NoSQL Injection**

Unsafe MongoDB code:

```javascript
const user = await User.findOne({
  email: req.body.email,
  password: req.body.password,
});
```

A malicious client could supply an object instead of a string, potentially changing query behavior.

### **Solution: Validate input types**

```javascript
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const result = loginSchema.safeParse(req.body);

if (!result.success) {
  return res.status(400).json({
    message: "Invalid input",
  });
}
```

Then:

```javascript
const user = await User.findOne({
  email: result.data.email,
});

if (!user) {
  return res.status(401).json({
    message: "Invalid credentials",
  });
}

const valid = await bcrypt.compare(result.data.password, user.passwordHash);
```

### **C. Avoid unsafe query construction**

Don't do this:

```javascript
const filter = req.body.filter;

const users = await User.find(filter);
```

Instead, explicitly construct permitted fields:

```javascript
const users = await User.find({
  status: validatedStatus,
  department: validatedDepartment,
});
```

### **Comparison**

| Attack                         | Protection              |
| ------------------------------ | ----------------------- |
| SQL Injection                  | Parameterized queries   |
| NoSQL Injection                | Strict input validation |
| Unsafe dynamic filters         | Allowlisted fields      |
| Raw query construction         | Safe query APIs         |
| Excessive database permissions | Least privilege         |

**Senior interview answer:**

"For SQL databases, I use parameterized queries or safe ORM methods rather than string concatenation. For MongoDB, I validate input types and construct query objects explicitly instead of accepting arbitrary client-supplied filters. I also apply least-privilege database access and test injection scenarios."

# **Final Senior Node.js Revision Sheet**

| No. | Topic                    | Main concept                     |
| --- | ------------------------ | -------------------------------- |
| 14  | Microservice unavailable | Timeout, fallback, isolation     |
| 15  | Circuit breaker          | Closed, open, half-open          |
| 16  | Microservice resilience  | Bulkhead, retries, health checks |
| 17  | Retry mechanisms         | Backoff, jitter, deadlines       |
| 18  | Async processing         | Queue + worker                   |
| 19  | Queue backlog            | Producer/consumer throughput     |
| 20  | DLQ                      | Failed message isolation         |
| 21  | Duplicate messages       | Idempotency                      |
| 22  | Memory increasing        | Heap snapshots                   |
| 23  | Memory leak detection    | Profiling and GC                 |
| 24  | Debugging tools          | Inspector, Clinic.js, APM        |
| 25  | API security             | Authentication and authorization |
| 26  | Brute-force protection   | Rate limiting and MFA            |
| 27  | Injection attacks        | Validation and safe queries      |

## **What a senior interviewer expects**

A senior developer should be able to explain:

1. How to prevent one service failure from taking down the system.
2. How to process messages reliably despite retries and duplicate delivery.
3. How to identify memory leaks using actual profiling evidence.
4. How to secure APIs beyond simply adding JWT authentication.
5. How to recover from production failures without losing business data.

**Next logical topic: System Design — API Gateway, service discovery, distributed transactions, Saga pattern, Outbox pattern, CQRS, event sourcing, and microservices architecture.**

# **Senior Node.js System Design — Microservices & Distributed Systems**

This section connects the five production-engineering principles to the system-design patterns commonly asked in senior full-stack and Node.js interviews.

We'll use an **e-commerce / financial transaction platform** as the running example:

- React frontend
- Node.js API services
- PostgreSQL
- Redis
- RabbitMQ, Kafka or AWS SQS
- Background workers
- API Gateway
- Observability and deployment infrastructure

## **Part 1 — The five core production principles**

### **1. How do you prevent one service failure from taking down the system?**

The principle is **failure isolation**: a service should not consume resources or block unrelated services when one dependency fails.

Consider an order workflow:

**API Gateway**

Entry point

**Order Service**

Available

**Payment Service**

Unavailable

**Notification Service**

Available

**Inventory Service**

Available

If Payment Service fails, Order Service should not wait indefinitely or exhaust all its connections.

**Use these patterns:**

| Pattern         | What it protects against                      |
| --------------- | --------------------------------------------- |
| Timeout         | Indefinite waiting                            |
| Circuit breaker | Repeated calls to failing service             |
| Bulkhead        | Resource exhaustion                           |
| Rate limiter    | Excessive incoming requests                   |
| Fallback        | Loss of noncritical functionality             |
| Queue           | Temporary dependency unavailability           |
| Health checks   | Routing traffic away from unhealthy instances |

Important distinction: don't return a successful payment response just because a fallback was used. A payment with an unknown outcome must be reconciled.

### **2. How do you process messages reliably despite retries and duplicate delivery?**

The practical target is usually **at-least-once delivery with idempotent processing**.

Example: a payment message arrives twice.

```plaintext
Message: payment-123
       |
       v
Worker receives message
       |
       v
Check processed_messages
       |
    +--+--+
    |     |
 Exists  New
    |     |
 Skip   Process
    |     |
    +--+--+
       |
       v
Acknowledge message
```

Use a unique message ID and a database transaction:

```sql
CREATE TABLE processed_messages (
  message_id VARCHAR(100) PRIMARY KEY,
  processed_at TIMESTAMP DEFAULT NOW()
);
```

```javascript
async function handlePaymentMessage(message) {
  await db.$transaction(async (tx) => {
    const existing = await tx.processedMessage.findUnique({
      where: { messageId: message.id },
    });

    if (existing) return;

    await tx.payment.update({
      where: { id: message.paymentId },
      data: { status: "COMPLETED" },
    });

    await tx.processedMessage.create({
      data: { messageId: message.id },
    });
  });
}
```

The unique constraint is essential: two workers may receive the same message concurrently.

For external payment-provider calls, also use the provider's idempotency mechanism. A database transaction cannot atomically commit a transaction with an external provider.

### **3. How do you identify memory leaks using actual profiling evidence?**

Don't assume that increasing RSS automatically means a JavaScript heap leak.

First distinguish:

- Heap growth: JavaScript objects are being retained.
- External memory growth: Buffers or native allocations may be increasing.
- RSS growth: total resident process memory is increasing.

Capture a baseline and compare it after representative workloads.

```bash
node --inspect app.js
```

In Chrome DevTools:

1. Open the Node.js inspector target.
2. Select the Memory tab.
3. Capture a heap snapshot.
4. Generate representative application traffic.
5. Capture another snapshot.
6. Compare retained objects.
7. Inspect retaining paths to find what keeps objects alive.

Example evidence:

| Observation                           | Possible explanation      |
| ------------------------------------- | ------------------------- |
| Map entries continuously increase     | Unbounded cache           |
| Listener count increases              | Event listener leak       |
| Large arrays remain retained          | Unreleased data           |
| Buffers increase                      | External memory retention |
| Heap grows after every workload cycle | Possible leak             |

A good diagnosis identifies the object type, retaining path, source of retention and proof that memory stabilizes after the fix.

### **4. How do you secure APIs beyond simply adding JWT authentication?**

JWT verifies identity or claims; it does not automatically guarantee that a user can access a particular resource.

Use defense in depth:

1. Authentication and token validation.
2. Resource-level authorization.
3. Input validation.
4. Parameterized database queries.
5. Rate limiting and abuse protection.
6. HTTPS and secure headers.
7. Secret management and key rotation.
8. Audit logs and monitoring.
9. Dependency and vulnerability scanning.
10. Tenant isolation and data-access controls.

Example: checking ownership rather than trusting a client-provided ID.

```javascript
async function getAccount(req, res) {
  const account = await db.account.findFirst({
    where: {
      id: req.params.accountId,
      userId: req.user.id,
    },
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  res.json(account);
}
```

### **5. How do you recover from production failures without losing business data?**

The most important rule is:

**Do not assume that a failed HTTP response means the business operation failed.**

For example, a payment provider might process a payment successfully but the response might time out before reaching your service.

Use:

- Durable transaction records.
- Idempotency keys.
- Transactional outbox.
- Retry with backoff.
- Dead Letter Queues.
- Reconciliation jobs.
- Audit trails.
- Database backups and tested recovery procedures.

For uncertain payment outcomes, query the provider using the original operation reference before initiating another payment.

# **Part 2 — System Design Patterns**

## **6. API Gateway**

### **What is an API Gateway?**

An API Gateway is a single entry point through which clients access backend services.

Without an API Gateway, a frontend may need to know about many individual services.

With an API Gateway, it communicates through one public entry point.

**React Application**

**API Gateway**

Authentication · Routing · Rate limiting · Logging

**User Service**

**Order Service**

**Payment Service**

**Product Service**

### **Responsibilities**

| Responsibility         | Example                     |
| ---------------------- | --------------------------- |
| Routing                | `/orders` → Order Service   |
| Authentication         | Validate access token       |
| Rate limiting          | Limit requests per client   |
| TLS termination        | Handle HTTPS                |
| Logging                | Request ID and latency      |
| Request transformation | Headers and payload mapping |
| Load balancing         | Route to healthy instances  |

### **Node.js example**

A simple Express reverse proxy:

```bash
npm install express http-proxy-middleware
```

```javascript
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(
  "/users",
  createProxyMiddleware({
    target: "http://user-service:3001",
    changeOrigin: true,
  }),
);

app.use(
  "/orders",
  createProxyMiddleware({
    target: "http://order-service:3002",
    changeOrigin: true,
  }),
);

app.use(
  "/payments",
  createProxyMiddleware({
    target: "http://payment-service:3003",
    changeOrigin: true,
  }),
);

app.listen(3000);
```

This demonstrates routing, not a complete production gateway. A production gateway also needs authentication, authorization, limits, observability and resilience controls.

### **Popular API Gateway options**

- Amazon API Gateway
- Kong
- NGINX
- Traefik

**Interview follow-up: Is API Gateway a single point of failure?**

It can be if deployed as a single instance. Use multiple instances, load balancing, health checks and suitable failover strategies.

## **7. Service Discovery**

### **What problem does service discovery solve?**

In microservices, service instances can change IP addresses because of:

- Container restarts.
- Auto-scaling.
- Deployment.
- Instance failures.
- Dynamic infrastructure.

Hardcoding IP addresses is therefore fragile.

Service discovery allows services to locate healthy instances dynamically.

### **Two approaches**

**A. Client-side discovery**

The calling service queries a service registry and chooses an instance.

Order Service

Service Registry

Instance 1

Instance 2

Instance 3

**B. Server-side discovery**

The calling service sends traffic to a load balancer, which selects a healthy instance.

### **Popular solutions**

| Technology     | Use                                  |
| -------------- | ------------------------------------ |
| Kubernetes DNS | Discover services by DNS name        |
| Consul         | Service registry and discovery       |
| AWS Cloud Map  | AWS service discovery                |
| Eureka         | Service registry in Spring ecosystem |
| Load balancer  | Server-side instance selection       |

### **Kubernetes example**

A service can call:

```javascript
const response = await fetch("http://user-service:3001/users");
```

Kubernetes DNS resolves the service name to its service endpoint.

**Interview answer:**

"I avoid hardcoding instance addresses. I use platform-native service discovery, health checks and load balancing. In Kubernetes, I typically use service DNS, while AWS environments can use Cloud Map or load-balancer-based discovery."

## **8. Distributed Transactions**

### **What is a distributed transaction?**

A distributed transaction occurs when one business operation requires changes across multiple services or databases.

Example: placing an order requires:

1. Create an order.
2. Reserve inventory.
3. Process payment.
4. Confirm the order.

Each service owns its own database.

Order Service — Order DB

Inventory Service — Inventory DB

Payment Service — Payment DB

Order confirmation

### **Why is it difficult?**

A normal database transaction can guarantee atomicity within one database:

```sql
BEGIN;

UPDATE accounts
SET balance = balance - 100
WHERE id = 1;

UPDATE accounts
SET balance = balance + 100
WHERE id = 2;

COMMIT;
```

But this transaction cannot automatically include independent databases belonging to different services.

Suppose:

- Order creation succeeds.
- Inventory reservation succeeds.
- Payment fails.

The system must recover from a partially completed business operation.

### **Two approaches**

**Approach A: Two-Phase Commit (2PC)**

A coordinator manages two phases:

1. Prepare: participating databases promise they can commit.
2. Commit: coordinator tells participants to commit.

Transaction Coordinator

Database A

Database B

Prepare → Commit or Abort

Advantages:

- Stronger cross-resource atomicity where supported.
- Useful in systems designed around distributed transaction coordinators.

Disadvantages:

- Coordination overhead.
- Participants may remain blocked while waiting.
- Lower availability during coordinator or network failures.
- Not naturally supported by many microservice database architectures.

**Approach B: Saga pattern**

Instead of one global transaction, execute a sequence of local transactions. If a step fails, execute compensating actions for completed steps.

This is commonly preferred for business workflows spanning independent microservices.

## **9. Saga Pattern**

### **What is Saga?**

Saga is a distributed transaction pattern in which a business operation is broken into multiple local transactions.

Each local transaction commits independently.

If a later transaction fails, compensating transactions attempt to reverse the business effects of earlier steps.

### **Example: Order processing**

1\. Create Order

2\. Reserve Inventory

3\. Process Payment

4\. Confirm Order

**If payment fails:**

Release Inventory

Cancel Order

### **Forward and compensating actions**

| Forward action    | Compensation                                 |
| ----------------- | -------------------------------------------- |
| Create order      | Cancel order                                 |
| Reserve inventory | Release inventory                            |
| Authorize payment | Void authorization                           |
| Confirm shipment  | Initiate return workflow, if already shipped |

A compensation is not always a literal rollback. For example, a completed payment capture might require a refund rather than reversing the original transaction.

### **Orchestration vs choreography**

**A. Orchestration**

A central Saga orchestrator controls the workflow.

Order Saga Orchestrator

Order

Inventory

Payment

Advantages:

- Centralized workflow visibility.
- Easier to understand complex business processes.
- Explicit failure and compensation handling.

Disadvantages:

- Orchestrator adds complexity.
- Can become overly coupled if it contains all business logic.

**B. Choreography**

Services communicate through events without a central coordinator.

```plaintext
OrderCreated
     |
     v
Inventory Service
     |
     v
InventoryReserved
     |
     v
Payment Service
     |
     v
PaymentCompleted
     |
     v
OrderConfirmed
```

If payment fails, it emits `PaymentFailed`, which triggers compensating behavior.

Advantages:

- Looser coupling.
- Services react independently to events.

Disadvantages:

- Harder to understand the complete workflow.
- Event dependencies can become difficult to manage.
- Requires careful correlation, monitoring and recovery.

### **Node.js Saga state example**

A simplified orchestration approach:

```javascript
async function placeOrder(order) {
  let orderCreated = false;
  let inventoryReserved = false;
  let paymentAuthorized = false;

  try {
    await orderService.create(order);
    orderCreated = true;

    await inventoryService.reserve(order);
    inventoryReserved = true;

    await paymentService.authorize(order);
    paymentAuthorized = true;

    await orderService.confirm(order.id);
  } catch (error) {
    if (paymentAuthorized) {
      await paymentService.void(order.id);
    }

    if (inventoryReserved) {
      await inventoryService.release(order.id);
    }

    if (orderCreated) {
      await orderService.cancel(order.id);
    }

    throw error;
  }
}
```

This illustrates the idea, but it is not sufficient for production: a process crash could occur between steps. A production Saga needs durable workflow state, retries, idempotent compensations, timeouts and recovery after restart.

**Senior interview answer:**

"I use Saga when a business transaction spans independently owned services. Each service commits a local transaction. An orchestrated or event-driven workflow coordinates the steps, and compensating actions handle failures. I persist Saga state so the workflow can recover after process crashes."

## **10. Transactional Outbox Pattern**

### **What problem does Outbox solve?**

Imagine Order Service performs two operations:

1. Save an order in PostgreSQL.
2. Publish an `OrderCreated` event to Kafka.

What happens if the database commit succeeds but Kafka is unavailable?

The order exists, but other services never receive the event.

This is the **dual-write problem**.

### **Incorrect approach**

```javascript
await db.order.create({
  data: order,
});

await kafka.publish("OrderCreated", order);
```

The two operations are not atomic.

### **Solution: Transactional Outbox**

Store the business change and event record in the same database transaction.

Order Service

**Single PostgreSQL transaction**

Orders table

Outbox table

Commit together

Outbox Publisher / CDC

Kafka / RabbitMQ / SQS

Consumer Services

### **Step 1: Create an outbox table**

```sql
CREATE TABLE outbox_events (
  id UUID PRIMARY KEY,
  aggregate_id VARCHAR(100) NOT NULL,
  event_type VARCHAR(100) NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  published_at TIMESTAMP NULL
);
```

### **Step 2: Save order and event together**

```javascript
await db.$transaction(async (tx) => {
  const order = await tx.order.create({
    data: orderData,
  });

  await tx.outboxEvent.create({
    data: {
      id: crypto.randomUUID(),
      aggregateId: order.id,
      eventType: "OrderCreated",
      payload: {
        orderId: order.id,
      },
    },
  });
});
```

### **Step 3: Publish pending events**

A background publisher reads unpublished events, publishes them and marks them as published after successful delivery.

```javascript
async function publishPendingEvents() {
  const events = await db.outboxEvent.findMany({
    where: { publishedAt: null },
    take: 100,
    orderBy: { createdAt: "asc" },
  });

  for (const event of events) {
    try {
      await broker.publish(event.eventType, event.payload);

      await db.outboxEvent.update({
        where: { id: event.id },
        data: { publishedAt: new Date() },
      });
    } catch (error) {
      console.error("Outbox publish failed", event.id);
    }
  }
}
```

This is simplified. Concurrent publishers require safe claiming or locking, and marking an event published after sending still permits duplicates if the process crashes between those two operations.

Therefore, consumers must be idempotent.

### **Why is Outbox useful?**

- Prevents business data and event records from getting out of sync.
- Allows event publishing to recover after broker outages.
- Supports reliable asynchronous workflows.
- Works well with Saga and event-driven microservices.

**Important distinction:**

Outbox guarantees that the event is durably recorded with the business transaction. It does not independently guarantee exactly-once delivery to every consumer.

## **11. CQRS — Command Query Responsibility Segregation**

### **What is CQRS?**

CQRS separates operations that change data from operations that read data.

- **Command:** Changes application state.
- **Query:** Reads application state.

### **Traditional architecture**

The same model and database access patterns handle reads and writes.

```plaintext
Client
  |
  v
Application
  |
  v
Database
```

### **CQRS architecture**

Client / API

**Commands**

Create / Update / Delete

**Queries**

Read / Search / Filter

Write Model

Read Model

Events / Synchronization

### **Example: Financial dashboard**

A financial application might have:

**Write operations:**

- Deposit money.
- Withdraw money.
- Create an investment.
- Update account details.

**Read operations:**

- Display account summary.
- Show transaction history.
- Calculate portfolio performance.
- Generate monthly reports.

The write model can prioritize transaction correctness, while the read model can be optimized for dashboard queries.

### **Node.js example**

Command:

```javascript
async function createTransaction(command) {
  return db.transaction.create({
    data: {
      accountId: command.accountId,
      amount: command.amount,
      type: command.type,
    },
  });
}
```

Query:

```javascript
async function getAccountSummary(accountId) {
  return db.accountSummary.findUnique({
    where: { accountId },
  });
}
```

Notice that the read model can be a separate projection rather than the original transaction tables.

### **Advantages**

- Independent read/write optimization.
- Easier scaling for read-heavy applications.
- Read models can be tailored to specific use cases.
- Complex queries don't have to overload transactional models.

### **Disadvantages**

- Additional infrastructure and code.
- Data synchronization complexity.
- Eventual consistency when projections update asynchronously.
- More complicated debugging.

**Important:** CQRS does not require separate databases. You can implement separate command and query models using the same database.

**Interview answer:**

"I use CQRS when read and write workloads have significantly different requirements. Commands enforce business rules and update authoritative state, while query models provide optimized read projections. I avoid introducing CQRS when ordinary CRUD is sufficient."

## **12. Event Sourcing**

### **What is Event Sourcing?**

Instead of storing only the latest state of an entity, store the sequence of events that produced that state.

### **Traditional database**

An account table might contain:

| Account | Balance |
| ------- | ------- |
| A101    | 7,000   |

You can see the current balance, but the table alone doesn't explain how it reached that amount.

### **Event-sourced database**

Store the events:

| Event          | Amount |
| -------------- | ------ |
| AccountOpened  | 0      |
| MoneyDeposited | 10,000 |
| MoneyWithdrawn | 2,000  |
| MoneyWithdrawn | 1,000  |

Current balance:

\\[ 10,000 - 2,000 - 1,000 = 7,000 \\]

The current state is derived by replaying events.

### **Architecture**

Command

Validate business rules

Append event to Event Store

Event Processor

Account Projection

Audit Projection

### **Example: Applying events**

```javascript
function applyEvent(state, event) {
  switch (event.type) {
    case "MoneyDeposited":
      return {
        ...state,
        balance: state.balance + event.amount,
      };

    case "MoneyWithdrawn":
      return {
        ...state,
        balance: state.balance - event.amount,
      };

    default:
      return state;
  }
}
```

Replay events:

```javascript
function rebuildAccount(events) {
  return events.reduce(applyEvent, { balance: 0 });
}
```

### **Important concepts**

**1. Event immutability**

Don't modify an already committed historical event. Record a new event to represent a correction.

**2. Event versioning**

Event formats evolve. Consumers need to handle old event versions, often through explicit schema versions or upcasting.

**3. Snapshots**

Replaying millions of events can be expensive. Save periodic snapshots and replay only events after the latest snapshot.

**4. Ordering**

Events for the same account or aggregate generally need a reliable ordering strategy, such as aggregate sequence numbers.

**5. Idempotent projections**

Projection consumers must safely handle duplicate event delivery.

### **CQRS vs Event Sourcing**

| CQRS                                   | Event Sourcing                        |
| -------------------------------------- | ------------------------------------- |
| Separates commands and queries         | Stores state changes as events        |
| Can use ordinary tables                | Requires an event store or equivalent |
| Can exist without events               | Naturally produces events             |
| Optimizes read/write separation        | Preserves event history               |
| Does not automatically provide history | History is fundamental                |

They are often used together, but neither requires the other.

**When would you use Event Sourcing?**

- Auditable financial operations.
- Complex historical business workflows.
- Systems needing reconstruction of past state.
- Domain models where changes themselves are important.

It is not a default choice for every application. Event retention, privacy requirements, replay behavior, schema evolution and operational complexity need careful design.

## **13. Microservices Architecture — End-to-End Design**

Now combine these patterns into one architecture.

### **Scenario**

Design an e-commerce platform that supports:

- User authentication.
- Product browsing.
- Order placement.
- Inventory management.
- Payment processing.
- Notifications.
- Transaction history.

### **High-level architecture**

**React Frontend**

**API Gateway**

Authentication · Routing · Rate limiting

**User Service**

**Product Service**

**Order Service**

**Payment Service**

**Inventory Service**

**Notification Service**

**Message Broker**

Events · Queues · Retry · DLQ

Background Workers

Event Consumers

**Observability**

Logs · Metrics · Traces · Alerts

Each service owns its data and exposes APIs or events rather than allowing other services to directly manipulate its database.

### **Suggested service ownership**

| Service      | Responsibility              | Data ownership  |
| ------------ | --------------------------- | --------------- |
| User         | Authentication and profiles | User DB         |
| Product      | Product catalogue           | Product DB      |
| Order        | Order lifecycle             | Order DB        |
| Inventory    | Stock reservation           | Inventory DB    |
| Payment      | Payment lifecycle           | Payment DB      |
| Notification | Emails and notifications    | Notification DB |

A service may use PostgreSQL, MongoDB or another datastore based on its requirements. Database-per-service means logical ownership and independent access boundaries; it doesn't necessarily require a separate physical database server for every service.

### **Complete order workflow**

```plaintext
1. React submits order
          |
          v
2. API Gateway validates request
          |
          v
3. Order Service creates PENDING order
          |
          v
4. Saga starts
          |
          v
5. Inventory reserves stock
          |
          v
6. Payment authorizes transaction
          |
          v
7. Order becomes CONFIRMED
          |
          v
8. OrderCreated / OrderConfirmed events
          |
          v
9. Notification Worker sends confirmation
```

If payment fails:

```plaintext
PaymentFailed
      |
      v
Release inventory
      |
      v
Cancel order
      |
      v
Record failure and notify user
```

The actual implementation should distinguish payment authorization, capture, failure and unknown outcomes. Do not treat a timeout as proof that a payment was declined.

### **Technology choices**

| Layer               | Possible technology            |
| ------------------- | ------------------------------ |
| Frontend            | React                          |
| Backend             | Node.js + Express / NestJS     |
| API Gateway         | AWS API Gateway / Kong         |
| Database            | PostgreSQL                     |
| Cache               | Redis                          |
| Message broker      | Kafka / RabbitMQ / SQS         |
| Service discovery   | Kubernetes DNS / AWS Cloud Map |
| Containerization    | Docker                         |
| Orchestration       | Kubernetes / ECS               |
| Monitoring          | OpenTelemetry / CloudWatch     |
| Distributed tracing | Jaeger / Tempo / Datadog       |

# **Part 3 — Important Senior-Level Design Decisions**

## **14. How do you handle data consistency across microservices?**

There are three common consistency approaches.

| Approach             | Description                                    | Example             |
| -------------------- | ---------------------------------------------- | ------------------- |
| Strong consistency   | Reads observe committed authoritative changes  | Account transaction |
| Eventual consistency | Read models catch up asynchronously            | Dashboard summary   |
| Saga consistency     | Multiple local transactions with compensations | Order workflow      |

### **Example**

A customer places an order.

The Order Service confirms it, but the Product Service hasn't yet updated its sales projection.

For a short period, different services may show different views.

This is eventual consistency.

To handle it:

- Use authoritative services for critical decisions.
- Include event IDs and aggregate versions.
- Make consumers idempotent.
- Monitor event processing lag.
- Provide meaningful pending states in the UI.
- Reconcile inconsistent records.

**Important:** For financial balances, don't rely on a delayed dashboard projection to authorize withdrawals or payments. Use the authoritative transaction system.

## **15. How do you recover from production failures?**

Use a structured incident-response process.

1. **Detect**

   Alerts, error rates, latency, queue backlog and health checks.

2. **Stabilize**

   Stop harmful traffic, disable problematic features or isolate unhealthy services.

3. **Protect data**

   Preserve durable events, transaction records and operation IDs.

4. **Recover**

   Restart or replace unhealthy instances, retry safe operations and process pending messages.

5. **Reconcile**

   Compare actual business state against external providers and dependent services.

6. **Prevent recurrence**

   Root-cause analysis, tests, alerts, runbooks and architecture improvements.

### **Example: Payment Service crashes during payment processing**

Suppose the following happens:

1. Payment request is received.
2. Provider processes the payment.
3. Node.js service crashes before saving the successful response.

What should happen after restart?

**Incorrect:** Immediately create another payment.

**Correct:**

1. Retrieve the original payment operation ID.
2. Check the local payment state.
3. Query the provider using its reference or idempotency key.
4. Determine whether the payment succeeded, failed or remains unknown.
5. Update the local record.
6. Publish the appropriate event through the outbox.

This prevents duplicate business operations.

## **16. How do you choose between a monolith and microservices?**

Microservices are not automatically better.

| Monolith                   | Microservices                          |
| -------------------------- | -------------------------------------- |
| Simpler deployment         | Independent deployment                 |
| Easier local transactions  | Distributed transactions are harder    |
| Easier debugging initially | Distributed tracing required           |
| Shared scaling             | Independent scaling                    |
| Lower operational overhead | Higher infrastructure complexity       |
| Can become tightly coupled | Can achieve clearer service boundaries |

### **When would I choose a monolith?**

- Small development team.
- Early-stage product.
- Limited domain complexity.
- Shared transactional requirements.
- No clear need for independent deployment.

### **When would I choose microservices?**

- Multiple independently deployable business capabilities.
- Different scaling requirements.
- Clear domain boundaries.
- Multiple teams owning different services.
- Strong need for independent technology or release cycles.

A modular monolith can be a good starting point. Extract services when there is a concrete operational or organizational reason.

# **Part 4 — Interview Practice**

Try answering these senior-level follow-up questions before looking at the suggested points.

**Senior interview questions**

10/10 reviewed

**1. Payment Service times out, but the payment provider may have completed the payment. What do you do?**

**SUGGESTED ANSWER**

Keep the operation in an unknown or pending state, query the provider using the original idempotency/reference ID, reconcile the outcome, and never blindly submit a new payment.

Hide answer

**2. Your Outbox Publisher publishes an event but crashes before marking it published. What happens?**

**SUGGESTED ANSWER**

The event can be published again. Consumers must be idempotent, using event IDs and durable deduplication. Outbox delivery is generally at least once.

Hide answer

**3. Two workers process the same order simultaneously. How do you prevent duplicate processing?**

**SUGGESTED ANSWER**

Use a database unique constraint or conditional state transition, transactionally record processing, and use idempotency keys for external side effects.

Hide answer

**4. Inventory reservation succeeds but payment fails. What do you do?**

**SUGGESTED ANSWER**

Use a Saga compensation to release the reservation and cancel or mark the order as failed. Make compensation durable, retryable and idempotent.

Hide answer

**5. Your CQRS read model is five seconds behind. Is this acceptable?**

**SUGGESTED ANSWER**

It depends on the use case. It may be acceptable for reporting, but not for authoritative payment or withdrawal decisions. Define freshness objectives and read critical state from the source of truth.

Hide answer

**6. How do you prevent a service from overwhelming another service?**

**SUGGESTED ANSWER**

Bound concurrency, use rate limits, timeouts, circuit breakers, bulkheads and queue-based backpressure.

Hide answer

**7. A consumer crashes after updating the database but before acknowledging the message. What happens?**

**SUGGESTED ANSWER**

The message may be delivered again. Transactionally record the message ID with the business update so duplicate processing becomes a no-op.

Hide answer

**8. How do you handle an event schema change?**

**SUGGESTED ANSWER**

Version event contracts, maintain backward compatibility, use schema validation and consumer compatibility tests, and support old event formats during migration.

Hide answer

**9. When would you avoid Event Sourcing?**

**SUGGESTED ANSWER**

For straightforward CRUD systems without a need for event history, replay or complex auditability, because it adds substantial operational and modeling complexity.

Hide answer

**10. How do you trace one request across ten microservices?**

**SUGGESTED ANSWER**

Propagate trace context and correlation IDs, use OpenTelemetry instrumentation, collect distributed spans and correlate them with structured logs.

Hide answer

Hide all answers

## **Final revision: Patterns you must distinguish**

| Pattern                 | Main purpose                                 |
| ----------------------- | -------------------------------------------- |
| API Gateway             | Single entry point                           |
| Service Discovery       | Locate service instances                     |
| Circuit Breaker         | Stop calls to unhealthy services             |
| Bulkhead                | Isolate resources                            |
| Distributed Transaction | Coordinate changes across services           |
| Saga                    | Local transactions + compensation            |
| Outbox                  | Reliably record events with business changes |
| CQRS                    | Separate command and query models            |
| Event Sourcing          | Persist state changes as events              |
| DLQ                     | Isolate repeatedly failing messages          |
| Idempotency             | Make duplicate operations safe               |

**The most important senior-level principle:** Design for partial failure. Services will restart, networks will fail, messages will arrive more than once, events will be delayed, and external systems will return uncertain outcomes. A robust architecture makes these situations recoverable without corrupting business data.
