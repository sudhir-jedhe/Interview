# **Node.js Interview Questions – 15 Questions with Practical Answers**

These are good foundation questions for a Node.js interview. For a senior developer round, don't stop at definitions: explain **how Node.js works internally, when you would use a feature, and what production problem it solves**.

I'll use a banking application as a recurring example where useful.

## **1. What is Node.js and why is it popular?**

**Interview answer:**

Node.js is an open-source, cross-platform JavaScript runtime built on Google's V8 JavaScript engine. It allows developers to execute JavaScript outside the browser, particularly on the server side.

Node.js is popular because it provides:

- **Non-blocking I/O:** Handles operations such as database queries and file access asynchronously.
- **Event-driven architecture:** Uses the event loop to coordinate asynchronous work.
- **High concurrency:** Can manage many I/O-bound requests without creating one thread per request.
- **NPM ecosystem:** Provides a large collection of reusable packages.
- **Full-stack JavaScript:** Teams can use JavaScript or TypeScript across frontend and backend.

**Real-world scenario:**

Suppose a banking application receives thousands of requests for account balances, transaction history and payment status.

Node.js can handle many concurrent requests while waiting for database and external API responses, without blocking the JavaScript thread for each I/O operation.

**Important senior-level point:** Node.js is particularly suitable for I/O-intensive applications. CPU-intensive operations, such as large-scale image processing or complex calculations, need separate handling through worker threads, processes or external job workers.

## **2. Difference between Node.js and traditional server-side frameworks**

The statement that traditional frameworks are always thread-based and blocking is an oversimplification. Java, PHP and other server technologies have different concurrency models and can also support asynchronous I/O.

| Feature            | Node.js                                | Traditional thread-per-request model    |
| ------------------ | -------------------------------------- | --------------------------------------- |
| Concurrency        | Event-driven                           | Often thread-based                      |
| I/O handling       | Commonly non-blocking                  | May be blocking                         |
| Request handling   | Event loop coordinates callbacks       | Request may occupy a thread             |
| Memory             | Often lower per concurrent I/O request | Threads have additional memory overhead |
| CPU-intensive work | Can block the event loop               | Can be distributed across threads       |
| Best suited for    | I/O-intensive workloads                | Depends on framework and workload       |

**Example:**

Imagine 1,000 users requesting transaction history.

- In a thread-per-request model, many requests may occupy separate threads while waiting for the database.
- In Node.js, the event loop can continue processing other requests while database operations are pending.

**Senior-level interview point:** The key difference is not simply JavaScript versus Java or single-threaded versus multithreaded. It is the concurrency and I/O execution model.

## **3. What is the Event Loop?**

The Event Loop is the mechanism that coordinates JavaScript execution and asynchronous callbacks in Node.js.

JavaScript normally executes on one main thread. When an asynchronous operation is initiated, Node.js can delegate the work to the operating system or libuv's thread pool, depending on the operation.

When the operation completes, its callback becomes eligible to execute.

[Node.js Event Loop Deep Dive: Why Your Async Code Isn’t Actually Parallel | by Bhagya Rana | Medium](https://images.openai.com/static-rsc-4/ESiAU47RdoQfKLTCJvqxfZ9en_3UUKNTJ32bx0wlJBbepGKriZX-CLXtBwheBtx-tFPc8ZEOmFZTfphrlaHWM25L8SftgCTJ3Qy9ss6iS-6vu9aYaCM1R9ISpMKBjHUB6I8QkfR-ufqqU8ZsYOhiKGRSNsKHiMsX6YS_g7JJ9kc?purpose=inline)

[medium.com](https://medium.com/%40bhagyarana80/node-js-event-loop-deep-dive-why-your-async-code-isnt-actually-parallel-f9ee9851e585?utm_source=chatgpt.com)

**Example:**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer completed");
}, 1000);

