# **Node.js Interview Questions – Part 13**

## **Testing, Logging & Monitoring**

These are important topics for a Senior Node.js Developer. In interviews, you should explain not only which tools you use, but also **what you test, how you investigate production issues, and how you ensure application reliability.**

We will use an Express.js banking API as a practical example.

## **1. How do you implement unit testing in Node.js?**

Unit testing verifies individual functions, methods or modules independently.

The goal is to check whether a small piece of code produces the expected output for a given input.

**Popular testing frameworks:**

- Jest
- Mocha
- Jasmine
- Vitest

### **Example using Jest**

Application code:

```javascript
// calculator.js

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

module.exports = { add, subtract };
```

Test code:

```javascript
// calculator.test.js

const { add, subtract } = require("./calculator");

describe("Calculator Tests", () => {

  test("should add two numbers", () => {
    expect(add(2, 2)).toBe(4);
  });

  test("should subtract two numbers", () => {
    expect(subtract(5, 2)).toBe(3);
  });

});
```

Run:

```bash
npm test
```

### **Real-world banking example**

Suppose you have a function that checks whether a customer has sufficient balance.

```javascript
function validateBalance(balance, amount) {
  if (amount <= 0) {
    throw new Error("Invalid amount");
  }

  return balance >= amount;
}

module.exports = validateBalance;
```

Test:

```javascript
const validateBalance = require("./validateBalance");

describe("Balance Validation", () => {
  test("should return true when balance is sufficient", () => {
    expect(validateBalance(10000, 5000)).toBe(true);
  });

  test("should return false when balance is insufficient", () => {
    expect(validateBalance(2000, 5000)).toBe(false);
  });

  test("should reject negative amount", () => {
    expect(() => validateBalance(10000, -500))
      .toThrow("Invalid amount");
  });
});
```

**Best practices:**

1. Test one behavior at a time.
2. Cover positive and negative scenarios.
3. Test edge cases and boundary conditions.
4. Mock external dependencies when appropriate.
5. Avoid depending on real databases in unit tests.
6. Keep tests independent and repeatable.

**Senior-level point:** A good unit test checks observable behavior, not the internal implementation details of a function.

## **2. How do you implement integration testing for Node.js APIs?**

Integration testing verifies whether multiple application components work correctly together.

For example:

- Express routes
- Controllers
- Services
- Repositories
- Database interactions

**Popular tools:**

- Jest
- Mocha
- Supertest
- Testcontainers

### **Example using Express and Supertest**

Application:

```javascript
// app.js

const express = require("express");

const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
  res.status(200).json({
    users: [
      { id: 1, name: "Sudhir" }
    ]
  });
});

module.exports = app;
```

Test:

```javascript
// app.test.js

const request = require("supertest");
const app = require("./app");

describe("GET /users", () => {

  test("should return users successfully", async () => {

    const response = await request(app)
      .get("/users")
      .expect(200);

    expect(response.body.users).toHaveLength(1);

    expect(response.body.users[0].name)
      .toBe("Sudhir");

  });

});
```

Run:

```bash
npm test
```

### **Real-world scenario**

Suppose a banking API provides:

```plaintext
POST /login
GET /accounts
POST /transfers
GET /transactions
```

Integration testing should verify:

- Login returns the expected authentication response.
- Authenticated users can retrieve their own accounts.
- Unauthorized users cannot access account details.
- A transfer updates the appropriate database records.
- Transaction history reflects the committed transaction.

For database integration tests, use an isolated test database or a disposable database container.

**Unit vs Integration testing**

| Unit testing                             | Integration testing                        |
| ---------------------------------------- | ------------------------------------------ |
| Tests individual units                   | Tests multiple components together         |
| External dependencies are usually mocked | Real or test implementations are used      |
| Faster                                   | Generally slower                           |
| Finds logic errors                       | Finds integration and configuration errors |
| Example: Balance validation              | Example: Transfer API and database         |

## **3. What is End-to-End (E2E) testing in Node.js?**

E2E testing verifies a complete user workflow across the application.

It tests how the different components work together, from the user interface through the backend and database.

