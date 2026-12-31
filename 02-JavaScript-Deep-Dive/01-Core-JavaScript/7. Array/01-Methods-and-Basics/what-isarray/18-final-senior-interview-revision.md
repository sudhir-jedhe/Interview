# **Final senior interview revision**

| Question                  | Core concept            | What to emphasize                   |
| ------------------------- | ----------------------- | ----------------------------------- |
| Distributed job scheduler | BullMQ + Redis          | Retries, workers, idempotency       |
| Circuit breaker           | State machine           | Failure threshold, recovery         |
| API gateway               | Centralized entry point | Security, caching, tracing          |
| Distributed caching       | Redis                   | Stampede prevention, invalidation   |
| Order processing          | Kafka + Outbox + Saga   | Consistency, compensation, recovery |

## **5 additional advanced interview challenges**

1. How would you design a multi-tenant SaaS application with tenant-level data isolation?
2. How would you implement distributed tracing across Node.js microservices using OpenTelemetry?
3. How would you design a high-availability system with Redis Cluster and Kafka replication?
4. How would you implement event sourcing with snapshots and replay?
5. How would you design a payment reconciliation system that handles duplicate, delayed, and out-of-order events?

These topics build on the same senior-level skills: making distributed systems reliable when individual services, networks, databases, or workers fail.