console.log("End");
```

Output:

```plaintext
Start
End
Timer completed
```

**Execution explanation:**

1. `Start` executes.
2. `setTimeout()` registers a timer.
3. JavaScript continues executing.
4. `End` executes.
5. Once the timer is eligible and the event loop reaches the appropriate stage, its callback executes.

**Senior-level point:** Node.js is not completely single-threaded. JavaScript typically runs on the main thread, while libuv, the operating system and worker threads support asynchronous and parallel operations.

## **4. Explain non-blocking I/O vs blocking I/O**

**Blocking I/O:** Execution waits until the operation completes.

**Non-blocking I/O:** The application can continue executing other work while an I/O operation is pending.

**Blocking example:**

```javascript
const fs = require("fs");

console.log("Start");

const data = fs.readFileSync("file.txt", "utf8");

console.log(data);
console.log("End");
```

The application waits for the file to be read before executing the next statement.

**Non-blocking example:**

```javascript
const fs = require("fs");

console.log("Start");

fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(data);
});

console.log("End");
```

Possible output:

```plaintext
Start
End
[file contents]
```

**Real-world scenario:** If an API reads a customer document from storage, non-blocking I/O allows Node.js to continue processing other requests while that file operation is pending.

**Senior-level point:** Avoid synchronous file operations in request-handling paths because they can block the event loop and increase latency for unrelated users.

## **5. Difference between CommonJS and ES Modules**

| Feature                | CommonJS                  | ES Modules                                              |
| ---------------------- | ------------------------- | ------------------------------------------------------- |
| Import                 | `require()`               | `import`                                                |
| Export                 | `module.exports`          | `export`                                                |
| Loading                | Traditionally synchronous | Supports static module linking and asynchronous loading |
| Scope                  | Module-scoped             | Module-scoped                                           |
| Static analysis        | More dynamic              | Easier static analysis                                  |
| Typical file extension | `.cjs`                    | `.mjs`                                                  |

**CommonJS example:**

```javascript
// math.js
function add(a, b) {
  return a + b;
}

module.exports = { add };
```

```javascript
// app.js
const { add } = require("./math");

console.log(add(10, 20));
```

**ES Module example:**

```javascript
// math.js
export function add(a, b) {
  return a + b;
}
```

```javascript
// app.js
import { add } from "./math.js";

console.log(add(10, 20));
```

**Senior-level point:** Node.js supports both module systems. The project configuration, file extensions and package settings determine how modules are interpreted. Avoid mixing them carelessly because interoperability has specific rules.

## **6. What are Callbacks, Promises and async/await?**

All three are ways to handle asynchronous operations in JavaScript.

### **A. Callback**

A callback is a function passed as an argument to another function and executed later.

```javascript
function getUser(callback) {
  setTimeout(() => {
    callback(null, { id: 1, name: "Sudhir" });
  }, 1000);
}

getUser((err, user) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(user);
});
```

### **B. Promise**

A Promise represents the eventual success or failure of an asynchronous operation.

It has three states:

- Pending
- Fulfilled
- Rejected

```javascript
function getUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Customer" });
    }, 1000);
  });
}

getUser()
  .then(user => console.log(user))
  .catch(error => console.error(error));
```

### **C. async/await**

`async/await` provides a cleaner way to work with Promises.

```javascript
async function fetchUser() {
  try {
    const user = await getUser();
    console.log(user);
  } catch (error) {
    console.error(error);
  }
}

fetchUser();
```

| Feature        | Callback                         | Promise      | async/await               |
| -------------- | -------------------------------- | ------------ | ------------------------- |
| Error handling | Callback convention              | `.catch()`   | `try/catch`               |
| Readability    | Can become difficult when nested | Chaining     | Usually easier to read    |
| Composition    | Manual                           | Promise APIs | Promise APIs with `await` |
| Return value   | Depends on callback              | Promise      | Always returns a Promise  |

**Senior-level interview point:** `async/await` does not make asynchronous code synchronous. It is syntax built on top of Promises. Also, use `Promise.all()` when independent operations can execute concurrently rather than awaiting them one by one.

```javascript
const [profile, transactions] = await Promise.all([
  getProfile(),
  getTransactions()
]);
```

## **7. How do you handle errors in asynchronous code?**

Error handling depends on the asynchronous programming style.

**A. Callback error handling**

```javascript
const fs = require("fs");

