# **Node.js Interview Questions – Part 8**

## **Expert / Real-World Production Practices**

These 14 questions are important for a Senior Node.js Developer interview. I'll cover the concept, practical code, production scenarios, and senior-level considerations.

The examples use **Node.js + Express + Jest**, with banking application scenarios where useful.

## **1. How do you implement unit testing in Node.js?**

Unit testing means testing an individual function, class, or module independently to verify that it behaves as expected.

**Popular testing frameworks:**

- Jest
- Mocha
- Jasmine
- Node.js built-in test runner (`node:test`)

**Example using Jest**

Business logic:

```javascript
// calculator.js
function add(a, b) {
  return a + b;
}

function calculateInterest(principal, rate, years) {
  return (principal * rate * years) / 100;
}

module.exports = {
  add,
  calculateInterest
};
```

Test file:

```javascript
// calculator.test.js
const {
  add,
  calculateInterest
} = require("./calculator");

describe("Calculator", () => {
  test("should add two numbers", () => {
    expect(add(2, 2)).toBe(4);
  });

  test("should calculate simple interest", () => {
    expect(calculateInterest(10000, 5, 2))
      .toBe(1000);
  });
});
```

Run:

```bash
npm install --save-dev jest
npx jest
```

**Real-world banking scenario:**

Suppose you have a function that calculates a loan EMI.

Test cases should include:

- Valid loan amount and interest rate.
- Zero interest rate.
- Invalid or negative loan amount.
- Invalid tenure.
- Decimal precision and rounding.

**Senior-level point:** Unit tests should be fast and isolated. Mock external dependencies such as database calls, payment gateways, and HTTP services when testing business logic.

## **2. How do you implement integration testing in Node.js?**

Integration testing verifies whether multiple modules or components work correctly together.

For example:

- Express route
- Authentication middleware
- Controller
- Service
- Database

**Popular tools:** Jest, Mocha, Supertest, and Testcontainers.

**Example using Express and Supertest**

Application:

```javascript
// app.js
const express = require("express");

const app = express();

app.use(express.json());

app.get("/api/users/:id", (req, res) => {
  res.json({
    id: req.params.id,
    name: "John"
  });
});

module.exports = app;
```

Test:

```javascript
// app.test.js
const request = require("supertest");
const app = require("./app");

describe("GET /api/users/:id", () => {
  test("should return user details", async () => {
    const response = await request(app)
      .get("/api/users/101")
      .expect(200);

    expect(response.body).toEqual({
      id: "101",
      name: "John"
    });
  });
});
```

Install:

```bash
npm install --save-dev jest supertest
```

**Real-world scenario:**

When a customer requests account details, test whether:

1. The API receives the request.
2. Authentication middleware validates the token.
3. The controller calls the service.
4. The service fetches the account.
5. The API returns the expected response.

**Senior-level point:** Use a dedicated test database or disposable database container for database integration tests. Avoid accidentally connecting tests to production data.

## **3. How do you implement end-to-end (E2E) testing?**

E2E testing validates the complete application workflow from the user's perspective.

Unlike unit testing, E2E testing verifies that multiple systems work together.

**Popular tools:**

- Playwright
- Cypress
- Puppeteer

