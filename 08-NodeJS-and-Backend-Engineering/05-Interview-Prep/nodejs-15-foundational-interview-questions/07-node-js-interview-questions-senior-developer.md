# **Node.js Interview Questions – Senior Developer Preparation (13 Questions)**

These questions cover process management, scalability, performance, authentication, security, databases, package management, memory management, and real-time communication.

I'll explain each with practical code, production scenarios, and senior-level interview points.

## **1. Difference between **`process.kill()`** and **`process.exit()`

Both are related to process termination, but they perform different operations.

| `process.kill()`                              | `process.exit()`                           |
| --------------------------------------------- | ------------------------------------------ |
| Sends a signal to a process identified by PID | Terminates the current Node.js process     |
| Can target another process                    | Only affects the current process           |
| Can send signals such as SIGTERM and SIGKILL  | Accepts an optional exit code              |
| Does not necessarily terminate the process    | Immediately terminates the current process |

**Example: process.kill()**

```javascript
// Send SIGTERM to a process
process.kill(1234, "SIGTERM");
```

This requests the operating system to send a termination signal to process ID 1234.

**Example: process.exit()**

```javascript
console.log("Application started");

process.exit(1);

console.log("This will not execute");
```

Exit codes:

- `0`: Successful termination.
- Non-zero: Indicates an error or unsuccessful termination.

**Real-world scenario:**

Suppose a Node.js application runs multiple child processes.

The parent process can send `SIGTERM` to a child process to request graceful shutdown.

```javascript
child.kill("SIGTERM");
```

The child can listen for the signal:

```javascript
process.on("SIGTERM", async () => {
  console.log("Shutdown requested");

  await closeDatabaseConnection();

  process.exit(0);
});
```

**Senior-level interview point:**

Prefer graceful shutdown over calling `process.exit()` immediately. Calling `process.exit()` can terminate pending asynchronous operations, including logs and network responses.

Also, `process.kill()` does not necessarily kill a process: it sends a signal. For example, `process.kill(pid, 0)` checks whether a process exists and whether it can be signalled.

## **2. Explain Cluster vs PM2 for scaling Node.js applications**

Both can help scale Node.js applications, but they operate at different levels.

- Cluster is a built-in Node.js module.
- PM2 is an external process manager.

[Node.js PM2 Orchestration Explained](https://images.openai.com/static-rsc-4/MRGMA-fS6fhfH3RsVJjPJNeAbd0RTO7xB9a73uimKvTWH2ntZtpTlOdZguOLNXya7beYM80z0kn8TF3nr6XOg7XdgWiEi8n4Y9MNKLwj9a3ZWom0oyO6-vaUHhy2MmkyaFqGzje_tx-zmrFFWuP7PelXTkWXCNlfpp6MhB51a3M?purpose=inline)

[valens.dev](https://www.valens.dev/blog/Node-js-PM2-Orchestration-Explained?utm_source=chatgpt.com)

| Cluster                                                    | PM2                                             |
| ---------------------------------------------------------- | ----------------------------------------------- |
| Built into Node.js                                         | External process manager                        |
| Creates worker processes                                   | Manages application processes                   |
| Provides process-level request distribution                | Provides cluster mode and load balancing        |
| Requires you to implement additional management            | Provides monitoring, restart and log management |
| Does not provide a complete deployment-management solution | Provides production process-management features |

**Cluster example:**

```javascript
const cluster = require("cluster");
const http = require("http");

if (cluster.isPrimary) {
  cluster.fork();
  cluster.fork();
} else {
  http.createServer((req, res) => {
    res.end(`Worker PID: ${process.pid}`);
  }).listen(3000);
}
```

**PM2 example:**

Install PM2:

```bash
npm install -g pm2
```

Start application:

```bash
pm2 start app.js -i max
```

Useful commands:

```bash
pm2 list

pm2 logs

pm2 monit

pm2 restart app

pm2 stop app
```

**Real-world scenario:**

Suppose your banking API is running on a server with eight CPU cores.

You want to utilize multiple cores and automatically restart failed processes.

With PM2:

```bash
pm2 start app.js -i max
```

PM2 can run multiple instances and manage their lifecycle.

**Senior-level interview point:**

PM2 cluster mode commonly uses Node.js clustering internally. PM2 is not an alternative concurrency model to Cluster; it provides a higher-level management layer.

In containerized Kubernetes deployments, I would also consider running one application process per container and scaling horizontally through Kubernetes rather than automatically creating many workers inside each container.

## **3. How do you prevent blocking the Event Loop in Node.js?**

Node.js executes JavaScript on the main thread by default.

If we execute CPU-intensive synchronous operations, the Event Loop cannot process other callbacks until that work finishes.

**Common causes:**

- Synchronous file operations.
- Large JSON parsing and serialization.
- Complex calculations.
- Infinite loops.
- Expensive regular expressions.
- Synchronous cryptographic operations.

**Problematic example:**

```javascript
const fs = require("fs");

const data = fs.readFileSync("large-file.txt");

console.log("File reading completed");
```

`readFileSync()` blocks the main JavaScript thread while reading.

**Solution 1: Use asynchronous APIs**

```javascript
const fs = require("fs");

fs.readFile("large-file.txt", (error, data) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log("File reading completed");
});
```

**Solution 2: Use streams for large files**

```javascript
const fs = require("fs");

const stream = fs.createReadStream("large-file.txt");

stream.on("data", chunk => {
  console.log("Received chunk:", chunk.length);
});

stream.on("error", console.error);
```

**Solution 3: Use Worker Threads for CPU-intensive tasks**

Main thread:

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", result => {
  console.log("Calculation result:", result);
});
```

Worker thread:

```javascript
const { parentPort } = require("worker_threads");

