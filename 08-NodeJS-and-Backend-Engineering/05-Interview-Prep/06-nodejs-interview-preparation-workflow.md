We'll combine all five into one preparation workflow:

1. **Technical review:** verify the guide and correct outdated or misleading claims.
2. **Detailed explanations:** cover the concepts, execution flow, and practical Node.js code for all 13 questions.
3. **Production scenarios:** show when each concept matters in a real application, including failure modes and trade-offs.
4. **Senior-level spoken answers:** provide a concise answer you can use in an interview, without relying on memorized definitions.
5. **Mock interview:** after the explanations, I'll ask one question at a time, evaluate your answer, and help you improve it.

I'll keep the examples relevant to backend APIs and banking-style workloads where useful. Let's begin by checking the time-sensitive and technically nuanced claims in your guide.

# **Senior Node.js interview preparation — all 13 questions**

One important point before we start: your guide is already strong. It focuses on the details interviewers expect from a senior engineer: runtime behaviour, production failure modes, architectural trade-offs, and how you investigate problems.

I checked the time-sensitive claims against current Node.js documentation. I'll incorporate the corrections below.

## **Part 1: Technical review — corrections to your guide**

Mostly accurate

These are the points I would refine before using the guide in an interview.

| Question                 | Review and correction                                                                                                                                                                   |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1 – Event loop          | Correct overall. Clarify that `process.nextTick()` is not an event-loop phase. The ordering of `nextTick` and Promise microtasks also needs care when discussing ES modules.            |
| Q2 – Worker threads      | Correct. Explain that `cluster` uses separate processes, while `worker_threads` runs parallel JavaScript in one process.                                                                |
| Q3 – Backpressure        | Correct, but `write() === false` does not mean the chunk was rejected. It means the writable buffer has reached its threshold; the chunk has been accepted into the buffer.             |
| Q4 – Memory leaks        | Correct. `WeakMap` is not a universal cache solution; it works with object keys and has different lookup and enumeration characteristics from `Map`.                                    |
| Q5 – AsyncLocalStorage   | Refine the performance statement. It has overhead, but Node.js describes it as an optimized, performant implementation. Don't claim a significant measurable cost without benchmarking. |
| Q6 – Graceful shutdown   | Add handling for keep-alive connections, WebSockets, HTTP/2 connections, readiness probes, and a bounded shutdown deadline.                                                             |
| Q7 – Release model       | The guide's dates are consistent with the current schedule. Node 26 is Active LTS; Node 24 and 22 are Maintenance LTS. Node 27 is the first release under the new schedule.             |
| Q8 – Event-loop blocking | Correct. `monitorEventLoopDelay()` measures scheduling delay, not exclusively CPU usage. Combine it with CPU profiling and event-loop utilization.                                      |
| Q9 – BFF                 | Correct. Avoid automatically creating a BFF for every frontend. It introduces operational overhead and another network hop.                                                             |
| Q10 – TypeScript         | Correct. Node's built-in type stripping doesn't perform type checking and ignores `tsconfig.json`.                                                                                      |
| Q11 – Docker             | Mostly correct. Use exec-form `CMD`, a non-root user, and an init process where appropriate. Be deliberate about Alpine's musl compatibility.                                           |
| Q12 – Load testing       | Correct. Include realistic traffic patterns, concurrency, throughput, latency percentiles, and coordinated omission.                                                                    |
| Q13 – API contracts      | Correct. OpenAPI schema checks and consumer-driven contracts solve related but different problems.                                                                                      |

**Two particularly important current facts:**

