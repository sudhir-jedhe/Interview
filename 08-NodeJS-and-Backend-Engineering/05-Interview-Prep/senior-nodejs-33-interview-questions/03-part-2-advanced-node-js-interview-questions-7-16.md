# **Part 2: Advanced Node.js Interview Questions (7–16)**

## **7. How would you optimize the performance of a Node.js application?**

I would follow a measurement-driven approach rather than applying random optimizations.

### **1. Identify the bottleneck**

Monitor:

- API response time: p50, p95 and p99
- CPU utilization
- Memory usage
- Event-loop delay
- Database query latency
- Error rate
- Throughput

### **2. Avoid synchronous operations**

Bad:

```javascript
const fs = require("node:fs");

const data = fs.readFileSync("large-file.txt");

console.log(data.length);
```

Better:

```javascript
const fs = require("node:fs/promises");

async function readData() {
  const data = await fs.readFile("large-file.txt");

  console.log(data.length);
}

readData();
```

### **3. Implement caching**

```javascript
const NodeCache = require("node-cache");

const cache = new NodeCache({
  stdTTL: 60
});

async function getUser(userId) {
  const cachedUser = cache.get(userId);

  if (cachedUser) {
    return cachedUser;
  }

  const user = await User.findById(userId);

  if (user) {
    cache.set(userId, user);
  }

  return user;
}
```

For multiple application instances, use a shared cache such as Redis rather than relying only on process-local memory.

### **4. Optimize database queries**

Use pagination and select only required fields.

```javascript
const users = await User.find({
  status: "ACTIVE"
})
  .select("name email status")
  .limit(20)
  .lean();
```

Add appropriate database indexes based on actual query patterns.

### **5. Use streams for large files**

```javascript
const fs = require("node:fs");

const readStream = fs.createReadStream(
  "large-file.csv"
);

readStream.pipe(process.stdout);
```

### **6. Use worker threads for CPU-intensive operations**

For example:

- Image processing
- Large calculations
- Complex data transformation
- CPU-heavy compression

### **7. Monitor production**

Tools can include:

- Node.js built-in performance hooks
- Chrome DevTools
- OpenTelemetry
- Datadog
- New Relic
- Prometheus and Grafana

**Senior-level answer:** I would first establish a baseline, identify whether the bottleneck is CPU, memory, event-loop delay, database or network latency, and then optimize the actual bottleneck. Finally, I would validate the improvement with realistic load testing.

## **8. What is the difference between monolithic and microservices architecture?**

### **Monolithic architecture**

All major application modules are deployed as one application.