let result = 0;

for (let i = 0; i < 100000000; i++) {
  result += i;
}

parentPort.postMessage(result);
```

**Real-world banking scenario:**

Suppose your application generates a complex financial report involving millions of calculations.

Instead of performing all calculations on the main thread, move CPU-intensive processing to a worker pool or background job system.

**Senior-level interview point:**

I would monitor:

- Event Loop delay.
- CPU utilization.
- API response time.
- Memory consumption.
- Thread-pool saturation.

Useful Node.js API:

```javascript
const {
  monitorEventLoopDelay
} = require("perf_hooks");

const histogram = monitorEventLoopDelay();

histogram.enable();

setInterval(() => {
  console.log({
    meanDelayMs: histogram.mean / 1e6,
    maxDelayMs: histogram.max / 1e6
  });

  histogram.reset();
}, 5000);
```

Avoid assuming every slow API is caused by Event Loop blocking. Database latency, thread-pool saturation, and network delays can also cause slow responses.

## **4. Difference between **`require.main === module`** and **`module.exports`

These two statements have completely different purposes.

| `require.main === module`                                                   | `module.exports`                               |
| --------------------------------------------------------------------------- | ---------------------------------------------- |
| Checks whether the current CommonJS module is the application's entry point | Defines what the module exposes                |
| Returns a boolean comparison                                                | Can export functions, objects, classes, etc.   |
| Used to detect direct execution                                             | Used to share functionality with other modules |

**Example:**

`calculator.js`

```javascript
function add(a, b) {
  return a + b;
}

module.exports = {
  add
};

if (require.main === module) {
  console.log("Running directly");

  console.log(add(10, 20));
}
```

`app.js`

```javascript
const calculator = require("./calculator");