- Node.js 26 entered Active LTS on October 28, 2026. Node.js 24 moved into Maintenance LTS on October 20, 2026. 

  [image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

  GitHub+1

- Node.js 27 starts the new release schedule, with its planned Current release in April 2027 and LTS promotion in October 2027. 

  [image](https://www.google.com/s2/favicons?domain=https://nodejs.org\&sz=32)

  Evolving the Node.js Release Schedule+1

References: [Official Node.js release schedule](https://github.com/nodejs/Release?utm_source=chatgpt.com) · [Node.js TypeScript documentation](https://nodejs.org/api/typescript.html?utm_source=chatgpt.com).

# **Part 2: Detailed answers, code examples and interview scripts**

## **Q1. Walk through the phases of the Node.js event loop, and where do microtasks fit in?**

### **1. Concept**

The Node.js event loop allows JavaScript to handle asynchronous operations without blocking the main JavaScript thread while waiting for I/O.

The important phases are:

## **Node.js event loop phases**

1. **Timers**

   Executes eligible `setTimeout()` and `setInterval()` callbacks.
2. **Pending callbacks**

   Executes certain deferred system-level I/O callbacks.
3. **Idle / Prepare**

   Internal libuv operations.
4. **Poll**

   Retrieves I/O events and executes I/O callbacks.
5. **Check**

   Executes `setImmediate()` callbacks.
6. **Close callbacks**

   Executes certain close-event callbacks, such as socket close handlers.

**After the current JavaScript operation:**

- Node processes the `process.nextTick()` queue.
- V8 processes Promise and `queueMicrotask()` callbacks.

The queues are not additional event-loop phases.

### **2. Practical example**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("setTimeout");
}, 0);

setImmediate(() => {
  console.log("setImmediate");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

process.nextTick(() => {
  console.log("nextTick");
});

console.log("End");
```

For this CommonJS example, the expected output is:

```plaintext
Start
End
nextTick
Promise
setTimeout / setImmediate
```

The last two callbacks can appear in either order when scheduled from the top-level script.

### **3. Production scenario**

Imagine a Node.js banking API receives a request to generate a large financial report.

If the application recursively schedules thousands of `process.nextTick()` callbacks, it can delay I/O callbacks and other requests.

This is called **event-loop starvation**.

### **4. Senior-level spoken answer**

Node.js uses the event loop to handle asynchronous operations without blocking the main JavaScript thread.

The event loop consists of phases such as timers, pending callbacks, idle and prepare, poll, check, and close callbacks.

The timers phase handles eligible setTimeout and setInterval callbacks, while the poll phase handles I/O callbacks. The check phase executes setImmediate callbacks.

Microtasks are processed outside these phases. Node.js processes the process.nextTick queue before the V8 microtask queue in the usual CommonJS execution context. The V8 microtask queue contains Promise callbacks and queueMicrotask callbacks.

One important production consideration is that recursively scheduling process.nextTick can starve I/O because Node keeps processing that queue before returning to the event loop.

**Follow-up questions:**

- What is the difference between `process.nextTick()` and `queueMicrotask()`?
- Why can `setImmediate()` execute before `setTimeout()`?
- What is event-loop starvation?
- Does the event loop handle CPU-intensive operations?

## **Q2. When would you use **`worker_threads`** instead of **`cluster`** or **`child_process`**?**

### **1. Understand the difference**

| Feature                | worker_threads          | cluster                   | child_process                  |
| ---------------------- | ----------------------- | ------------------------- | ------------------------------ |
| Execution              | Threads                 | Processes                 | Processes                      |
| JavaScript parallelism | Yes                     | Yes, separate processes   | Depends on child program       |
| Memory                 | Can share memory        | Separate memory           | Separate memory                |
| Communication          | Messages, shared memory | IPC                       | IPC or standard streams        |
| Typical use            | CPU-heavy JavaScript    | Multiple server processes | External commands and programs |

### **2. Worker thread example**

Suppose an API needs to calculate a large financial report. Running the calculation directly in the request handler can block other requests.

`main.js`:

```javascript
const { Worker } = require("node:worker_threads");

function calculateReport(input) {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./worker.js", {
      workerData: input
    });

    worker.once("message", resolve);

    worker.once("error", reject);

    worker.once("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped: ${code}`));
      }
    });
  });
}

calculateReport({ amount: 100000 })
  .then(console.log)
  .catch(console.error);
```

`worker.js`:

```javascript
const {
  parentPort,
  workerData
} = require("node:worker_threads");

function calculate(amount) {
  let result = 0;

  for (let i = 0; i < amount; i++) {
    result += Math.sqrt(i);
  }

  return result;
}

parentPort.postMessage(
  calculate(workerData.amount)
);
```

For production, don't create an unlimited new worker for every request. Use a bounded worker pool, handle worker failures, and limit queued jobs.

### **3. Real-world scenario**

- Generating large PDF reports: `worker_threads` may help if rendering involves CPU-heavy JavaScript.
- Handling thousands of normal REST API requests: usually no worker threads are necessary.
- Running a Python script or operating-system command: `child_process`.
- Running multiple isolated Node.js API processes: `cluster` or separate container instances.

### **4. Senior-level spoken answer**

I choose the execution model based on the workload.

For CPU-intensive JavaScript operations such as large calculations, image processing or data transformations, I would use worker_threads because they allow JavaScript to execute in parallel without blocking the main event loop.

For running multiple isolated Node.js server processes, I can use cluster or deploy multiple application instances behind a load balancer.

For executing external programs or shell commands, I would use child_process.

I would not introduce worker threads just to increase the number of concurrent API requests because Node.js already handles I/O concurrency efficiently through its event loop.

**Follow-ups:**

- What is `SharedArrayBuffer`?
- What is the difference between transferring and sharing an `ArrayBuffer`?
- How do you build a worker pool?
- Can a worker thread access the main thread's variables?

## **Q3. What is backpressure in Node.js streams, and how do you handle it?**

### **1. Concept**

Backpressure occurs when a readable stream produces data faster than a writable stream can consume it.

For example:

- A file reader produces 100 MB/s.
- A network destination consumes only 10 MB/s.
- The application keeps buffering data.
- Memory usage increases.

### **2. Practical example**

```javascript
const fs = require("node:fs");

const readable = fs.createReadStream("input.txt");

const writable = fs.createWriteStream("output.txt");

readable.pipe(writable);
```

The `.pipe()` method handles backpressure automatically.

For manual stream handling:

```javascript
readable.on("data", (chunk) => {
  const canContinue = writable.write(chunk);

  if (!canContinue) {
    readable.pause();

    writable.once("drain", () => {
      readable.resume();
    });
  }
});
```

`write()` returning `false` means the writable buffer has reached its threshold. The chunk has been accepted into the buffer; the producer should stop sending more until `drain` occurs.

For production pipelines, prefer `pipeline()` because it also handles errors and stream cleanup.

```javascript
const { pipeline } = require("node:stream");
const { promisify } = require("node:util");

const pipelineAsync = promisify(pipeline);