**Popular tools:**

- Playwright
- Cypress
- Puppeteer

### **Real-world example: Banking application**

Consider a customer transferring money.

E2E test flow:

```plaintext
1. Open banking application
          |
2. Login with valid credentials
          |
3. Navigate to account dashboard
          |
4. Select source account
          |
5. Enter beneficiary details
          |
6. Enter transfer amount
          |
7. Confirm transfer
          |
8. Verify success message
          |
9. Verify updated transaction history
```

### **Example using Playwright**

```javascript
const { test, expect } = require("@playwright/test");

test("customer can log in", async ({ page }) => {

  await page.goto("http://localhost:3000/login");

  await page.getByLabel("Email").fill("test@example.com");

  await page.getByLabel("Password").fill("TestPassword123");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/dashboard/);

  await expect(
    page.getByText("Account Dashboard")
  ).toBeVisible();

});
```

**Advantages:**

- Validates real user workflows.
- Detects frontend-backend integration problems.
- Tests authentication and navigation.
- Helps prevent production regressions.

**Senior-level point:** E2E tests are usually slower and more expensive to maintain than unit tests. Keep them focused on critical business journeys rather than testing every possible condition through the UI.

## **4. How do you handle mocking and stubbing in Node.js tests?**

Mocking and stubbing are techniques used to replace real dependencies during testing.

They help isolate the code being tested.

### **Mocking**

A mock replaces a dependency and can also verify how it was called.

### **Stubbing**

A stub provides predefined behavior or responses.

| Mocking                                | Stubbing                           |
| -------------------------------------- | ---------------------------------- |
| Can verify interactions                | Provides controlled behavior       |
| Checks whether a dependency was called | Controls what a dependency returns |
| Useful for interaction testing         | Useful for isolated logic testing  |

### **Example using Jest**

Suppose a service fetches user details from an external API.

```javascript
// userService.js

async function getUser(apiClient, userId) {
  const response = await apiClient.get(`/users/${userId}`);

  return response.data;
}

module.exports = getUser;
```

Test:

```javascript
const getUser = require("./userService");

test("should return user details", async () => {

  const mockApiClient = {
    get: jest.fn().mockResolvedValue({
      data: {
        id: 101,
        name: "Test User"
      }
    })
  };

  const result = await getUser(mockApiClient, 101);

  expect(result.name).toBe("Test User");

  expect(mockApiClient.get)
    .toHaveBeenCalledWith("/users/101");

});
```

**Real-world scenario:**

Your payment service calls an external payment gateway.

During testing, you don't want to make actual payment requests.

You can mock the gateway to simulate:

- Successful payment.
- Payment declined.
- Network timeout.
- Invalid response.
- Gateway unavailable.

**Senior-level point:** Mock external boundaries, but don't mock every internal method. Excessive mocking can make tests pass even when the real components cannot work together.

## **5. What are best practices for logging in Node.js?**

Logging captures information about application execution, requests, errors and business events.

It helps developers investigate production issues and understand application behavior.

**Popular logging libraries:**

- Pino
- Winston
- Bunyan

### **Common log levels**

| Level   | Purpose                        | Example                    |
| ------- | ------------------------------ | -------------------------- |
| `error` | Application failures           | Database connection failed |
| `warn`  | Potential problems             | Retry limit almost reached |
| `info`  | Important application events   | Server started             |
| `http`  | HTTP request details           | API request received       |
| `debug` | Detailed debugging information | Cache lookup result        |

### **Example using Pino**

```javascript
const pino = require("pino");

const logger = pino({
  level: process.env.LOG_LEVEL || "info"
});

logger.info("Application started");

logger.error({
  err: new Error("Database connection failed"),
  service: "user-service"
}, "Database error");
```

Pino produces structured JSON logs, which are easier for logging platforms to search and analyze.

Example output:

```json
{
  "level": 50,
  "time": 1798272000000,
  "service": "user-service",
  "msg": "Database error"
}
```

### **Best practices**

