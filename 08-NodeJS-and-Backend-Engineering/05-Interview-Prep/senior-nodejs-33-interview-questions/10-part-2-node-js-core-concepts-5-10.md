# **Part 2: Node.js Core Concepts (5–10)**

## **5. What is REPL in Node.js?**

<details><summary>Show Answer</summary>


REPL stands for:

- **R** – Read
- **E** – Evaluate
- **P** – Print
- **L** – Loop

It is an interactive environment provided by Node.js where we can execute JavaScript code directly without creating a file.


</details>

### **How to start REPL**

Open the terminal and execute:

```bash
node
```

You will see a prompt similar to:

```plaintext
Welcome to Node.js
>
```

Now execute JavaScript directly.

### **Example 1: Basic calculation**

```javascript
> 10 + 20
30

> 100 / 5
20
```

### **Example 2: Variables and functions**

```javascript
> const name = "John"
undefined

> console.log(name)
John
undefined

> function add(a, b) {
... return a + b
... }
undefined

> add(10, 20)
30
```

### **Example 3: Working with Node.js modules**

```javascript
> const os = require("node:os")

> os.platform()
'darwin'

> os.arch()
'arm64'
```

### **Useful REPL commands**

| Command          | Purpose                       |
| ---------------- | ----------------------------- |
| `.help`          | Display available commands    |
| `.exit`          | Exit REPL                     |
| `.clear`         | Clear the current context     |
| `.save filename` | Save the current REPL session |
| `.load filename` | Load a JavaScript file        |

### **Real-world use cases**

- Testing JavaScript expressions.
- Debugging small logic problems.
- Checking Node.js APIs.
- Testing npm packages.
- Exploring objects and functions.

**Interview answer:** REPL is an interactive JavaScript environment provided by Node.js. It allows developers to execute code, inspect results and test Node.js functionality immediately without creating a separate application file.

## **6. How many types of API functions are there in Node.js?**

<details><summary>Show Answer</summary>


Traditionally, Node.js APIs are classified into two main categories based on how they execute:

1. Synchronous APIs
2. Asynchronous APIs


</details>

### **1. Synchronous API**

A synchronous API blocks the JavaScript thread until the operation completes.

Example:

```javascript
const fs = require("node:fs");

console.log("Start");

const data = fs.readFileSync(
  "users.txt",
  "utf8"
);

console.log(data);

console.log("End");
```

Output:

```plaintext
Start
File content
End
```

The next statement cannot execute until `readFileSync()` finishes.

### **2. Asynchronous API**

An asynchronous API allows JavaScript to continue executing while the operation is in progress.

Example using callback:

```javascript
const fs = require("node:fs");

console.log("Start");

fs.readFile(
  "users.txt",
  "utf8",
  (error, data) => {
    if (error) {
      console.error(error);
      return;
    }

    console.log(data);
  }
);

console.log("End");
```

Typical output:

```plaintext
Start
End
File content
```

### **Asynchronous APIs can use different programming styles**

**Callback-based:**

```javascript
fs.readFile("users.txt", "utf8", (err, data) => {
  if (err) return console.error(err);

  console.log(data);
});
```

**Promise-based:**

```javascript
const fsPromises = require("node:fs/promises");

fsPromises.readFile("users.txt", "utf8")
  .then(console.log)
  .catch(console.error);
```

**Async/await:**

```javascript
async function readData() {
  try {
    const data = await fsPromises.readFile(
      "users.txt",
      "utf8"
    );

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

readData();
```

### **Comparison**

| Synchronous                                      | Asynchronous                            |
| ------------------------------------------------ | --------------------------------------- |
| Blocks the calling JavaScript thread             | Allows other JavaScript work to proceed |
| Simpler execution flow                           | Requires asynchronous result handling   |
| Useful for certain startup or command-line tasks | Preferred for most server-side I/O      |
| Can block API request processing                 | Supports efficient I/O concurrency      |

**Important senior-level clarification:** Node.js APIs are not limited to only these two categories in every technical classification. APIs can also be categorized by callback, Promise, stream and event-based interfaces. But the traditional interview answer to this question is synchronous and asynchronous.

## **7. How do you create a simple server in Node.js that returns Hello World?**

<details><summary>Show Answer</summary>


Node.js provides a built-in `http` module that allows us to create an HTTP server without installing Express or another framework.


</details>

### **Example using the built-in HTTP module**