async function copyFile() {
  await pipelineAsync(
    fs.createReadStream("input.txt"),
    fs.createWriteStream("output.txt")
  );
}
```

### **3. Real-world scenario**

A banking application allows customers to download a statement containing millions of transactions.

Instead of loading the entire statement into memory, stream the records into the response.

If the client downloads slowly, backpressure prevents the server from buffering an unlimited amount of data.

### **4. Senior-level spoken answer**

Backpressure occurs when a readable stream produces data faster than the writable stream can consume it.

Node.js streams handle this through mechanisms such as highWaterMark and the drain event.

When writable.write() returns false, it indicates that the internal buffer has reached its threshold. The producer should pause until the writable stream emits the drain event.

For most use cases, I prefer pipe() or stream.pipeline() because they handle backpressure automatically.

Ignoring backpressure can cause excessive memory consumption and eventually lead to an out-of-memory crash under production load.

**Follow-ups:**

- What is `highWaterMark`?
- What is the difference between `pipe()` and `pipeline()`?
- What happens if you ignore the `drain` event?
- What are Transform streams?

## **Q4. How would you diagnose a memory leak in a running Node.js process?**

### **1. Understand the problem**

A memory leak occurs when objects that are no longer needed remain reachable, preventing garbage collection.

Common reasons:

- Unbounded caches.
- Event listeners that are never removed.
- Global variables retaining large objects.
- Closures retaining unnecessary references.
- Timers and intervals that are never cleared.

### **2. Practical example: event listener leak**

Problem:

```javascript
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

function createHandler() {
  const largeData = new Array(1000000).fill("data");

  emitter.on("update", () => {
    console.log(largeData.length);
  });
}
```

Every call to `createHandler()` registers another listener.

The emitter retains references to those callbacks, which retain references to `largeData`.

Improved implementation:

```javascript
function createHandler() {
  const largeData = new Array(1000000).fill("data");

  function handler() {
    console.log(largeData.length);
  }

  emitter.on("update", handler);

  return () => {
    emitter.off("update", handler);
  };
}
```

The returned cleanup function lets the application remove the listener when it is no longer needed.

### **3. Diagnosis process**

1. Check memory usage over time.
2. Identify whether heap usage continuously increases.
3. Take heap snapshots using Chrome DevTools.
4. Compare snapshots.
5. Inspect retaining paths to find what prevents objects from being garbage-collected.
6. Fix the reference and monitor memory again.

Example:

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    heapUsed: memory.heapUsed,
    heapTotal: memory.heapTotal,
    rss: memory.rss
  });
}, 5000);
```

You can also use:

```bash
node --inspect server.js
```

### **4. Production scenario**

A Node.js API runs continuously in production.

Memory usage starts at 300 MB and increases to 1.5 GB over several hours, eventually causing container restarts.

You investigate heap snapshots and discover that a global cache stores every user's transaction history without an eviction policy.

The solution is to introduce a bounded cache with TTL or an eviction strategy.

### **5. Senior-level spoken answer**

I would start by monitoring process memory, especially heapUsed, heapTotal and RSS, to understand whether memory is continuously increasing.

Then I would capture heap snapshots using Node.js inspector and Chrome DevTools and compare snapshots to identify objects that are accumulating.

Common causes include unbounded caches, event listeners that are not removed, global references and closures retaining large objects.

Once I identify the retaining path, I would fix the ownership or cleanup issue. For example, I would introduce cache eviction, remove unnecessary listeners or clear timers.

Finally, I would monitor memory again under realistic traffic to confirm that memory usage stabilizes.

**Follow-ups:**

- What is the difference between heap and RSS?
- What is a retaining path?
- How does garbage collection work in V8?
- What is the difference between `Map` and `WeakMap`?

## **Q5. How does AsyncLocalStorage help with request-scoped context?**

### **1. Concept**

Normally, you pass a request ID through every function:

```javascript
getUser(userId, requestId);

getTransactions(userId, requestId);

writeLog(requestId);
```

This becomes inconvenient when an application has many service layers.

`AsyncLocalStorage` allows you to access request-specific context throughout an asynchronous execution chain.

### **2. Practical implementation**

```javascript
const express = require("express");

const {
  AsyncLocalStorage
} = require("node:async_hooks");

const { randomUUID } = require("node:crypto");

const app = express();

const asyncLocalStorage = new AsyncLocalStorage();

app.use((req, res, next) => {
  const context = {
    requestId: randomUUID(),
    userId: req.user?.id
  };

  asyncLocalStorage.run(context, next);
});

function logMessage(message) {
  const context = asyncLocalStorage.getStore();

  console.log({
    requestId: context?.requestId,
    message
  });
}

app.get("/transactions", async (req, res) => {
  logMessage("Fetching transactions");

  res.json({ success: true });
});
```

### **3. Production scenario**

A banking application receives thousands of requests.

A request passes through:

- Authentication middleware.
- Controller.
- Service.
- Repository.
- Database layer.

When an error occurs, you want every log entry to contain the same request ID.

AsyncLocalStorage makes this possible without passing the ID through every function.

### **4. Senior-level spoken answer**

AsyncLocalStorage provides request-scoped context across asynchronous operations.

For example, I can store a request ID, correlation ID or authenticated user context when a request enters the application.

Any downstream asynchronous function can retrieve that context using getStore(), without explicitly passing the request ID through every function parameter.