console.log(calculator.add(10, 20));
```

If you execute:

```bash
node calculator.js
```

Output:

```plaintext
Running directly
30
```

If you execute:

```bash
node app.js
```

Output:

```plaintext
30
```

Why?

When `calculator.js` is imported by `app.js`, it is not the application's main module.

**Real-world scenario:**

Suppose you create a reusable utility module that can also be executed directly for testing or debugging.

`require.main === module` helps distinguish those two situations.

**Senior-level interview point:** This pattern is CommonJS-specific. ES modules use `import.meta.url` and comparisons with the entry-point URL when equivalent behavior is needed.

## **5. Explain JWT authentication in Node.js**

JWT stands for JSON Web Token.

It is a compact token format used to securely transfer claims between parties.

A JWT commonly consists of three parts:

## **JWT structure**

**Header**

.

**Payload**

.

**Signature**

Header.Payload.Signature

- Header: Token type and signing algorithm.
- Payload: Claims such as user ID and expiration.
- Signature: Used to verify token integrity and authenticity.

**Authentication flow:**

[JWT Explained in 4 Minutes, With Visuals | HackerNoon](https://images.openai.com/static-rsc-4/5YzlfFUkVbp0lZkNdGsBKo_TVMGc3sy3bxfURB28CPHkMFvqT4eh72rlhQBhbCylcF2hEM_J7U6N8tZ82Eksc4iopZFQO2QTeih2R86bfKm7DbQaRThPCJk441MbZEUoRDY6neKz8Xdt75GuwdHtqWMLrSsdw8b7eM7F6EdWsrE?purpose=inline)

[hackernoon.com](https://hackernoon.com/jwt-explained-in-4-minutes-with-visuals-introductio?utm_source=chatgpt.com)

1. User submits login credentials.
2. Server verifies credentials.
3. Server generates and signs a JWT.
4. Client receives the token.
5. Client sends the token with subsequent requests.
6. Server verifies the token before allowing access.

**Example: Generate JWT**

Install:

```bash
npm install jsonwebtoken
```

```javascript
const jwt = require("jsonwebtoken");

const token = jwt.sign(
  {
    userId: "101",
    role: "customer"
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "15m"
  }
);

console.log(token);
```

**Example: Verify JWT**

```javascript
const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);

console.log(decoded.userId);
```

**Real-world banking scenario:**

A customer logs into a banking application.

After successful authentication, the backend issues a short-lived access token. The customer sends it with subsequent account API requests.

The server verifies the token and checks whether the customer is authorized to access the requested account.

**Senior-level security points:**

- JWT payloads are encoded, not encrypted.
- Never store passwords, PINs, or sensitive financial information in JWT payloads.
- Validate issuer, audience, expiration and allowed algorithms.
- Use short-lived access tokens.
- Implement refresh-token rotation and revocation strategies.
- Protect tokens from XSS and CSRF according to the chosen storage and transport approach.

## **6. How do you handle CORS in Node.js?**

CORS stands for Cross-Origin Resource Sharing.

It is a browser security mechanism that controls whether a frontend application can access resources from a different origin.

An origin consists of:

- Protocol
- Domain
- Port

For example:

```plaintext
Frontend: http://localhost:3000
Backend:  http://localhost:5000
```

These are different origins because their ports are different.

**How to enable CORS in Express**

Install:

```bash
npm install cors
```

Implementation:

```javascript
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "https://example.com",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.listen(5000);
```

**Allow multiple trusted origins:**

```javascript
const allowedOrigins = [
  "https://banking.example.com",
  "https://admin.example.com"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error("Not allowed by CORS"));
  }
}));
```

**What is a preflight request?**

For certain cross-origin requests, the browser first sends an HTTP `OPTIONS` request to check whether the server allows the intended method and headers.

For example:

```plaintext
OPTIONS /api/accounts
Origin: https://banking.example.com
Access-Control-Request-Method: POST
```

The server responds with appropriate CORS headers.

**Real-world scenario:**

Your banking frontend runs on `https://banking.example.com`, while your Node.js API runs on `https://api.example.com`.

You configure the backend to allow only the trusted frontend origin.

**Senior-level interview points:**

- CORS is enforced by browsers, not a replacement for API authentication.
- CORS does not prevent direct requests from Postman or other servers.
- Avoid `origin: "*"` when credentials are involved.
- When using cookies, configure `credentials: true` and an explicit origin.
- CORS and CSRF are different security concerns.

## **7. What are Node.js security best practices?**

Node.js application security requires multiple layers of protection.

| Security practice        | Explanation                              |
| ------------------------ | ---------------------------------------- |
| HTTPS                    | Encrypt data during transmission         |
| Input validation         | Validate request parameters and payloads |
| SQL injection prevention | Use parameterized queries                |
| XSS prevention           | Apply context-aware output encoding      |
| Helmet                   | Configure HTTP security headers          |
| Rate limiting            | Prevent excessive requests               |
| Authentication           | Verify user identity                     |
| Authorization            | Verify user permissions                  |
| Dependency security      | Audit and update packages                |
| Secrets management       | Secure API keys and passwords            |
| Error handling           | Avoid exposing internal details          |

