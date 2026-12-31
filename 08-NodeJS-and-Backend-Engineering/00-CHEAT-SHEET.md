# Node.js & Backend Engineering — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-NodeJS-Runtime/](01-NodeJS-Runtime/README.md)

---

## 1. Node.js Event Loop Phases (libuv)

```text
   ┌─▶ timers (`setTimeout`, `setInterval`)
   │   pending callbacks (deferred OS I/O errors)
   │   idle, prepare (internal)
   │   poll (incoming I/O, executes callbacks, waits if idle)
   │   check (`setImmediate`)
   └── close callbacks (`socket.on('close')`)

   ⚡ Between EVERY phase: `process.nextTick` runs FIRST, then Promise microtasks!
```

---

## 2. Node.js Scaling Options

| Approach | Memory | Best For |
| :--- | :--- | :--- |
| **Single Event Loop + Async I/O** | Shared | High-concurrency I/O (HTTP, DB, files) |
| **`worker_threads`** | SharedArrayBuffer possible | CPU-heavy JS (image resize, crypto, parsing) |
| **`cluster` / PM2** | Separate process per core | Multi-core HTTP throughput + zero-downtime restart |
| **Horizontal pods + LB** | Separate machines | True HA & scale across nodes |

---

## 3. REST vs. GraphQL vs. WebSockets vs. SSE

| Protocol | Direction | Best Use Case |
| :--- | :--- | :--- |
| **REST** | Request/Response | Cacheable CRUD, public APIs |
| **GraphQL** | Request/Response (typed schema) | Complex nested UI queries, avoiding over/under-fetch |
| **SSE** | Server → Client stream (HTTP) | Live notifications, AI token streaming |
| **WebSockets** | Full-duplex TCP | Chat, collaborative editors, multiplayer |
| **gRPC** | HTTP/2 + Protobuf | Low-latency microservice-to-microservice |

---

## 4. Database Quick Decisions

| Need | Prefer |
| :--- | :--- |
| ACID transactions, joins, strict schema | **PostgreSQL** (SQL) |
| Flexible docs, rapid iteration, horizontal sharding | **MongoDB** (NoSQL) |
| Caching, rate limiting, sessions, pub/sub | **Redis** (in-memory) |
| High-throughput event logs & decoupled consumers | **Kafka** |

---

## 5. Self-Check Quiz (Try Before Expanding!)

### Q1. Inside a `fs.readFile` callback, which fires first: `setTimeout(fn, 0)` or `setImmediate(fn)`?
<details><summary>Show Answer</summary>

**`setImmediate` always fires first** inside an I/O callback, because after the `poll` phase the event loop always moves straight into the `check` phase (`setImmediate`) before looping back to `timers`.
</details>

### Q2. What is **backpressure** in Node.js Streams?
<details><summary>Show Answer</summary>

When a readable stream produces data faster than the writable stream can consume it. Using `.pipe()` or `stream.pipeline()` pauses reading automatically until `'drain'` fires, preventing OOM crashes.
</details>

### Q3. How do you prevent duplicate side effects on retried `POST` payment requests?
<details><summary>Show Answer</summary>

Require an **`Idempotency-Key`** header stored in a unique DB constraint/Redis so retries return the original result instead of double-charging.
</details>