It is useful for structured logging, distributed tracing and request correlation.

The trade-off is that it introduces some runtime overhead and requires correct async-context propagation. I would benchmark it in a performance-sensitive application and use AsyncResource when integrating callback-based APIs that do not preserve context correctly.

**Follow-ups:**

- What is `AsyncResource`?
- What is `diagnostics_channel`?
- What happens if asynchronous context is lost?
- Can two simultaneous requests share the same AsyncLocalStorage instance?

## **Q6. How do you implement graceful shutdown for a Node.js HTTP server?**

### **1. Concept**

Graceful shutdown means stopping new requests while allowing existing requests to finish before closing application resources.

Typical triggers:

- Kubernetes sends `SIGTERM`.
- Docker stops a container.
- A new application version is deployed.
- An instance is removed during scaling.

### **2. Practical implementation**

```javascript
const http = require("node:http");

const app = require("./app");

const server = http.createServer(app);

server.listen(3000);

let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log(`${signal} received`);

  // Mark instance unready here.

  server.close(async (error) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
    }

    try {
      await database.close();
      await redis.quit();

      process.exit();
    } catch (err) {
      console.error(err);
      process.exitCode = 1;
    }
  });

  setTimeout(() => {
    console.error("Shutdown timeout");

    server.closeAllConnections();

    process.exit(1);
  }, 25000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("SIGINT", () => shutdown("SIGINT"));
```

This is a simplified example. In production, the deadline must account for the orchestrator's termination grace period. You should also handle upgraded WebSocket connections and HTTP/2 sessions separately.

### **3. Real-world scenario**

A Kubernetes deployment replaces an old API container with a new one.

Without graceful shutdown, a request to transfer money might be interrupted while the old container exits.

With graceful shutdown:

1. The instance becomes unready.
2. New traffic stops reaching it.
3. Existing requests are allowed to finish.
4. Database and Redis connections close.
5. The process exits before the termination deadline.

### **4. Senior-level spoken answer**

I would implement graceful shutdown by listening for SIGTERM and SIGINT signals.

When a shutdown signal is received, I first mark the application as unready so that the load balancer stops sending new traffic.

Then I call server.close() to stop accepting new connections and allow existing requests to complete.

After the active requests have drained, I close database connections, Redis clients and other external resources.

I would also configure a shutdown timeout. If the application cannot finish within the allowed time, I forcefully close remaining connections.

This is especially important in Kubernetes deployments to prevent interrupted requests during rolling updates.

**Follow-ups:**

- What is the difference between `server.close()` and `server.closeAllConnections()`?
- How do you handle WebSocket connections?
- What is Kubernetes termination grace period?
- Why should readiness be disabled before shutdown?

## **Q7. What changed in the Node.js release model in 2026?**

### **1. Current status**

As of December 26, 2026:

| Version    | Status          |
| ---------- | --------------- |
| Node.js 26 | Active LTS      |
| Node.js 24 | Maintenance LTS |
| Node.js 22 | Maintenance LTS |
| Node.js 27 | Alpha           |

Node.js 27 is scheduled to enter Current in April 2027 and LTS in October 2027. 

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+2

### **2. What is changing?**

The old release model used two major releases each year.

The new model moves to one major release each year, with an Alpha phase preceding the Current release.

The purpose is to give library authors and CI pipelines an earlier opportunity to test upcoming changes.

### **3. Production scenario**

Suppose your company runs a Node.js banking API.

You should not select a runtime version just because it has the newest features.

You need to consider:

- Security fixes.
- Maintenance duration.
- Dependency compatibility.
- Native module compatibility.
- Operational support.
- Upgrade testing.

### **4. Senior-level spoken answer**

The Node.js release model is changing from two major releases per year to one major release per year, starting with Node.js 27.

The new schedule introduces an Alpha phase before the Current release, giving library authors and CI pipelines time to test upcoming changes.

For production applications, I would generally choose an actively supported LTS release rather than an Alpha or Current release.

I would also consider dependency compatibility, security support, native modules and the organization's upgrade strategy rather than choosing a version only because it is the newest.

**Follow-ups:**

- What is the difference between Active LTS and Maintenance LTS?
- Why should production systems avoid Alpha releases?
- How would you upgrade Node.js in a large enterprise application?

## **Q8. How do you detect and prevent event-loop blocking?**

### **1. Concept**

Node.js executes JavaScript on the main event-loop thread.

If synchronous code takes several seconds, other JavaScript callbacks cannot execute promptly.

Example of blocking code:

```javascript
app.get("/report", (req, res) => {
  let result = 0;

  for (let i = 0; i < 10000000000; i++) {
    result += i;
  }

  res.json({ result });
});
```

While this loop runs, the event loop cannot process other JavaScript callbacks.

