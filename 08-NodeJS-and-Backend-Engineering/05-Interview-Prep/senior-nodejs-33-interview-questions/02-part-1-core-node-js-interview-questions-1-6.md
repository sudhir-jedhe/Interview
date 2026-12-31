# **Part 1: Core Node.js Interview Questions (1–6)**

## **1. What are the main features of Node.js that make it suitable for backend development?**

<details><summary>Show Answer</summary>


Node.js is an open-source JavaScript runtime built on Google's V8 engine. It allows developers to execute JavaScript outside the browser, primarily for backend applications.

Its main features are:

| Feature                       | Explanation                                                       |
| ----------------------------- | ----------------------------------------------------------------- |
| V8 engine                     | Compiles JavaScript into machine code for execution.              |
| Single JavaScript main thread | Executes JavaScript callbacks on the main event loop thread.      |
| Non-blocking I/O              | Does not wait synchronously for many I/O operations to finish.    |
| Event-driven architecture     | Executes callbacks when asynchronous events complete.             |
| Libuv                         | Provides the event loop and handles many asynchronous operations. |
| npm ecosystem                 | Provides reusable packages and libraries.                         |
| Streams                       | Processes large amounts of data incrementally.                    |
| Cross-platform                | Runs on Windows, Linux and macOS.                                 |

**Example: Handling multiple API requests**

```javascript
const express = require("express");

const app = express();

app.get("/users", async (req, res) => {
  try {
    const users = await getUsersFromDatabase();
    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch users"
    });
  }
});

async function getUsersFromDatabase() {
  // Simulate asynchronous database I/O
  return [
    { id: 1, name: "John" },
    { id: 2, name: "David" }
  ];
}

app.listen(3000);
```

When a request is waiting for database I/O, Node.js can continue processing other requests instead of blocking the JavaScript thread.

**Real-world scenario:**

Imagine a banking application has these APIs:

- Get customer details
- Get account balance
- Get transaction history
- Download account statement

Most of these operations involve database or network I/O. Node.js can handle many concurrent requests efficiently as long as the application does not block the event loop.

**Important senior-level clarification:**

Node.js is not automatically faster than Java, .NET or other backend technologies. It is particularly effective for I/O-heavy applications. CPU-intensive JavaScript can block the event loop unless moved to worker threads or separate processes.

**Interview follow-up:** What happens if a Node.js API performs a CPU-intensive loop for five seconds?

**Answer:** The main JavaScript thread cannot process other JavaScript callbacks during that time. Other requests may experience increased latency. I would profile the operation and consider worker threads, a separate processing service, or breaking the work into smaller batches.


</details>

## **2. How does Node.js handle asynchronous operations?**

Node.js uses an event-driven, non-blocking I/O model supported by the event loop and Libuv.

Consider the following code:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer completed");
}, 1000);

console.log("End");
```

<details><summary>Show Output</summary>


```plaintext
Start
End
Timer completed
```

The timer callback is scheduled for later. Node.js does not stop executing the remaining synchronous JavaScript while waiting.


</details>

### **How asynchronous execution works**

## **Node.js asynchronous execution**

**1. JavaScript call stack**

Executes the current synchronous code

**2. Node.js APIs and Libuv**

Initiate asynchronous I/O, timers and other operations

**3. Completion callbacks become eligible**

Results are made available for JavaScript execution

**4. Event loop**

Schedules eligible callbacks when JavaScript can run

### **Example using async/await**

```javascript
const fs = require("node:fs/promises");

async function readFileData() {
  try {
    console.log("Reading started");

    const data = await fs.readFile(
      "users.json",
      "utf8"
    );

    console.log(data);
    console.log("Reading completed");
  } catch (error) {
    console.error("File reading failed", error);
  }
}

readFileData();