fs.readFile("data.txt", "utf8", (err, data) => {
  if (err) {
    console.error("File error:", err);
    return;
  }

  console.log(data);
});
```

**B. Promise error handling**

```javascript
getUser()
  .then(user => {
    console.log(user);
  })
  .catch(error => {
    console.error("Error:", error);
  });
```

**C. async/await error handling**

```javascript
async function getUserDetails() {
  try {
    const user = await getUser();
    return user;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    throw error;
  }
}
```

**D. Express centralized error handling**

```javascript
app.get("/users/:id", async (req, res, next) => {
  try {
    const user = await userService.getUser(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({
    message: "Internal server error"
  });
});
```

**Important distinction:**

- `uncaughtException` handles exceptions that were not caught.
- `unhandledRejection` helps identify rejected Promises without proper rejection handling.
- Neither should be treated as a normal recovery mechanism.

In production, log the failure, perform controlled cleanup and terminate the process when its state may be inconsistent. Use a process manager or container orchestrator to restart it.

**Senior-level scenario:** A payment API calls a third-party payment gateway. If the gateway times out, handle the timeout, log a correlation ID, return an appropriate error and avoid blindly retrying a payment that may already have succeeded. Use idempotency to protect against duplicate transactions.

## **8. How do you create a basic HTTP server in Node.js?**

Node.js provides the built-in `http` module.

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify({
    message: "Hello Node.js"
  }));
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

**Explanation:**

1. Import the `http` module.
2. Create a server using `http.createServer()`.
3. Receive the request and response objects.
4. Set the response status and headers.
5. Send the response using `res.end()`.
6. Start listening on port 3000.

**Real-world example:** A banking application could expose endpoints such as:

```plaintext
GET    /api/accounts
GET    /api/accounts/:id
POST   /api/payments
GET    /api/transactions
```

For a larger application, I would generally use Express or another HTTP framework to organize routes, middleware, controllers and services.

## **9. What are Streams and Buffers?**

### **Buffer**

A Buffer is a Node.js object used to represent binary data.

For example:

```javascript
const buffer = Buffer.from("Hello Node.js");

console.log(buffer);
console.log(buffer.toString());
```

Buffers are useful when working with:

- Images
- Videos
- Files
- Network packets
- Binary data

### **Stream**

A Stream processes data in smaller chunks instead of loading the entire data into memory.

Node.js provides four major stream types:

| Stream    | Purpose                         |
| --------- | ------------------------------- |
| Readable  | Reads data                      |
| Writable  | Writes data                     |
| Duplex    | Reads and writes data           |
| Transform | Reads, modifies and writes data |

**Example: Reading a large file**

```javascript
const fs = require("fs");

const readStream = fs.createReadStream("large-file.txt");

readStream.on("data", chunk => {
  console.log("Received chunk:", chunk.length);
});

readStream.on("end", () => {
  console.log("File reading completed");
});

readStream.on("error", error => {
  console.error(error);
});
```

**Example: Copying a file**

```javascript
const fs = require("fs");

const source = fs.createReadStream("input.txt");
const destination = fs.createWriteStream("output.txt");

source.pipe(destination);
```

`pipe()` handles backpressure automatically in this simple pipeline.

**Real-world scenario:** Suppose a user downloads a 2 GB statement file. Reading the entire file into memory could consume significant RAM. A stream allows the application to process and send the file chunk by chunk.

**Senior-level interview point:** Understand backpressure. When the writable stream cannot accept more data immediately, the readable stream must slow down. Ignoring backpressure can cause memory growth and potentially an out-of-memory crash.

## **10. What is the Cluster module?**

The Node.js Cluster module allows an application to create multiple Node.js worker processes that can handle incoming requests.

A single Node.js process typically executes JavaScript on one main thread. Cluster allows multiple processes to take advantage of multiple CPU cores.

[You don't know Node.js | Vladislav Guleaev](https://images.openai.com/static-rsc-4/iilrcArmHevsfvS7MUQs06TxUjSyYJ1PCr-bmrYHu6Lo-ITNzYgYouBdO1N4QHchIsd19eQ1LzV88Tb7IVZq4HI0WZyxa1LREcpaAksLFmjLJb0eNU_a5dSxZAnTU9Kdn1xd1cH_InUyZaL3To0QlHJyjqw4KrcGZmvzAEHUOWI?purpose=inline)

[vguleaev.dev](https://www.vguleaev.dev/blog/you-dont-know-nodejs/?utm_source=chatgpt.com)

**Example:**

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
    console.log(`Worker ${worker.process.pid} exited`);
  });

} else {
  http.createServer((req, res) => {
    res.end(`Handled by worker ${process.pid}`);
  }).listen(3000);
}
```

**How it works:**

1. The primary process starts.
2. It creates multiple worker processes.
3. Each worker runs its own Node.js instance and event loop.
4. Incoming connections are distributed among workers.
5. Workers can handle requests independently.

**Cluster vs worker_threads**

| Cluster                                 | Worker Threads                            |
| --------------------------------------- | ----------------------------------------- |
| Separate processes                      | Threads within one process                |
| Separate memory spaces                  | Can share memory using SharedArrayBuffer  |
| Useful for multi-process server scaling | Useful for CPU-intensive JavaScript tasks |
| Higher process overhead                 | Generally lower overhead                  |

**Senior-level point:** Cluster is not automatically the best scaling solution. You can also run multiple Node.js containers behind a load balancer. Choose based on deployment architecture, resource limits and operational requirements.

## **11. How do you prevent SQL Injection and XSS?**

These are two different security vulnerabilities and require different protections.

### **A. SQL Injection**

SQL Injection occurs when an attacker manipulates a SQL query through untrusted input.

**Vulnerable code:**

```javascript
const query =
  `SELECT * FROM users WHERE email = '${req.body.email}'`;
```

An attacker may supply SQL syntax that changes the intended query.

**Solution: Parameterized queries**

```javascript
const result = await db.query(
  "SELECT * FROM users WHERE email = $1",
  [req.body.email]
);
```

The database treats the supplied value as data rather than executable SQL.

Other protections:

- Use parameterized queries.
- Use safe ORM query APIs.
- Validate input types and lengths.
- Apply least-privilege database permissions.
- Avoid dynamically constructing SQL from untrusted input.

### **B. Cross-Site Scripting (XSS)**

XSS occurs when an attacker injects malicious content into a web page that executes in another user's browser.

**Example of dangerous frontend code:**

```javascript
element.innerHTML = userInput;
```

If `userInput` contains malicious HTML or JavaScript, it may execute in the browser.

**Protection:**

- Escape untrusted output according to its HTML, attribute, URL or JavaScript context.
- Avoid unsafe DOM APIs such as `innerHTML` for untrusted content.
- Use framework protections, such as React's default text escaping.
- Sanitize HTML if the application intentionally allows user-provided HTML.
- Configure Content Security Policy (CSP).
- Use secure cookies with `HttpOnly`, `Secure` and appropriate `SameSite` settings.

**Important:** Helmet helps configure HTTP security headers in Express, but it does not automatically prevent SQL Injection or sanitize all user input.

| SQL Injection                    | XSS                                  |
| -------------------------------- | ------------------------------------ |
| Targets database queries         | Targets users' browsers              |
| Exploits unsafe SQL construction | Exploits unsafe rendering            |
| Parameterized queries            | Contextual escaping and sanitization |
| Database security                | Browser and application security     |

**Senior-level scenario:** In a banking application, never build SQL queries by concatenating account numbers supplied by users. Also, never render customer comments as raw HTML without sanitization.

## **12. Difference between process.nextTick() and setImmediate()**

Both schedule callbacks, but they execute at different points in Node.js execution.

### **process.nextTick()**

Schedules a callback in Node.js's next-tick queue. It runs before the event loop continues to the next phase.

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("nextTick");
});

