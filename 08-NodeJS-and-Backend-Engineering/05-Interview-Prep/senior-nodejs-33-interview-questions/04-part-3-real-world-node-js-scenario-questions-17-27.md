# **Part 3: Real-World Node.js Scenario Questions (17–27)**

## **17. Your Node.js application suddenly slows down in production. How would you troubleshoot it?**

This is a very common senior-level production scenario.

**Scenario:** Your banking application normally responds in 200 ms, but suddenly API response times increase to 5 seconds.

I would investigate systematically.

### **Step 1: Identify the scope**

Check:

- Are all APIs slow or only specific endpoints?
- Did latency increase after a deployment?
- Are errors increasing?
- Is the problem affecting all application instances?
- Is it limited to one geographical region?

### **Step 2: Check monitoring metrics**

| Metric           | What it tells us                              |
| ---------------- | --------------------------------------------- |
| CPU usage        | Possible CPU-intensive operations             |
| Memory           | Possible memory leak or excessive allocation  |
| Event-loop delay | Main thread may be blocked or heavily delayed |
| Database latency | Slow database queries                         |
| API p95/p99      | User-facing latency                           |
| Error rate       | Failures or downstream timeouts               |
| Network latency  | External service or network issue             |

### **Step 3: Monitor event-loop delay**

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
    p99EventLoopDelay:
      histogram.percentile(99) / 1e6,

    maxEventLoopDelay:
      histogram.max / 1e6
  });

  histogram.reset();
}, 10000);
```

These values are in milliseconds after converting from nanoseconds.

### **Step 4: Identify CPU bottlenecks**

Start the application with CPU profiling:

```bash
node --cpu-prof server.js
```

Inspect the generated profile using Chrome DevTools.

Look for:

- Large synchronous loops
- Expensive JSON serialization
- Synchronous file operations
- CPU-intensive encryption or compression
- Complex calculations

### **Step 5: Investigate database performance**

Check:

- Slow queries
- Missing indexes
- Connection pool exhaustion
- Lock contention
- Database CPU and memory
- Query execution plans

### **Step 6: Apply the appropriate fix**

| Problem                  | Solution                                      |
| ------------------------ | --------------------------------------------- |
| CPU-intensive JavaScript | Worker threads or separate processing service |
| Slow database queries    | Indexing and query optimization               |
| Repeated reads           | Caching                                       |
| External API latency     | Timeouts and circuit breakers                 |
| Memory leak              | Heap snapshot and retained-object analysis    |
| Too many requests        | Rate limiting and scaling                     |
| Large file processing    | Streams and backpressure                      |

**Interview-ready answer:**

I would first identify whether the slowdown is application-wide or endpoint-specific. Then I would correlate API latency with CPU, memory, event-loop delay, database latency and external service metrics. After identifying the bottleneck, I would use CPU profiling or heap snapshots where required, implement the appropriate fix, and validate it through load testing and production monitoring.

## **18. How do you handle database connections in a Node.js application?**

I use connection pooling rather than opening a new database connection for every request.

### **Why connection pooling?**

Creating a database connection for every request causes:

- Connection overhead
- Increased database load
- Resource exhaustion
- Unnecessary connection setup time

A connection pool maintains reusable connections.

### **Example using MongoDB and Mongoose**

```javascript
const mongoose = require("mongoose");

async function connectDatabase() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI,
      {
        maxPoolSize: 20,
        minPoolSize: 5,
        serverSelectionTimeoutMS: 5000
      }
    );

    console.log("Database connected");
  } catch (error) {
    console.error("Database connection failed", error);
    throw error;
  }
}

module.exports = connectDatabase;
```

Call this once during application startup:

```javascript
const connectDatabase = require("./config/database");

async function startServer() {
  await connectDatabase();

  app.listen(3000, () => {
    console.log("Server running");
  });
}

startServer().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

### **Example using PostgreSQL**

```javascript
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

async function getUsers() {
  const result = await pool.query(
    "SELECT id, name FROM users"
  );

  return result.rows;
}
```

### **Important production considerations**

1. Use one appropriately configured pool per application process.
2. Set connection limits according to database capacity.
3. Monitor active, idle and waiting connections.
4. Handle connection failures and transient errors.
5. Use transactions when multiple database operations must be atomic.
6. Close pools gracefully during application shutdown.

