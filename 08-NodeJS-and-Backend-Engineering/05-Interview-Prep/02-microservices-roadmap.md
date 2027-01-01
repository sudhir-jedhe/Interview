# Microservices Roadmap

Here is a breakdown of the **Microservices Roadmap** (by Amigoscode), organized by category. The green dots in the diagram highlight the author's primary recommended tools within each area.

- **Databases**
- _SQL:_ PostgreSQL (highlighted), MySQL
- _NoSQL:_ MongoDB (highlighted), Cassandra (highlighted), DynamoDB, HBase

- **Cloud Provider**
- AWS (highlighted), Azure, GCP, Linode, Digital Ocean

- **Monitoring**
- Graphana _(typo for Grafana, highlighted)_, Kibana (highlighted), Prometheus (highlighted)

- **CI/CD**
- GitHub Actions (highlighted), Jenkins, TeamCity, GitLab (highlighted), CircleCI

- **Containers**
- Docker (highlighted), Podman

- **Security**
- JWT, OAuth 2.0, API Authorization, TLS

- **Message Broker**
- Kafka (highlighted), RabbitMQ, Amazon SQS

- **Languages**
- Java (highlighted), .Net (highlighted), Go, NodeJS, Python

- **Container Orchestration**
- Kubernetes (highlighted), ECS, Open Shift, Hashicorp _(likely referring to Nomad)_

---

### Senior-Level Nuances (What’s Typically Missing in Tool-Only Roadmaps)

A diagram like this covers the _infrastructure_ well, though real-world microservices architecture and interviews usually focus heavily on the **design patterns** that glue these tools together:

- **API Gateway & Service Discovery:** A single entry point (e.g., Kong, Envoy, or AWS API Gateway) to handle routing, rate limiting, and TLS termination, plus service discovery so services can locate each other dynamically.
- **Resilience & Fault Tolerance:** Timeouts, retries with exponential backoff and jitter, circuit breakers, and bulkheads to prevent cascading failures across services.
- **Data Consistency:** Because microservices generally follow a _database-per-service_ model, distributed transactions are usually replaced with the **Saga pattern** (choreography or orchestration) and the **Transactional Outbox pattern** for reliable event publishing.
- **Distributed Tracing:** Beyond metrics (Prometheus/Grafana) and logs (Kibana), debugging a request across 5–10 services typically requires trace propagation (e.g., **OpenTelemetry** with Jaeger or Zipkin).

Would you like to walk through common **microservices interview questions** (like Saga vs. 2PC, or REST vs. Kafka), or map a frontend-to-microservices **BFF (Backend for Frontend)** flow?