console.log("End");
```

Output:

```plaintext
Start
End
nextTick
```

### **setImmediate()**

Schedules a callback in the event loop's check phase, which runs after the poll phase.

```javascript
console.log("Start");

setImmediate(() => {
  console.log("setImmediate");
});

console.log("End");
```

Output:

```plaintext
Start
End
setImmediate
```

### **Comparison**

| Feature         | process.nextTick()                  | setImmediate()                             |
| --------------- | ----------------------------------- | ------------------------------------------ |
| Execution       | Before the event loop continues     | Check phase                                |
| Queue           | Next-tick queue                     | Check queue                                |
| Typical use     | Small deferred operations           | Deferring work to a later event-loop stage |
| Starvation risk | Recursive scheduling can starve I/O | Generally allows other phases to progress  |

**Important senior-level point:** Do not assume a universal ordering between `setTimeout(fn, 0)` and `setImmediate()` when scheduled from top-level code. The ordering can vary. Inside an I/O callback, `setImmediate()` generally runs before a zero-delay timer.

Also, recursively scheduling `process.nextTick()` can prevent the event loop from processing I/O.

## **13. How do you optimize Node.js performance?**

I would approach performance optimization systematically rather than immediately adding caching or clustering.

### **1. Avoid blocking the event loop**

Avoid synchronous operations and expensive CPU calculations in request handlers.

```javascript
// Avoid in request-handling code
const data = fs.readFileSync("large-file.txt");
```

Use asynchronous APIs or move CPU-intensive work to worker threads.

### **2. Optimize database queries**

- Create appropriate indexes.
- Avoid unnecessary database calls.
- Use pagination.
- Fetch only required fields.
- Analyze slow queries.

### **3. Implement caching**

Use Redis for frequently requested data.

```javascript
const cachedUser = await redis.get(`user:${userId}`);