**Senior-level follow-up:** If you have 10 application instances and each has a pool size of 20, how many connections could they open?

Potentially up to 200 connections, assuming each pool reaches its maximum. This must be considered against the database's total connection capacity.

## **19. How do you implement CI/CD pipelines for Node.js projects?**

CI/CD automates code validation, testing, building and deployment.

### **Typical pipeline**

1. Developer pushes code to Git.
2. Install dependencies using the lockfile.
3. Run ESLint and formatting checks.
4. Run unit and integration tests.
5. Build the application and Docker image.
6. Run security and dependency checks.
7. Deploy to staging and run smoke tests.
8. Deploy to production with a controlled rollout.
9. Monitor health and roll back if necessary.

### **Example: GitHub Actions**

Create:

`.github/workflows/node-ci.yml`

```yaml
name: Node.js CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Unit tests
        run: npm test -- --ci

      - name: Build
        run: npm run build
```

Use a supported Node.js version appropriate to the project. The version in this example is illustrative; pin the actual runtime in your project.

### **How do you prevent bad code from reaching production?**

- Branch protection
- Required pull requests
- Required CI status checks
- Code review approval
- Unit and integration tests
- Dependency scanning
- Build verification

**Senior-level scenario:** A developer bypasses local Git hooks and pushes code with lint errors.

Local hooks alone cannot guarantee quality. I would enforce the same checks in the CI pipeline and configure the main branch to reject merges unless the required status checks pass.

## **20. How would you scale a Node.js application to handle millions of requests per day?**

First, I would understand the workload.

For example, 1 million requests per day is an average of approximately 11.6 requests per second. But actual traffic may have large peaks, so daily totals alone are insufficient for capacity planning.

### **Architecture**

