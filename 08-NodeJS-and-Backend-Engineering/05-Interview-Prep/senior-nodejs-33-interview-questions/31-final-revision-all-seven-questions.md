# **Final revision – All seven questions**

| Question            | Key interview point                             |
| ------------------- | ----------------------------------------------- |
| API versioning      | Backward compatibility and migration strategy   |
| Event-loop blocking | Async I/O, Worker Threads, background queues    |
| Streaming           | Readable streams, `pipeline()`, backpressure    |
| Idempotency         | Unique key, request fingerprint, transaction    |
| Pagination          | Cursor pagination, stable ordering, consistency |
| Graceful shutdown   | Stop traffic, drain requests, close resources   |
| Centralized logging | Structured logs, correlation IDs, OpenTelemetry |

## **Senior-level mock interview question**

**Production design challenge**

Advanced

You are designing a Node.js banking payment API.

The system has these requirements:

- Multiple clients can retry payment requests.
- Payment requests must not result in duplicate transactions.
- Customers can download large monthly statements.
- The application runs across multiple microservices.
- Deployments must not interrupt active transactions.

**How would you design the complete solution?**

Explain your approach to:

1. Idempotency.
2. Background processing and streaming.
3. Correlation IDs and distributed tracing.
4. Graceful shutdown.
5. Monitoring and failure recovery.

Submit for evaluation

