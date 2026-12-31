# **11. How do you design a microservices architecture using Node.js?**

### **Scenario**

Suppose we are developing an enterprise banking application.

Initially, the application has all business functionality inside one Node.js backend. As the system grows, teams need to deploy and scale different business capabilities independently.

We can consider a microservices architecture.

### **Proposed services**

| Service                | Responsibility                                |
| ---------------------- | --------------------------------------------- |
| Authentication Service | Login, token validation, identity management. |
| Customer Service       | Customer profiles and preferences.            |
| Account Service        | Account details and balances.                 |
| Payment Service        | Transfers and payment processing.             |
| Notification Service   | Email, SMS and push notifications.            |
| Statement Service      | Statement generation and retrieval.           |

### **High-level architecture**

**React frontend / Mobile application**

**API Gateway**

Routing / Authentication / Rate limiting

**Auth Service**

Independent Node.js service

**Customer Service**

Independent Node.js service

**Account Service**

Independent Node.js service

**Payment Service**

Independent Node.js service

**Statement Service**

Independent Node.js service

**Notification Service**

Independent Node.js service

**Message Broker**

Kafka / RabbitMQ

**Service Databases**

Owned by each service

**Observability**

Centralized logs / Metrics / Distributed tracing

### **How do services communicate?**

There are two common approaches.

**1. Synchronous communication**

One service directly calls another service using REST or gRPC.

Example:

```plaintext
Payment Service
      |
      | REST request
      v
Account Service
      |
      v
Validate account
```

Use this when the response is required immediately.

**2. Asynchronous communication**

One service publishes an event to a message broker. Other services consume it independently.

Example:

```plaintext
Payment Service
      |
      | payment.completed
      v
Message Broker
      |
      +------> Notification Service
      |
      +------> Analytics Service
      |
      +------> Statement Service
```

Use this when the operation does not need an immediate response from every downstream service.

### **Example: Publish an event using Node.js**

```javascript
async function completePayment(payment) {
  const result = await paymentRepository.complete(
    payment.id
  );

  await eventPublisher.publish("payment.completed", {
    eventId: crypto.randomUUID(),
    paymentId: result.id,
    userId: result.userId
  });

  return result;
}
```

This is illustrative. For a reliable production implementation, persist the business update and event in the same database transaction using the Outbox pattern, then publish the event asynchronously.

### **Important microservices design principles**

| Principle                  | Explanation                                              |
| -------------------------- | -------------------------------------------------------- |
| Independent deployment     | Each service can be deployed separately.                 |
| Database ownership         | Services own their data and expose APIs/events.          |
| API Gateway                | Central entry point for routing and edge policies.       |
| Service discovery          | Services find other services through DNS or a registry.  |
| Resilience                 | Timeouts, retries, circuit breakers and bulkheads.       |
| Event-driven communication | Reduces direct dependencies for asynchronous work.       |
| Observability              | Correlation IDs, logs, metrics and distributed tracing.  |
| Security                   | Service authentication and resource-level authorization. |
| Data consistency           | Saga, Outbox, idempotency and reconciliation.            |

### **What are the disadvantages?**

Microservices introduce complexity:

- Network failures.
- Distributed transactions.
- Eventual consistency.
- More deployment and monitoring infrastructure.
- Harder debugging.
- Service-to-service security.
- Increased operational cost.

**Senior-level point:** Do not split every module into a separate microservice. A modular monolith is often a better starting point. Split services when independent scaling, deployment, ownership or reliability requirements justify the complexity.

### **Interview answer**

I would design the microservices architecture around business capabilities, such as authentication, customer, account, payment and notification services.

Each service would own its business logic and data. I would use REST or gRPC for synchronous communication and Kafka or RabbitMQ for asynchronous event-driven communication. An API Gateway would provide routing and edge-level security.

For reliability, I would implement timeouts, retries, circuit breakers, idempotency and the transactional Outbox pattern. I would also establish centralized logging, metrics and distributed tracing. I would choose microservices only when the benefits of independent deployment and scaling justify their operational complexity.

## **Final revision – Part 15**

| #   | System design topic | Main concept to remember                                               |
| --- | ------------------- | ---------------------------------------------------------------------- |
| 1   | Chat application    | WebSockets, Redis, durable messages and reconnect support.             |
| 2   | URL shortener       | Unique codes, database mapping, Redis and redirects.                   |
| 3   | Rate limiting       | Shared Redis counters and rate-limit algorithms.                       |
| 4   | Background jobs     | Durable queues, workers, retries and idempotency.                      |
| 5   | Notification system | Event-driven architecture and independent channel workers.             |
| 6   | Large file uploads  | Streams, multipart uploads and cloud storage.                          |
| 7   | Caching             | Cache-aside, TTL and invalidation.                                     |
| 8   | Distributed logging | Structured logs, correlation IDs and centralized storage.              |
| 9   | Horizontal scaling  | Stateless instances, load balancing and shared state.                  |
| 10  | Graceful shutdown   | Stop traffic, drain requests and close resources.                      |
| 11  | Microservices       | Business boundaries, independent deployment and service communication. |

## **Senior-level system-design practice**

When answering these questions in an interview, be prepared for follow-up questions such as:

1. What happens if Redis goes down?
2. What happens if Kafka delivers the same event twice?
3. How do you prevent duplicate payment processing?
4. How do you handle 100,000 concurrent WebSocket connections?
5. How do you prevent a cache stampede?
6. How do you recover a failed background job?
7. How do you maintain consistency between two microservices?
8. How do you deploy a new Node.js version without downtime?

These follow-ups are where interviewers usually distinguish someone who knows Node.js concepts from someone who understands production system design.