1. Use structured JSON logging.
2. Include timestamps and log levels.
3. Include request IDs or correlation IDs.
4. Include service name and environment.
5. Avoid excessive logging inside frequently executed code.
6. Use centralized logging.
7. Configure log retention and rotation.
8. Never log passwords, access tokens, card numbers or sensitive personal information.
9. Avoid logging complete request bodies for sensitive APIs.

**Real-world banking example**

For a fund transfer, log relevant operational details:

```javascript
logger.info({
  requestId: "REQ101",
  transactionId: "TXN101",
  status: "SUCCESS",
  service: "payment-service"
}, "Transfer completed");
```

Do not log account credentials, authentication tokens or unnecessary financial details.

**Senior-level point:** Logs should help identify what happened, when it happened, and which request or service was involved without exposing sensitive information.

## **6. How do you log errors in production Node.js applications?**

In production, error logging should capture sufficient information to investigate failures without exposing sensitive information to users or logs.

### **Example using Winston**

```javascript
const winston = require("winston");

const logger = winston.createLogger({
  level: "info",

  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),

  transports: [
    new winston.transports.Console()
  ]
});
```

Using the logger:

```javascript
try {
  await processPayment();
} catch (error) {

  logger.error("Payment processing failed", {
    error: error.message,
    stack: error.stack,
    service: "payment-service",
    transactionId: "TXN101"
  });

  throw error;
}
```

### **Centralized Express error handling**

Instead of logging errors separately in every controller, use centralized error middleware.

```javascript
app.use((err, req, res, next) => {

  logger.error({
    message: err.message,
    stack: err.stack,
    requestId: req.id,
    path: req.path,
    method: req.method
  }, "Request failed");

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: "Something went wrong"
  });
});
```

### **What should be captured?**

- Error message.
- Stack trace.
- Request ID.
- API endpoint.
- HTTP method.
- Service name.
- Timestamp.
- Relevant transaction or correlation ID.
- Error classification.

**Real-world scenario**

A customer reports that a money transfer failed.

You search centralized logs using the transaction ID and trace the request through:

1. API Gateway.
2. Authentication service.
3. Payment service.
4. Account database.
5. Message queue.

This helps identify the actual failure point.

**Important:** Do not expose internal stack traces to API clients. Also, avoid logging the same error repeatedly at every layer. Log it at the appropriate boundary with enough context.

## **7. What are Node.js observability tools?**

Observability is the ability to understand the internal state of an application by examining its outputs.

The three main pillars are:

1. Logs
2. Metrics
3. Traces

### **Popular tools**

| Category       | Tools                       | Purpose                        |
| -------------- | --------------------------- | ------------------------------ |
| Logging        | Pino, Winston, ELK, Loki    | Capture and search events      |
| Metrics        | Prometheus, StatsD          | Track performance measurements |
| Tracing        | OpenTelemetry, Jaeger       | Track requests across services |
| Dashboards     | Grafana, Datadog, New Relic | Visualize application health   |
| Error tracking | Sentry, Bugsnag, Rollbar    | Capture and group exceptions   |

### **Real-world scenario**

Suppose your banking application's transfer API takes 8 seconds to respond.

How would observability help?

- **Metrics:** Show that API latency has increased.
- **Logs:** Show errors and relevant application events.
- **Traces:** Show whether the delay occurred in the payment service, database or external gateway.

## **Three pillars of observability**

**Logs**

What happened?

**Metrics**

How much / how often?

**Traces**

Where did it happen?

**Senior-level point:** OpenTelemetry provides vendor-neutral instrumentation for collecting traces, metrics and logs. It can export telemetry to compatible monitoring platforms.

## **8. How do you monitor Node.js application performance?**

Monitoring means continuously tracking application health, performance and resource utilization.

### **Important metrics**

| Metric              | What it tells you                              |
| ------------------- | ---------------------------------------------- |
| CPU usage           | Whether the process is consuming excessive CPU |
| Memory usage        | Whether memory consumption is increasing       |
| Heap usage          | How much V8-managed memory is used             |
| Event loop delay    | Whether event-loop callbacks are being delayed |
| API latency         | How long APIs take to respond                  |
| Error rate          | Percentage or number of failed requests        |
| Throughput          | Requests processed per second                  |
| Database pool usage | Whether database connections are exhausted     |
| Queue depth         | Whether background jobs are accumulating       |