[How to start automated browser testing with Playwright | Contentful](https://images.openai.com/static-rsc-4/zpKU6uHM_mFhglSXPsiyiDRhldnRz8oeasRPhueLi-Oz7ODGkAVfgkjWrscLtJYynpITl_N3cJ8MGk41KAe_dj541MUQcm9L1cj5T07wCbKr3ymrZYQf4TnERm1-1U9ldTOvUnTpO8AIpn8zGC31-jbG_SrgRdmejTQyYf0OJyA?purpose=inline)

[contentful.com](https://www.contentful.com/blog/playwright-automated-browser-testing/?utm_source=chatgpt.com)

**Example using Playwright**

```javascript
const { test, expect } = require("@playwright/test");

test("user should login successfully", async ({ page }) => {
  await page.goto("http://localhost:3000/login");

  await page.getByLabel("Email").fill("user@example.com");

  await page.getByLabel("Password").fill("password123");

  await page.getByRole("button", {
    name: "Login"
  }).click();

  await expect(page).toHaveURL(/dashboard/);

  await expect(
    page.getByText("Welcome")
  ).toBeVisible();
});
```

**Real-world banking scenario:**

Test a complete fund-transfer workflow:

1. User opens the banking application.
2. User logs in.
3. User selects a beneficiary.
4. User enters the transfer amount.
5. User confirms the transaction.
6. Application displays the transaction reference.
7. Transaction history reflects the result.

**Senior-level point:** E2E tests should cover critical business journeys, not every possible combination. Use stable test data, isolated test accounts, and reliable cleanup to reduce flaky tests.

## **4. What are the best practices for logging in production Node.js applications?**

Logging captures application events, errors, and operational information to help investigate production issues.

**Popular logging libraries:**

- Pino
- Winston
- Bunyan

**Example using Pino**

```javascript
const pino = require("pino");

const logger = pino({
  level: process.env.LOG_LEVEL || "info"
});

logger.info("Application started");

logger.warn({
  userId: 101
}, "Multiple login attempts");

logger.error({
  errorCode: "DB_CONNECTION_FAILED"
}, "Database connection failed");
```

**Different log levels:**

| Level | Purpose                              |
| ----- | ------------------------------------ |
| fatal | Application cannot continue          |
| error | Application or operation failure     |
| warn  | Potential problem                    |
| info  | Important application events         |
| debug | Detailed troubleshooting             |
| trace | Very detailed diagnostic information |

**Production logging best practices:**

1. Use structured JSON logs.
2. Include timestamps and correlation IDs.
3. Avoid logging passwords, tokens, or sensitive customer information.
4. Centralize logs using ELK, Datadog, or another logging platform.
5. Configure log retention and rotation.
6. Avoid excessive logging in high-traffic APIs.

**Real-world scenario:** A payment API fails intermittently.

A correlation ID helps trace the same request across API Gateway, Payment Service, Account Service, and Notification Service.

**Senior-level point:** Logging, metrics, and distributed tracing are different observability signals. Use all three where appropriate.

## **5. How do you implement caching in Node.js applications?**

Caching stores frequently accessed data temporarily so that the application does not repeatedly perform expensive operations, such as database queries or external API calls.

**Three common caching approaches:**

| Type         | Example              | Use case                      |
| ------------ | -------------------- | ----------------------------- |
| In-memory    | LRU Cache, NodeCache | Small, instance-local data    |
| Distributed  | Redis, Memcached     | Shared cache across instances |
| HTTP caching | Cache-Control, ETag  | Browser and CDN caching       |

**Example: In-memory caching**

```javascript
const NodeCache = require("node-cache");

const cache = new NodeCache({
  stdTTL: 60
});

async function getUser(userId) {
  const cacheKey = `user:${userId}`;

  const cachedUser = cache.get(cacheKey);

  if (cachedUser) {
    return cachedUser;
  }

  const user = await User.findById(userId);

  if (user) {
    cache.set(cacheKey, user);
  }

  return user;
}
```

**Example: Redis caching**

```javascript
async function getAccount(accountId) {
  const key = `account:${accountId}`;

  const cached = await redis.get(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const account = await Account.findById(accountId);

  if (account) {
    await redis.set(
      key,
      JSON.stringify(account),
      { EX: 60 }
    );
  }

  return account;
}
```

**Real-world banking scenario:**

A customer repeatedly opens their profile. Instead of querying the database every time, cache suitable profile information in Redis.

**Senior-level considerations:**

- Cache invalidation when data changes.
- TTL (time to live).
- Cache stampede when many requests miss simultaneously.
- Cache eviction policies.
- Redis availability and fallback behavior.
- Avoid stale or unauthorized data.

For account balances and financial transactions, never rely on a potentially stale cache as the authoritative source. Read authoritative data and use appropriate transaction consistency controls.

## **6. Difference between synchronous and asynchronous database queries**

**Synchronous database operations** block the JavaScript execution thread until the operation completes.

**Asynchronous database operations** allow Node.js to continue processing other work while waiting for the database response.

| Feature               | Synchronous               | Asynchronous               |
| --------------------- | ------------------------- | -------------------------- |
| Execution             | Blocking                  | Non-blocking               |
| Event loop            | Blocked during operation  | Can handle other callbacks |
| Concurrency           | Poor for server workloads | Better for I/O workloads   |
| Node.js database APIs | Uncommon                  | Standard approach          |

**Synchronous example (illustrative):**

```javascript
const fs = require("node:fs");

const data = fs.readFileSync("users.json", "utf8");

console.log(data);
```

**Asynchronous example:**

```javascript
const fs = require("node:fs/promises");

async function getUsers() {
  const data = await fs.readFile("users.json", "utf8");

  console.log(data);
}
```

For database queries:

```javascript
async function getUsers() {
  try {
    const users = await db.query(
      "SELECT * FROM users"
    );

    return users.rows;
  } catch (error) {
    console.error("Database query failed", error);
    throw error;
  }
}
```

**Real-world scenario:** If 100 customers request account information simultaneously, asynchronous database queries allow the Node.js server to continue handling requests while queries are waiting for database responses.

**Important:** `async/await` makes asynchronous code easier to write; it does not automatically make a database query faster. Also, a synchronous database driver is not necessarily available or appropriate for every database.

## **7. How do you secure Node.js REST APIs?**

API security requires protecting authentication, authorization, data, and infrastructure.

**Important security practices:**

| Security measure      | Purpose                                 |
| --------------------- | --------------------------------------- |
| HTTPS                 | Encrypt communication                   |
| Input validation      | Reject invalid input                    |
| Authentication        | Verify user identity                    |
| Authorization         | Enforce permissions                     |
| Rate limiting         | Restrict excessive requests             |
| Parameterized queries | Prevent SQL injection                   |
| Helmet                | Configure security-related HTTP headers |
| CORS                  | Control browser cross-origin access     |
| Secret management     | Protect credentials and keys            |

**Example: Express security middleware**

```javascript
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

app.use(helmet());

app.use(express.json({
  limit: "100kb"
}));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
}));
```

**Input validation example using Zod:**

```javascript
const { z } = require("zod");

const transferSchema = z.object({
  beneficiaryId: z.string().min(1),
  amount: z.number().positive()
});

app.post("/api/transfers", authenticate, async (req, res, next) => {
  try {
    const input = transferSchema.parse(req.body);

    // Perform authorization and transfer processing.
    res.status(202).json({ message: "Request accepted" });
  } catch (error) {
    next(error);
  }
});
```

**Real-world banking scenario:**

A customer attempts to transfer money to another account.

The backend should:

1. Authenticate the customer.
2. Validate the transfer request.
3. Verify ownership and beneficiary permissions.
4. Check limits and transaction rules.
5. Process the transfer safely.
6. Record an audit trail.

**Senior-level point:** Never trust the frontend to enforce security. Validate and authorize every sensitive operation on the backend. Use idempotency keys for retryable financial operations.

## **8. How can Node.js applications be deployed in production?**

Node.js applications can be deployed using virtual machines, containers, or managed cloud services.

**Common deployment approaches:**

- PM2 on virtual machines.
- Docker containers.
- Kubernetes orchestration.
- AWS, Azure, and Google Cloud managed services.

[deploying a Three-Tier Web Application using ReactJS, NodeJS, and MongoDB, with deployment on AWS EKS. | by Mehul shah | Medium](https://images.openai.com/static-rsc-4/5rBvX7dtgFpEmxsba7W0JpNQfxy6i6OhavNsJr1j9tTnq8nUTLzhzMVTYkWnltJdyid9hPUSje6OFtlsiRGL7P4tqH_WkBl8g9Q1Jh8jqF8NlzqipWRTez_Sq7hX7XCSx59l4z09YwrkDuEJEXZmZrLW5KVOIFr6yhdvdU78mbg?purpose=inline)

[medium.com](https://medium.com/%40mehulva4200/deploying-a-three-tier-web-application-using-reactjs-nodejs-and-mongodb-with-deployment-on-aws-d7b6fb9a3c10?utm_source=chatgpt.com)

**Example: Dockerfile**

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production

USER node

EXPOSE 3000

CMD ["node", "server.js"]
```

**Example: PM2**

```bash
npm install -g pm2

pm2 start server.js \
  --name banking-api

pm2 status

pm2 logs banking-api
```

**Production deployment flow:**

1. Developer pushes code to Git.
2. CI pipeline runs tests.
3. Application is built.
4. Docker image is created.
5. Image is pushed to a container registry.
6. Deployment platform releases the new version.
7. Health checks validate the application.
8. Monitoring checks application health.

**Senior-level point:** Production deployment must consider graceful shutdown, secrets management, rollback, health checks, logging, and zero-downtime or low-downtime release strategies. PM2 and Kubernetes solve different deployment and process-management needs.

## **9. What is CI/CD in Node.js?**

CI/CD automates the process of building, testing, and deploying applications.

- **CI – Continuous Integration:** Automatically validates code changes.
- **CD – Continuous Delivery/Deployment:** Automates preparing or releasing validated changes.

**Popular tools:**

- Jenkins
- GitHub Actions
- GitLab CI
- CircleCI
- Azure DevOps

**Example: GitHub Actions workflow**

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

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Run lint
        run: npm run lint

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build --if-present
```

**Real-world scenario:**

A developer submits a pull request containing a new payment API.

The CI pipeline:

1. Installs dependencies.
2. Runs ESLint.
3. Runs unit tests.
4. Runs integration tests.
5. Builds the application.
6. Reports success or failure.

Only approved changes that pass required checks can be merged.

**Senior-level point:** Protect the main branch with required status checks and code reviews. Local Git hooks are helpful, but CI and branch protection enforce checks even when local hooks are bypassed.

## **10. How do you monitor Node.js application performance?**

Performance monitoring helps identify bottlenecks before they affect customers.

**Three important areas:**

1. Application performance.
2. Infrastructure performance.
3. Database and external-service performance.

**Tools:**

| Tool                             | Usage                              |
| -------------------------------- | ---------------------------------- |
| Chrome DevTools / Node Inspector | Debugging and profiling            |
| PM2                              | Process monitoring                 |
| New Relic                        | APM                                |
| Datadog                          | Infrastructure and APM             |
| AppDynamics                      | Application performance            |
| Prometheus + Grafana             | Metrics and dashboards             |
| OpenTelemetry                    | Traces and metrics instrumentation |

**Example: Monitor memory**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: memory.rss,
    heapUsed: memory.heapUsed,
    heapTotal: memory.heapTotal
  });
}, 10000);
```

**Example: CPU profiling**

```bash
node --cpu-prof server.js
```

This generates a CPU profile that can be inspected using Chrome DevTools.

**Important production metrics:**

- CPU utilization.
- Memory usage and memory growth.
- Event-loop delay.
- API response time (p95 and p99).
- Error rate.
- Database latency.
- Queue processing time.

**Senior-level scenario:** Your API response time increases from 200 ms to 3 seconds.

Investigate:

1. Which endpoints are affected?
2. Is the event loop blocked?
3. Are database queries slow?
4. Are external APIs timing out?
5. Is CPU or memory usage increasing?
6. Are connection pools exhausted?

Don't assume every slow API is an event-loop problem.

## **11. Difference between process-based scaling and thread-based scaling**

Node.js supports concurrency using multiple processes and multiple threads, but they serve different purposes.

[10 Worker Threads vs Clusters in Node.js | by Thinking Loop | Medium](https://images.openai.com/static-rsc-4/x0oNj8tshvI-oS-kGgGm6GXxsGYR2hlxmUFN9FUs2sPL_mZH_FYaGsi6aj2prfGX3uK7awJqbN0gSgyKOaHfQ93L0JZjY257bXmdQnkGKerCpmke5HwY7_i-zqzjw75LEn0a_a2QHn-pAvY_LpoNzht1HKCsXRmUZS7zHPdFrzE?purpose=inline)

[medium.com](https://medium.com/%40ThinkingLoop/10-worker-threads-vs-clusters-in-node-js-192a0da9e74b?utm_source=chatgpt.com)

| Feature         | Process-based                  | Thread-based                             |
| --------------- | ------------------------------ | ---------------------------------------- |
| Node.js API     | Cluster, child processes       | Worker Threads                           |
| Memory          | Separate process memory        | Can share memory using SharedArrayBuffer |
| Isolation       | Stronger                       | Threads share a process                  |
| Communication   | IPC                            | Messages and shared memory               |
| Best suited for | Application scaling            | CPU-intensive JavaScript                 |
| Failure impact  | Worker process can be isolated | Worker failure can affect the process    |

**Example: Worker Threads**

Main file:

```javascript
const { Worker } = require("node:worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (result) => {
  console.log("Worker result:", result);
});

