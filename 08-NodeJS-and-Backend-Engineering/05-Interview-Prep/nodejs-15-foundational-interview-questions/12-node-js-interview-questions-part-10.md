# **Node.js Interview Questions – Part 10**

## **Performance, Optimization & DevOps**

This section is important for Senior Node.js Developer interviews because interviewers want to know how you diagnose performance problems, improve API response times, scale applications, and deploy changes safely.

I'll explain all 14 questions with practical code, production scenarios, and senior-level considerations.

## **1. How can you measure performance in a Node.js application?**

Performance measurement helps identify how much time an operation takes and where an application spends its resources.

**Built-in Node.js tools:**

- `process.hrtime.bigint()`
- `performance.now()`
- `node:perf_hooks`
- `process.memoryUsage()`
- `monitorEventLoopDelay()`

**Example using **`performance.now()`

```javascript
const { performance } = require("node:perf_hooks");

const start = performance.now();

// Simulate some processing
for (let i = 0; i < 1000000; i++) {}

const end = performance.now();

console.log(`Execution time: ${end - start} ms`);
```

**Example: Monitor event-loop delay**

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
    mean: histogram.mean / 1e6,
    max: histogram.max / 1e6,
    p99: histogram.percentile(99) / 1e6
  });

  histogram.reset();
}, 5000);
```

**External tools:**

| Tool            | Purpose                                   |
| --------------- | ----------------------------------------- |
| Clinic.js       | Diagnose Node.js performance              |
| 0x              | CPU flame graphs                          |
| Chrome DevTools | CPU and memory profiling                  |
| PM2             | Process monitoring                        |
| New Relic       | APM                                       |
| Datadog         | Application and infrastructure monitoring |

**Real-world scenario:**

A banking API takes three seconds to return transaction history.

I would measure:

1. API response time.
2. Database query duration.
3. External service latency.
4. CPU utilization.
5. Event-loop delay.
6. Memory usage.

**Senior-level point:** Measure p50, p95, and p99 latency, not just average response time. Average latency can hide slow experiences affecting a significant number of users.

## **2. How do you handle high CPU-bound tasks in Node.js?**

Node.js executes JavaScript on a main event-loop thread per process. CPU-intensive JavaScript can block that thread and delay other requests.

**Common solutions:**

| Approach              | When to use                             |
| --------------------- | --------------------------------------- |
| Worker Threads        | CPU-heavy JavaScript                    |
| Child Processes       | Isolated processes or external commands |
| Background queues     | Durable, retryable processing           |
| Separate microservice | Independently scalable computation      |

**Example: Worker Threads**

Main file:

```javascript
const { Worker } = require("node:worker_threads");

function runTask() {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./worker.js");

    worker.on("message", resolve);
    worker.on("error", reject);

    worker.on("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker exited: ${code}`));
      }
    });
  });
}

runTask()
  .then(console.log)
  .catch(console.error);
```

Worker file:

```javascript
const { parentPort } = require("node:worker_threads");

let result = 0;

for (let i = 0; i < 100000000; i++) {
  result += i;
}

parentPort.postMessage(result);
```

**Real-world banking scenario:**

Generating a large customer transaction report involves processing millions of records.

Instead of performing all calculations in the API request:

1. Accept the report request.
2. Create a background job.
3. Process the report using workers.
4. Store the generated file.
5. Notify the customer when it is ready.

**Senior-level point:** Use a worker pool instead of creating a new Worker for every request. Worker Threads help with CPU-intensive JavaScript; queues help with durable job processing.

## **3. How do you debug a memory leak in Node.js?**

A memory leak occurs when an application retains objects that are no longer needed, preventing garbage collection.

**Common causes:**

- Global variables retaining objects.
- Unbounded caches.
- Event listeners not removed.
- Timers not cleared.
- Large objects retained by closures.
- Unreleased database connections.

**Step 1: Monitor memory**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: memory.rss,
    heapUsed: memory.heapUsed,
    heapTotal: memory.heapTotal,
    external: memory.external
  });
}, 5000);
```

