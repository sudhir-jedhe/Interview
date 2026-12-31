# **Practical Architecture Scenario**

**Interview question:**

You are designing a banking application using Node.js and Express. It has these requirements:

1. Customer login and authentication.
2. Account balance retrieval.
3. Fund transfers.
4. Transaction history.
5. Email and SMS notifications.

How would you structure the application?

**Suggested answer:**

```plaintext
banking-app/
│
├── src/
│   ├── config/
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── accountRoutes.js
│   │   └── transferRoutes.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── accountController.js
│   │   └── transferController.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── accountService.js
│   │   └── transferService.js
│   │
│   ├── repositories/
│   │   ├── userRepository.js
│   │   ├── accountRepository.js
│   │   └── transactionRepository.js
│   │
│   ├── models/
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   │
│   ├── events/
│   ├── workers/
│   └── app.js
│
└── server.js
```

**How I would explain the design in an interview:**

I would start with a modular layered architecture using Node.js and Express.

I would separate the application into routes, controllers, services, repositories and models.

Routes would define API endpoints, middleware would handle authentication and authorization, controllers would handle HTTP requests, and services would contain business logic.

Repositories would isolate database operations from the service layer.

For fund transfers, I would use database transactions, idempotency keys and appropriate concurrency controls to prevent duplicate or inconsistent transfers.

For notifications, I would use an event-driven approach with a durable message queue so that notification failures do not affect the main payment workflow.

I would also implement centralized error handling, structured logging, monitoring, automated testing and CI/CD.

I would initially prefer a modular monolith unless independent deployment, scaling or team ownership justified moving specific business domains into microservices.

## **Test your understanding – Senior Node.js Architecture**

**5 interview questions**

0/5 answered

**1. A service should use MongoDB in production and a mock repository in unit tests. Which pattern helps?**

Singleton

Dependency Injection

Observer

MVC

**2. A payment completion should trigger email and analytics independently. Which approach fits?**

MVC only

Singleton

Event-driven architecture

Factory only

**3. Your application runs in four Node.js cluster workers. Is a module-level Singleton shared across all four?**

Yes, always

No, each worker has its own process memory

Only when using Express

Only when using MongoDB

**4. Where should fund transfer business rules normally live in a layered application?**

Route

Controller

Service / domain layer

Logging middleware

**5. A large banking application has Account and Payment models with different meanings and rules. Which DDD concept helps define their boundaries?**

Value Object

Bounded Context

Singleton

Middleware

Submit answers

**Interview preparation tip:** For a senior role, focus especially on Repository vs Service, Dependency Injection, Event-driven architecture, Singleton limitations, and when to choose a modular monolith over microservices. These questions test whether you can make architecture decisions, not just define design patterns.

## **13. How do you design a scalable Node.js backend for millions of users?**

For millions of users, I would design the backend to handle high traffic, remain available during failures, and scale horizontally without creating bottlenecks.

The important point is that **millions of registered users do not necessarily mean millions of simultaneous requests**. Architecture should be based on expected concurrent users, requests per second (RPS), workload patterns and service-level objectives.

### **1. High-level architecture**

**Users / Web / Mobile**

**CDN + WAF + Load Balancer**

Static content, traffic distribution, protection

**API Gateway**

Routing, authentication, rate limiting

**Customer Service**

**Account Service**

**Payment Service**

**Transaction Service**

**Redis + Database + Message Broker**

Caching, persistence, asynchronous processing

**Monitoring and Observability**

Logs, metrics, traces and alerts

### **2. Important scalability techniques**

| Technique             | How it helps                                                           |
| --------------------- | ---------------------------------------------------------------------- |
| Load balancing        | Distributes requests across multiple Node.js instances                 |
| Horizontal scaling    | Adds more application instances when traffic increases                 |
| Redis caching         | Reduces repeated database queries                                      |
| Message queues        | Moves slow background work outside HTTP requests                       |
| CDN                   | Serves images, CSS, JavaScript and other static assets closer to users |
| Database optimization | Indexes, query optimization, connection pooling and read replicas      |
| Rate limiting         | Protects services from excessive traffic                               |
| Auto-scaling          | Automatically increases or decreases application capacity              |