### **Example: Monitor Node.js memory**

```javascript
const memory = process.memoryUsage();

console.log({
  rss: memory.rss,
  heapTotal: memory.heapTotal,
  heapUsed: memory.heapUsed,
  external: memory.external
});
```

Important fields:

- `rss`: Total resident memory used by the process.
- `heapTotal`: Total V8 heap allocated.
- `heapUsed`: V8 heap currently used.
- `external`: Memory associated with native objects and external allocations.

### **Example: Monitor event-loop delay**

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
    meanMs: histogram.mean / 1e6,
    maxMs: histogram.max / 1e6,
    p99Ms: histogram.percentile(99) / 1e6
  });

  histogram.reset();
}, 5000);
```

### **Real-world scenario**

Your API normally responds within 200 ms, but suddenly takes 5 seconds.

You should investigate:

1. CPU utilization.
2. Event-loop delay.
3. Memory growth and garbage collection.
4. Slow database queries.
5. External API response times.
6. Connection pool exhaustion.
7. Queue backlogs.

**Popular tools:**

- Clinic.js
- PM2
- Prometheus
- Grafana
- Datadog
- New Relic
- AppDynamics

**Senior-level point:** Track p95 and p99 latency, not only average response time. An average can hide serious delays affecting a smaller group of users.

## **9. What is event-loop delay monitoring and why is it important?**

Event-loop delay measures how late event-loop callbacks execute compared with their expected scheduling time.

Node.js uses a single JavaScript execution thread per event loop. If synchronous JavaScript blocks that thread, other callbacks must wait.

### **Example of event-loop blocking**

```javascript
app.get("/heavy", (req, res) => {

  const start = Date.now();

  // Artificial CPU-intensive operation
  while (Date.now() - start < 5000) {
    // Blocks the event loop
  }

  res.send("Completed");
});
```

During this operation, other requests handled by the same event loop may also be delayed.

### **Common causes**

- Large synchronous loops.
- Expensive JSON processing.
- Synchronous filesystem operations.
- CPU-intensive calculations.
- Large regular-expression operations.
- Heavy synchronous serialization.

### **How to monitor it?**

Use Node.js `perf_hooks`:

```javascript
const {
  monitorEventLoopDelay
} = require("node:perf_hooks");

const histogram = monitorEventLoopDelay({
  resolution: 20
});

histogram.enable();

setInterval(() => {
  console.log(
    "Event loop p99 delay:",
    histogram.percentile(99) / 1e6,
    "ms"
  );
}, 5000);
```

### **How do you fix high event-loop delay?**

1. Remove unnecessary synchronous operations.
2. Use asynchronous I/O.
3. Move CPU-heavy tasks to Worker Threads.
4. Use background job queues.
5. Optimize large JSON processing.
6. Profile the application to identify bottlenecks.

**Senior-level point:** Event-loop delay is not the same as CPU utilization. High delay can result from CPU-heavy JavaScript, but it can also be influenced by operating-system scheduling and other factors.

## **10. How do you monitor memory leaks in Node.js?**

A memory leak occurs when an application retains memory that is no longer needed, preventing garbage collection from reclaiming it.

Over time, memory consumption increases and can eventually cause the application to crash with an out-of-memory error.

### **Common causes of memory leaks**

| Cause            | Example                                                |
| ---------------- | ------------------------------------------------------ |
| Global variables | Continuously storing request data                      |
| Unbounded cache  | Storing every API response indefinitely                |
| Event listeners  | Repeatedly registering listeners without removing them |
| Timers           | Creating intervals without clearing them               |
| Closures         | Retaining large objects unnecessarily                  |
| Buffers          | Holding large buffers in memory                        |
| Connections      | Not releasing database or other resources              |

### **Example of a memory leak**

```javascript
const cache = [];