### **2. Monitoring event-loop delay**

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
    p99Ms: histogram.percentile(99) / 1e6,
    maxMs: histogram.max / 1e6
  });

  histogram.reset();
}, 10000);
```

This metric measures event-loop scheduling delay in nanoseconds. 

[image](https://www.google.com/s2/favicons?domain=https://nodejs.org\&sz=32)

Node.js v24.24.0 Documentation+1

### **3. Solutions**

| Problem                        | Solution                                     |
| ------------------------------ | -------------------------------------------- |
| Large synchronous calculations | Worker threads                               |
| Large loops                    | Partition work and yield                     |
| Synchronous crypto             | Use asynchronous crypto APIs                 |
| Large JSON processing          | Reduce payload size or process incrementally |
| CPU-intensive image processing | Worker pool                                  |

### **4. Production scenario**

Your API normally responds in 100 ms, but during report generation the latency of unrelated APIs increases to several seconds.

Database response times remain normal, but event-loop delay increases.

This suggests the Node.js process is CPU-bound or otherwise unable to schedule callbacks promptly.

### **5. Senior-level spoken answer**

I would monitor event-loop delay using perf_hooks.monitorEventLoopDelay() and correlate it with API latency, CPU utilization and event-loop utilization.

If event-loop delay increases, I would investigate synchronous CPU-heavy operations such as large loops, synchronous cryptographic functions or expensive JSON processing.

For substantial CPU-intensive operations, I would offload the work to worker_threads. For smaller operations, I could divide the work into chunks and periodically yield to the event loop.

I would also use CPU profiling to identify the exact function responsible rather than assuming every slow API is caused by event-loop blocking.

**Follow-ups:**

- What is event-loop utilization?
- How is event-loop delay different from CPU utilization?
- What is the difference between synchronous and asynchronous crypto?
- How would you profile a production process?

## **Q9. When should a frontend team own a Backend-for-Frontend (BFF)?**

### **1. Concept**

A BFF is a backend service designed for a particular frontend experience.

For example:

**Frontend applications**

**Web app**

**Mobile app**

**Web BFF**

**Mobile BFF**

**Shared backend services**

Customer · Account · Transaction · Payment

### **2. Practical BFF example**

```javascript
const express = require("express");

const app = express();

app.get("/dashboard", async (req, res, next) => {
  try {
    const [profile, accounts, transactions] =
      await Promise.all([
        customerService.getProfile(req.user.id),
        accountService.getAccounts(req.user.id),
        transactionService.getRecent(req.user.id)
      ]);

    res.json({
      customerName: profile.name,
      accounts,
      recentTransactions: transactions
    });
  } catch (error) {
    next(error);
  }
});
```

The BFF combines multiple backend responses into one frontend-friendly response.

### **3. When to use it**

Use a BFF when:

- Different clients need significantly different response structures.
- The frontend requires substantial server-side aggregation.
- Teams need independent frontend release cycles.
- Client-specific security or presentation logic is necessary.

Avoid it when:

- Only one frontend exists.
- All clients consume essentially the same APIs.
- GraphQL or an existing API gateway already solves the aggregation problem.
- The team cannot operate another production service.

### **4. Senior-level spoken answer**

I would introduce a BFF when different frontend experiences have significantly different backend requirements.

For example, a banking web dashboard may need customer details, account balances and recent transactions combined into one response, while a mobile application may require a smaller payload optimized for mobile usage.

A BFF can aggregate backend services, transform responses and provide client-specific functionality.

However, it introduces another service, another network hop and additional operational responsibility.

I would avoid creating a BFF when multiple clients already consume similar APIs or when an existing API gateway or GraphQL layer already handles the required aggregation.

If the frontend team owns the BFF, it must also take responsibility for monitoring, deployment and production support.

**Follow-ups:**

- BFF vs API Gateway?
- BFF vs GraphQL?
- Who should own authentication and authorization?
- What happens if the BFF becomes a bottleneck?

## **Q10. Node.js can execute TypeScript directly. Should you remove the build step?**

### **1. Concept**

Modern Node.js supports TypeScript type stripping.

For example:

```typescript
interface User {
  id: number;
  name: string;
}

function getUser(): User {
  return {
    id: 1,
    name: "Sudhir"
  };
}

console.log(getUser());
```

With a supported Node.js version, you can execute:

```bash
node app.ts
```

But Node.js removes type syntax. It does not type-check the application.

The current documentation identifies type stripping as stable from Node.js 24.12.0 and 25.2.0. 

[image](https://www.google.com/s2/favicons?domain=https://nodejs.org\&sz=32)

Node.js v26.15.1 Documentation+1

### **2. Important limitations**

- No automatic TypeScript type checking.
- `tsconfig.json` is ignored.
- Path aliases are not resolved through `tsconfig`.
- Enums and other syntax requiring JavaScript code generation are not supported by type stripping.
- `.tsx` requires an alternative toolchain.

### **3. CI example**

```json
{
  "scripts": {
    "start": "node src/server.ts",
    "typecheck": "tsc --noEmit",
    "test": "jest"
  }
}
```

CI should still run:

```bash
npm run typecheck
npm test
```

### **4. Senior-level spoken answer**

I would not automatically remove the TypeScript build step just because Node.js supports native TypeScript execution.

Node.js uses type stripping, which removes erasable TypeScript syntax but does not perform type checking or fully implement the TypeScript compiler configuration.

For a simple application using only supported syntax, native execution can simplify the development workflow.

However, if the project uses enums, path aliases, TSX, decorators or compiler transformations, I would retain an appropriate build or runtime toolchain.

Regardless of the approach, I would keep TypeScript type checking in CI using tsc --noEmit.

**Follow-ups:**

- What is type stripping?
- Does Node.js validate TypeScript interfaces?
- Why is `tsc --noEmit` still needed?
- What is the difference between `tsx` and native type stripping?

## **Q11. What decisions do you make when containerizing a Node.js service?**

### **1. Important decisions**

| Area         | Recommended approach                        |
| ------------ | ------------------------------------------- |
| Security     | Run as non-root                             |
| Signals      | Use an init process where appropriate       |
| Startup      | Use exec-form `CMD`                         |
| Image        | Choose Debian slim or Alpine deliberately   |
| Dependencies | Use multi-stage builds                      |
| Environment  | Set production configuration                |
| Reliability  | Configure health checks and resource limits |

### **2. Practical Dockerfile**

```dockerfile
FROM node:26-bookworm-slim AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci

FROM node:26-bookworm-slim AS production

WORKDIR /app

ENV NODE_ENV=production

COPY --from=dependencies /app/node_modules ./node_modules

COPY . .

USER node

EXPOSE 3000

CMD ["node", "server.js"]
```

For a real production image, make sure development dependencies are excluded, lockfiles are committed, and the image is pinned appropriately for reproducibility.

### **3. Production scenario**

Your Node.js service runs in Kubernetes.

During deployment, the container receives `SIGTERM`.

If the application doesn't receive signals correctly or isn't configured for graceful shutdown, requests may fail during deployment.

Using an init process and correct shutdown handling improves reliability.

### **4. Senior-level spoken answer**

When containerizing a Node.js application, I focus on security, image size, signal handling and reproducibility.

I would use a lightweight but compatible base image, install dependencies using the lockfile and use a multi-stage build where appropriate.

I would run the application as a non-root user and use exec-form CMD so that signals can reach the Node.js process correctly.

I would also consider an init process to handle signals and child processes, configure health checks and resource limits, and make sure the application supports graceful shutdown.

Finally, I would scan the image for vulnerabilities and keep the runtime image free from unnecessary build tools.

**Follow-ups:**

- What is the difference between `CMD` and `ENTRYPOINT`?
- Why should containers run as non-root?
- What is the difference between Alpine and slim images?
- Why use multi-stage builds?

## **Q12. How do you decide whether a Node.js API is fast enough, and how do you load test it?**

### **1. Metrics to measure**

Don't use average response time alone.

| Metric           | Meaning                                      |
| ---------------- | -------------------------------------------- |
| p50              | Median latency                               |
| p95              | 95% of requests complete within this latency |
| p99              | 99% of requests complete within this latency |
| RPS              | Requests per second                          |
| Error rate       | Percentage of failed requests                |
| CPU              | CPU consumption                              |
| Memory           | Memory consumption                           |
| Event-loop delay | Delay in scheduling callbacks                |

### **2. k6 example**

```javascript
import http from "k6/http";
import { check } from "k6";

export const options = {
  vus: 100,
  duration: "1m",

  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<200"]
  }
};

export default function () {
  const response = http.get(
    "https://api.example.com/accounts"
  );

  check(response, {
    "status is 200": (r) => r.status === 200
  });
}
```

This example tests whether the API meets the defined thresholds. The thresholds are sample targets, not universal production standards.

### **3. Real-world scenario**

A banking dashboard is slow when 500 employees access it simultaneously.

You run a load test and discover:

- Database latency is normal.
- API p95 latency is increasing.
- Event-loop delay is increasing.
- CPU utilization is high.

This points toward application-level CPU pressure rather than just slow database queries.

### **4. Senior-level spoken answer**

I would define performance targets based on the business requirements rather than relying only on average response time.

I would measure p50, p95 and p99 latency, throughput, error rate, CPU, memory and event-loop delay.

For load testing, I can use k6 or autocannon with realistic request patterns and production-like data.

I would gradually increase traffic, observe when latency and error rates start increasing, and identify the bottleneck using application metrics, database monitoring and CPU profiling.

I would also use automated thresholds in CI or performance testing pipelines so that major performance regressions can be detected before production deployment.

**Follow-ups:**

- What is coordinated omission?
- What is the difference between load testing and stress testing?
- How do you calculate system capacity?
- Why is p99 important?

## **Q13. How do you prevent a Node.js API and its frontend consumers from breaking each other?**

### **1. Concept**

The frontend and backend need an agreed API contract.

For example, a frontend expects:

```json
{
  "id": 101,
  "name": "Savings Account",
  "balance": 50000
}
```

If the backend suddenly renames `balance` to `availableBalance`, the frontend can break.

### **2. Approach A: OpenAPI**

Define the API schema.

```yaml
openapi: 3.1.0

paths:
  /accounts:
    get:
      responses:
        "200":
          description: Account list
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  required:
                    - id
                    - name
                    - balance
                  properties:
                    id:
                      type: integer
                    name:
                      type: string
                    balance:
                      type: number
