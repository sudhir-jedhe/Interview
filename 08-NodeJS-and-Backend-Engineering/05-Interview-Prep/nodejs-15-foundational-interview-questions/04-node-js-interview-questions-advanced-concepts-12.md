# **Node.js Interview Questions – Advanced Concepts (12 Questions)**

These questions cover Node.js process lifecycle, asynchronous programming, HTTP, security, middleware, modules, and concurrency.

For a senior developer interview, focus on three things: **how it works internally, when to use it, and what can go wrong in production.**

## **1. Difference between **`process.on('exit')`** and **`process.on('beforeExit')`

Both events are related to the Node.js process lifecycle, but they behave differently.

| `beforeExit`                                            | `exit`                                                 |
| ------------------------------------------------------- | ------------------------------------------------------ |
| Emitted when the event loop has no more work to perform | Emitted when the process is about to terminate         |
| Can schedule additional asynchronous work               | Cannot schedule asynchronous work that will delay exit |
| Process can continue running                            | Process is terminating                                 |
| Not emitted for every termination scenario              | Emitted during normal explicit or natural termination  |

**Example:**

```javascript
process.on("beforeExit", (code) => {
  console.log("Before Exit:", code);

  setTimeout(() => {
    console.log("Async operation executed");
  }, 1000);
});

process.on("exit", (code) => {
  console.log("Exit:", code);
});

console.log("Application started");
```

Possible output:

```plaintext
Application started
Before Exit: 0
Async operation executed
Before Exit: 0
Exit: 0
```

Why does `beforeExit` execute twice?

1. Node.js finishes all pending work.
2. `beforeExit` is emitted.
3. The handler schedules a timer.
4. Node.js executes the timer.
5. The event loop becomes empty again.
6. `beforeExit` is emitted again.
7. Node.js exits.

**Real-world scenario:**

- `beforeExit`: Useful for special cases where additional work needs to be scheduled after the event loop becomes idle.
- `exit`: Useful for synchronous final logging or cleanup.

**Important:** Do not rely on either event as your primary graceful-shutdown mechanism. Use `SIGTERM` and `SIGINT` handlers for controlled production shutdown.

## **2. What are Promises and how are they different from Callbacks?**

A Promise represents the eventual completion or failure of an asynchronous operation.

A Promise has three states:

**Promise lifecycle**

**Pending**

Initial state

**Fulfilled**

Operation succeeded

**Rejected**

Operation failed

**Callback example:**

```javascript
function getUser(userId, callback) {
  setTimeout(() => {
    callback(null, {
      id: userId,
      name: "Sudhir"
    });
  }, 1000);
}

getUser(101, (error, user) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log(user);
});
```

**Promise example:**

```javascript
function getUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        id: userId,
        name: "Sudhir"
      });
    }, 1000);
  });
}

getUser(101)
  .then(user => console.log(user))
  .catch(error => console.error(error))
  .finally(() => console.log("Completed"));
```

| Callback                                        | Promise                                 |
| ----------------------------------------------- | --------------------------------------- |
| Function passed to another function             | Object representing future completion   |
| Can result in deeply nested code                | Supports chaining                       |
| Error handling often uses error-first callbacks | Uses rejection and `.catch()`           |
| No built-in standard state tracking             | Pending, fulfilled, rejected            |
| Callback invocation is controlled by the API    | Promise handlers execute asynchronously |

**Real-world scenario:**

In a banking application, fetching customer details, accounts, and transaction history can be handled with Promises.

**Senior-level follow-up:** What is the difference between `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and `Promise.any()`?

## **3. What is async/await in Node.js?**

`async/await` is syntax built on top of Promises. It makes asynchronous code easier to read and maintain.

- `async` makes a function return a Promise.
- `await` pauses execution of that async function until the awaited Promise settles.
- It does not block the Node.js main thread while waiting for a Promise.

**Example:**

```javascript
async function getUser() {
  return {
    id: 101,
    name: "Sudhir"
  };
}