**Step 2: Start Node.js with inspector**

```bash
node --inspect server.js
```

Open Chrome DevTools and connect to the Node.js debugging target.

**Step 3: Take heap snapshots**

- Open the Memory tab.
- Select Heap Snapshot.
- Capture the first snapshot.
- Perform application operations.
- Capture another snapshot.
- Compare retained objects and memory growth.

**Step 4: Investigate garbage collection**

```bash
node --trace-gc server.js
```

This provides garbage-collection diagnostic output.

**Useful tools:**

- Chrome DevTools.
- Clinic.js.
- Heap snapshots.
- `--trace-gc`.
- APM monitoring.

**Real-world scenario:**

A Node.js application starts with 300 MB memory but gradually increases to 2 GB after several hours.

I would:

1. Reproduce the workload.
2. Check heap and RSS trends.
3. Compare heap snapshots.
4. Find objects that remain reachable.
5. Inspect listeners, timers, caches, and closures.
6. Fix the leak and run the workload again.

**Senior-level point:** High RSS does not automatically mean a JavaScript heap leak. Check external memory, buffers, native allocations, and allocator behavior too.

## **4. What are common causes of performance bottlenecks in Node.js applications?**

A performance bottleneck is a component that limits the overall speed or throughput of an application.

| Bottleneck          | Example                 | Solution                     |
| ------------------- | ----------------------- | ---------------------------- |
| Event-loop blocking | Large synchronous loops | Worker Threads               |
| Database            | Slow queries            | Indexing, query optimization |
| Network             | Slow external API       | Timeout, caching             |
| Memory              | Large objects retained  | Streaming, leak fixes        |
| JSON processing     | Huge payload parsing    | Pagination, payload limits   |
| CPU                 | Heavy calculations      | Worker pool                  |
| Connections         | Pool exhaustion         | Connection-pool tuning       |

**Example: Blocking operation**

Problematic

```javascript
const fs = require("node:fs");

const data = fs.readFileSync("large.json");
```

Synchronous file reading blocks the JavaScript thread while the file is read.

Better for I/O

```javascript
const fs = require("node:fs/promises");

async function readFile() {
  const data = await fs.readFile("large.json");
  return data;
}
```

**Real-world scenario:**

A dashboard API becomes slow because it retrieves 50,000 transaction records and performs calculations on them.

Possible solutions:

- Add pagination.
- Fetch only required fields.
- Optimize database queries.
- Cache suitable data.
- Move heavy processing to background workers.

**Senior-level point:** Identify the actual bottleneck before changing architecture. Adding more Node.js instances will not necessarily fix a slow database query.

## **5. How do you make Node.js applications faster?**

Performance optimization should focus on reducing latency, increasing throughput, and minimizing resource consumption.

**Important techniques:**

1. Use asynchronous, non-blocking APIs.
2. Avoid synchronous operations in request handlers.
3. Use Redis caching for frequently accessed data.
4. Optimize database queries and indexes.
5. Use pagination for large responses.
6. Use gzip or Brotli compression where beneficial.
7. Use Worker Threads for CPU-intensive work.
8. Scale horizontally using multiple instances.
9. Reuse database connections through connection pools.
10. Monitor event-loop delay and memory usage.

**Example: Redis caching**

```javascript
async function getTransactions(accountId) {
  const key = `transactions:${accountId}`;

  const cached = await redis.get(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const transactions =
    await Transaction.find({ accountId }).limit(20);

  await redis.set(
    key,
    JSON.stringify(transactions),
    { EX: 60 }
  );

  return transactions;
}
```

**Real-world scenario:** A banking dashboard repeatedly requests transaction history. Suitable caching can reduce repeated database queries.