```

You can generate frontend TypeScript types from the specification and run compatibility checks in CI.

### **3. Approach B: Consumer-driven contract testing**

The frontend writes tests describing the API responses it relies on.

A contract-testing tool such as Pact can verify that the provider continues to satisfy those expectations.

### **4. Comparison**

| OpenAPI                         | Consumer-driven contracts              |
| ------------------------------- | -------------------------------------- |
| Describes the API schema        | Describes actual consumer expectations |
| Covers the declared API surface | Covers tested consumer interactions    |
| Useful for public APIs          | Useful for multiple internal consumers |
| Can generate types              | Can validate provider behaviour        |

### **5. Production scenario**

A banking API is consumed by:

- Web banking.
- Mobile banking.
- Internal operations dashboard.

A backend developer wants to rename an API field.

Before merging the change, CI checks whether the change breaks the OpenAPI contract or any consumer contract.

If it does, the change must be versioned, migrated or coordinated with consumers.

### **6. Senior-level spoken answer**

I would establish an explicit API contract between the backend and its frontend consumers.

For this, I can use OpenAPI to define request and response schemas and generate frontend TypeScript types.

I would also introduce contract compatibility checks in CI to identify breaking API changes before deployment.

For applications with multiple internal consumers, consumer-driven contract testing using a tool such as Pact can validate the actual interactions that consumers depend on.

When a breaking change is required, I would use a controlled migration process: introduce the new contract, allow consumers time to migrate, monitor adoption and then deprecate the old contract.

**Follow-ups:**

- What is a breaking API change?
- What is semantic versioning?
- What is consumer-driven contract testing?
- How would you support two frontend versions simultaneously?

# **Part 3: Common senior-level interview traps**

These are worth remembering because interviewers often use them to distinguish a senior engineer from someone who has only learned definitions.

| Question                                                      | Common wrong answer                   | Better answer                                                           |
| ------------------------------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------- |
| Does Node.js need worker threads for concurrent API requests? | Yes, because Node is single-threaded. | Usually no. Async I/O already supports high concurrency.                |
| Does `write() === false` mean data was rejected?              | Yes.                                  | No. Stop writing until `drain`.                                         |
| Does a database transaction alone prevent race conditions?    | Yes, always.                          | Not necessarily. Use appropriate atomic updates, isolation and locking. |
| Does AsyncLocalStorage have zero overhead?                    | Yes.                                  | No. Benchmark it, but it is optimized for this use case.                |
| Does `server.close()` instantly kill all connections?         | Yes.                                  | It stops accepting new connections and allows shutdown handling.        |
| Does Node's TypeScript support perform type checking?         | Yes.                                  | No. Run `tsc --noEmit`.                                                 |
| Is average API latency enough?                                | Yes.                                  | No. Examine p95 and p99.                                                |
| Should every frontend have a separate BFF?                    | Yes.                                  | Only when the architectural benefits justify the operational cost.      |

# **Part 4: Real-world scenario practice**

Here are five additional scenarios that combine several of the concepts above.

1\. **Banking API slowdown:** Your API latency increases from 150 ms to 4 seconds during month-end processing. Database latency is normal. How would you investigate event-loop blocking?

2\. **Large statement download:** A customer downloads a statement containing 10 million transactions. How would you stream it without consuming excessive memory?

3\. **Production deployment:** Kubernetes restarts your Node.js container while customers are making payments. How would you prevent interrupted requests?

4\. **Memory growth:** Your API memory increases continuously, but CPU and database usage remain normal. How would you investigate the leak?

5\. **Frontend compatibility:** Your backend team deploys a new response structure, but the older React application is still being used by customers. How would you avoid breaking the application?

# **Part 5: Mock interview — Question 1**

Now let's switch to interview mode. I'll ask one question, wait for your answer, evaluate it, and then give you a stronger senior-level version.

**Mock interview: Node.js**

Question 1 of 13

## **Walk me through the Node.js event loop.**

Imagine you have a Node.js API receiving thousands of concurrent requests. One endpoint performs a CPU-intensive operation, and suddenly all other API requests become slow.

**Explain:**

1. What are the event-loop phases?
2. Where do `process.nextTick()` and Promise microtasks execute?
3. Why can recursive `process.nextTick()` calls cause problems?
4. How would you investigate and fix this production issue?

Hide hintSubmit answer

**Hint:** Explain the phases first, then distinguish the `nextTick` queue from the V8 microtask queue. Connect event-loop delay to CPU profiling and worker threads.

I'll evaluate your answer on technical accuracy, practical understanding, production experience, and clarity of communication.

# **Q1. Node.js Event Loop – Senior Interview Answer**

Let's answer all four questions with technical details and a practical production example.

## **1. What are the event-loop phases?**

Node.js uses the **libuv event loop** to manage asynchronous operations.

There are six main phases:

## **Event-loop execution phases**

1. **Timers phase**

   Executes eligible `setTimeout()` and `setInterval()` callbacks once their delay threshold has elapsed.
2. **Pending callbacks**

   Executes certain deferred I/O callbacks.
3. **Idle / Prepare**

   Internal operations performed by libuv.
4. **Poll phase**

   Retrieves new I/O events and executes I/O callbacks. It can wait for I/O when appropriate.
5. **Check phase**

   Executes `setImmediate()` callbacks.
6. **Close callbacks**

   Executes callbacks such as socket close events.

**Important:** Since Node.js 20, the timer processing behaviour changed: timers run after the poll phase rather than both before and after it.

Example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

setImmediate(() => {
  console.log("Immediate");
});

console.log("End");
```

Output:

```plaintext
Start
End
Timer / Immediate
```

The order of Timer and Immediate is not guaranteed when both are scheduled from the top-level script.

## **2. Where do **`process.nextTick()`** and Promise microtasks execute?**

They are not separate event-loop phases.

Node.js has two important callback queues:

1. `process.nextTick()` queue.
2. V8 microtask queue, which includes Promise callbacks and `queueMicrotask()`.