getUser().then(user => console.log(user));
```

Even though we return an object, `getUser()` returns a Promise.

**Practical API example:**

```javascript
async function getCustomerDetails(customerId) {
  try {
    const customer = await Customer.findById(customerId);

    if (!customer) {
      throw new Error("Customer not found");
    }

    const accounts = await Account.find({
      customerId
    });

    return {
      customer,
      accounts
    };

  } catch (error) {
    console.error("Failed to fetch customer:", error);
    throw error;
  }
}
```

**Important performance consideration:**

If two operations are independent, execute them concurrently.

Sequential execution:

```javascript
const accounts = await getAccounts(userId);
const notifications = await getNotifications(userId);
```

Concurrent execution:

```javascript
const [accounts, notifications] = await Promise.all([
  getAccounts(userId),
  getNotifications(userId)
]);
```

The second approach can reduce response time because both operations run concurrently.

## **4. Explain the HTTP and HTTPS modules in Node.js.**

Node.js provides built-in `http` and `https` modules to create servers and communicate with HTTP services.

| HTTP                                       | HTTPS                                    |
| ------------------------------------------ | ---------------------------------------- |
| Hypertext Transfer Protocol                | HTTP over TLS                            |
| Data is not encrypted by the protocol      | Data is encrypted in transit             |
| Does not provide TLS server authentication | Provides TLS-based server authentication |
| Usually port 80                            | Usually port 443                         |

**HTTP server example:**

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify({
    message: "Hello HTTP"
  }));
});

server.listen(3000);
```

**HTTPS server example:**

```javascript
const https = require("https");
const fs = require("fs");

const options = {
  key: fs.readFileSync("private-key.pem"),
  cert: fs.readFileSync("certificate.pem")
};

const server = https.createServer(options, (req, res) => {
  res.writeHead(200);
  res.end("Secure HTTPS response");
});

server.listen(443);
```

**Real-world scenario:**

For a banking application, customers log in and access sensitive account information. HTTPS protects credentials and customer data while they travel between browser and server.

**Senior-level interview point:** TLS may terminate at a reverse proxy or load balancer, such as Nginx or a cloud gateway. The application must still be configured correctly to understand trusted proxy information.

## **5. Difference between **`process.env`** and **`.env`** files**

These are related to environment configuration, but they serve different purposes.

- `process.env` is a Node.js object containing environment variables available to the running process.
- `.env` is a text file commonly used to define environment variables for local development.
- The `dotenv` package loads variables from `.env` into `process.env`.

**Example **`.env`** file:**

```env
PORT=5000
DB_HOST=localhost
DB_USER=admin
DB_PASSWORD=my-secret-password
```

**Install dotenv:**

```bash
npm install dotenv
```

**Load environment variables:**

```javascript
require("dotenv").config();

const port = process.env.PORT;
const dbHost = process.env.DB_HOST;

console.log(port);
console.log(dbHost);
```

**Real-world scenario:**

Suppose your application has development, staging, and production environments.

Each environment should have its own database configuration, API endpoints, and credentials.

Instead of hardcoding these values, inject them through environment variables.

**Senior-level security points:**

- Never commit real `.env` secrets to Git.
- Add `.env` to `.gitignore`.
- Use a secrets manager in production, such as AWS Secrets Manager or Azure Key Vault.
- Validate required environment variables when the application starts.
- Remember that environment variables are strings.

Example validation:

```javascript
const required = ["PORT", "DB_HOST", "JWT_SECRET"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}
```

## **6. How does Node.js handle child processes?**

Node.js provides the built-in `child_process` module to execute separate processes.

It is useful when we need to execute external commands, run background scripts, or isolate resource-intensive tasks.

**Four important methods:**

| Method       | Purpose                                             | Best use case                 |
| ------------ | --------------------------------------------------- | ----------------------------- |
| `spawn()`    | Starts a process with streaming I/O                 | Large command output          |
| `exec()`     | Runs a command through a shell and buffers output   | Small command output          |
| `execFile()` | Executes a file directly without a shell by default | Running an executable         |
| `fork()`     | Starts a new Node.js process with IPC               | Node.js process communication |

**Example: spawn()**

```javascript
const { spawn } = require("child_process");

const child = spawn("node", ["worker.js"]);

child.stdout.on("data", (data) => {
  console.log(data.toString());
});

child.stderr.on("data", (data) => {
  console.error(data.toString());
});

child.on("close", (code) => {
  console.log("Process exited:", code);
});
```

**Example: exec()**

```javascript
const { exec } = require("child_process");

exec("node --version", (error, stdout, stderr) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log(stdout);
});
```

**Real-world scenario:**

Imagine a banking application that generates monthly customer statements.

Instead of performing all processing inside the HTTP request handler, you can delegate the work to a separate process or background job.

**Senior-level security point:**

Never directly concatenate untrusted user input into a shell command.

Dangerous:

```javascript
exec(`some-command ${userInput}`);
```

Prefer `execFile()` or `spawn()` with an executable and separate arguments, plus strict input validation.

## **7. Difference between Cluster and Worker Threads**

Both help Node.js utilize multiple CPU cores, but their architectures are different.