Create `server.js`:

```javascript
const http = require("node:http");

const server = http.createServer(
  (req, res) => {
    res.statusCode = 200;

    res.setHeader(
      "Content-Type",
      "text/plain"
    );

    res.end("Hello World");
  }
);

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

### **Run the application**

```bash
node server.js
```

Output:

```plaintext
Server running on port 3000
```

Open:

`http://localhost:3000`

Response:

```plaintext
Hello World
```

### **Explanation**

| Method                | Purpose                               |
| --------------------- | ------------------------------------- |
| `http.createServer()` | Creates an HTTP server                |
| `req`                 | Contains incoming request information |
| `res`                 | Used to send the response             |
| `res.statusCode`      | Sets the HTTP status                  |
| `res.setHeader()`     | Sets response headers                 |
| `res.end()`           | Completes the response                |
| `server.listen()`     | Starts listening on a port            |

### **Example: Handle multiple routes without Express**

```javascript
const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "text/plain"
    });

    return res.end("Hello World");
  }

  if (req.url === "/users" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    return res.end(
      JSON.stringify([
        { id: 1, name: "John" },
        { id: 2, name: "David" }
      ])
    );
  }

  res.writeHead(404, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify({
    message: "Route not found"
  }));
});

server.listen(3000);
```

### **Real-world interview follow-up**

**What is the difference between Node.js HTTP server and Express?**

- Node.js HTTP is a built-in low-level API.
- Express is a web framework built on top of Node.js HTTP functionality.
- Express provides routing, middleware, request parsing and other conveniences.
- Native HTTP provides more control but requires more manual implementation.

## **8. Why is Node.js single-threaded?**

<details><summary>Show Answer</summary>


Node.js is commonly described as single-threaded because JavaScript application code normally executes on one main thread through the event loop.

However, Node.js itself is not entirely single-threaded.

It uses:

- V8 JavaScript engine
- Libuv event loop
- Libuv thread pool for certain operations
- Operating-system asynchronous I/O mechanisms
- Worker threads when explicitly created


</details>

### **How does it work?**

## **Node.js threading model**

**Main JavaScript thread**

Executes application JavaScript and event-loop callbacks

**Operating system**

Network I/O and other asynchronous operations

**Libuv thread pool**

Certain filesystem, DNS and crypto operations

**Callbacks return to JavaScript execution**

When their operations complete and the event loop can execute them

### **Example**

```javascript
const fs = require("node:fs");

console.log("Start");

fs.readFile("users.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(data);
});

console.log("End");
```

While the filesystem operation is in progress, the main JavaScript thread can continue executing other work.

### **Why did Node.js choose this model?**

Its event-driven, non-blocking architecture is effective for I/O-heavy workloads.

It avoids requiring one JavaScript application thread per incoming request.

### **What happens with CPU-intensive operations?**

Consider:

```javascript
app.get("/calculate", (req, res) => {
  let result = 0;

  for (let i = 0; i < 10_000_000_000; i++) {
    result += i;
  }

  res.json({ result });
});
```

This blocks the main JavaScript thread while the loop executes.

Other requests handled by that process can become slow.

### **How do we solve this?**

Use worker threads:

```javascript
const {
  Worker
} = require("node:worker_threads");

function runCalculation() {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./calculation.js");

    worker.once("message", resolve);
    worker.once("error", reject);

    worker.once("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker exited: ${code}`));
      }
    });
  });
}
```

For a real production system, use a bounded worker pool instead of creating a new worker for every request.

**Senior-level interview answer:** Node.js executes normal JavaScript callbacks on a main thread, but asynchronous operations can be handled by the operating system or Libuv's thread pool. This enables efficient I/O concurrency. For CPU-intensive work, I use worker threads or separate processes to avoid blocking the event loop.

## **9. What is **`fork()`** in Node.js?**

<details><summary>Show Answer</summary>


`fork()` is a method provided by the Node.js `child_process` module.

It creates a new Node.js process and establishes an IPC (Inter-Process Communication) channel between the parent and child processes.

The parent and child can exchange messages using `send()` and the `message` event.


</details>

### **Example**

Create two files.

**parent.js**

```javascript
const { fork } = require("node:child_process");

const child = fork("./child.js");

child.send({
  type: "ADD",
  a: 10,
  b: 20
});

child.on("message", (result) => {
  console.log("Result from child:", result);
});