console.log("Other work continues");
```

`await` pauses the execution of that async function until the Promise settles. It does not block the entire Node.js event loop.

### **Example: Running independent API calls concurrently**

```javascript
async function getDashboardData() {
  const [profile, accounts, transactions] =
    await Promise.all([
      getProfile(),
      getAccounts(),
      getTransactions()
    ]);

  return {
    profile,
    accounts,
    transactions
  };
}
```

This is usually more efficient than awaiting each independent operation sequentially.

**Sequential approach:**

```javascript
const profile = await getProfile();
const accounts = await getAccounts();
const transactions = await getTransactions();
```

**Real-world banking scenario:**

A dashboard needs:

- Customer profile
- Account balance
- Recent transactions
- Investment summary

If these services are independent, I can call them concurrently using `Promise.all()`.

However, if one failure should not prevent displaying the other information, I may use `Promise.allSettled()`.

**Senior-level follow-up:** Does `async/await` make JavaScript multithreaded?

No. `async/await` improves asynchronous code readability. It does not itself create additional JavaScript threads.

## **3. What is the difference between **`process.nextTick()`** and **`setImmediate()`**?**

Both schedule callbacks, but they execute at different points.

| `process.nextTick()`                                                   | `setImmediate()`                               |
| ---------------------------------------------------------------------- | ---------------------------------------------- |
| Uses the next-tick queue.                                              | Uses the event loop's check phase.             |
| Runs after the current JavaScript operation completes.                 | Runs during the check phase.                   |
| Runs before Promise microtasks in the usual CommonJS callback context. | Runs after the poll phase.                     |
| Excessive recursion can starve I/O.                                    | More appropriate for yielding between batches. |

### **Example**

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

setImmediate(() => {
  console.log("Set Immediate");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

In a CommonJS module, a typical output is:

```plaintext
Start
End
Next Tick
Promise
Set Immediate
```

### **Why can recursive **`process.nextTick()`** be dangerous?**

```javascript
function recursiveTask() {
  process.nextTick(() => {
    console.log("Processing");

    recursiveTask();
  });
}

recursiveTask();

setTimeout(() => {
  console.log("Timer executed");
}, 1000);
```

The recursive next-tick callbacks keep scheduling more next-tick callbacks. The event loop may never get an opportunity to process timers and I/O.

### **Better approach: use **`setImmediate()`** to yield**

```javascript
let count = 0;

function processBatch() {
  for (let i = 0; i < 1000; i++) {
    count++;
  }

  if (count < 100000) {
    setImmediate(processBatch);
  } else {
    console.log("Processing completed");
  }
}

processBatch();
```

This allows the event loop to process other eligible work between batches.

**Interview tip:** `process.nextTick()` is not an event-loop phase. `setImmediate()` callbacks execute in the check phase.

## **4. What is the difference between CommonJS and ES Modules in Node.js?**

Node.js supports two module systems.

### **CommonJS**

Uses `require()` and `module.exports`.

**math.js**

```javascript
function add(a, b) {
  return a + b;
}

module.exports = {
  add
};
```

**app.js**

```javascript
const { add } = require("./math");

console.log(add(10, 20));
```

### **ES Modules**

Uses `import` and `export`.

**math.js**

```javascript
export function add(a, b) {
  return a + b;
}
```

**app.js**

```javascript
import { add } from "./math.js";

console.log(add(10, 20));
```

### **Key differences**

| CommonJS                                       | ES Modules                                                |
| ---------------------------------------------- | --------------------------------------------------------- |
| `require()`                                    | `import`                                                  |
| `module.exports`                               | `export`                                                  |
| Traditionally synchronous module loading       | Static module structure with asynchronous-capable loading |
| Can call `require()` conditionally             | Static imports must be at module top level                |
| `__dirname` available in CommonJS              | Use `import.meta.url` to derive module paths              |
| Traditionally common in older Node.js projects | Standard JavaScript module system                         |

### **How to enable ES Modules**

In `package.json`:

```json
{
  "type": "module"
}
```

Alternatively, use `.mjs` files.

### **Dynamic imports**

ES Modules support dynamic imports:

```javascript
async function loadModule() {
  const module = await import("./math.js");

  console.log(module.add(10, 20));
}