worker.on("error", console.error);
```

Worker file:

```javascript
const { parentPort } = require("node:worker_threads");

let total = 0;

for (let i = 0; i < 10000000; i++) {
  total += i;
}

parentPort.postMessage(total);
```

**When would you choose each?**

- Cluster: Run multiple independent Node.js application processes to use multiple CPU cores.
- Worker Threads: Run CPU-heavy JavaScript calculations without blocking the main event loop.
- Child Processes: Run separate programs or commands.

**Senior-level point:** Worker Threads are not a replacement for horizontal scaling. For production applications, you can combine multiple application processes with a worker pool for CPU-heavy tasks.

## **12. How do you handle environment-specific configurations in Node.js?**

Different environments require different configurations.

For example:

| Configuration | Development               | Production          |
| ------------- | ------------------------- | ------------------- |
| Database      | Local database            | Managed database    |
| API URL       | localhost                 | Production domain   |
| Logging       | Debug                     | Info / warn / error |
| Debugging     | Enabled                   | Restricted          |
| Secrets       | Local development secrets | Secret manager      |

**Example **`.env`** file:**

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://localhost:5432/app
JWT_SECRET=development-secret
```

Install dotenv:

```bash
npm install dotenv
```

Load configuration:

```javascript
require("dotenv").config();

const config = {
  port: Number(process.env.PORT || 3000),
  environment: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL
};

module.exports = config;
```