**Senior-level point:** Don't cache everything. Consider data freshness, invalidation, memory limits, and consistency requirements.

## **6. What is load balancing, and how do you achieve it with Node.js?**

Load balancing distributes incoming traffic across multiple application instances.

[Why Load Balancing Matters in Node.js](https://images.openai.com/static-rsc-4/IE_8N7bzYb6J5QVCYzu0aNwpy9TfkQ6l7gwaUDjt9dzVj2jz8WZkkuXo1i0_4aIgfwmxcdaqgM1IV_4Ed_ycKBXlbazlpvdUnPjVxzBQ4ucPEpw5BaTLnn3etXN36UDvsBS4GeALX7RnBprIox7_VgB_OSIlP0DOGkOHrGWBB9E?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/why-load-balancing-matters-nodejs-sabari-b-0ydxc?utm_source=chatgpt.com)

**Example architecture:**

```plaintext
             Clients
                |
                v
          Load Balancer
                |
       -------------------
       |        |        |
       v        v        v
    Node 1   Node 2   Node 3
       |        |        |
       -------------------
                |
             Database
```

**Common approaches:**

- NGINX.
- Cloud load balancers.
- Kubernetes Services.
- PM2 cluster mode for multiple local Node.js processes.

**Example: NGINX configuration**

```nginx
upstream node_backend {
    least_conn;

    server localhost:3001;
    server localhost:3002;
    server localhost:3003;
}

server {
    listen 80;

    location / {
        proxy_pass http://node_backend;
    }
}
```

**How it works:**

1. Client sends a request.
2. Load balancer receives it.
3. It selects an available Node.js instance.
4. The selected instance processes the request.
5. The response returns to the client.

**Senior-level considerations:**

- Health checks.
- Session management.
- Connection draining.
- Load-balancing algorithms.
- Sticky sessions when genuinely required.
- Horizontal auto-scaling.

Prefer stateless application instances so traffic can move freely between servers.

## **7. How can Node.js handle millions of concurrent requests efficiently?**

Node.js can handle many concurrent I/O-bound operations because it uses an event-driven, non-blocking architecture.

However, millions of concurrent requests require a complete scalable architecture, not just Node.js.

[Web Apps Development: A Practical Starter Guide](https://images.openai.com/static-rsc-4/yC3FlaHIbcHvBQ0vRwmNQg0K3Or4dDrS5lGZKmYFapwI-9zIUjHqNV37yQOLRU8ODE3Kwwp34SoHRcgfH9Mb6BPimVwrSWj3HvWGQc3T_ziB7PZUqjchMgphQSOClrBss3MOkzhY7IrBUmEgz4tybpqaG7K7okc3qX2F1CeJBjU?purpose=inline)

[wolf-tech.io](https://wolf-tech.io/blog/web-apps-development-a-practical-starter-guide?utm_source=chatgpt.com)

**Recommended architecture:**

```plaintext
          Millions of Clients
                  |
                  v
               CDN
                  |
                  v
          Load Balancer
                  |
          -----------------
          |       |       |
          v       v       v
        Node    Node    Node
          |       |       |
          -----------------
                  |
          -----------------
          |               |
          v               v
        Redis          Database
          |
          v
      Message Queue
          |
          v
    Background Workers
```

**Important techniques:**

1. Non-blocking I/O.
2. Horizontal scaling.
3. Load balancing.
4. Redis caching.
5. Database connection pooling.
6. Message queues for background work.
7. Rate limiting.
8. Backpressure.
9. Efficient resource management.
10. Monitoring and auto-scaling.

**Real-world scenario:**

During salary-credit day, thousands of banking customers simultaneously check their account balances.

I would:

- Scale Node.js instances.
- Cache appropriate reference data.
- Optimize account queries.
- Protect the database with connection pooling.
- Apply rate limits.
- Monitor database and API latency.

**Senior-level point:** Concurrent connections are not the same as requests processed per second. Capacity depends on CPU, memory, network, database limits, payload size, and workload characteristics. Always validate capacity using load testing.

## **8. What are good CI/CD practices for Node.js projects?**

CI/CD automates code validation, testing, building, and deployment.

**Recommended pipeline:**

[Wahib | Portfolio](https://images.openai.com/static-rsc-4/ZhMmhodwxDobNz0jAl4gUwyD_lBgWUsMCkK7gDCY2z8LrSJl2GK31kbDlhCr3n0oBWyeTTZc9fB8qq__mif47qoBPCFcnYr8Zj8dTKciq-DYTOzhMAIsitr01LxOlPIrRIqxN46whlIa8FI6lWIfK6MHlmRWrogCDc2aeMddkFg?purpose=inline)

[wahib-bachoua.github.io](https://wahib-bachoua.github.io/?utm_source=chatgpt.com)

```plaintext
Developer Push
      |
      v
 Code Checkout
      |
      v
 Install Dependencies
      |
      v
 ESLint + Prettier
      |
      v
 Unit Tests
      |
      v
 Integration Tests
      |
      v
 Security Scanning
      |
      v
 Docker Build
      |
      v
 Deploy
      |
      v
 Health Checks
```

**Example GitHub Actions workflow:**

```yaml
name: Node CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - run: npm ci

      - run: npm run lint

      - run: npm test

      - run: npm audit --audit-level=high

      - run: npm run build --if-present
```

**Production best practices:**

- Protect the main branch.
- Require code reviews.
- Enforce required CI checks.
- Scan dependencies and container images.
- Store secrets securely.
- Use separate deployment environments.
- Maintain rollback capability.
- Run smoke tests after deployment.

**Senior-level point:** Passing unit tests does not guarantee production readiness. Include integration tests, security checks, deployment validation, and monitoring.

## **9. What is zero-downtime deployment in Node.js?**

Zero-downtime deployment means releasing a new application version without making the service unavailable to users.

**Three common approaches:**

[Scaling Node.js APIs with Zero-Downtime Deployments Using PM2 and Reverse Proxies | by Bhagya Rana | Medium](https://images.openai.com/static-rsc-4/6S7p6LrrOFaWB9adTdCZyhhiugxscto1BeE0ZFpmjIg0RWS8g-9Ghdx29NRuIL8NmubPrBRUDW59_pzY7CPuLI_AJS8FsCO-iUmE-_yHLgzdR9eqr7y0DFWea2k3wapKFxYkIXywN9jBS6uYHqUp0tlKRg83yOXuWcqXTBZWGgw?purpose=inline)

**PM2 Reload**

Replaces workers gradually while maintaining service availability.

[Kubernetes for Beginners: A Multi-Part Series - DEV Community](https://images.openai.com/static-rsc-4/bdwePsYw_fv6Ek19BoZAwdX4ffcduhYvpP-1cNNFXlcbvroBri4y8NMas4PM7e6RJekP5GeW5F_cMVlOSUKXV6XmwktZj1zxBXk9zNByYK96c98UYuEaMC7e6-ZNbOgGXQFFPONFk4n2PRX7z-8oK8I9mYDTnVIPGU9aghx1Cic?purpose=inline)

**Rolling Deployment**

Replaces old containers with new ones gradually.

[Day 101: Blue/Green Deployment for Zero-Downtime Upgrades](https://images.openai.com/static-rsc-4/bAITbl666z9YWRywjKPcgXkkOZ5beHbQUErLJJ4d6g3KMqpDwartZ1nz9BDte66w_r1-AglO7Mso22Bsm-RZw5UNdmh7_hq_-fEYGvF86SbFcfFLujnsqt1xr3aMEu2sJEL-wh7KOy360-D8K-QLWV6Hq_oUmJ4W3M2o0pbyuQU?purpose=inline)

**Blue-Green Deployment**

Runs two environments and switches traffic after validating the new version.

**Example: PM2 reload**

```bash
pm2 start server.js -i max

pm2 reload server
```

**How rolling deployment works:**

1. Current application instances handle traffic.
2. New application instances start.
3. Health checks verify readiness.
4. Traffic shifts to the new instances.
5. Old instances finish ongoing requests.
6. Old instances terminate.

**Real-world scenario:**

A banking application needs to deploy a new payment API without interrupting customer transactions.

I would use rolling or blue-green deployment with health checks, graceful shutdown, and rollback capability.

**Senior-level considerations:**

- Backward-compatible API changes.
- Database migration compatibility.
- Long-running requests.
- WebSocket connections.
- Session compatibility.
- Readiness and liveness probes.

A deployment strategy alone does not guarantee zero downtime. Application and database changes must also be compatible across versions.

## **10. How do you optimize a Node.js API that is slowing down?**

This is a common real-world senior developer interview question.

**Scenario:**

Your banking dashboard API previously responded in 200 ms but now takes 3 seconds.

How would you investigate?

**Step 1: Identify the slow endpoint**

Use APM or request metrics to find which API is affected.

**Step 2: Measure execution time**

```javascript
const { performance } = require("node:perf_hooks");

app.get("/api/transactions", async (req, res, next) => {
  const start = performance.now();

  try {
    const result = await getTransactions();

    res.json(result);
  } catch (error) {
    next(error);
  } finally {
    console.log(
      `API duration: ${performance.now() - start} ms`
    );
  }
});
```

**Step 3: Investigate the bottleneck**

| Problem              | Possible solution               |
| -------------------- | ------------------------------- |
| Slow database query  | Indexing, query optimization    |
| Large response       | Pagination                      |
| Repeated queries     | Redis caching                   |
| CPU-heavy processing | Worker Threads                  |
| External API delay   | Timeout, circuit breaker        |
| Event-loop blocking  | Remove synchronous work         |
| Memory growth        | Heap snapshot and leak analysis |

**Step 4: Optimize and measure again**

Compare p95/p99 latency, throughput, error rate, and resource utilization before and after the change.

**Important correction:** Don't break heavy operations into arbitrary microtasks. `queueMicrotask()` and Promise callbacks still execute on the JavaScript thread and can delay other event-loop work. Use Worker Threads or background jobs when appropriate.

**Senior-level point:** Use profiling tools such as Clinic.js and 0x to identify CPU bottlenecks. Morgan is useful for HTTP access logs, but it does not replace application performance tracing.

## **11. What are ways to compress responses in Node.js?**

Response compression reduces the amount of data transferred between the server and client.

Common compression algorithms:

- Gzip
- Brotli
- Deflate

**Example using Express compression middleware:**

Install:

```bash
npm install compression
```

Implementation:

```javascript
const express = require("express");
const compression = require("compression");

const app = express();

app.use(compression());

app.get("/api/users", (req, res) => {
  res.json({
    message: "User data",
    users: []
  });
});

app.listen(3000);
```

**How it works:**

1. Client sends an `Accept-Encoding` header.
2. Express compression checks supported algorithms.
3. Response is compressed.
4. Compressed response is sent to the client.
5. Browser decompresses it automatically.

**Real-world scenario:**

A banking dashboard returns a large JSON response containing transaction history. Compression can reduce network transfer time.

**Senior-level considerations:**

- Compression consumes CPU.
- Very small responses may not benefit.
- Avoid compressing already-compressed formats unnecessarily.
- Configure compression thresholds.
- Consider compression at the reverse proxy or CDN.
- Be careful with compression of sensitive responses in contexts vulnerable to compression side-channel attacks.

## **12. How can you secure CI/CD pipelines for Node.js?**

CI/CD security protects source code, dependencies, credentials, build artifacts, and deployment infrastructure.

**Important practices:**

| Security practice   | Purpose                          |
| ------------------- | -------------------------------- |
| Secret management   | Protect API keys and credentials |
| Dependency scanning | Identify vulnerable packages     |
| Code scanning       | Identify security problems       |
| Code reviews        | Prevent unauthorized changes     |
| Branch protection   | Enforce required checks          |
| Container scanning  | Detect vulnerable images         |
| Least privilege     | Restrict pipeline permissions    |
| Artifact signing    | Verify build artifact integrity  |

**Example: Dependency security check**

```bash
npm audit --audit-level=high
```

**Example: GitHub Actions secret**

```yaml
steps:
  - name: Deploy application
    run: npm run deploy
    env:
      DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
```

**Production best practices:**

1. Never commit secrets to Git.
2. Use GitHub Secrets or a dedicated secret manager.
3. Apply least-privilege permissions to pipeline tokens.
4. Pin third-party CI actions to trusted versions or commit SHAs.
5. Scan dependencies and Docker images.
6. Require code review and branch protection.
7. Protect production deployment environments with approval rules.
8. Keep an audit trail of deployments.

**Senior-level point:** Securing the pipeline means protecting the entire software supply chain, not just hiding environment variables.

## **13. What are common patterns for scaling Node.js in production?**

There are several scaling approaches, and they can be combined.

[The Complete System Design Guide: From Zero to Production-Ready](https://images.openai.com/static-rsc-4/R8Fatbkpl132eFQ_8FB8vRbhekObVFCRLR3kVZHJjbdzR9PZQDa4POV0KDRw02XcvanO3Ubs0bYt24ePUd1K98ag5V3BZtSIDbFnqQFz4v-QJumhYSYxYUHSzUJ0Vf_HYdPlZToopfgn6i4XpefqrhN6764uhkHWaBFvL2d1bOY?purpose=inline)

[plainenglish.io](https://plainenglish.io/aws/the-complete-system-design-guide-from-zero-to-production-ready?utm_source=chatgpt.com)

| Pattern            | Purpose                               |
| ------------------ | ------------------------------------- |
| Clustering         | Multiple processes on CPU cores       |
| Horizontal scaling | Multiple instances across servers     |
| Load balancing     | Distribute requests                   |
| Microservices      | Independently scale business services |
| Caching            | Reduce repeated work                  |
| Message queues     | Decouple background processing        |
| Worker Threads     | Parallel CPU-intensive JavaScript     |
| Auto-scaling       | Dynamically adjust resources          |

**Example architecture:**

```plaintext
                 Users
                   |
                   v
              Load Balancer
                   |
          ---------------------
          |         |         |
          v         v         v
       Node.js   Node.js   Node.js
          |         |         |
          ---------------------
                   |
           ----------------
           |              |
           v              v
         Redis         Database
                          |
                          v
                    Message Queue
                          |
                          v
                   Worker Services
```

**Real-world banking scenario:**

Suppose the banking platform experiences a sudden increase in transactions.

I would:

1. Scale API instances horizontally.
2. Distribute requests using a load balancer.
3. Use Redis for suitable frequently accessed data.
4. Scale background workers independently.
5. Optimize database queries and connection pools.
6. Monitor CPU, memory, latency, and queue depth.

**Senior-level point:** Scale the bottleneck, not every component equally. API instances, background workers, databases, and caches have different capacity requirements.

## **14. How can you test the performance of a Node.js API?**

Performance testing evaluates whether an API can handle the expected workload while maintaining acceptable response times and reliability.

**Popular tools:**

| Tool          | Purpose                          |
| ------------- | -------------------------------- |
| k6            | Load and performance testing     |
| Artillery     | API and distributed load testing |
| Apache JMeter | Load and stress testing          |
| Locust        | Python-based load testing        |

**Example using k6**

Install k6, then create `load-test.js`:

```javascript
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 100,
  duration: "30s"
};

export default function () {
  const response = http.get(
    "http://localhost:3000/api/users"
  );

  check(response, {
    "status is 200": (r) => r.status === 200
  });

  sleep(1);
}
```

Run:

```bash
k6 run load-test.js
```

**Important performance metrics:**

| Metric      | Meaning                                   |
| ----------- | ----------------------------------------- |
| VUs         | Virtual users                             |
| RPS         | Requests per second                       |
| Throughput  | Amount of work processed                  |
| p50 latency | Median response time                      |
| p95 latency | 95% of requests complete within this time |
| p99 latency | 99% of requests complete within this time |
| Error rate  | Percentage of failed requests             |

**Different types of performance testing:**

- Load testing: Test expected traffic.
- Stress testing: Find the system's breaking point.
- Spike testing: Test sudden traffic increases.
- Soak testing: Test sustained traffic over a long period.
- Scalability testing: Check how performance changes as resources increase.

**Real-world scenario:**

Your banking API is expected to handle 5,000 requests per second during peak hours.

I would:

1. Define realistic user journeys.
2. Generate representative traffic.
3. Monitor API latency and throughput.
4. Check CPU, memory, database, and event-loop delay.
5. Identify bottlenecks.
6. Optimize and repeat the test.

**Senior-level point:** Avoid testing only against localhost with an empty database. Use realistic data volumes, network conditions, authentication, and production-like infrastructure. Never run stress tests against production without explicit capacity planning and approval.

## **Part 10 – Senior Node.js quick revision**

| No. | Topic                    | Key concepts to remember                      |
| --- | ------------------------ | --------------------------------------------- |
| 1   | Performance measurement  | `perf_hooks`, profiling, event-loop delay     |
| 2   | CPU-bound tasks          | Worker Threads, queues                        |
| 3   | Memory leaks             | Heap snapshots, GC, DevTools                  |
| 4   | Performance bottlenecks  | Event loop, database, CPU, memory             |
| 5   | Application optimization | Caching, async I/O, indexing                  |
| 6   | Load balancing           | NGINX, Kubernetes, PM2                        |
| 7   | High concurrency         | Non-blocking I/O, horizontal scaling          |
| 8   | CI/CD                    | Linting, testing, security scans              |
| 9   | Zero-downtime deployment | Rolling, blue-green, graceful shutdown        |
| 10  | API optimization         | Profiling, tracing, database tuning           |
| 11  | Compression              | Gzip, Brotli                                  |
| 12  | Pipeline security        | Secrets, dependency scanning, least privilege |
| 13  | Production scaling       | Cluster, microservices, queues                |
| 14  | Performance testing      | k6, Artillery, JMeter                         |

## **Test your understanding – 5 senior-level scenarios**

**Expert assessment**

0/5 answered

**1. Your API response time increases from 200 ms to 3 seconds. What should you do first?**

Immediately increase server CPU

Profile and identify the actual bottleneck

Add more Redis instances

Rewrite the API using microservices

**2. A Node.js API performs a CPU-intensive calculation and other requests become slow. What is the best solution?**

Use setTimeout

Use Promise.resolve

Use Worker Threads

Increase database pool size

**3. During a rolling deployment, what prevents new requests from reaching an instance that is shutting down?**

Readiness checks

Garbage collection

npm audit

Compression

**4. Which performance test helps identify memory leaks that appear only after several hours?**

Unit test

Spike test only

Soak test

Lint test

**5. Your API handles 10,000 requests per second, but database CPU is constantly at 100%. What should you investigate?**

Only increase Node.js cluster workers

Database queries, indexes, caching, and connection pools

Only enable gzip

Change JavaScript to TypeScript

Submit answers

**Interview preparation tip:** Parts 8–10 together cover testing, enterprise architecture, performance, DevOps, and cloud deployment. At senior level, practise explaining not only *how to implement* something, but also *why you chose it, what can fail, and how you would monitor and recover from that failure*.