app.get("/users", (req, res) => {

  cache.push({
    userId: req.query.userId,
    timestamp: Date.now()
  });

  res.send("User stored");
});
```

The array keeps growing without any cleanup.

### **How to detect memory leaks?**

**1. process.memoryUsage()**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: `${(memory.rss / 1024 / 1024).toFixed(2)} MB`,
    heapUsed: `${(memory.heapUsed / 1024 / 1024).toFixed(2)} MB`,
    heapTotal: `${(memory.heapTotal / 1024 / 1024).toFixed(2)} MB`
  });
}, 5000);
```

**2. Heap snapshots**

Use Chrome DevTools or Node.js inspector to capture heap snapshots.

Compare snapshots taken at different times to identify objects that are continuously retained.

**3. Garbage collection analysis**

Use Node.js diagnostic tools and GC traces to understand memory allocation and collection behavior.

**4. Production monitoring**

Monitor:

- RSS memory.
- Heap usage.
- External memory.
- Garbage collection frequency.
- Memory growth over time.

### **How do you fix memory leaks?**

- Remove unused event listeners.
- Clear unnecessary timers.
- Use bounded caches with TTL or eviction policies.
- Release database connections.
- Avoid retaining large objects unnecessarily.
- Review closures and global variables.

**Real-world scenario:**

Your Node.js API uses 300 MB memory initially, but after several hours it reaches 2 GB.

What would you do?

1. Check whether memory usage continuously increases.
2. Capture heap snapshots.
3. Compare snapshots to find retained objects.
4. Identify the code responsible.
5. Fix the retention issue.
6. Run load tests again.
7. Verify memory stabilizes under sustained traffic.

**Senior-level point:** A high memory value alone doesn't prove a memory leak. Node.js may retain allocated heap space for reuse. Look for sustained growth and objects that remain reachable unnecessarily.

## **11. How do you implement health checks in Node.js?**

Health checks help determine whether an application is running correctly and whether it is ready to receive traffic.

They are commonly used by:

- Kubernetes.
- Load balancers.
- Docker orchestration.
- Monitoring systems.
- Deployment pipelines.

### **Types of health checks**

| Endpoint             | Purpose                                          |
| -------------------- | ------------------------------------------------ |
| `/health` or `/live` | Checks whether the process is alive              |
| `/ready`             | Checks whether the application can serve traffic |

**Important distinction:**

- Liveness: Is the application process running and responsive?
- Readiness: Is the application prepared to handle requests?

### **Example using Express**

```javascript
const express = require("express");

const app = express();

let isDatabaseConnected = false;

// Liveness check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "alive"
  });
});

// Readiness check
app.get("/ready", (req, res) => {

  if (!isDatabaseConnected) {
    return res.status(503).json({
      status: "not ready"
    });
  }

  res.status(200).json({
    status: "ready"
  });
});
```

Here, `isDatabaseConnected` is illustrative; in a real application, use the actual database connection state.

### **Real-world Kubernetes scenario**

Suppose your Node.js application is deployed with three replicas.

One replica loses its database connection.

- Its liveness endpoint may still return healthy because the process is running.
- Its readiness endpoint should return unhealthy if the database is essential to serving requests.
- Kubernetes can stop routing traffic to that unready replica.
- If the process itself becomes unresponsive, liveness checks can trigger a restart.

**Senior-level point:** Don't make liveness checks depend on every external service. A temporary database outage should not necessarily cause Kubernetes to repeatedly restart an otherwise healthy process.

Also, avoid making health checks expensive or allowing them to overload dependencies.

## **12. How do you implement error tracking in Node.js?**

Error tracking means capturing application exceptions and reporting them to a centralized error-monitoring platform.

Popular tools:

- Sentry.
- Rollbar.
- Bugsnag.
- New Relic.

### **Example using Sentry**

Install:

```bash
npm install @sentry/node
```

Initialize:

```javascript
const Sentry = require("@sentry/node");

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});
```

Capture an exception:

```javascript
try {
  await processPayment();

} catch (error) {

  Sentry.captureException(error);

  throw error;
}
```

In Express, install the error-reporting integration and error-handling middleware according to the SDK version being used.