Use it:

```javascript
const config = require("./config");

app.listen(config.port, () => {
  console.log(`Server running on ${config.port}`);
});
```

**Production best practices:**

- Never commit `.env` files containing secrets.
- Use AWS Secrets Manager, Azure Key Vault, or another secret manager.
- Validate required environment variables during startup.
- Keep configuration separate from application logic.
- Use separate credentials and databases for each environment.

**Senior-level point:** Environment variables are configuration inputs, not automatically secure storage. Protect access to them and avoid printing secrets in logs.

## **13. Explain rate limiting and throttling in Node.js.**

Both techniques control incoming traffic, but their objectives are slightly different.

**Rate limiting:** Restricts the number of requests a client can make within a defined period.

**Throttling:** Controls the rate at which requests or operations are processed, potentially delaying or smoothing traffic.

| Feature          | Rate limiting           | Throttling                 |
| ---------------- | ----------------------- | -------------------------- |
| Purpose          | Enforce request limits  | Control processing speed   |
| Typical behavior | Reject excess requests  | Delay or queue excess work |
| Example          | 100 requests per minute | Process 20 jobs per second |

**Example: Rate limiting with Express**

```javascript
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    message: "Too many login attempts. Try again later."
  }
});

app.post("/login", loginLimiter, loginController);
```