### **3. Node.js horizontal scaling**

Node.js normally executes JavaScript on a main event-loop thread per process. To use multiple CPU cores, we can run multiple processes or application instances.

For example, using PM2:

```bash
npm install pm2 -g

pm2 start server.js -i max
```

`-i max` asks PM2 to create instances based on available CPU cores.

For containerized applications, Kubernetes can run multiple replicas:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: node-api
spec:
  replicas: 4
  selector:
    matchLabels:
      app: node-api
  template:
    metadata:
      labels:
        app: node-api
    spec:
      containers:
        - name: node-api
          image: node-api:latest
          ports:
            - containerPort: 3000
```

This is a simplified deployment example. Production deployments should also include readiness and liveness probes, resource requests and limits, rolling-update settings, and appropriate image versioning.

### **4. Redis caching example**

Suppose users frequently retrieve their account details.

Without caching, every request may hit the database.

With Redis:

```javascript
async function getAccount(accountId) {
  const cacheKey = `account:${accountId}`;

  const cached = await redis.get(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  const account = await Account.findById(accountId);

  if (account) {
    await redis.set(
      cacheKey,
      JSON.stringify(account),
      "EX",
      300
    );
  }

  return account;
}
```

Here, cached data expires after five minutes.

**Important banking consideration:** Do not blindly cache account balances or other highly sensitive, rapidly changing financial data. Cache invalidation, authorization, consistency and stale-data risks must be considered. For critical financial operations, use the authoritative database and transactional controls.

### **5. Message queue for background processing**

For example, after a successful transfer:

```plaintext
Transfer API
     |
     v
Database Transaction
     |
     v
Outbox / Message Queue
     |
     +------> Email Worker
     |
     +------> SMS Worker
     |
     +------> Analytics Worker
```

The transfer should not depend on the email service being available. Use durable messaging, retries, idempotent consumers and dead-letter handling.

### **6. Monitoring and performance**

I would monitor:

- API response time, especially p95 and p99.
- Requests per second.
- CPU and memory usage.
- Event-loop delay.
- Database connection pool utilization.
- Redis latency and cache hit ratio.
- Queue depth and processing failures.
- Error rate and service availability.

**Senior-level point:** Scaling application instances alone does not solve every bottleneck. A shared database, connection pool, cache, or downstream service can become the limiting factor.

### **Interview-ready answer**

To design a scalable Node.js backend for millions of users, I would first understand the expected traffic, concurrent users, throughput and availability requirements.

I would start with a modular architecture and move to microservices when independent deployment, scaling or domain ownership justified it.

I would use a load balancer to distribute traffic across multiple stateless Node.js instances and use Kubernetes or a similar orchestration platform for horizontal scaling.

For frequently accessed data, I would introduce Redis caching with proper invalidation strategies. I would use a message broker for asynchronous operations such as notifications, reports and background processing.

I would use a CDN for static assets and optimize database queries with indexes, connection pooling and read replicas where appropriate.

Finally, I would implement rate limiting, centralized logging, distributed tracing, monitoring, health checks and automated deployment.

My focus would be not only scalability but also reliability, security, data consistency and graceful failure handling.

## **14. What is CQRS (Command Query Responsibility Segregation)?**

CQRS stands for **Command Query Responsibility Segregation**.

It is an architectural pattern that separates operations that modify data from operations that read data.

- **Command:** Changes application state.
- **Query:** Retrieves data without changing application state.

The main idea is that read and write operations can have different models, logic and scaling requirements.

### **1. Traditional architecture vs CQRS**

**Traditional approach**

The same model may handle both reading and writing:

```plaintext
Client
  |
  v
Application
  |
  v
Same Model
  |
  v
Database
```

**CQRS approach**

```plaintext
                 Client
                   |
             Application
                   |
          +--------+--------+
          |                 |
       Command             Query
       (Write)             (Read)
          |                 |
     Write Model        Read Model
          |                 |
     Write Store        Read Store
          |                 |
          +---- Events -----+
                   |
             Read Model
              Projection
```

The read and write stores can be separate databases, but they don't have to be. CQRS can also use separate application models over the same database.

### **2. Real-world example: Banking application**

Suppose a banking application supports:

1. Money transfer.
2. Account balance retrieval.
3. Transaction history.

**Command operations:**

- Transfer money.
- Deposit money.
- Withdraw money.
- Update account details.

**Query operations:**

- Get account balance.
- Get transaction history.
- Get customer details.

The write model focuses on business rules, validation and transactional consistency.

The read model can be optimized for fast retrieval and reporting.

### **3. Node.js implementation example**

**Command handler – transfer money**

```javascript
class TransferCommandHandler {
  constructor(accountRepository) {
    this.accountRepository = accountRepository;
  }

  async execute(command) {
    const { fromAccount, toAccount, amount } = command;

    return this.accountRepository.transfer(
      fromAccount,
      toAccount,
      amount
    );
  }
}
```

**Query handler – get transactions**

```javascript
class TransactionQueryHandler {
  constructor(transactionRepository) {
    this.transactionRepository = transactionRepository;
  }

  async execute(accountId) {
    return this.transactionRepository.findByAccountId(
      accountId
    );
  }
}
```

**Controller**

```javascript
app.post("/transfers", async (req, res, next) => {
  try {
    const result = await transferHandler.execute(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

app.get("/accounts/:id/transactions", async (req, res, next) => {
  try {
    const transactions = await transactionHandler.execute(
      req.params.id
    );

    res.json(transactions);
  } catch (error) {
    next(error);
  }
});
```

This illustrates separation of command and query responsibilities. Production code must also validate input, authenticate and authorize the caller, and enforce transaction and idempotency rules.

### **4. Why use CQRS?**

| Advantage              | Explanation                                               |
| ---------------------- | --------------------------------------------------------- |
| Independent scaling    | Read and write workloads can scale separately             |
| Performance            | Read models can be optimized for specific queries         |
| Separation of concerns | Write rules are separated from read logic                 |
| Flexible data models   | Read models can be shaped for reporting and dashboards    |
| Complex domains        | Helps manage systems with complicated business operations |

### **5. Disadvantages of CQRS**

- More architectural complexity.
- Data synchronization challenges.
- Eventual consistency may occur between read and write models.
- More infrastructure and operational overhead.
- Debugging and testing can become more complicated.

**Important banking scenario:**

A customer transfers ₹5,000. The write transaction succeeds, but the transaction-history read model has not yet processed the event.

The customer might temporarily see the old transaction history.

This is called **eventual consistency**.

For critical operations, the system should confirm success based on the authoritative write transaction. It should not treat a lagging read projection as proof that the transfer failed.

### **6. Is CQRS the same as Event Sourcing?**

No. They are related but different concepts.

| CQRS                                      | Event Sourcing                                          |
| ----------------------------------------- | ------------------------------------------------------- |
| Separates read and write responsibilities | Stores state changes as a sequence of events            |
| Can use ordinary database tables          | Events are the primary source of truth                  |
| Does not require event storage            | Requires an event store or equivalent durable event log |
| Can be implemented independently          | Often combined with CQRS                                |

**Senior-level interview point:** CQRS is not required for every application. For a simple CRUD system, normal layered architecture is usually sufficient. Introduce CQRS when read/write workloads or business complexity justify the additional cost.

## **15. How do you ensure loose coupling between modules in Node.js?**

Loose coupling means modules should depend as little as possible on the internal implementation details of other modules.

A module should communicate through well-defined interfaces or contracts rather than directly depending on another module's internal code.

### **1. Dependency Injection**

Instead of creating dependencies inside a service, inject them from outside.

**Tightly coupled:**

```javascript
class OrderService {
  constructor() {
    this.paymentService = new PaymentService();
  }
}
```

**Loosely coupled:**

```javascript
class OrderService {
  constructor(paymentService) {
    this.paymentService = paymentService;
  }

  async placeOrder(order) {
    return this.paymentService.pay(order);
  }
}
```

Now you can inject different implementations, including mocks for testing.

### **2. Event-driven communication**

Instead of directly calling multiple modules, publish an event.

```javascript
const EventEmitter = require("events");

const eventBus = new EventEmitter();

// Order module
function placeOrder(order) {
  console.log("Order created");

  eventBus.emit("order.created", order);
}

// Notification module
eventBus.on("order.created", (order) => {
  console.log("Sending confirmation for:", order.id);
});

// Analytics module
eventBus.on("order.created", (order) => {
  console.log("Updating analytics for:", order.id);
});
```

The Order module does not need to know how Notification or Analytics works.

For communication across separate processes or services, use a message broker rather than an in-memory EventEmitter.

### **3. Follow SOLID principles**

| Principle                 | Meaning                                                                      | Node.js example                                         |
| ------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------- |
| S – Single Responsibility | One module should have one primary responsibility                            | Separate payment and notification services              |
| O – Open/Closed           | Extend behavior without repeatedly modifying existing logic                  | Add payment strategies                                  |
| L – Liskov Substitution   | Implementations should be interchangeable without breaking expected behavior | Different payment providers following the same contract |
| I – Interface Segregation | Keep contracts small and focused                                             | Separate read and write repository interfaces           |
| D – Dependency Inversion  | High-level logic should depend on abstractions, not concrete implementations | Inject repository dependencies                          |

JavaScript does not require formal interfaces, but TypeScript can define contracts explicitly.

**TypeScript example:**

```typescript
interface PaymentProvider {
  pay(amount: number): Promise<string>;
}

class UpiPayment implements PaymentProvider {
  async pay(amount: number): Promise<string> {
    return `UPI payment completed: ${amount}`;
  }
}

class CardPayment implements PaymentProvider {
  async pay(amount: number): Promise<string> {
    return `Card payment completed: ${amount}`;
  }
}

class OrderService {
  constructor(
    private paymentProvider: PaymentProvider
  ) {}

  async checkout(amount: number) {
    return this.paymentProvider.pay(amount);
  }
}
```

Now `OrderService` does not depend on a particular payment provider.

### **4. Avoid hard-coded dependencies**

Avoid:

```javascript
const paymentService = require("./paymentService");
```

inside every business module when that creates unwanted direct coupling.

Prefer passing dependencies through constructors or a composition root.

### **5. Use clear module boundaries**

Example:

```plaintext
src/
 ├── modules/
 │   ├── customer/
 │   │   ├── customerController.js
 │   │   ├── customerService.js
 │   │   └── customerRepository.js
 │   │
 │   ├── payment/
 │   │   ├── paymentController.js
 │   │   ├── paymentService.js
 │   │   └── paymentRepository.js
 │   │
 │   └── notification/
 │       ├── notificationService.js
 │       └── notificationWorker.js
 │
 ├── shared/
 └── app.js
```

Each module should expose only the functionality other modules need. Avoid importing another module's internal repository or database model directly.

### **Senior-level scenario**

**Question:** Your Payment module directly imports the Notification module. Later, the notification implementation changes. How would you reduce coupling?

<details><summary>Show Answer</summary>


Instead of making Payment depend directly on Notification, I would publish a `payment.completed` event after the payment transaction is successfully committed.

The Notification module would subscribe to that event and process the notification independently.

For reliable production communication, I would use a durable message broker and the transactional outbox pattern so that a committed payment cannot silently lose its corresponding event.

This makes Payment independent of the notification implementation and improves fault isolation.


</details>

## **Quick comparison – Questions 13, 14 and 15**

| Topic            | Main purpose                             | Best suited for                        |
| ---------------- | ---------------------------------------- | -------------------------------------- |
| Scalable backend | Handle increasing traffic and workload   | High-traffic applications              |
| CQRS             | Separate read and write responsibilities | Read-heavy or complex business systems |
| Loose coupling   | Reduce dependencies between modules      | Maintainable, testable applications    |

**Most important senior-level takeaway:** Scalability is not just adding more Node.js servers. It requires the right architecture, database design, caching, asynchronous processing, fault tolerance, observability and consistency guarantees.