if (cachedUser) {
  return JSON.parse(cachedUser);
}

const user = await userRepository.findById(userId);

await redis.set(
  `user:${userId}`,
  JSON.stringify(user),
  { EX: 300 }
);

return user;
```

For sensitive data, ensure cache keys include the appropriate tenant or user scope and that authorization is still enforced.

### **4. Use streams**

Use streams for large files and large data transfers to avoid loading everything into memory.

### **5. Scale appropriately**

- Use multiple processes or containers for CPU-core utilization.
- Use worker threads for CPU-intensive JavaScript.
- Use a load balancer to distribute requests.

### **6. Monitor performance**

Monitor:

- API response time, especially p95 and p99.
- CPU and memory usage.
- Event-loop delay.
- Database connection pool usage.
- Error rate.
- Garbage collection activity.

**Senior-level scenario:**

Suppose a transaction API becomes slow during peak hours.

My investigation would be:

1. Check p95 and p99 response times.
2. Identify whether time is spent in Node.js, the database or an external service.
3. Check event-loop delay and CPU utilization.
4. Analyze database queries and indexes.
5. Check connection pool saturation.
6. Apply the appropriate fix and verify it using load testing.

**Interview tip:** Performance optimization should be driven by measurements and profiling, not assumptions.

## **14. Difference between child_process.spawn() and child_process.exec()**

Node.js provides the `child_process` module to execute external commands and create child processes.

### **A. spawn()**

`spawn()` starts a process and exposes its standard input, output and error as streams.

```javascript
const { spawn } = require("node:child_process");

const child = spawn("ls", ["-lh"]);

child.stdout.on("data", data => {
  console.log(`Output: ${data}`);
});

child.stderr.on("data", data => {
  console.error(`Error: ${data}`);
});

child.on("close", code => {
  console.log(`Process exited with code ${code}`);
});
```

Use it when:

- Output is large.
- You need streaming output.
- The process runs for a long time.
- You want to handle output incrementally.

### **B. exec()**

`exec()` executes a command through a shell and buffers its output before invoking the callback.

```javascript
const { exec } = require("node:child_process");