This limits each client's requests to five within the configured 15-minute window.

**Example: Throttling using a queue**

Imagine a third-party payment provider only permits 20 requests per second.

Instead of sending 1,000 requests immediately, put them into a queue and process them at the permitted rate.

**Real-world banking scenario:**

During salary-credit day, many customers attempt to log in simultaneously.

I would:

1. Apply rate limits to login and OTP endpoints.
2. Use distributed counters with Redis across instances.
3. Apply stricter limits to sensitive operations.
4. Queue non-urgent background operations.
5. Return HTTP 429 when rejecting requests due to rate limits.

**Senior-level point:** Rate limiting by IP alone is insufficient. Consider user identity, API key, device, endpoint, and distributed infrastructure. Also protect against attackers rotating IP addresses.

## **14. How do you optimize Node.js performance in production?**

Performance optimization means improving throughput, reducing latency, controlling resource consumption, and maintaining application stability.

**Important optimization techniques:**

| Area       | Optimization                                    |
| ---------- | ----------------------------------------------- |
| Event loop | Avoid CPU-heavy synchronous operations          |
| Database   | Indexes, connection pooling, query optimization |
| API        | Pagination and efficient response payloads      |
| Caching    | Redis and suitable HTTP caching                 |
| CPU        | Worker Threads and horizontal scaling           |
| Memory     | Identify leaks and stream large files           |
| Network    | Compression where appropriate, keep-alive       |
| Monitoring | Track latency, errors, CPU, memory              |