[Monolith vs Microservices vs Modular Monoliths](https://images.openai.com/static-rsc-4/DSL9OEBGJJ0IknitieH2pGJDC8rs_PxF6KCY4SQe_6RtyQbHEop8NXY9kXPMJ_5oEW6j1KbJO9OgSnIQvq7tunUF1OOZYvp2kd7jrOwYFJ-U-t1umdH754eJvFZRm_7AgxKQWw28ZmGQj3kumHE1Mq85o8o-w0PK7VLKKvlb0TM?purpose=inline)

[blog.algomaster.io](https://blog.algomaster.io/p/monolith-vs-microservices-vs-modular-monoliths?utm_source=chatgpt.com)

Example structure:

```plaintext
banking-api/
  controllers/
  services/
  repositories/
  models/
  routes/
  server.js
```

**Advantages:**

- Simple deployment
- Easier local development
- Easier transactions within one database
- Lower infrastructure complexity

**Disadvantages:**

- Large codebase can become difficult to maintain.
- A deployment can affect the entire application.
- Scaling one module independently is difficult.
- Teams may become tightly coupled.

### **Microservices architecture**

The application is divided into independently deployable services.

[Free Software Architecture Diagram Generator | Create System Diagrams Online - Figviz](https://images.openai.com/static-rsc-4/5byxmMSG4rQ4xIYEuWWjn6T1uA573D6__OelbHw_8IsuZpAIhONhEGwIMH9Hpxdwzv6jmCHx_iL-rV-1E2cpCKkAXOZit2xaCFzTeuFUv9VCk6t701zZyJV9VDU3_1lJwh0zAb4KJy-0T0AY9GnuD_P54ZosL7kvya1AGRnAGhE?purpose=inline)

[figviz.com](https://figviz.com/tools/software-architecture-diagram-generator?utm_source=chatgpt.com)

Example:

```plaintext
banking-system/
  auth-service/
  customer-service/
  account-service/
  payment-service/
  notification-service/
```

Each service can own its data and communicate through HTTP APIs or messaging systems.

**Advantages:**

- Independent deployment
- Independent scaling
- Better service ownership
- Technology flexibility

**Disadvantages:**

- Network failures
- Distributed tracing complexity
- Data consistency challenges
- More deployment and monitoring overhead
- More complex testing

### **When would you choose each?**

| Situation                                            | Preferred approach                  |
| ---------------------------------------------------- | ----------------------------------- |
| Small application or startup                         | Modular monolith                    |
| Small team with limited infrastructure               | Modular monolith                    |
| Large domains with independent ownership             | Consider microservices              |
| Different services have very different scaling needs | Consider microservices              |
| Strong cross-service transactions are common         | Carefully assess distributed design |

**Senior-level point:** Microservices are not automatically better. A well-structured modular monolith can be more effective than prematurely splitting an application into many services.

## **9. How do you secure a Node.js application?**

Security should be implemented at multiple layers.

### **1. Validate incoming data**

Use a schema validation library such as Zod.

```javascript
const { z } = require("zod");

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

app.post("/login", (req, res) => {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid input"
    });
  }

  res.json({
    message: "Input is valid"
  });
});
```

### **2. Use Helmet for security headers**

```javascript
const helmet = require("helmet");

app.use(helmet());
```

### **3. Configure CORS correctly**

```javascript
const cors = require("cors");

app.use(cors({
  origin: ["https://bank.example.com"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
```

CORS controls which browser origins can read cross-origin responses. It is not authentication and does not stop all forms of unauthorized access.

### **4. Hash passwords**

Never store plain-text passwords.

```javascript
const bcrypt = require("bcrypt");

async function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}
```

### **5. Implement authentication and authorization**

Authentication verifies identity. Authorization determines what the authenticated user can access.

```javascript
function authorizeAdmin(req, res, next) {
  if (req.user?.role !== "ADMIN") {
    return res.status(403).json({
      message: "Forbidden"
    });
  }

  next();
}
```

### **6. Prevent injection attacks**

Use parameterized queries or safe ORM methods. Avoid building SQL queries by concatenating untrusted input.

```javascript
const result = await db.query(
  "SELECT * FROM users WHERE email = $1",
  [email]
);
```

### **7. Protect APIs**

- Rate limiting
- Request size limits
- Secure cookie settings
- CSRF protection where cookie-based authentication requires it
- Token expiration and rotation
- Least-privilege database accounts
- Dependency scanning
- Secret management
- TLS/HTTPS

### **8. Avoid exposing sensitive data**

```javascript
res.json({
  id: user.id,
  name: user.name,
  email: user.email
  // Do not return password hashes or internal secrets.
});
```

**Real-world banking scenario:**

A customer should only be able to access their own account details. Checking that the user is authenticated is not enough. The API must also verify that the requested account belongs to that user or that the user has an appropriate permission.

**Senior-level follow-up:** Is JWT alone enough to secure an application?

No. JWT is a token format. Security also depends on signing algorithm validation, key management, expiration, revocation strategy, secure transport, storage and authorization checks.

## **10. What are Worker Threads in Node.js, and when would you use them?**

Worker threads allow JavaScript code to execute in separate threads within the same Node.js process.

The main thread handles normal application work while worker threads can perform CPU-intensive tasks.

### **When to use them**

- Image processing
- Large JSON transformations
- Data compression
- CPU-intensive calculations
- Complex report generation

Avoid using them for ordinary asynchronous database or HTTP requests.

### **Example**

**main.js**

```javascript
const {
  Worker
} = require("node:worker_threads");

const worker = new Worker("./worker.js", {
  workerData: {
    number: 10
  }
});

worker.on("message", (result) => {
  console.log("Worker result:", result);
});

worker.on("error", (error) => {
  console.error(error);
});

worker.on("exit", (code) => {
  console.log("Worker exited:", code);
});
```

**worker.js**

```javascript
const {
  parentPort,
  workerData
} = require("node:worker_threads");

function calculateFactorial(number) {
  let result = 1;

  for (let i = 1; i <= number; i++) {
    result *= i;
  }

  return result;
}

const result = calculateFactorial(
  workerData.number
);

parentPort.postMessage(result);
```

### **Important: don't create a worker for every request**

A better production approach is a bounded worker pool.

```plaintext
API request
    |
    v
Worker pool
    |
    +---- Worker 1
    +---- Worker 2
    +---- Worker 3
    +---- Worker 4
```

The pool should have:

- A maximum worker count
- A bounded task queue
- A queue timeout
- Error handling and worker replacement
- Metrics for queue depth and processing time

If all workers are busy and the queue is full, reject the request or move it to a durable background job system.

**Senior-level follow-up:** What is the difference between worker threads and cluster?

Worker threads create multiple JavaScript execution threads within one process. Cluster creates separate Node.js processes, each with its own event loop and memory space.

## **11. How does clustering work in Node.js?**

Node.js clustering allows multiple Node.js processes to share a server port and handle incoming connections.

Each worker process has:

- Its own V8 instance
- Its own event loop
- Its own JavaScript memory
- Its own application instance

### **Architecture**

[Scaling Node.js Applications with Clustering | Better Stack Community](https://images.openai.com/static-rsc-4/WJXifzzBxht78SHlnEy5zpdYaVmXrTWr37n2Br9qtntmEDk6-PwJhT7laae7IYt1Oa2WAo8Wp4YFi9yyC2wOU2PfjRNPA60DiE4LqT26CliOVu_MnrPd138-Pjy5Qe0v5RHemRbFwIqM0BewtavIjR8vNNWpvckayh4o7WSCfBs?purpose=inline)

[betterstack.com](https://betterstack.com/community/guides/scaling-nodejs/node-clustering/?utm_source=chatgpt.com)

### **Example**

```javascript
const cluster = require("node:cluster");
const os = require("node:os");
const http = require("node:http");

if (cluster.isPrimary) {
  const cpuCount = os.availableParallelism();

  console.log(`Primary process: ${process.pid}`);

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code) => {
    console.log(
      `Worker ${worker.process.pid} exited`
    );

    // In production, use controlled restart logic
    // with backoff and shutdown coordination.
    if (code !== 0) {
      cluster.fork();
    }
  });
} else {
  http.createServer((req, res) => {
    res.end(`Handled by ${process.pid}`);
  }).listen(3000);
}
```

### **Why use clustering?**

A single Node.js process generally executes JavaScript callbacks on one main thread. Clustering lets multiple processes use multiple CPU cores.

### **Cluster vs Worker Threads**

| Cluster                           | Worker Threads                                                 |
| --------------------------------- | -------------------------------------------------------------- |
| Multiple processes                | Multiple threads                                               |
| Separate process memory           | Shared process environment, separate thread execution contexts |
| Process-level isolation           | Less isolation than separate processes                         |
| Useful for multiple API instances | Useful for CPU-intensive tasks                                 |
| IPC communication                 | Message passing and shared memory                              |

**Production clarification:** In containerized systems, horizontal scaling with multiple containers behind a load balancer is often preferred over managing all workers through cluster. The right choice depends on the deployment architecture.

## **12. Can you explain the event loop phases in Node.js?**

The event loop coordinates when asynchronous callbacks can execute.

The main phases are:

## **Node.js event loop phases**

1. **Timers**

   Executes eligible `setTimeout()` and `setInterval()` callbacks.
2. **Pending callbacks**

   Executes certain deferred I/O callbacks.
3. **Idle / Prepare**

   Internal Node.js operations.
4. **Poll**

   Processes I/O events and may wait for incoming I/O.
5. **Check**

   Executes `setImmediate()` callbacks.
6. **Close callbacks**

   Executes certain close-event callbacks, such as socket close handlers.

### **Example**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

setImmediate(() => {
  console.log("Immediate");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

process.nextTick(() => {
  console.log("Next Tick");
});

console.log("End");
```

In CommonJS, a typical output is:

```plaintext
Start
End
Next Tick
Promise
Timer / Immediate
```

The relative ordering of the timer and immediate callbacks at top level is not guaranteed.

**Important interview points:**

- `process.nextTick()` is not an event-loop phase.
- Promise callbacks and `queueMicrotask()` use the V8 microtask queue.
- Node.js processes next-tick callbacks and microtasks between callback execution points.
- Excessive recursive microtasks or next-tick callbacks can delay other event-loop work.
- Node.js 20 changed timer processing behavior through its Libuv update, so avoid oversimplified claims about timers running both before and after poll.

## **13. How do you handle memory leaks in Node.js applications?**

A memory leak occurs when an application retains references to objects that are no longer needed.

As a result, garbage collection cannot reclaim that memory.

### **Common causes**

1. Global variables retaining large objects
2. Unbounded caches
3. Event listeners not removed
4. Timers not cleared
5. Closures retaining unnecessary references
6. Large arrays or buffers kept in memory
7. Unreleased resources

### **Example: Memory leak caused by an unbounded cache**

```javascript
const cache = new Map();

function storeData(id, data) {
  cache.set(id, data);
}
```

If this cache grows continuously, memory usage may increase indefinitely.

### **Better approach: Add a bounded cache policy**

For example, use an LRU cache:

```javascript
const { LRUCache } = require("lru-cache");

const cache = new LRUCache({
  max: 1000,
  ttl: 60 * 1000
});

cache.set("user:1", {
  name: "John"
});

console.log(cache.get("user:1"));
```

### **Example: Event listener leak**

```javascript
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

function handleEvent(data) {
  console.log(data);
}

emitter.on("data", handleEvent);

// Later, when no longer needed:
emitter.off("data", handleEvent);
```

### **Monitor memory**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: Math.round(memory.rss / 1024 / 1024),
    heapUsed: Math.round(
      memory.heapUsed / 1024 / 1024
    ),
    heapTotal: Math.round(
      memory.heapTotal / 1024 / 1024
    ),
    external: Math.round(
      memory.external / 1024 / 1024
    )
  });
}, 10000);
```

### **Important memory metrics**

| Metric         | Meaning                                            |
| -------------- | -------------------------------------------------- |
| `rss`          | Total resident memory used by the process          |
| `heapUsed`     | V8 heap currently used                             |
| `heapTotal`    | V8 heap allocated                                  |
| `external`     | Memory associated with native objects              |
| `arrayBuffers` | Memory used by ArrayBuffers and SharedArrayBuffers |

### **How would you investigate a production memory leak?**

1. Check whether memory grows continuously over time.
2. Compare memory behavior under similar workloads.
3. Capture heap snapshots at different times.
4. Compare retained objects and their retaining paths.
5. Identify references preventing garbage collection.
6. Fix the issue and repeat the load test.

For example:

```bash
node --inspect server.js
```

Then connect Chrome DevTools and use the Memory profiler.

**Senior-level point:** A high memory reading alone does not prove a memory leak. Check whether memory stabilizes after garbage collection and whether the trend correlates with workload.

## **14. Explain how you would design a scalable API in Node.js.**

Suppose we need to build a banking API that supports:

- Customer authentication
- Account information
- Transaction history
- Fund transfers
- Notifications

### **High-level architecture**

[The Importance of Keys in Mapping an Array of Objects in React | by Gajanan Bodhankar | Medium](https://images.openai.com/static-rsc-4/Y1H_kt45cuy18-0oTnSEinj43SlK5kJOBiKeTHM77d2WvYWYXXqfledORT3pD0ySeozOFY8UkJwjTC0T8P26MbhBMl6ZC8yoZOlMgLV8wy02zX90SO_2REmCjwya909JzZ5oDZbCK8o9zaDPrWqtXIAwOTTJwtt15xClhalfHA4?purpose=inline)

[medium.com](https://medium.com/%40bodhankargajanan99/the-importance-of-keys-in-mapping-an-array-of-objects-in-react-94545eb9e5da?utm_source=chatgpt.com)

### **1. Use layered architecture**

```plaintext
src/
  routes/
  controllers/
  services/
  repositories/
  models/
  middlewares/
  validators/
  config/
  utils/
  server.js
```

Responsibilities:

| Layer        | Responsibility                      |
| ------------ | ----------------------------------- |
| Routes       | Define API endpoints                |
| Controllers  | Handle HTTP requests and responses  |
| Services     | Business logic                      |
| Repositories | Database operations                 |
| Models       | Data structure                      |
| Middleware   | Authentication, logging, validation |
| Validators   | Request validation                  |

### **2. Example: Controller and service separation**

**routes/account.routes.js**

```javascript
const express = require("express");
const router = express.Router();

const {
  getAccount
} = require("../controllers/account.controller");

router.get("/:accountId", getAccount);

module.exports = router;
```

**controllers/account.controller.js**

```javascript
const accountService =
  require("../services/account.service");

async function getAccount(req, res, next) {
  try {
    const account = await accountService.getAccount(
      req.params.accountId,
      req.user.id
    );

    if (!account) {
      return res.status(404).json({
        message: "Account not found"
      });
    }

    res.json(account);
  } catch (error) {
    next(error);
  }
}

module.exports = { getAccount };
```

**services/account.service.js**

```javascript
const accountRepository =
  require("../repositories/account.repository");

async function getAccount(accountId, userId) {
  return accountRepository.findOwnedAccount(
    accountId,
    userId
  );
}

module.exports = { getAccount };
```

### **3. Implement pagination**

```javascript
app.get("/transactions", async (req, res) => {
  const page = Math.max(
    1,
    Number(req.query.page) || 1
  );

  const limit = Math.min(
    100,
    Math.max(1, Number(req.query.limit) || 20)
  );

  const skip = (page - 1) * limit;

  const transactions = await Transaction.find({
    userId: req.user.id
  })
    .sort({ createdAt: -1, _id: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    page,
    limit,
    data: transactions
  });
});
```

For very large datasets, cursor-based pagination is generally preferable to large `skip()` values.

### **4. Add caching**

Use Redis for frequently accessed data where the consistency requirements allow it.

### **5. Add load balancing and horizontal scaling**

Deploy multiple application instances behind a load balancer.

### **6. Add security and observability**

- Authentication and authorization
- Rate limiting
- Centralized logging
- Distributed tracing
- Metrics and alerts
- Health and readiness endpoints

### **7. Handle database consistency**

For financial transfers, use database transactions, concurrency controls and idempotency. A transfer should not debit one account without correctly crediting the other.

**Senior-level follow-up:** How would you prevent duplicate fund transfers if a client retries the same API request?

Use an idempotency key, persist the request outcome, and ensure the operation is safely repeatable under concurrent requests.

## **15. What is the difference between Streams and Buffers in Node.js?**

A Buffer stores binary data in memory. A Stream processes data incrementally, often in chunks.

### **Buffer example**

```javascript
const buffer = Buffer.from("Hello Node.js");

console.log(buffer);
console.log(buffer.toString());
```

A Buffer is useful when you already have a manageable amount of binary data in memory.

### **Stream example**

```javascript
const fs = require("node:fs");

const readStream = fs.createReadStream(
  "large-file.txt",
  {
    highWaterMark: 1024
  }
);

readStream.on("data", (chunk) => {
  console.log("Received chunk:", chunk.length);
});

readStream.on("end", () => {
  console.log("Reading completed");
});

readStream.on("error", console.error);
```

This reads the file in chunks instead of loading the entire file at once.

### **Stream types**

| Type      | Purpose                              | Example               |
| --------- | ------------------------------------ | --------------------- |
| Readable  | Read data                            | `createReadStream()`  |
| Writable  | Write data                           | `createWriteStream()` |
| Duplex    | Read and write                       | TCP socket            |
| Transform | Modify data while passing it through | Compression stream    |

### **Example: Copy a large file**

```javascript
const fs = require("node:fs");
const { pipeline } = require("node:stream/promises");

async function copyFile() {
  await pipeline(
    fs.createReadStream("large-input.csv"),
    fs.createWriteStream("large-output.csv")
  );

  console.log("Copy completed");
}

copyFile().catch(console.error);
```

`pipeline()` handles stream errors and backpressure more safely than manually wiring multiple events.

### **What is backpressure?**

Backpressure occurs when a writable stream cannot accept data as quickly as the readable stream produces it.

If you manually call `write()` and it returns `false`, the chunk was accepted into the writable stream's internal buffer, but the producer should wait for `drain` before writing more.

**Real-world scenario:** Downloading a 5 GB account statement should use streaming instead of loading the entire file into application memory.

## **16. How would you integrate Node.js with RabbitMQ or Kafka?**

Message queues allow services to communicate asynchronously.

For example, when a customer completes a fund transfer, the system may need to:

- Update account balances
- Record the transaction
- Send an email
- Send an SMS
- Publish an audit event

Notifications do not necessarily need to run inside the same HTTP request.

### **Architecture**

[System Design Basics: Kafka for Async Notifications | thefstack | Raj Sharma - Full Stack Developer](https://images.openai.com/static-rsc-4/FcntdVLb-lcabBliMN6quuo9LdmAQCbY6S0GirOq8tRMkkvZRqW7EBKuC3yUIhfRZqzLJvdPGZgZW3kAn7jeMFZPjWpr3ROtoXhGSD-VtdzK8KTK5gIo4-FF6IgF4LzK8iNyaMqMcFNLFtp5UROp5mm6r7C0Ox1GoWW-4aKy1dc?purpose=inline)

[thefstack.com](https://www.thefstack.com/blog/kafka-system-design-async-notifications?utm_source=chatgpt.com)

### **Example using RabbitMQ**

Install:

```bash
npm install amqplib
```

**Producer**

```javascript
const amqp = require("amqplib");

async function publishNotification(message) {
  const connection = await amqp.connect(
    process.env.RABBITMQ_URL
  );

  const channel = await connection.createChannel();

  const queue = "notifications";

  await channel.assertQueue(queue, {
    durable: true
  });

  channel.sendToQueue(
    queue,
    Buffer.from(JSON.stringify(message)),
    {
      persistent: true
    }
  );

  await channel.close();
  await connection.close();
}

publishNotification({
  userId: "123",
  message: "Transfer completed"
});
```

For production, reuse managed connections and channels rather than creating a new connection for every message.

**Consumer**

```javascript
const amqp = require("amqplib");

async function consumeMessages() {
  const connection = await amqp.connect(
    process.env.RABBITMQ_URL
  );

  const channel = await connection.createChannel();

  const queue = "notifications";

  await channel.assertQueue(queue, {
    durable: true
  });

  channel.prefetch(10);

  await channel.consume(queue, async (msg) => {
    if (!msg) return;

    try {
      const data = JSON.parse(
        msg.content.toString()
      );

      await sendNotification(data);

      channel.ack(msg);
    } catch (error) {
      console.error(error);

      // Simplified example. Production systems
      // should use retry limits and a dead-letter queue.
      channel.nack(msg, false, false);
    }
  });
}

consumeMessages().catch(console.error);
```

### **RabbitMQ vs Kafka**

| RabbitMQ                            | Kafka                                        |
| ----------------------------------- | -------------------------------------------- |
| Message broker                      | Distributed event streaming platform         |
| Queues and exchanges                | Topics and partitions                        |
| Commonly used for task distribution | Commonly used for event streams              |
| Acknowledgements and routing        | Offset-based consumption                     |
| Suitable for work queues            | Suitable for high-throughput event pipelines |

### **Senior-level production considerations**

- Acknowledge messages only after successful processing.
- Design consumers to be idempotent.
- Configure retry policies.
- Use dead-letter queues or topics.
- Monitor queue lag and consumer health.
- Handle duplicate delivery.
- Consider the transactional outbox pattern when database changes and event publication must remain consistent.

**Important:** Don't promise exactly-once business processing just because a broker offers delivery guarantees. The consumer's database updates and external side effects also need careful idempotency and transaction design.