exec("ls -lh", (error, stdout, stderr) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log(stdout);
});
```

Use it when:

- Output is small.
- You need a convenient callback-based interface.
- You intentionally need shell command features.

### **Comparison**

| Feature  | spawn()                                     | exec()                                                  |
| -------- | ------------------------------------------- | ------------------------------------------------------- |
| Output   | Streams                                     | Buffered                                                |
| Memory   | Suitable for large output                   | Limited by buffer size                                  |
| Shell    | No shell by default                         | Shell by default                                        |
| Use case | Large or continuous output                  | Small command output                                    |
| Security | Safer argument handling when used correctly | Shell injection risk if untrusted input is interpolated |

**Senior-level security point:** Never concatenate user input into shell commands.

Prefer:

```javascript
spawn("some-command", [validatedArgument]);
```

Also consider `execFile()` when you need to execute a program directly without shell interpretation.

## **15. How do you handle environment variables in Node.js?**

Environment variables allow an application to read configuration values without hardcoding them into source code.

Node.js provides the `process.env` object.

**Example:**

```javascript
const port = process.env.PORT || 3000;

const environment = process.env.NODE_ENV || "development";

console.log(`Environment: ${environment}`);
console.log(`Port: ${port}`);
```

### **Using dotenv**

Install:

```bash
npm install dotenv
```

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=admin
DB_PASSWORD=secret
```

Load it at application startup:

```javascript
require("dotenv").config();

const port = process.env.PORT || 3000;

const dbHost = process.env.DB_HOST;

console.log(port);
```

### **Important security practices**

1. Never commit `.env` files containing secrets to Git.
2. Add `.env` to `.gitignore`.
3. Use a secrets manager in production, such as AWS Secrets Manager or Azure Key Vault.
4. Validate required environment variables during application startup.
5. Never expose backend secrets through frontend environment variables.

**Example: Environment validation**

```javascript
const requiredVariables = [
  "DB_HOST",
  "DB_USER",
  "DB_PASSWORD"
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing environment variable: ${variable}`
    );
  }
}
```

**Senior-level interview point:** Environment variables should be treated as configuration, not as a complete secrets-management solution. Production secrets should be managed through an appropriate secrets-management service.

## **Important senior-level follow-up questions**

These are the questions I would prepare after mastering the 15 fundamentals.

| No. | Follow-up question                                      | What interviewer expects                           |
| --- | ------------------------------------------------------- | -------------------------------------------------- |
| 1   | Is Node.js single-threaded or multithreaded?            | Main thread, libuv, worker threads                 |
| 2   | What happens internally when an API receives a request? | HTTP server, event loop, callbacks                 |
| 3   | Can Node.js handle CPU-intensive operations?            | Worker threads and process isolation               |
| 4   | What happens if the event loop gets blocked?            | Increased latency and request delays               |
| 5   | What is libuv?                                          | Event loop and thread-pool implementation          |
| 6   | What is backpressure in Node.js?                        | Stream buffering and `drain`                       |
| 7   | How do you identify a memory leak?                      | Heap snapshots and retaining paths                 |
| 8   | How do you gracefully shut down a Node.js server?       | SIGTERM, draining requests and closing connections |
| 9   | How do you prevent duplicate payment requests?          | Idempotency and transaction handling               |
| 10  | How do you scale a Node.js application?                 | Cluster, containers and load balancing             |

## **Test your interview knowledge**

Try answering these five questions without looking at the explanations.

**Node.js knowledge check**

0/5 answered

**1. Which operation can directly block the Node.js event loop?**

fs.readFile()

fs.readFileSync()

setImmediate()

Promise.resolve()

**2. Which stream type is used to modify data while reading and writing?**

Readable

Writable

Duplex

Transform

**3. Which API is most suitable for CPU-intensive JavaScript work?**

process.nextTick()

setTimeout()

worker_threads

Promise.all()

**4. What does write() returning false mean?**

The data was rejected

The stream is closed

The internal buffer is full or reached its threshold; wait for drain

The process crashed

**5. Which approach is safest for SQL query parameters?**

String concatenation

Parameterized queries

Base64 encoding

HTML escaping

Submit answers

**My recommendation:** For a senior Node.js interview, prioritize the Event Loop, libuv, asynchronous error handling, worker threads, streams/backpressure, memory leaks, graceful shutdown and production performance. These topics help demonstrate that you understand not just Node.js syntax, but how to operate a Node.js application reliably in production.