**Example: Avoid fetching unnecessary database records**

Less efficient

```javascript
const users = await User.find();
```

More efficient

```javascript
const users = await User.find(
  {},
  { name: 1, email: 1 }
)
.limit(20);
```

The second query selects only required fields and limits the result size. For large datasets, use suitable indexed pagination or cursor-based pagination.

**Real-world scenario:**

A banking dashboard takes five seconds to load because it fetches thousands of transactions.

I would:

1. Add pagination to transaction history.
2. Fetch only the required fields.
3. Optimize database indexes and queries.
4. Cache suitable reference data.
5. Parallelize independent I/O operations where appropriate.
6. Profile CPU and event-loop delay.
7. Measure p95 and p99 response times after optimization.

**Senior-level point:** Never optimize based only on assumptions. Establish a baseline, identify the bottleneck using profiling and observability, make one targeted change, and measure the result.

## **Quick revision – all 14 questions**

| No. | Topic                       | Senior-level keyword                      |
| --- | --------------------------- | ----------------------------------------- |
| 1   | Unit testing                | Jest, mocking, isolation                  |
| 2   | Integration testing         | Supertest, database integration           |
| 3   | E2E testing                 | Playwright, real workflows                |
| 4   | Production logging          | Pino, structured logs, correlation ID     |
| 5   | Caching                     | Redis, TTL, invalidation                  |
| 6   | Sync vs async DB queries    | Event loop, non-blocking I/O              |
| 7   | REST API security           | Authentication, authorization, validation |
| 8   | Production deployment       | Docker, PM2, Kubernetes                   |
| 9   | CI/CD                       | Automated tests, branch protection        |
| 10  | Performance monitoring      | APM, profiling, p95/p99                   |
| 11  | Process vs thread scaling   | Cluster vs Worker Threads                 |
| 12  | Environment configuration   | dotenv, secret management                 |
| 13  | Rate limiting vs throttling | Request limits vs traffic control         |
| 14  | Performance optimization    | Profiling, caching, database tuning       |

## **What interviewers expect from a senior developer**

For each question, prepare to explain these five things:

1. **What is it?** — Give a clear definition.
2. **Why use it?** — Explain the problem it solves.
3. **How implement it?** — Give a practical example.
4. **Production challenges?** — Discuss failures, security, scalability, and monitoring.
5. **Alternative approaches?** — Explain why you chose one solution over another.

**My recommendation:** Practise explaining each answer aloud in 2–3 minutes, especially the production scenarios. Senior interviews usually test your technical decision-making more than your ability to memorize definitions.