[10 Worker Threads vs Clusters in Node.js | by Thinking Loop | Medium](https://images.openai.com/static-rsc-4/x0oNj8tshvI-oS-kGgGm6GXxsGYR2hlxmUFN9FUs2sPL_mZH_FYaGsi6aj2prfGX3uK7awJqbN0gSgyKOaHfQ93L0JZjY257bXmdQnkGKerCpmke5HwY7_i-zqzjw75LEn0a_a2QHn-pAvY_LpoNzht1HKCsXRmUZS7zHPdFrzE?purpose=inline)

[medium.com](https://medium.com/%40ThinkingLoop/10-worker-threads-vs-clusters-in-node-js-192a0da9e74b?utm_source=chatgpt.com)

| Cluster                                        | Worker Threads                                          |
| ---------------------------------------------- | ------------------------------------------------------- |
| Creates multiple processes                     | Creates multiple threads                                |
| Separate V8 instances                          | Threads within one Node.js process                      |
| Separate process memory                        | Can share memory using SharedArrayBuffer                |
| Suitable for scaling HTTP servers across cores | Suitable for CPU-intensive JavaScript tasks             |
| Communication through IPC                      | Communication through message passing and shared memory |

**Cluster example:**

```javascript
const cluster = require("cluster");
const http = require("http");

if (cluster.isPrimary) {
  cluster.fork();
  cluster.fork();
} else {
  http.createServer((req, res) => {
    res.end(`Worker: ${process.pid}`);
  }).listen(3000);
}
```

**Worker Threads example:**

Main file:

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (result) => {
  console.log("Result:", result);
});

worker.on("error", console.error);
```

Worker file:

```javascript
const { parentPort } = require("worker_threads");

let result = 0;

for (let i = 0; i < 100000000; i++) {
  result += i;
}

parentPort.postMessage(result);
```

**Real-world scenario:**

In a banking application:

- Cluster: Run multiple application processes to handle incoming API requests.
- Worker Threads: Calculate complex risk scores or perform CPU-heavy report processing without blocking the main event loop.

**Senior-level interview answer:**

I would use clustering or process-based deployment for application-level scaling, and worker threads for CPU-intensive JavaScript computations. I would avoid creating a new worker for every request and instead use a controlled worker pool.

## **8. What is middleware in Node.js (Express)?**

Middleware is a function that executes during the request-response lifecycle.

It has access to:

- `req`: Incoming request.
- `res`: Outgoing response.
- `next`: Function to pass control to the next middleware.

**Middleware syntax:**

```javascript
function middleware(req, res, next) {
  console.log("Middleware executed");

  next();
}
```

**Example:**

```javascript
const express = require("express");

const app = express();

app.use(express.json());

function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}

function authenticate(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  next();
}

app.use(logger);

app.get("/accounts", authenticate, (req, res) => {
  res.json({
    message: "Account details"
  });
});

app.listen(3000);
```

**Middleware execution flow:**

Incoming HTTP request

Logger middleware

Authentication middleware

Authorization middleware

Controller / Route handler

HTTP response

**Real-world scenario:**

For a banking application, before a customer accesses account details:

1. Logger middleware records the request.
2. Authentication middleware verifies the user's identity.
3. Authorization middleware checks whether the user owns or can access the requested account.
4. Controller fetches the account details.

**Senior-level interview point:** Middleware order matters. Authentication does not automatically mean authorization. Always check resource-level permissions.

## **9. What is EventEmitter in Node.js?**

`EventEmitter` is a built-in Node.js class that allows objects to emit named events and register listeners for those events.

It follows an event-driven programming model.

**Example:**

```javascript
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("userLogin", (username) => {
  console.log(`${username} logged in`);
});

eventEmitter.emit("userLogin", "Sudhir");
```

Output:

```plaintext
Sudhir logged in
```

**Important methods:**

| Method                 | Purpose                        |
| ---------------------- | ------------------------------ |
| `on()`                 | Registers an event listener    |
| `once()`               | Executes listener only once    |
| `emit()`               | Emits an event                 |
| `off()`                | Removes a listener             |
| `removeAllListeners()` | Removes listeners for an event |

**Example: once()**

```javascript
eventEmitter.once("paymentSuccess", () => {
  console.log("Payment successful");
});

eventEmitter.emit("paymentSuccess");
eventEmitter.emit("paymentSuccess");
```

The listener executes only once.

**Real-world scenario:**

In a banking application, after a payment succeeds, different internal tasks may need to happen:

- Update transaction status.
- Send a notification.
- Record an audit event.

An EventEmitter can coordinate in-process event handling.

**Senior-level interview point:**

EventEmitter is an in-process event mechanism. It is not a durable message broker.

If the process crashes, emitted events are not automatically persisted or replayed. For reliable cross-service communication, consider Kafka, RabbitMQ, or another message broker.

Also, an unhandled `'error'` event emitted by an EventEmitter can terminate the process.

## **10. How can you secure a Node.js application?**

Security should be implemented at multiple layers rather than relying on a single package.

| Security area  | Recommended approach                             |
| -------------- | ------------------------------------------------ |
| HTTPS          | Use TLS for data in transit                      |
| XSS            | Context-aware output encoding and safe rendering |
| SQL Injection  | Parameterized queries                            |
| Authentication | Secure session or token management               |
| Authorization  | Verify resource-level permissions                |
| HTTP headers   | Helmet                                           |
| Secrets        | Environment variables or secrets manager         |
| Error handling | Avoid exposing internal stack traces             |
| Dependencies   | Regular security audits and updates              |
| Rate limiting  | Limit excessive requests                         |
| File uploads   | Validate file size, type and content             |

**Example: Helmet**

Install:

```bash
npm install helmet
```

Implementation:

```javascript
const express = require("express");
const helmet = require("helmet");