**Example: Helmet**

```javascript
const express = require("express");
const helmet = require("helmet");

const app = express();

app.use(helmet());
```

**Example: Rate limiting**

Install:

```bash
npm install express-rate-limit
```

Implementation:

```javascript
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false
});

app.use("/api/login", loginLimiter);
```

This example limits requests per client within a time window. Production systems may also need distributed rate limiting using Redis, account-level controls, and protection against credential stuffing.

**Real-world banking scenario:**

Suppose an attacker repeatedly attempts to log in using different passwords.

I would implement rate limiting, account protection, suspicious activity detection, MFA, and security monitoring.

**Senior-level interview point:**

Security should be implemented at the API gateway, application, database, infrastructure, and monitoring layers. No single middleware can make an application secure.

## **8. Difference between **`process.argv`** and **`process.env`

Both provide information to a running Node.js process, but they serve different purposes.

| `process.argv`                   | `process.env`                                            |
| -------------------------------- | -------------------------------------------------------- |
| Contains command-line arguments  | Contains environment variables                           |
| Used for runtime command inputs  | Used for configuration                                   |
| Array of strings                 | Object containing environment values                     |
| Passed when starting the process | Supplied by the environment or loaded from configuration |

**Example: process.argv**

```javascript
console.log(process.argv);
```

Execute:

```bash
node app.js development 3000
```

Output conceptually:

```javascript
[
  "/usr/bin/node",
  "/project/app.js",
  "development",
  "3000"
]
```

Access arguments:

```javascript
const environment = process.argv[2];
const port = process.argv[3];

console.log(environment);
console.log(port);
```

**Example: process.env**

```javascript
console.log(process.env.NODE_ENV);
console.log(process.env.PORT);
```

Execute:

```bash
NODE_ENV=production PORT=5000 node app.js
```

**Real-world scenario:**

You can use `process.argv` to pass a command such as:

```bash
node migrate.js --environment production
```

You can use `process.env` to configure database connections, API URLs, and secrets.

**Senior-level point:** Both are strings at runtime. Validate and convert values before using them as numbers, booleans, or other types.

## **9. How does Node.js interact with databases?**

Node.js communicates with databases using database drivers, ORMs, or query builders.

It generally uses asynchronous APIs so database operations do not block the main JavaScript thread while waiting for I/O.

**Popular database integrations:**

| Database   | Node.js libraries        |
| ---------- | ------------------------ |
| PostgreSQL | `pg`, Prisma, Sequelize  |
| MySQL      | `mysql2`, Sequelize      |
| MongoDB    | MongoDB driver, Mongoose |
| Redis      | `redis`, `ioredis`       |

**Example: PostgreSQL using pg**

Install:

```bash
npm install pg
```

Implementation:

```javascript
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: 20
});

async function getUsers() {
  const result = await pool.query(
    "SELECT * FROM users WHERE status = $1",
    ["ACTIVE"]
  );

  return result.rows;
}
```

**Example: MongoDB using Mongoose**

```javascript
const mongoose = require("mongoose");

await mongoose.connect(process.env.MONGO_URI);

const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model("User", userSchema);

const users = await User.find();
```

**Real-world banking scenario:**

For a banking application, I would generally use a relational database such as PostgreSQL for account balances and financial transactions.

I would use:

- Connection pooling.
- Proper indexes.
- Parameterized queries.
- Database transactions.
- Query optimization.
- Appropriate isolation and concurrency controls.

**Senior-level interview point:**

Node.js asynchronous database calls do not mean the database itself can process unlimited requests.

You must manage connection pools, query timeouts, connection exhaustion, and database throughput.

## **10. Difference between npm and Yarn**

Both npm and Yarn are JavaScript package managers used to install, manage, and maintain project dependencies.