Example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

process.nextTick(() => {
  console.log("nextTick");
});

queueMicrotask(() => {
  console.log("queueMicrotask");
});

console.log("End");
```

Expected output in a CommonJS module:

```plaintext
Start
End
nextTick
Promise
queueMicrotask
setTimeout
```

The important execution sequence is:

**Current JavaScript operation completes**

**process.nextTick() queue**

**V8 microtask queue**

Promise callbacks and queueMicrotask()

**Event loop continues**

Note: This is the usual CommonJS execution model. ES modules have a different initial microtask ordering because module evaluation itself runs through the microtask machinery.

## **3. Why can recursive **`process.nextTick()`** calls cause problems?**

Because Node.js prioritizes the nextTick queue before continuing normal event-loop processing.

Consider:

```javascript
function recursiveTask() {
  process.nextTick(() => {
    console.log("Next tick");

    recursiveTask();
  });
}

recursiveTask();

setTimeout(() => {
  console.log("Timer executed");
}, 1000);
```

What happens?

- `recursiveTask()` schedules another nextTick callback.
- That callback executes and schedules another callback.
- The queue never becomes empty.
- Node.js keeps processing nextTick callbacks.
- The timer and I/O callbacks cannot get their normal opportunity to execute.

This is called **event-loop starvation**.

Production risk

A server may appear alive because the process is running, but incoming requests are not being processed promptly.

**Better approach:** For large workloads, process data in batches and yield to the event loop using `setImmediate()`.

```javascript
function processBatch(items, index = 0) {
  const batchSize = 1000;

  const end = Math.min(
    index + batchSize,
    items.length
  );

  for (let i = index; i < end; i++) {
    // Process item
  }

  if (end < items.length) {
    setImmediate(() => {
      processBatch(items, end);
    });
  }
}
```

For substantial CPU-heavy computations, use a worker thread instead of simply yielding.

## **4. How would you investigate and fix this production issue?**

**Scenario:** Your banking API normally responds within 150 ms. Suddenly, during financial report generation, all other API endpoints become slow.

I would investigate in the following sequence.

### **Step 1: Check monitoring metrics**

Check:

- API p95 and p99 latency.
- CPU utilization.
- Memory consumption.
- Event-loop delay.
- Event-loop utilization.
- Database response time.

### **Step 2: Measure event-loop delay**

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
    p99: histogram.percentile(99) / 1e6,
    max: histogram.max / 1e6
  });

  histogram.reset();
}, 10000);
```

If event-loop delay increases significantly, callbacks are not being scheduled promptly.

### **Step 3: Identify the blocking code**

Use CPU profiling:

```bash
node --cpu-prof server.js
```

You can also use Chrome DevTools with:

```bash
node --inspect server.js
```

Look for:

- Large synchronous loops.
- Synchronous cryptographic operations.
- Large JSON parsing or serialization.
- CPU-heavy report generation.
- Recursive nextTick callbacks.

### **Step 4: Fix the bottleneck**

| Problem                     | Solution                                |
| --------------------------- | --------------------------------------- |
| CPU-heavy report generation | Worker threads                          |
| Recursive nextTick          | Avoid recursive scheduling              |
| Large data processing       | Batch processing                        |
| Synchronous crypto          | Asynchronous crypto APIs                |
| Large JSON payload          | Reduce payload or process incrementally |

### **Step 5: Validate the fix**

Run load tests and compare:

- p95 and p99 latency.
- Event-loop delay.
- CPU usage.
- Throughput.
- Error rate.

Make sure the fix improves the overall API, not just the endpoint that caused the issue.

## **Senior-level interview answer**

Node.js uses the libuv event loop to manage asynchronous operations. Its main phases are timers, pending callbacks, idle and prepare, poll, check and close callbacks.

The timers phase handles eligible setTimeout and setInterval callbacks. The poll phase processes I/O callbacks, and the check phase executes setImmediate callbacks.

Regarding microtasks, process.nextTick has a separate queue that Node.js processes before the V8 microtask queue in the usual CommonJS execution context. The V8 microtask queue contains Promise callbacks and queueMicrotask callbacks.

Recursive process.nextTick calls can cause event-loop starvation because Node keeps processing the nextTick queue before allowing normal event-loop processing to continue. This can delay incoming requests and I/O operations.

In a production issue, I would first check API latency, CPU utilization, memory and event-loop delay using monitorEventLoopDelay from perf_hooks. Then I would use CPU profiling to identify synchronous CPU-intensive operations.

If the issue is caused by heavy computations, I would move that work to worker_threads. For smaller workloads, I could process data in batches and yield using setImmediate.

Finally, I would validate the solution through load testing and monitor p95 and p99 latency to ensure the API remains responsive under concurrent traffic.

## **Follow-up challenge**

Senior-level question

Suppose your Node.js API has 8 CPU cores and receives 5,000 requests per second.

One endpoint performs heavy image processing, while the remaining endpoints perform normal database CRUD operations.

**How would you design this application using the main Node.js process, worker threads, and multiple application instances?**

Think about:

- Worker pool design.
- CPU utilization.
- Request distribution.
- Preventing the worker pool from becoming overloaded.
- What happens if all workers are busy?

Try answering this in your own words. I'll evaluate it as a senior developer interview response.