const app = express();

app.use(helmet());
```

**Example: SQL injection prevention**

Dangerous query:

```javascript
const query =
  `SELECT * FROM users WHERE email = '${email}'`;
```

An attacker could manipulate the SQL query using specially crafted input.

Safe query using parameters:

```javascript
const result = await db.query(
  "SELECT * FROM users WHERE email = $1",
  [email]
);
```

**Real-world scenario:**

Consider a banking application with customer login and account APIs.

I would implement:

1. HTTPS for secure communication.
2. Password hashing using a suitable password-hashing algorithm.
3. Secure authentication and session/token handling.
4. Authorization checks for every protected account resource.
5. Input validation and parameterized database queries.
6. Rate limiting on login and sensitive endpoints.
7. Centralized logging and security monitoring.

**Senior-level interview point:** XSS and SQL injection are different vulnerabilities. SQL injection is prevented primarily through parameterized database operations; XSS requires safe output handling and appropriate browser security controls. Input validation alone does not solve either problem.

## **11. Difference between **`require.cache`** and module caching**

Node.js caches CommonJS modules after their first successful load.

When the same module is required again, Node.js generally returns the cached module instead of executing the module code again.

`require.cache` is the object that exposes this module cache.

**Example:**

`user.js`

```javascript
console.log("User module loaded");

module.exports = {
  name: "Sudhir"
};
```

`app.js`

```javascript
const user1 = require("./user");
const user2 = require("./user");

console.log(user1 === user2);
```

Output:

```plaintext
User module loaded
true
```

Why?

1. First `require()` loads and executes `user.js`.
2. Node.js stores the module in `require.cache`.
3. Second `require()` retrieves the cached module.
4. Both variables reference the same exported object.

**Inspect the cache:**

```javascript
console.log(require.cache);
```

**Clear a module from cache:**

```javascript
const path = require("path");

const modulePath = require.resolve("./user");

delete require.cache[modulePath];

const user = require("./user");
```

Now the module will be loaded again when required.

**Real-world scenario:**

Suppose you update a configuration module during development and want to reload it without restarting the process.

You can clear its cache and require it again.

**Senior-level interview points:**

- Module caching improves performance by avoiding repeated module execution.
- Caching can cause shared mutable state between modules.
- Clearing a cache entry does not automatically clear the caches of all modules that depend on it.
- CommonJS caching and ES module caching have different mechanisms.

## **12. Difference between **`process.nextTick()`** and **`Promise.resolve().then()`

Both schedule callbacks to execute after the current synchronous JavaScript operation, but they use different scheduling queues.

| `process.nextTick()`                                              | `Promise.resolve().then()`                                        |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| Uses Node.js next-tick queue                                      | Uses V8 Promise microtask queue                                   |
| Usually processed before Promise microtasks in CommonJS execution | Processed after the next-tick queue in typical CommonJS execution |
| Node.js-specific                                                  | Standard JavaScript Promise behavior                              |
| Recursive scheduling can starve I/O                               | Recursive Promise scheduling can also delay I/O                   |

**Example:**

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Typical CommonJS output:

```plaintext
Start
End
Next Tick
Promise
```

**Execution explanation:**

1. `Start` executes.
2. The next-tick callback is scheduled.
3. The Promise callback is scheduled.
4. `End` executes.
5. Node.js processes the next-tick queue.
6. Node.js processes Promise microtasks.

**Important senior-level detail:**

`process.nextTick()` is not technically a V8 microtask. It uses a separate Node.js queue.

Also, the ordering can differ in ES modules, particularly during initial module evaluation, because ES module evaluation itself runs through Promise-related microtask machinery.

**Real-world scenario:**

Use Promise microtasks for normal Promise-based asynchronous workflows.

Use `process.nextTick()` when you specifically need Node.js next-tick scheduling, such as ensuring an API callback is invoked after the current operation.

Avoid recursively scheduling either mechanism without yielding, because both can prevent normal I/O progress.

