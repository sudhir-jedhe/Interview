# **11. How do you design a microservices architecture using Node.js?**

### **Real-world scenario**

Suppose we are developing a banking application with the following functionalities:

- User authentication.
- Customer management.
- Account management.
- Money transfers.
- Transaction history.
- Notifications.

Initially, everything is developed inside one Node.js application. As the application grows, different teams need to develop, deploy and scale business functionalities independently.

We can consider microservices architecture.

### **1. High-level architecture**

**React frontend / Mobile application**

**API Gateway**

Routing · Authentication · Rate limiting

**Auth Service**

Independent Node.js application

**Customer Service**

Independent Node.js application

**Account Service**

Independent Node.js application

**Payment Service**

Independent Node.js application

**Transaction Service**

Independent Node.js application

**Notification Service**

Independent Node.js application

**Message Broker**

Kafka / RabbitMQ

**Service Databases**

Database ownership

**Centralized Observability**

Logs · Metrics · Traces

### **2. How do services communicate?**

There are two major communication approaches.

**A. Synchronous communication – REST / gRPC**

Example: Payment Service needs to validate an account before processing a transfer.

```plaintext
Payment Service
      |
      | REST API
      v
Account Service
      |
      v
Account validation
      |
      v
Response to Payment Service
```

Node.js example:

```javascript
const response = await fetch(
  "http://account-service/accounts/101"
);

if (!response.ok) {
  throw new Error("Account validation failed");
}

const account = await response.json();
```

Production code should also use timeouts, authentication, response validation and controlled retry policies.

**B. Asynchronous communication – Kafka / RabbitMQ**

Example: After a payment completes, the Payment Service publishes an event.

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
      +------> Audit Service
```

Node.js example:

```javascript
async function handlePaymentCompleted(event) {
  await notificationService.send(event);

  await analyticsService.record(event);
}
```

In a real implementation, separate consumers should process the event independently. One consumer's failure should not prevent unrelated consumers from processing it.

### **3. Service discovery**

Service discovery helps one service find another service dynamically.

Common approaches:

- Kubernetes DNS.
- Consul.
- Eureka.
- Cloud service discovery.

For example:

```plaintext
payment-service
       |
       v
account-service.default.svc.cluster.local
```

The service uses a stable service name instead of hardcoding a particular server IP address.

### **4. Centralized logging and monitoring**

Use:

- Pino or Winston for application logs.
- Prometheus and Grafana for metrics.
- OpenTelemetry for distributed tracing.
- ELK or Grafana Loki for centralized logs.

### **5. Important production considerations**

| Area             | Approach                                        |
| ---------------- | ----------------------------------------------- |
| Security         | JWT/OIDC and service-to-service authentication. |
| Communication    | REST/gRPC and asynchronous messaging.           |
| Reliability      | Timeout, retry, circuit breaker.                |
| Data consistency | Saga and Outbox patterns.                       |
| Scaling          | Docker and Kubernetes.                          |
| Monitoring       | Logs, metrics and traces.                       |
| Deployment       | Independent CI/CD pipelines.                    |

**Senior-level point:** Each service should own its data. Avoid allowing the Payment Service to directly query the Account Service's database. Use an API or an event-driven integration.

### **Interview-ready answer**

I would design microservices around business capabilities, such as authentication, customer, account, payment and notification services.

Each service would have its own business logic and data ownership. I would use REST or gRPC for synchronous communication and Kafka or RabbitMQ for asynchronous communication.

An API Gateway would handle routing and edge-level policies. For service discovery, I would use Kubernetes DNS or a service registry. I would also implement centralized logging, metrics and distributed tracing.

For reliability, I would use timeouts, retries, circuit breakers, idempotency and the transactional Outbox pattern. I would introduce microservices only when independent deployment, scaling or team ownership justifies the added complexity.