loadModule();
```

**Real-world scenario:**

If an existing banking application uses CommonJS, I would not necessarily migrate every file immediately. I would assess dependency compatibility, module interoperability, testing tools and build configuration before planning a migration.

**Senior-level point:** CommonJS and ES Modules have different resolution and loading semantics. Don't assume they can always be mixed without compatibility considerations.

## **5. What is the purpose of **`package.json`** in a Node.js project?**

`package.json` is the project manifest. It stores project metadata, dependencies, scripts and configuration.

### **Example**

```json
{
  "name": "banking-api",
  "version": "1.0.0",
  "description": "Banking backend application",
  "type": "commonjs",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest",
    "lint": "eslint .",
    "build": "tsc"
  },
  "dependencies": {
    "express": "^5.0.0",
    "mongoose": "^8.0.0"
  },
  "devDependencies": {
    "jest": "^30.0.0",
    "nodemon": "^3.0.0"
  },
  "engines": {
    "node": ">=22"
  }
}
```

### **Important properties**

| Property          | Purpose                                |
| ----------------- | -------------------------------------- |
| `name`            | Project name                           |
| `version`         | Project version                        |
| `scripts`         | Commands to execute                    |
| `dependencies`    | Production dependencies                |
| `devDependencies` | Development and testing dependencies   |
| `type`            | Determines `.js` module interpretation |
| `main`            | Package entry point                    |
| `engines`         | Declares supported runtime versions    |

### **What is the difference between **`package.json`** and **`package-lock.json`**?**

- `package.json` defines dependency ranges.
- `package-lock.json` records the resolved dependency tree and versions.

For consistent CI installations, use:

```bash
npm ci
```

`npm ci` installs according to the lockfile and is designed for clean, reproducible installations.

**Senior-level follow-up:** Why should we commit `package-lock.json`?

To make dependency installation more consistent across developer machines, CI environments and production builds.

## **6. How does Node.js manage child processes?**

Node.js provides the built-in `child_process` module to create and manage separate operating-system processes.

It provides several methods:

| Method       | Purpose                                                 |
| ------------ | ------------------------------------------------------- |
| `spawn()`    | Starts a process and streams its output.                |
| `exec()`     | Executes a command through a shell and buffers output.  |
| `execFile()` | Executes a program directly without a shell by default. |
| `fork()`     | Creates another Node.js process with an IPC channel.    |

### **Example 1: **`spawn()`

Useful for commands that generate large output.

```javascript
const { spawn } = require("node:child_process");

const child = spawn("node", ["--version"]);

child.stdout.on("data", (data) => {
  console.log("Output:", data.toString());
});

child.stderr.on("data", (data) => {
  console.error("Error:", data.toString());
});

child.on("close", (code) => {
  console.log("Process exited:", code);
});

child.on("error", (error) => {
  console.error("Failed to start process:", error);
});
```

### **Example 2: **`exec()`

```javascript
const { exec } = require("node:child_process");

exec("node --version", (error, stdout, stderr) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log(stdout);
});
```

Be careful: `exec()` buffers output and has a maximum buffer limit. Also, avoid constructing shell commands from untrusted user input.

### **Example 3: **`fork()`

**child.js**

```javascript
process.on("message", (message) => {
  const result = message.a + message.b;

  process.send({ result });
});
```

**parent.js**

```javascript
const { fork } = require("node:child_process");

const child = fork("./child.js");

child.send({
  a: 10,
  b: 20
});

child.on("message", (message) => {
  console.log("Result:", message.result);
});
```

**Real-world scenario:**

Suppose a banking application generates large PDF account statements. Instead of doing all the work on the main API process, I can run a separate process or background worker to handle the generation.

**Important distinction:**

- Child processes provide process isolation and their own memory space.
- Worker threads execute JavaScript in separate threads within the same process.
- For ordinary database and HTTP I/O, asynchronous APIs are usually preferable to creating a new process.