child.on("error", (error) => {
  console.error(error);
});

child.on("exit", (code) => {
  console.log("Child exited:", code);
});
```

**child.js**

```javascript
process.on("message", (message) => {
  if (message.type === "ADD") {
    const result = message.a + message.b;

    process.send({
      result
    });
  }
});
```

### **Output**

```plaintext
Result from child: { result: 30 }
```

### **How does fork work?**

**Parent process**

parent.js

**Child process**

child.js

IPC channel

Messages sent in both directions

### **When would you use fork?**

- Running independent background tasks.
- Running CPU-heavy calculations in another process.
- Isolating tasks that should not share application memory.
- Creating separate Node.js application processes.

### **Difference between **`fork()`** and **`spawn()`

| `fork()`                                     | `spawn()`                                         |
| -------------------------------------------- | ------------------------------------------------- |
| Specifically creates a Node.js child process | Starts a specified executable                     |
| Provides an IPC communication channel        | No IPC channel by default                         |
| Supports `send()` and `message`              | Commonly communicates through stdin/stdout/stderr |
| Useful for Node.js subprocesses              | Useful for general operating-system commands      |

**Important:** `fork()` is not the same as JavaScript's `Function.prototype.bind()` or the Unix `fork()` system call. It is Node.js's method for launching another Node.js process.

## **10. What are the advantages of using Promises instead of callbacks?**

<details><summary>Show Answer</summary>


Promises provide a cleaner way to handle asynchronous operations than deeply nested callbacks.


</details>

### **Problem with callbacks: Callback hell**

```javascript
getUser(userId, (err, user) => {
  if (err) return console.error(err);

  getOrders(user.id, (err, orders) => {
    if (err) return console.error(err);

    getPayments(orders[0].id, (err, payments) => {
      if (err) return console.error(err);

      console.log(payments);
    });
  });
});
```

This creates nested code that becomes difficult to maintain.

### **Promise-based approach**

```javascript
getUser(userId)
  .then((user) => getOrders(user.id))
  .then((orders) => getPayments(orders[0].id))
  .then((payments) => {
    console.log(payments);
  })
  .catch((error) => {
    console.error(error);
  });
```

### **Async/await approach**

```javascript
async function getPaymentDetails(userId) {
  try {
    const user = await getUser(userId);

    const orders = await getOrders(user.id);

    const payments = await getPayments(
      orders[0].id
    );

    console.log(payments);
  } catch (error) {
    console.error(error);
  }
}
```

### **Advantages**

| Callback                             | Promise                                                        |
| ------------------------------------ | -------------------------------------------------------------- |
| Can lead to nested code              | Supports chaining                                              |
| Error handling can become repetitive | Centralized rejection handling with `.catch()`                 |
| No built-in settled state            | Pending, fulfilled or rejected                                 |
| Manual callback composition          | Supports `Promise.all()`, `allSettled()`, `race()` and `any()` |
| Harder to compose asynchronous flows | Easier composition                                             |

### **Important Promise APIs**

**Promise.all():**

```javascript
const result = await Promise.all([
  getUser(),
  getOrders(),
  getPayments()
]);
```

Rejects if any input Promise rejects.

**Promise.allSettled():**

```javascript
const result = await Promise.allSettled([
  getUser(),
  getOrders(),
  getPayments()
]);
```

Waits for all operations to settle, whether fulfilled or rejected.

**Promise.race():**

```javascript
const result = await Promise.race([
  fetchData(),
  timeoutPromise()
]);
```

Settles according to the first Promise to settle.

**Promise.any():**

```javascript
const result = await Promise.any([
  fetchFromServer1(),
  fetchFromServer2(),
  fetchFromServer3()
]);
```

Fulfills when the first input fulfills. Rejects with `AggregateError` if all inputs reject.

### **Real-world banking example**

Suppose a dashboard requires account details, transactions and investment data.

If the calls are independent:

```javascript
async function getDashboard() {
  const [
    account,
    transactions,
    investments
  ] = await Promise.all([
    getAccount(),
    getTransactions(),
    getInvestments()
  ]);

  return {
    account,
    transactions,
    investments
  };
}
```

This avoids waiting for each independent request sequentially.

**Senior-level clarification:** Promises do not automatically make operations execute concurrently. Concurrency depends on when the asynchronous operations are started. Also, Promises do not have built-in cancellation; use mechanisms such as `AbortController` where supported.

