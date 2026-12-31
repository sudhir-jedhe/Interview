# **12**

Illustrative value

Example dashboard layout only; values are not production measurements or universal alert thresholds.

### **Common monitoring tools**

- Prometheus and Grafana.
- OpenTelemetry.
- Datadog.
- New Relic.
- Elastic Observability.
- AWS CloudWatch.
- Azure Monitor.

### **Senior-level interview answer**

I monitor the four golden signals: latency, traffic, errors and saturation. For Node.js specifically, I also monitor event-loop delay, event-loop utilization, garbage collection, heap usage and worker-pool saturation. I correlate these metrics with database latency, external API failures and queue depth. I use p95 and p99 latency because averages can hide performance problems affecting a subset of users.

## **5. Explain backpressure in streams. What breaks if you ignore it?**

> **Answer:**

Backpressure is a mechanism that prevents a faster data producer from overwhelming a slower data consumer.

It is important when transferring large files, processing streams or communicating with slow clients.

### **Real-world example**

Imagine a banking application generating a 2 GB transaction report.

- The file-reading stream produces data quickly.
- The HTTP response sends data to a client with a slow internet connection.
- The client consumes data more slowly than the server produces it.

Without backpressure, the application may buffer too much data in memory.

### **How backpressure works**

[Handling Backpressure in Node.js HTTP Streams at Scale | by Hash Block | Medium](https://images.openai.com/static-rsc-4/Ak_FgmKx1S2kP6RguSjmXVmHoCqfLpT_qC0aAeAst5BTaVfflFI6ysJvk6GlbdhWQlMHqzJsM9vnksVdLVyC8Qb5z-7HtKtUyM99CC8oXspeI95VqbkBe2w7W4JvZOu_DbMTUPUnz05sBvmKjicvt9ONqzzLd3_RGHPMWqJIAwU?purpose=inline)

[medium.com](https://medium.com/%40connect.hashblock/handling-backpressure-in-node-js-http-streams-at-scale-d2918b7a3258?utm_source=chatgpt.com)

1. Readable stream produces data.
2. Writable stream accepts data.
3. If the writable buffer reaches its high-water mark, `write()` returns `false`.
4. The producer should stop writing temporarily.
5. When the writable stream emits `drain`, the producer can resume.

### **Example without proper backpressure handling**

```javascript
const fs = require("node:fs");

const readable = fs.createReadStream("large-file.txt");

const writable = fs.createWriteStream("output.txt");

readable.on("data", (chunk) => {
  writable.write(chunk);
});
```

The problem is that this code does not respect the return value of `write()`.

If the destination is slower, data can accumulate in its internal buffer.

### **Correct approach: Use pipe()**

```javascript
const fs = require("node:fs");

const readable = fs.createReadStream("large-file.txt");

const writable = fs.createWriteStream("output.txt");

readable.pipe(writable);
```

`pipe()` handles backpressure automatically.

### **Better approach: Use pipeline()**

```javascript
const fs = require("node:fs");

const { pipeline } = require("node:stream");

pipeline(
  fs.createReadStream("large-file.txt"),
  fs.createWriteStream("output.txt"),
  (error) => {
    if (error) {
      console.error("Pipeline failed:", error);
      return;
    }

    console.log("File copied successfully");
  }
);
```

`pipeline()` also provides better error propagation and cleanup.

### **Manual backpressure handling**

Sometimes you need to control the producer yourself.

```javascript
function writeChunks(writable, chunks) {
  let index = 0;

  function write() {
    while (index < chunks.length) {
      const canContinue = writable.write(
        chunks[index++]
      );

      if (!canContinue) {
        writable.once("drain", write);
        return;
      }
    }

    writable.end();
  }

  write();
}
```

### **What happens if you ignore backpressure?**

- Memory consumption increases.
- Buffers grow.
- Garbage collection pressure increases.
- Application latency increases.
- The process may run out of memory.
- Slow clients can consume disproportionate server resources.

### **Senior-level interview answer**

Backpressure controls the flow of data between a producer and consumer. In Node.js, when `writable.write()` returns false, it means the chunk has been accepted into the buffer, but the producer should stop writing until the `drain` event. I generally use `pipe()` or `pipeline()` because they handle backpressure and stream errors more reliably. Ignoring backpressure can cause excessive memory consumption and eventually crash the application.

## **6. How do you implement graceful shutdown in Node.js using SIGTERM without dropping requests?**

> **Answer:**

Graceful shutdown means terminating a Node.js process in a controlled manner while allowing active requests and important background operations to finish.

It is important during:

- Kubernetes pod termination.
- Docker container restarts.
- CI/CD deployments.
- Server maintenance.
- Application scaling.

### **What is SIGTERM?**

`SIGTERM` is a termination signal sent to a process asking it to terminate gracefully.

For example, Kubernetes normally sends SIGTERM when terminating a container, followed by SIGKILL if the process exceeds its termination grace period.

### **Graceful shutdown flow**

[Node.js Graceful Shutdown & Health Checks: 2026 Production Guide | HireNodeJS](https://images.openai.com/static-rsc-4/E1jPVMUaJTDLug50R0QjUE1_QEZQfp8mrxR1wROsOb49zGW62HEM0bbW-dWWmmyRPMvVY0o-pAGAKqj0gpnMVvqp5flICIc8jLkG9CIYDmMTXMwqE05EgPlSTDKYGRGYAo4sSIrFOIOrtRD_4kxkQSi7YMYEFYesDk5zMcqQeVU?purpose=inline)

[hirenodejs.com](https://www.hirenodejs.com/blog/nodejs-graceful-shutdown-health-checks-2026?utm_source=chatgpt.com)

### **Production-oriented example**

```javascript
const express = require("express");
const http = require("node:http");

const app = express();

app.get("/accounts", async (req, res) => {
  const accounts = await getAccounts();

  res.json(accounts);
});

const server = http.createServer(app);

server.listen(3000, () => {
  console.log("Server started");
});

let shuttingDown = false;

function shutdown(signal) {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log(`${signal} received`);

  // Stop accepting new connections and drain existing ones.
  server.close(async (error) => {
    try {
      if (error) throw error;

      await database.close();
      await redis.quit();
      await stopBackgroundConsumers();

      console.log("Shutdown completed");

      process.exitCode = 0;

    } catch (err) {
      console.error("Shutdown failed:", err);
      process.exitCode = 1;
    }
  });

  // Bounded shutdown deadline.
  const timeout = setTimeout(() => {
    console.error("Shutdown deadline exceeded");
    process.exit(1);
  }, 30000);

  timeout.unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("SIGINT", () => shutdown("SIGINT"));
```

This is a simplified example. A production implementation should also handle readiness, keep-alive connections, WebSockets, in-progress background jobs and the actual orchestrator termination deadline.

### **Important production steps**

**1. Mark the instance as not ready**

```javascript
let isShuttingDown = false;

app.get("/ready", (req, res) => {
  if (isShuttingDown) {
    return res.status(503).send("Not ready");
  }

  res.send("Ready");
});
```

**2. Stop accepting new traffic**

Use readiness checks and load-balancer draining before closing the server.

**3. Drain active requests**

Allow requests already in progress to finish within a configured deadline.

**4. Close external connections**

Close:

- Database pools.
- Redis connections.
- Message broker consumers.
- WebSocket connections.
- Other external resources.

**5. Set a hard shutdown deadline**

Never allow shutdown to continue indefinitely.

### **Important interview follow-up: What if a payment is processing during shutdown?**

For a banking system, I would not assume that waiting for the HTTP request alone guarantees transaction safety.

I would use:

- Database transactions for atomic changes.
- Idempotency keys to handle client retries.
- Durable background jobs for asynchronous work.
- Safe message acknowledgement and requeue behavior.
- Reconciliation for uncertain external payment outcomes.

### **Senior-level interview answer**

I listen for SIGTERM and mark the instance as not ready so the load balancer stops sending new traffic. I then stop accepting new connections, drain active HTTP requests, stop background consumers and close database and Redis connections. I configure a bounded shutdown deadline and coordinate it with the orchestrator's termination grace period. For critical payment operations, I rely on durable transactions and idempotency rather than assuming graceful shutdown alone guarantees completion.

## **7. What's your approach to zero-downtime deployments?**

> **Answer:**

Zero-downtime deployment means releasing a new application version without making the service unavailable to customers.

For example, a banking application should continue serving account and payment requests while a new version is deployed.

### **Common deployment strategies**

1. Rolling deployment.
2. Blue-green deployment.
3. Canary deployment.

### **A. Rolling deployment**

[Mastering Kubernetes Live Cluster Updates: A Complete DevOps and Platform Engineering Guide | by Salwan Mohamed | Medium](https://images.openai.com/static-rsc-4/i7WLqJwVU8PwL3DnNkqhvmuESb2YelsFs4LB4GSiEViexGsEp7z1tBtfSsqZ2HSxvuvpCI7MfswPXV6jbN3YUe30QG43fzZzfxzCTDo1Rauu9J43OE5RL5fxARgzhfmmXmbSg8ZSrwNLt9ivLQLbqUT6YF55P4Wxdg1PPiAORIA?purpose=inline)

[medium.com](https://medium.com/%40salwan.mohamed/mastering-kubernetes-live-cluster-updates-a-complete-devops-and-platform-engineering-guide-80379eed6252?utm_source=chatgpt.com)

Suppose we have four application instances.

Initially:

```plaintext
Instance 1: Version 1
Instance 2: Version 1
Instance 3: Version 1
Instance 4: Version 1
```

Gradually replace them:

```plaintext
Instance 1: Version 2
Instance 2: Version 2
Instance 3: Version 1
Instance 4: Version 1
```

Finally:

```plaintext
Instance 1: Version 2
Instance 2: Version 2
Instance 3: Version 2
Instance 4: Version 2
```

The load balancer continues routing traffic to healthy instances.

### **B. Blue-green deployment**

[Release Strategies in Kubernetes: From Canary Deployments to Progressive Delivery | by Salwan Mohamed | Medium](https://images.openai.com/static-rsc-4/6zENBbq6kq27WjXgtKEFSDrVt2lrDNY_k8QnGIlNep_835IQ6U-Y6EegHpWddPXn3TRrEXsnK-QIHE4l9V_BaoKjSpNDfQVm29ijRUs663t7e0p82D5pYlm_1Uppdm_q10HNu2yrg5mDAQJNtnvrMVDgjKcOoxi-YMeDTOfS6U4?purpose=inline)

[medium.com](https://medium.com/%40salwan.mohamed/release-strategies-in-kubernetes-from-canary-deployments-to-progressive-delivery-b8ea8fdf7906?utm_source=chatgpt.com)

Maintain two environments:

- Blue: Current production version.
- Green: New version.

Deployment process:

1. Blue serves production traffic.
2. Deploy the new version to Green.
3. Run smoke tests and health checks.
4. Switch traffic to Green.
5. Monitor the new version.
6. Roll back to Blue if necessary.

### **C. Canary deployment**

[DevOps Deployment Strategies: Rolling, Blue-Green, and Canary Deployments Explained | by Enaikeleomoh | Medium](https://images.openai.com/static-rsc-4/TvMukvzvQSYILJ8xFiqFfdUfui1Zg4RM_9p4EX31PShqTAlMTIbIwmB7d1-5syx84Qst6chdjuOgT8HosuaGhy9zRW543WSlGmhu2MlfTEdlHI1ZUUcK6Af17xMjxyt5xzWpaq2Wtw3J8_ZWobgEt1kZACoLmOWTnBJkr2yEE40?purpose=inline)

[medium.com](https://medium.com/%40enaikeleomoh/devops-deployment-strategies-rolling-blue-green-and-canary-deployments-explained-d4d1639a10c6?utm_source=chatgpt.com)

Deploy the new version to a small percentage of traffic first.

For example:

- 5% traffic to new version.
- 25% traffic.
- 50% traffic.
- 100% traffic.

Increase traffic only when health metrics remain acceptable.

### **Most important challenge: Database migrations**

Suppose the existing application uses:

```plaintext
customer_name
```

The new version expects:

```plaintext
first_name
last_name
```

If the database schema is changed immediately, the old application version may stop working.

Use an expand-and-contract migration.

**Step 1: Expand**

Add the new columns while retaining the old ones.

**Step 2: Migrate**

Backfill the new fields and temporarily support both formats.

**Step 3: Switch**

Deploy code that reads and writes the new fields.

**Step 4: Contract**

After all old versions are retired and compatibility is verified, remove the old columns.

### **Other production considerations**

- Health checks and readiness checks.
- Graceful shutdown.
- Backward-compatible API contracts.
- Feature flags.
- Automated smoke and integration tests.
- Monitoring p95/p99 latency and error rates.
- Rollback strategy.
- Backward-compatible message schemas.

### **Senior-level interview answer**

I prefer rolling or canary deployments depending on the risk of the release. I deploy the new version gradually, verify readiness and health metrics, and increase traffic only when the new version is stable. For higher-risk changes, blue-green deployment provides a faster traffic switch and rollback path. I pay particular attention to backward-compatible database migrations because old and new application versions may run simultaneously during deployment.

## **8. How do you design retries and timeouts to avoid retry storms?**

> **Answer:**

Retries are useful when a temporary failure occurs, such as a network timeout or a temporarily unavailable downstream service.

However, uncontrolled retries can make an already unhealthy service even worse.

This is known as a retry storm.

### **Real-world scenario**

Suppose a banking API calls a payment service.

```plaintext
Account Service
       |
       v
Payment Service
```

The payment service becomes slow.

The account service retries every failed request immediately.

If 1,000 requests arrive and each is retried five times, the payment service may receive up to 6,000 attempts.

This can increase load and make recovery harder.

### **How do you prevent retry storms?**

Use these techniques:

1. Request timeouts.
2. Exponential backoff.
3. Random jitter.
4. Maximum retry limits.
5. Circuit breakers.
6. Retry only transient failures.
7. Idempotency for non-idempotent operations.
8. Retry budgets and concurrency limits.

### **A. Timeout**

Never allow a downstream request to wait indefinitely.

```javascript
async function callPaymentService() {
  const response = await fetch(
    "https://payment.example.com/process",
    {
      signal: AbortSignal.timeout(3000)
    }
  );

  if (!response.ok) {
    throw new Error(
      `Payment service returned ${response.status}`
    );
  }

  return response.json();
}
```

This sets a three-second timeout for the HTTP operation.

### **B. Exponential backoff**

Instead of retrying immediately, increase the delay after each failure.

Formula:

\\[ delay = \min(baseDelay \times 2^{attempt}, maxDelay) \\]

For example:

| Attempt | Delay without jitter |
| ------- | -------------------- |
| 1       | 200 ms               |
| 2       | 400 ms               |
| 3       | 800 ms               |
| 4       | 1600 ms              |

### **C. Add jitter**

If all clients retry at exactly the same time, they can create another traffic spike.

Add randomness:

```javascript
function getRetryDelay(attempt) {
  const baseDelay = 200;
  const maxDelay = 5000;

  const exponentialDelay = Math.min(
    baseDelay * 2 ** attempt,
    maxDelay
  );

  return Math.random() * exponentialDelay;
}
```

This is full jitter: the delay is randomized between zero and the calculated exponential limit.

### **D. Retry implementation**

```javascript
async function retryRequest(
  requestFn,
  maxRetries = 3
) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await requestFn();

    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const delay = getRetryDelay(attempt);

      await new Promise(resolve => {
        setTimeout(resolve, delay);
      });
    }
  }
}
```

This is a simplified example. Production code should classify retryable errors and respect a total request deadline.

### **Which errors should be retried?**

| Error                     | Retry?                            |
| ------------------------- | --------------------------------- |
| Temporary network failure | Usually                           |
| Timeout                   | Sometimes, depending on operation |
| HTTP 429                  | Respect `Retry-After`             |
| HTTP 502/503/504          | Often, with limits                |
| HTTP 400                  | No                                |
| HTTP 401                  | Not blindly                       |
| HTTP 403                  | No                                |
| HTTP 404                  | Usually no                        |

### **E. Circuit breaker**

A circuit breaker prevents repeatedly calling a failing service.

It has three common states:

| State     | Behavior                                      |
| --------- | --------------------------------------------- |
| Closed    | Requests are allowed                          |
| Open      | Requests fail fast                            |
| Half-open | A limited number of test requests are allowed |

[The System Design Principles Behind Netflix’s Architecture | by Noah Byteforge | Medium](https://images.openai.com/static-rsc-4/SbolGJibqQMElEsuo_eEuJ7wYIfbJyL3zxmrKGnTYKO8ejUgc1Skc2xsAsjHBEOGRKl_6SEgGds3V_hmlFNGV1Vvx8DLrZNTNGxL9W9wFwqCPIPN4C9VhYe5e1XMay7q31OX3LgrFqVOeSW1bip9nF3lnAfLcbf59-zinm2UKHA?purpose=inline)

[medium.com](https://medium.com/%40noahblogwriter2025/the-system-design-principles-behind-netflixs-architecture-c2a308322658?utm_source=chatgpt.com)

For example, if a payment service repeatedly fails, the circuit breaker opens and temporarily prevents more calls.

After a cooldown period, it allows a small number of test requests.

### **Critical banking consideration**

For payment operations, never blindly retry a POST request after an uncertain timeout.

The original payment might have succeeded even though the client did not receive the response.

Use an idempotency key and check the payment's persisted status before attempting another payment.

### **Senior-level interview answer**

I use bounded retries with exponential backoff and jitter, along with strict request timeouts. I retry only transient failures and respect `Retry-After` for rate-limited requests. I also use circuit breakers, concurrency limits and retry budgets to prevent cascading failures. For payment operations, I combine retries with idempotency keys because a timeout does not necessarily mean the original transaction failed.

## **9. What's the difference between process-level concurrency and thread-level concurrency in Node?**

> **Answer:**

Process-level concurrency means running multiple independent Node.js processes.

Thread-level concurrency means running multiple threads within one process.

Node.js supports both through Cluster, Worker Threads and other process-management mechanisms.

### **A. Process-level concurrency**

Each process has its own:

- V8 instance.
- JavaScript heap.
- Event loop.
- Memory space.
- Process ID.

Example:

```javascript
const cluster = require("node:cluster");
const os = require("node:os");

if (cluster.isPrimary) {
  const count = os.availableParallelism();

  for (let i = 0; i < count; i++) {
    cluster.fork();
  }

} else {
  require("./server");
}
```

Each worker is an independent Node.js process.

### **B. Thread-level concurrency**

Worker Threads run JavaScript in separate threads within the same process.

```javascript
const {
  Worker,
  isMainThread,
  parentPort
} = require("node:worker_threads");

if (isMainThread) {
  const worker = new Worker(__filename);

  worker.on("message", (result) => {
    console.log("Result:", result);
  });

} else {
  let total = 0;

  for (let i = 0; i < 100000000; i++) {
    total += i;
  }

  parentPort.postMessage(total);
}
```

Worker Threads have separate JavaScript execution environments but can share memory through `SharedArrayBuffer`.

### **Comparison**

| Feature            | Process-level                    | Thread-level                |
| ------------------ | -------------------------------- | --------------------------- |
| Isolation          | Separate processes               | Threads within one process  |
| JavaScript heap    | Independent                      | Separate V8 isolates        |
| Memory sharing     | Requires IPC or external storage | SharedArrayBuffer supported |
| Communication      | IPC                              | Message passing             |
| Failure isolation  | Stronger                         | Process remains shared      |
| Overhead           | Generally higher                 | Generally lower             |
| Common Node.js API | Cluster, child_process           | worker_threads              |

### **Concurrency vs Parallelism**

This is an important interview concept.

- **Concurrency:** Multiple tasks make progress over overlapping periods.
- **Parallelism:** Multiple tasks execute simultaneously on different CPU cores.

Node.js can handle many concurrent I/O operations using its event loop and asynchronous APIs.

Worker Threads and multiple processes can provide parallel JavaScript execution.

### **Senior-level interview answer**

At the process level, I use multiple independent Node.js processes to scale application instances and improve failure isolation. At the thread level, I use Worker Threads to execute CPU-intensive JavaScript in parallel without blocking the main event loop. The decision depends on the workload, memory requirements, communication overhead and isolation requirements.

## **10. How do you secure Node apps against common risks (secrets, headers, dependencies, input validation)?**

> **Answer:**

I follow a defense-in-depth approach, which means applying multiple security layers rather than relying on one security mechanism.

The main areas are:

1. Secrets management.
2. HTTP security headers.
3. Dependency security.
4. Input validation.
5. Authentication and authorization.
6. Logging and monitoring.

### **A. Secrets management**

Never hardcode secrets in source code.

Avoid

```javascript
const JWT_SECRET = "my-secret-password";
```

Instead, load secrets from environment variables or a dedicated secrets manager.

```javascript
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET is required");
}
```

Production options include:

- AWS Secrets Manager.
- Azure Key Vault.
- HashiCorp Vault.
- Kubernetes Secrets with appropriate encryption and access controls.

Never commit `.env` files containing real secrets.

### **B. Security headers using Helmet**

Install:

```bash
npm install helmet
```

Implementation:

```javascript
const helmet = require("helmet");

app.use(helmet());
```

Helmet configures commonly used HTTP security headers.

Important headers include:

| Header                    | Purpose                              |
| ------------------------- | ------------------------------------ |
| Content-Security-Policy   | Restricts permitted content sources  |
| Strict-Transport-Security | Enforces HTTPS in supported browsers |
| X-Content-Type-Options    | Prevents MIME-type sniffing          |
| X-Frame-Options           | Helps prevent clickjacking           |
| Referrer-Policy           | Controls referrer information        |

Configure CSP according to the application's actual frontend requirements.

### **C. Dependency security**

Third-party dependencies may contain vulnerabilities.

Useful commands:

```bash
npm audit
```

```bash
npm outdated
```

```bash
npm ci
```

Good practices:

- Keep dependencies updated.
- Commit lockfiles.
- Use automated dependency scanning.
- Review dependency changes.
- Remove unused packages.
- Pin or constrain versions appropriately.
- Use software composition analysis in CI/CD.

`npm audit` is useful, but it does not guarantee that an application has no vulnerabilities.

### **D. Input validation**

Never trust incoming client data.

Example:

```javascript
const { z } = require("zod");

const paymentSchema = z.object({
  amount: z.number().positive(),
  accountId: z.string().min(1)
});

app.post("/payments", (req, res, next) => {
  const result = paymentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid request"
    });
  }

  req.validatedBody = result.data;

  next();
});
```

Also use parameterized database queries to prevent SQL injection.

### **E. Authentication and authorization**

- Use secure token verification.
- Apply role-based or permission-based access control.
- Check resource ownership.
- Use HTTPS.
- Protect cookies with `HttpOnly`, `Secure` and appropriate `SameSite` settings.
- Protect cookie-authenticated state-changing requests against CSRF.

### **F. Additional security controls**

For production applications, I would also consider:

- Rate limiting.
- Request-body size limits.
- CORS allowlists.
- SSRF protection for server-side outbound requests.
- Path traversal prevention.
- Secure file upload validation.
- Sensitive-data redaction.
- Regular penetration testing.

### **Senior-level interview answer**

I follow defense in depth. I store secrets in environment-specific secret managers, use Helmet for HTTP security headers, scan and update dependencies, validate every incoming request and use parameterized database queries. I also implement authentication, resource-level authorization, rate limiting and secure logging. Security checks are integrated into the CI/CD pipeline rather than being left until deployment.

## **11. How do you manage configuration safely across environments (12-factor principles)?**

> **Answer:**

Configuration management means separating application configuration from application code.

A Node.js application may run in multiple environments:

- Local development.
- Testing.
- Staging.
- Production.

Each environment may have different database URLs, API endpoints, credentials and feature settings.

The 12-factor methodology recommends treating configuration as environment-specific configuration rather than hardcoding it into the application.

### **Example: Bad approach**

```javascript
const config = {
  databaseUrl: "mongodb://localhost:27017/banking",
  jwtSecret: "my-secret",
  port: 3000
};
```

This is problematic because environment-specific values are embedded in source code.

### **Better approach: Environment variables**

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=mongodb://localhost:27017/banking
JWT_SECRET=development-secret
```

Use a package such as `dotenv` locally:

```bash
npm install dotenv
```

Load it:

```javascript
require("dotenv").config();

const port = process.env.PORT || 3000;

const databaseUrl = process.env.DATABASE_URL;
```

In production, inject configuration through the deployment platform or secrets manager rather than shipping a `.env` file with secrets.

### **Better approach: Centralized configuration module**

**config/index.js**

```javascript
function required(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}`
    );
  }

  return value;
}

const config = {
  env: process.env.NODE_ENV || "development",

  port: Number(process.env.PORT || 3000),

  databaseUrl: required("DATABASE_URL"),

  jwtSecret: required("JWT_SECRET")
};

module.exports = Object.freeze(config);
```

Now other modules consume the centralized configuration.

```javascript
const config = require("./config");

app.listen(config.port);
```

### **Environment comparison**

| Configuration | Development              | Production                 |
| ------------- | ------------------------ | -------------------------- |
| Database      | Local database           | Managed database           |
| API URL       | Local/staging URL        | Production URL             |
| Logging       | Debug                    | Structured production logs |
| Secrets       | Local development values | Secret manager             |
| Port          | Local port               | Deployment-provided port   |

### **Important 12-factor principles**

| Principle           | Explanation                                           |
| ------------------- | ----------------------------------------------------- |
| Codebase            | One codebase, multiple deployments                    |
| Dependencies        | Explicitly declare dependencies                       |
| Config              | Store deployment-specific configuration outside code  |
| Backing services    | Treat databases and queues as attached resources      |
| Build, release, run | Separate these deployment stages                      |
| Processes           | Run application as stateless processes where possible |
| Logs                | Treat logs as event streams                           |
| Disposability       | Support fast startup and graceful shutdown            |

### **Senior-level considerations**

- Validate configuration at application startup.
- Fail fast if required configuration is missing.
- Never log secrets.
- Never expose server secrets to frontend bundles.
- Use separate credentials for each environment.
- Rotate secrets periodically.
- Use least-privilege access.
- Avoid scattering `process.env` throughout the application.

**Senior-level interview answer:**

I follow the 12-factor configuration principle by keeping environment-specific configuration outside the codebase. I use environment variables and a centralized configuration module with startup validation. For production secrets, I use a managed secrets service such as AWS Secrets Manager or Azure Key Vault. This allows the same application build to run across development, staging and production with different configurations.

## **12. How do you structure a large Node monorepo (packages, shared libraries, boundaries)?**

> **Answer:**

A monorepo is a single repository that contains multiple applications and shared packages.

For example, a banking platform may contain:

- Customer API.
- Payment API.
- Account API.
- Notification service.
- Shared authentication library.
- Shared logging library.
- Common TypeScript types.

Instead of maintaining separate repositories for every service and library, we can manage them in one monorepo.

### **Example monorepo structure**

```plaintext
banking-platform/
│
├── apps/
│   ├── customer-service/
│   │   └── src/
│   ├── payment-service/
│   │   └── src/
│   ├── account-service/
│   │   └── src/
│   └── notification-service/
│       └── src/
│
├── packages/
│   ├── logger/
│   │   └── src/
│   ├── auth/
│   │   └── src/
│   ├── validation/
│   │   └── src/
│   ├── shared-types/
│   │   └── src/
│   └── database-utils/
│       └── src/
│
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

### **Step 1: Configure the workspace**

For example, using pnpm:

**pnpm-workspace.yaml**

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

Root `package.json`:

```json
{
  "name": "banking-platform",
  "private": true,
  "scripts": {
    "build": "pnpm -r build",
    "test": "pnpm -r test",
    "lint": "pnpm -r lint"
  }
}
```

### **Step 2: Create a shared package**

For example:

```plaintext
packages/
  logger/
    package.json
    src/
      index.ts
```

**packages/logger/src/index.ts**

```typescript
export function logInfo(message: string) {
  console.log({
    level: "info",
    message,
    timestamp: new Date().toISOString()
  });
}
```

The payment service can consume this package.

```typescript
import { logInfo } from "@banking/logger";

logInfo("Payment processed");
```

The exact package name and workspace dependency must be configured in the package manifests.

### **Step 3: Enforce package boundaries**

This is one of the most important senior-level considerations.

For example:

```plaintext
Payment Service
      |
      v
Shared Logger
      |
      v
Logging Library
```

The payment service should not directly import internal files from the customer service.

Avoid:

```typescript
import { customerRepository } from
  "../../customer-service/src/repositories/customer";
```

Prefer:

- A public package API.
- An HTTP or messaging contract between independently deployed services.
- A dedicated shared package for genuinely reusable code.

### **Step 4: Build and test efficiently**

In a large monorepo, running every test and rebuilding every package for every small change can be expensive.

Use tooling such as:

| Tool                          | Purpose                                   |
| ----------------------------- | ----------------------------------------- |
| pnpm Workspaces               | Package management and workspace linking  |
| Turborepo                     | Task orchestration and caching            |
| Nx                            | Dependency graph and build orchestration  |
| Changesets                    | Versioning and package release management |
| TypeScript project references | Managing TypeScript project dependencies  |

### **Step 5: CI/CD optimization**

A mature monorepo pipeline should:

1. Identify which applications and packages changed.
2. Determine dependent packages.
3. Run relevant linting and tests.
4. Build affected applications.
5. Run integration tests.
6. Deploy only the affected services where appropriate.

### **Monorepo vs polyrepo**

| Feature                | Monorepo                      | Polyrepo                                     |
| ---------------------- | ----------------------------- | -------------------------------------------- |
| Repository             | One                           | Multiple                                     |
| Shared code            | Easier to reuse               | Requires package publishing or other sharing |
| Cross-project changes  | Easier to coordinate          | More coordination                            |
| CI/CD                  | Needs affected-project logic  | Usually per repository                       |
| Access control         | Repository-level boundaries   | Independent repository access                |
| Independent deployment | Supported with proper tooling | Naturally separated by repositories          |

### **Important senior-level considerations**

- Avoid creating a giant shared package containing unrelated logic.
- Define clear package ownership.
- Prevent circular dependencies.
- Keep shared packages backward-compatible.
- Use dependency graphs and automated boundary checks.
- Avoid coupling independently deployed services through direct source imports.
- Keep CI/CD optimized using affected-project builds.
- Ensure each service can be deployed independently.

### **Senior-level interview answer**

I structure a Node.js monorepo with separate application directories and shared package directories. Each application owns its business logic, while reusable functionality such as logging, authentication utilities and validation schemas lives in shared packages. I enforce clear package boundaries, use workspace tooling such as pnpm or Nx, and optimize CI/CD to build and test only affected projects. Independent services communicate through API or messaging contracts rather than importing each other's internal source code.