### **What information does error tracking provide?**

- Error message.
- Stack trace.
- Error frequency.
- Affected application version.
- Environment.
- Request context.
- Number of affected users.
- Related breadcrumbs or events.

### **Real-world scenario**

After deploying a new Node.js version, several users report that the payment API is failing.

With error tracking, you can:

1. Identify the most frequent exception.
2. Find the affected API endpoint.
3. Check the application release where it started.
4. Examine the stack trace.
5. Identify whether the issue is isolated to one environment.
6. Fix the issue and verify the next release.

**Senior-level point:** Error tracking complements logging and monitoring. It doesn't replace centralized logs, metrics or distributed tracing.

Never send passwords, access tokens or sensitive financial information as error-reporting context.

## **13. What is centralized logging and why is it needed?**

Centralized logging means collecting logs from multiple application instances, services and containers into a single platform.

### **Problem without centralized logging**

Imagine your Node.js application runs on five servers.

Each server generates its own log files.

When a customer reports a failed transaction, you may need to connect to multiple servers and search logs individually.

This makes troubleshooting difficult.

### **Solution: Centralized logging**

**Node Server 1**

Application logs

**Node Server 2**

Application logs

**Node Server 3**

Application logs

**Node Server 4**

Application logs

**Log Collector**

Fluent Bit / Fluentd / Logstash

**Centralized Log Storage**

Elasticsearch / Loki / CloudWatch

**Dashboard and Search**

Kibana / Grafana

### **Popular centralized logging solutions**

| Solution       | Purpose                            |
| -------------- | ---------------------------------- |
| ELK Stack      | Elasticsearch, Logstash and Kibana |
| EFK Stack      | Elasticsearch, Fluentd and Kibana  |
| Grafana Loki   | Log aggregation and querying       |
| AWS CloudWatch | AWS log collection and monitoring  |
| Datadog        | Centralized observability          |

### **Real-world banking scenario**

A customer reports that a transfer failed.

You search logs using:

```plaintext
transactionId = TXN101
```

You can identify related events from:

- API Gateway.
- Authentication service.
- Payment service.
- Account service.
- Notification service.

**Advantages:**

1. Faster debugging.
2. Centralized visibility.
3. Easy filtering and searching.
4. Better incident investigation.
5. Alerting based on log patterns.
6. Better visibility across distributed systems.

**Senior-level point:** Use correlation IDs or trace IDs to connect logs from different services. Centralized logging is most useful when logs are structured and consistently formatted.

## **15. What is the difference between Monitoring, Logging and Tracing?**

These are three important parts of application observability, but each answers a different question.

| Feature | Logging             | Monitoring                | Tracing                           |
| ------- | ------------------- | ------------------------- | --------------------------------- |
| Purpose | Records events      | Tracks application health | Follows request execution         |
| Answers | What happened?      | Is the system healthy?    | Where did the request spend time? |
| Data    | Events and messages | Metrics over time         | Spans and timing                  |
| Example | Payment failed      | API error rate increased  | Database call took 4 seconds      |
| Tools   | Pino, Winston       | Prometheus, Grafana       | OpenTelemetry, Jaeger             |

### **Real-world example: Slow banking API**

Suppose your fund transfer API takes 8 seconds.

**1. Monitoring**

You observe:

```plaintext
API latency: 8 seconds
Error rate: 12%
CPU usage: 75%
```

This tells you there is a performance problem.

**2. Logging**

You find:

```plaintext
Transaction ID: TXN101
Payment service: Processing started
Database: Query timeout
Payment service: Processing failed
```

This tells you what happened.

**3. Distributed tracing**

You identify the time spent in different services:

**Request trace – TXN101**

Illustrative timings, total 8 seconds

API Gateway

200 ms

Authentication Service

300 ms

Payment Service

500 ms

Database Query

6,500 ms

Response

500 ms

The database query is the main bottleneck.

You can now investigate the query plan, indexes, database load and connection pool.

**Senior-level point:** Distributed tracing uses trace IDs and span IDs to connect operations across services. OpenTelemetry is commonly used to instrument these operations.

