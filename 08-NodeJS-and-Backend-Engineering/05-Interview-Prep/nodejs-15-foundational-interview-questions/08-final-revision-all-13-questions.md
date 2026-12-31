# **Final revision – All 13 questions**

| No. | Topic                                | Key interview concept                  |
| --- | ------------------------------------ | -------------------------------------- |
| 1   | `process.kill()` vs `process.exit()` | Signals vs process termination         |
| 2   | Cluster vs PM2                       | Scaling vs process management          |
| 3   | Event Loop blocking                  | Async I/O and worker threads           |
| 4   | `require.main` vs `module.exports`   | Entry point vs exports                 |
| 5   | JWT authentication                   | Token signing and verification         |
| 6   | CORS                                 | Cross-origin browser security          |
| 7   | Security best practices              | Defense in depth                       |
| 8   | `process.argv` vs `process.env`      | CLI arguments vs configuration         |
| 9   | Database integration                 | Drivers, ORM, pooling and transactions |
| 10  | npm vs Yarn                          | Dependency management                  |
| 11  | Memory management                    | V8 heap and garbage collection         |
| 12  | Real-time applications               | WebSockets and Socket.IO               |
| 13  | External services                    | REST, Kafka, RabbitMQ and gRPC         |

## **Practical senior-level interview challenge**

Try answering these five production scenarios without looking at the explanations:

**Production scenario practice**

5 scenarios

**1. Your Node.js API memory increases continuously, even when traffic is low. What would you investigate first?**

Hide suggested answer

Check heap usage and RSS over time, compare heap snapshots, inspect retained objects, caches, listeners, timers and closures.

**2. Your application runs on eight CPU cores. How would you scale it?**

Hide suggested answer

Use multiple application processes or containers behind a load balancer. Consider PM2 cluster mode or Kubernetes horizontal scaling, depending on deployment architecture.

**3. A downstream payment service is unavailable. How would you protect your API?**

Hide suggested answer

Use timeouts, circuit breakers, bounded retries with backoff, and durable asynchronous processing where appropriate. Never assume a timed-out payment failed.

**4. A customer clicks Transfer twice. How would you prevent duplicate transactions?**

Hide suggested answer

Use an idempotency key, enforce uniqueness in the database, and process the financial operation transactionally.

**5. Your API response takes five seconds. How would you identify the bottleneck?**

Hide suggested answer

Use distributed tracing and latency breakdowns to investigate database queries, external APIs, Event Loop delay, CPU, network and connection pools.

**Preparation tip:** At senior level, the interviewer is less interested in memorizing Node.js definitions and more interested in how you diagnose failures, protect financial data, maintain consistency, and make architecture decisions.