| npm                                          | Yarn                                                                   |
| -------------------------------------------- | ---------------------------------------------------------------------- |
| Comes bundled with Node.js                   | Installed separately or managed through Corepack, depending on version |
| Uses `package-lock.json`                     | Uses `yarn.lock`                                                       |
| Supports workspaces                          | Supports workspaces                                                    |
| Supports dependency installation and scripts | Supports dependency installation and scripts                           |
| Supports reproducible installs               | Supports reproducible installs                                         |

**Common commands:**

| Operation                  | npm                   | Yarn                                    |
| -------------------------- | --------------------- | --------------------------------------- |
| Install dependencies       | `npm install`         | `yarn install`                          |
| Add package                | `npm install axios`   | `yarn add axios`                        |
| Remove package             | `npm uninstall axios` | `yarn remove axios`                     |
| Run script                 | `npm run build`       | `yarn build`                            |
| Clean reproducible install | `npm ci`              | `yarn install --immutable` (Yarn Berry) |

**What is a lock file?**

A lock file records the resolved dependency versions so developers and CI environments can install consistent dependency trees.

For example:

```plaintext
package.json
package-lock.json
```

or:

```plaintext
package.json
yarn.lock
```

**Real-world scenario:**

Suppose eight developers are working on the same React and Node.js application.

Without a lock file, different developers might install different dependency versions.

Using a committed lock file helps ensure consistent dependency installation across local environments and CI/CD.

**Senior-level interview point:**

I would not choose npm or Yarn based only on speed. I would consider team standards, workspace support, lock-file consistency, dependency security, and CI/CD compatibility.

## **11. Explain memory management in Node.js.**

Node.js uses the V8 JavaScript engine, which automatically manages memory through garbage collection.

Memory is allocated when objects, functions, and variables are created. When objects are no longer reachable, the garbage collector can reclaim their memory.

### **Main memory areas**