[Web Apps Development: A Practical Starter Guide](https://images.openai.com/static-rsc-4/yC3FlaHIbcHvBQ0vRwmNQg0K3Or4dDrS5lGZKmYFapwI-9zIUjHqNV37yQOLRU8ODE3Kwwp34SoHRcgfH9Mb6BPimVwrSWj3HvWGQc3T_ziB7PZUqjchMgphQSOClrBss3MOkzhY7IrBUmEgz4tybpqaG7K7okc3qX2F1CeJBjU?purpose=inline)

[wolf-tech.io](https://wolf-tech.io/blog/web-apps-development-a-practical-starter-guide?utm_source=chatgpt.com)

### **1. Horizontal scaling**

Run multiple Node.js instances behind a load balancer.

```plaintext
             Load Balancer
                   |
        +----------+----------+
        |          |          |
      API 1      API 2      API 3
        |          |          |
        +----------+----------+
                   |
                Database
```

### **2. Caching**

Use Redis for frequently requested data.

```javascript
async function getCustomer(id) {
  const key = `customer:${id}`;

  const cached = await redis.get(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const customer = await Customer.findById(id);

  if (customer) {
    await redis.set(
      key,
      JSON.stringify(customer),
      "EX",
      60
    );
  }

  return customer;
}
```

### **3. Database optimization**

- Add appropriate indexes.
- Use connection pools.
- Use pagination.
- Avoid unnecessary queries.
- Consider read replicas for read-heavy workloads.
- Monitor slow queries and lock contention.

### **4. Use a CDN**

Serve static assets from a CDN rather than making every request reach the Node.js backend.

### **5. Use message queues**

Move non-critical or long-running work to background consumers.

### **6. Add observability**

Monitor:

- Request throughput
- p95 and p99 latency
- Error rates
- CPU and memory
- Database connections
- Cache hit ratio
- Queue depth

**Senior-level point:** Scaling is not simply adding more Node.js instances. The database, cache, network, downstream APIs and queue consumers must also be able to handle the increased workload.

## **21. How do you handle file uploads in a Node.js application?**

File uploads typically use `multipart/form-data`.

For smaller uploads, middleware such as Multer can simplify handling. For large files, prefer streaming or direct-to-object-storage uploads.

### **Example using Multer**

Install:

```bash
npm install multer
```

```javascript
const express = require("express");
const multer = require("multer");

const app = express();

const upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1
  }
});

app.post(
  "/upload",
  upload.single("document"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        message: "File is required"
      });
    }

    res.json({
      message: "File uploaded",
      filename: req.file.filename
    });
  }
);
```

### **Important security checks**

Never trust only the filename extension or the client-supplied MIME type.

Validate:

- File size
- Allowed file types
- File content/signature
- Filename and storage path
- User authorization
- Malware scanning requirements

Store uploaded files outside publicly executable application directories.

### **Better architecture for large files**

```plaintext
Client
  |
  | Request upload permission
  v
Node.js API
  |
  | Generate pre-signed upload URL
  v
Cloud Object Storage
  |
  | Upload directly
  v
Node.js API receives completion event
```

This reduces the amount of file data passing through the API server.

**Real-world banking scenario:** Customers upload identity documents. The system should validate file type and size, store the document securely, restrict access, and maintain an audit trail.

## **22. What would you do if your Node.js API is getting hit by too many requests?**

This may be caused by legitimate traffic spikes, abusive clients, bots or a denial-of-service attempt.

I would use multiple layers of protection.

### **1. Implement rate limiting**

Install:

```bash
npm install express-rate-limit
```

Example:

```javascript
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many login attempts"
  }
});

app.use("/login", loginLimiter);
```

This is a basic per-process example. In a multi-instance production deployment, use a shared rate-limit store or enforce limits at an API gateway.

### **2. Rate limit by appropriate identity**

Possible keys:

- IP address
- Authenticated user
- API key
- Tenant
- Endpoint

For login APIs, you may need a combination of IP and account-based protections.

### **3. Add request timeouts**

Prevent requests from occupying resources indefinitely.

### **4. Protect downstream services**

Use:

- Circuit breakers
- Concurrency limits
- Bounded queues
- Retry with exponential backoff and jitter

### **5. Use an API gateway or reverse proxy**

An API gateway can enforce request limits before traffic reaches the Node.js application.

### **6. Return correct HTTP status codes**

- `429 Too Many Requests`: Rate limit exceeded.
- `503 Service Unavailable`: Service temporarily cannot accept work.

**Senior-level follow-up:** What is the difference between rate limiting and throttling?

Rate limiting defines the permitted request volume over a period. Throttling controls the rate at which requests are processed, potentially slowing or delaying excess traffic.

## **23. How do you debug a memory leak in production Node.js applications?**

This is similar to Question 13, but the interviewer expects a production investigation strategy.

### **Step 1: Confirm memory growth**

Monitor:

```javascript
console.log(process.memoryUsage());
```

Check whether heap usage continues increasing after garbage collection.

### **Step 2: Check the application timeline**

Compare memory usage with:

- Incoming request volume
- Deployment changes
- Cache size
- Background job activity
- Database connection count

### **Step 3: Capture heap snapshots**

Start Node.js with:

```bash
node --inspect server.js
```

Use Chrome DevTools to capture heap snapshots and compare them.

In production, heap snapshots can pause the process and consume substantial memory. Capture them carefully, preferably from a controlled replica or during a safe diagnostic window.

### **Step 4: Inspect retained objects**

Look for:

- Large arrays
- Maps and Sets
- Event listeners
- Closures
- Timers
- Buffer allocations
- Cache entries

### **Step 5: Fix and verify**

For example, replace an unbounded cache with a bounded cache, remove unnecessary event listeners, or stop retaining completed job data.

**Senior-level point:** Restarting a process can temporarily restore service, but it does not fix the root cause. I would use restarts only as a mitigation while investigating the underlying leak.

## **24. How do you ensure zero downtime during Node.js application deployment?**

Zero-downtime deployment means users should not experience service interruption during a release.

Two common strategies are rolling deployments and blue-green deployments.

### **1. Rolling deployment**

Gradually replace old application instances with new ones.

[The Two Pillars of Software Delivery: Release & Deployment Strategies](https://images.openai.com/static-rsc-4/mhlswxI0oYC83EYHaYAav9tNftsHYRXyXLGs7z38c53GOvJWcwEDPRwkI30hAKVIj8XJyGqiPY5hLicwHE-5gQYUC-t_r5D3EccDESo24hVZ6LfNQw4-imkizae33LGP1_joTlRJKUpXl_THFBFyPYyd3vYVwL3-CItsaGuNpvI?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/two-pillars-software-delivery-release-deployment-satya--7zmhc?utm_source=chatgpt.com)

Example:

```plaintext
Old:  API1  API2  API3
Step 1: NEW  API2  API3
Step 2: NEW  NEW   API3
Step 3: NEW  NEW   NEW
```

### **2. Blue-green deployment**

Maintain two environments.

[5 Must-Know Deployment Strategies - by Saurabh Dashora](https://images.openai.com/static-rsc-4/li2dib3Nf-4pWrAYHf3qIhdZcEwHjPh9pYncGsv4XF-1xkSYOSt_26SNx353ZiobYS2NcxXtqieCaO7R6IdkYy1Bngrq36gjlYTxQ2KyY01ihnXm7_v3DRvVkhZOFyh-43T-DqL2RAt8HpTctOCSJaBr1uH-A2-Chx3TJ6dQz2k?purpose=inline)

[newsletter.systemdesigncodex.com](https://newsletter.systemdesigncodex.com/p/5-must-know-deployment-strategies?utm_source=chatgpt.com)

- Blue is the current production environment.
- Green is the new release.
- Test green before switching traffic.
- Route traffic to green once validated.
- Keep blue available for rollback, subject to compatibility and data considerations.

### **3. Implement graceful shutdown**

```javascript
const server = app.listen(3000);

let shuttingDown = false;

function shutdown() {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log("Graceful shutdown started");

  const forceExit = setTimeout(() => {
    console.error("Shutdown deadline exceeded");
    process.exit(1);
  }, 10000);

  forceExit.unref();

  server.close(async (error) => {
    try {
      await mongoose.disconnect();

      if (error) {
        throw error;
      }

      process.exitCode = 0;
    } catch (shutdownError) {
      console.error(shutdownError);
      process.exitCode = 1;
    } finally {
      clearTimeout(forceExit);
    }
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
```

This is a simplified example. A production implementation must also account for readiness state, keep-alive connections, WebSockets, HTTP/2, background jobs and the deployment platform's termination deadline.

### **4. Database migration compatibility**

Use expand-and-contract migrations:

1. Add new schema fields without removing old ones.
2. Deploy code compatible with both schemas.
3. Migrate existing data.
4. Switch application behavior.
5. Remove obsolete schema elements in a later release.

**Senior-level point:** Zero downtime is not only a deployment strategy. It also requires backward-compatible APIs, database migrations, health checks and graceful shutdown.

## **25. How would you handle background jobs or long-running tasks in a Node.js application?**

I would move long-running tasks outside the normal HTTP request-response cycle.

Examples:

- PDF statement generation
- Email notifications
- SMS notifications
- Large file processing
- Report generation
- Data imports

### **Architecture**

[Implementing Message Queues in Node.js with BullMQ | Radhey Mugdal](https://images.openai.com/static-rsc-4/wawF8anlauiAHvlQs9zPwVdGSiP1lWLjFr6NdD43n78OgjQMFv8scZC8GzweW2MiNixnQD8jxQmXmjT2hBXx-2HQAXOjZ0fyz8TJgQp35FjLXAjzmvNIQn-VDbgXQkgBfOJyDa_qwnufU52foo2nllggjdzyngG-oTM9ac_YEl0?purpose=inline)

[radheymugdal.com](https://radheymugdal.com/blogs/bullmq-guide?utm_source=chatgpt.com)

### **Example using BullMQ**

Install:

```bash
npm install bullmq ioredis
```

**queue.js**

```javascript
const { Queue } = require("bullmq");
const IORedis = require("ioredis");

const connection = new IORedis(
  process.env.REDIS_URL,
  {
    maxRetriesPerRequest: null
  }
);

const emailQueue = new Queue("email-queue", {
  connection
});

module.exports = emailQueue;
```

**Producer: API endpoint**

```javascript
const emailQueue = require("./queue");

app.post("/send-email", async (req, res) => {
  const job = await emailQueue.add(
    "welcome-email",
    {
      email: req.body.email
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000
      }
    }
  );

  res.status(202).json({
    message: "Email job accepted",
    jobId: job.id
  });
});
```

**Worker**

```javascript
const { Worker } = require("bullmq");
const IORedis = require("ioredis");

const connection = new IORedis(
  process.env.REDIS_URL,
  {
    maxRetriesPerRequest: null
  }
);

const worker = new Worker(
  "email-queue",
  async (job) => {
    console.log("Processing job:", job.id);

    await sendEmail(job.data.email);

    return {
      success: true
    };
  },
  {
    connection,
    concurrency: 5
  }
);

worker.on("failed", (job, error) => {
  console.error(job?.id, error);
});
```

### **Important production considerations**

- Retries with exponential backoff
- Idempotent job processing
- Dead-letter or failed-job handling
- Job timeout
- Queue monitoring
- Concurrency limits
- Graceful worker shutdown
- Durable storage for job state

**Senior-level follow-up:** What happens if the worker crashes after sending an email but before acknowledging job completion?

The job may be retried, potentially sending the email twice. I would design the operation to be idempotent or track a unique notification identifier to prevent duplicate side effects.

## **26. How do you manage environment configuration in a Node.js production application?**

Environment configuration allows the same codebase to run across development, staging and production with different settings.

Examples:

- Database URL
- Redis URL
- Port
- JWT signing secret
- External API credentials
- Feature flags

### **Development example**

Install:

```bash
npm install dotenv
```

**.env**

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=mongodb://localhost:27017/banking
JWT_SECRET=local-development-secret
```

**config.js**

```javascript
require("dotenv").config();

module.exports = {
  port: Number(process.env.PORT || 3000),
  environment: process.env.NODE_ENV,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET
};
```

### **Production approach**

Production secrets should come from a secure secret manager or the deployment platform's protected environment configuration.

Examples include:

- AWS Secrets Manager
- Azure Key Vault
- HashiCorp Vault

### **Validate required environment variables**

```javascript
const requiredVariables = [
  "DATABASE_URL",
  "JWT_SECRET"
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing environment variable: ${variable}`
    );
  }
}
```

### **Best practices**

- Never commit `.env` files containing secrets.
- Use `.env.example` for documentation.
- Validate configuration at startup.
- Avoid logging secrets.
- Rotate credentials when required.
- Use different credentials for each environment.

**Senior-level point:** Environment variables are a configuration delivery mechanism, not a complete secrets-management solution by themselves.

## **27. How would you handle caching in a Node.js API to improve performance?**

Caching stores frequently accessed data so that the application does not repeatedly fetch it from the original data source.

### **Types of caching**

| Cache           | Description                                   |
| --------------- | --------------------------------------------- |
| Browser cache   | Stores responses or assets in the browser     |
| CDN cache       | Stores content closer to users                |
| In-memory cache | Stores data inside a Node.js process          |
| Redis cache     | Shared cache accessible by multiple instances |
| Database cache  | Database-level caching mechanisms             |

### **Cache-aside pattern**

## **Cache-aside flow**

**Incoming API request**

**Check Redis cache**

**Cache hit**

Return cached data

**Cache miss**

Query database, then cache result

### **Example**

```javascript
async function getCustomer(customerId) {
  const cacheKey = `customer:${customerId}`;

  const cachedData = await redis.get(cacheKey);

  if (cachedData) {
    return JSON.parse(cachedData);
  }

  const customer = await Customer.findById(
    customerId
  ).lean();

  if (!customer) {
    return null;
  }

  await redis.set(
    cacheKey,
    JSON.stringify(customer),
    "EX",
    300
  );

  return customer;
}
```

### **Cache invalidation**

Suppose the customer updates their profile. We must prevent the cache from returning outdated data.

```javascript
async function updateCustomer(id, updates) {
  const customer = await Customer.findByIdAndUpdate(
    id,
    updates,
    { new: true }
  );

  await redis.del(`customer:${id}`);

  return customer;
}
```

### **Important caching problems**

- Stale data
- Cache stampede
- Cache penetration
- Cache poisoning
- Excessive cache memory usage
- Invalidation complexity

### **Real-world banking scenario**

Customer profile details may be cached briefly, but account balances and financial transactions require careful consistency decisions. I would not apply the same caching policy to all data.

**Senior-level follow-up:** What is a cache stampede?

When many requests simultaneously miss the same cache key and all query the database. It can overload the database. Solutions include request coalescing, locks, TTL jitter and stale-while-revalidate strategies.