[V8 Memory Structure :: fkillrra's note](https://images.openai.com/static-rsc-4/tyAenPJG24PRWQsx2ygavoCeFIBk7UBRZQfMZPLnjsix8gqcMxsFRrxz90zbqoszhhtyZ9hvncLzacJo7N7u1B8Y9U0c4Zh1U2MFrtNLktQgPPrFjh9UYqnEZyBJxQn940H9C7NmXf4-_ICFKwOLpni580z1MeqxGQ_UsUNYKZ8?purpose=inline)

[hackstoryadmin.tistory.com](https://hackstoryadmin.tistory.com/entry/V8-Memory-Structure?utm_source=chatgpt.com)

| Memory area     | Purpose                                                              |
| --------------- | -------------------------------------------------------------------- |
| Stack           | Function calls, execution contexts and local execution data          |
| Heap            | Objects, arrays, functions and dynamically allocated JavaScript data |
| External memory | Native memory associated with JavaScript objects, such as Buffers    |

### **How garbage collection works**

V8 primarily uses generational garbage collection.

- Young generation: Stores newly allocated objects.
- Old generation: Stores objects that survive garbage collection.
- Garbage collector identifies unreachable objects and reclaims their memory.

**Example:**

```javascript
let user = {
  name: "Sudhir",
  age: 30
};

user = null;
```

The original object becomes eligible for garbage collection if no other references exist.

### **Monitor memory usage**

```javascript
const memory = process.memoryUsage();

console.log({
  rss: memory.rss,
  heapTotal: memory.heapTotal,
  heapUsed: memory.heapUsed,
  external: memory.external
});
```

**Real-world scenario:**

Suppose a Node.js banking API runs continuously and memory usage increases every hour.

I would:

1. Monitor heap usage and RSS.
2. Capture heap snapshots.
3. Compare retained objects.
4. Investigate unbounded caches and event listeners.
5. Fix the leak and validate through load testing.

**Senior-level interview point:** Garbage collection does not automatically solve memory leaks. Objects that remain reachable cannot be collected, even if the application no longer needs them.

## **12. How do you implement real-time applications in Node.js?**

Node.js is suitable for real-time applications because of its event-driven, asynchronous architecture.

We can implement real-time communication using WebSockets.

Popular libraries include:

- Socket.IO
- `ws`
- Native WebSocket APIs supported by modern Node.js versions

### **What are WebSockets?**

WebSockets provide a persistent, bidirectional communication channel between the client and server.

Unlike traditional HTTP request-response communication, either side can send messages whenever needed.

[Understanding WebSocket Connection (Simple Explanation) - DEV Community](https://images.openai.com/static-rsc-4/AEUs4Kv9X1352-LnOkfnIOZ8sv2wL_KffWwqaini95Wxys7RrQRjp0oWDACFJS12AXpXrrYxXxs-iQgG58d5GvB6x6Xf5lcXLx23h_jLAikZDfDueS1_KmQt8tDKloicGzmt2WcZc_0EKhgpn8H8EFMIMYm8y0dIIKYjEQmmQWI?purpose=inline)

[dev.to](https://dev.to/rajat10/understanding-websocket-connection-simple-explanation-5b15?utm_source=chatgpt.com)

### **Example using Socket.IO**

Install:

```bash
npm install express socket.io
```

**Backend:**

```javascript
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://example.com"
  }
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("sendMessage", (message) => {
    io.emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

server.listen(3000);
```

**Frontend:**

```javascript
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

socket.emit("sendMessage", {
  message: "Hello from client"
});

socket.on("receiveMessage", (data) => {
  console.log(data);
});
```

### **Real-world banking scenario**

Suppose a customer transfers money and wants to see the transaction status immediately.

Instead of continuously refreshing the page, the backend can send a real-time notification:

```javascript
io.to(customerId).emit("transactionUpdate", {
  transactionId: "TXN101",
  status: "SUCCESS"
});
```

### **Senior-level considerations**

For production systems, I would consider:

1. Authenticate WebSocket connections.
2. Authorize access to customer-specific rooms.
3. Use Redis or another adapter to distribute events across multiple server instances.
4. Implement reconnection and heartbeat mechanisms.
5. Handle duplicate events and out-of-order messages.
6. Avoid treating a WebSocket notification as the authoritative financial transaction record.

**Important:** WebSockets provide real-time communication, not guaranteed message persistence. Financial transaction status must always be recoverable from the database or ledger.

## **13. How can Node.js communicate with external services?**

Node.js can communicate with external systems using several communication mechanisms.

| Communication method | Use case                                          |
| -------------------- | ------------------------------------------------- |
| HTTP/HTTPS REST APIs | Communication with external services              |
| Message queues       | Asynchronous communication                        |
| Kafka                | Event streaming and event-driven architecture     |
| RabbitMQ             | Message delivery and background processing        |
| gRPC                 | High-performance service-to-service communication |
| WebSockets           | Real-time bidirectional communication             |

### **1. HTTP communication using Axios**

Install:

```bash
npm install axios
```

Example:

```javascript
const axios = require("axios");

async function getCustomer() {
  try {
    const response = await axios.get(
      "https://api.example.com/customers/101",
      {
        timeout: 5000
      }
    );

    console.log(response.data);

  } catch (error) {
    console.error("External API failed:", error.message);
  }
}
```

### **2. Message queue communication**

Suppose a payment service needs to notify a notification service after a successful transaction.

Instead of directly waiting for the notification service, the payment service publishes an event.

```javascript
await messageQueue.publish("payment.completed", {
  transactionId: "TXN101",
  amount: 5000,
  status: "SUCCESS"
});
```

The notification service consumes the event and sends an SMS or email.

### **3. gRPC communication**

gRPC allows services to communicate using strongly defined service contracts and Protocol Buffers.

It is useful when multiple backend services require efficient communication.

**Real-world banking scenario:**

Consider a fund-transfer workflow:

1. Payment service receives the transfer request.
2. Account service validates account details.
3. Fraud detection service evaluates the transaction.
4. Ledger service records the financial entries.
5. Notification service sends confirmation.

Each service can communicate through REST, gRPC, or asynchronous messaging depending on the workflow.

**Senior-level interview point:**

When integrating external services, I would implement:

- Connection and request timeouts.
- Retry with exponential backoff and jitter.
- Circuit breakers.
- Idempotency.
- Structured logging and correlation IDs.
- Authentication between services.
- Graceful handling of downstream failures.

Avoid blindly retrying financial operations. A retry must not create a duplicate payment.

