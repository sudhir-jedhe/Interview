# **Node.js Interview Questions – Part 11**

## **Architecture & Design Patterns**

These questions are important for a **Senior Node.js Developer** interview. The interviewer expects more than definitions: they want to know how you structure a maintainable application, separate responsibilities, manage dependencies, and handle growing business complexity.

Let's use a banking application as a recurring example.

## **1. What are some common architectural patterns used in Node.js applications?**

Architectural patterns define how an application is organized and how its components communicate.

| Pattern              | Explanation                                                   | When to use                                      |
| -------------------- | ------------------------------------------------------------- | ------------------------------------------------ |
| MVC                  | Separates Model, View and Controller                          | Traditional web applications                     |
| Microservices        | Splits an application into independently deployable services  | Large systems with independently scaling domains |
| Event-driven         | Components communicate through events                         | Notifications, payments, background processing   |
| Serverless           | Runs functions on managed infrastructure                      | Event handlers, scheduled jobs, lightweight APIs |
| Layered architecture | Separates controllers, services, repositories and data models | Maintainable business applications               |

**Real-world example: Banking application**

Imagine a banking platform with these modules:

- Account Management
- Fund Transfer
- Customer Management
- Transaction History
- Notifications

A layered architecture can organize each module internally, while microservices can separate independently deployable business capabilities.

**Senior-level point:** These patterns are not mutually exclusive. A microservices application can use layered architecture internally and event-driven communication between services.

## **2. Explain MVC architecture in Node.js.**

MVC stands for:

- **Model:** Handles data structure, database interaction and domain-related logic.
- **View:** Handles presentation. In an API backend, the JSON response often serves this role.
- **Controller:** Receives HTTP requests, validates input and coordinates application operations.

**Example using Express and MongoDB**

Project structure:

```plaintext
src/
 ├── models/
 │    └── User.js
 ├── controllers/
 │    └── userController.js
 ├── routes/
 │    └── userRoutes.js
 └── app.js
```

**Model – User.js**

```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

module.exports = mongoose.model("User", userSchema);
```

**Controller – userController.js**

```javascript
const User = require("../models/User");

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    next(error);
  }
};
```

**Route – userRoutes.js**

```javascript
const express = require("express");
const router = express.Router();

const { getUsers } = require("../controllers/userController");

router.get("/", getUsers);

module.exports = router;
```

**Request flow:**

**Client**

GET /users

**Route**

**Controller**

**Model / Database**

**JSON Response**

**Interview point:** MVC is useful for separating responsibilities, but in a complex enterprise application, controllers should not contain all business logic. Introduce a service layer.

## **3. What is Event-driven architecture in Node.js?**

Event-driven architecture (EDA) is a design approach where components communicate by producing and consuming events.

Instead of one component directly calling another component, it publishes an event that interested components can handle.

Node.js supports event-driven programming through:

- EventEmitter
- Callbacks
- Promises
- Streams
- Message brokers such as Kafka and RabbitMQ

**Example: Banking transaction**

When a customer transfers money:

1. Payment service processes the transfer.
2. It publishes a `payment.completed` event.
3. Notification service sends an SMS or email.
4. Transaction analytics service updates its records.

```javascript
const EventEmitter = require("events");

const eventBus = new EventEmitter();

eventBus.on("payment.completed", (payment) => {
  console.log("Sending payment confirmation:", payment.id);
});

eventBus.emit("payment.completed", {
  id: "TXN101",
  amount: 5000
});
```

**Important distinction:**

`EventEmitter` is generally an in-process event mechanism. It is not a distributed, durable message broker.

For production systems, consider Kafka or RabbitMQ when events must survive process restarts, be delivered across services, or be retried reliably.

**Senior-level follow-up: What happens if the notification service fails?**

- Use a durable message broker.
- Retry transient failures with backoff.
- Move repeatedly failing messages to a dead-letter queue.
- Make consumers idempotent to avoid duplicate notifications.
- Use the transactional outbox pattern when a database update and event publication must remain consistent.

## **4. What are the advantages of Microservices architecture in Node.js?**

Microservices divide a large application into smaller, independently deployable services organized around business capabilities.

**Example: Banking platform**

**API Gateway**

**Customer Service**

Independent service

**Account Service**

Independent service

**Payment Service**

Independent service

**Notification Service**

Independent service

**Database / Message Broker**

**Advantages**

1. Independent deployment: Payment service can be deployed without redeploying Customer service.
2. Independent scaling: Payment service can scale based on transaction volume.
3. Fault isolation: A notification failure need not stop payment processing.
4. Technology flexibility: Different services can use different technologies when justified.
5. Team ownership: Different teams can own separate business capabilities.

**Disadvantages you should mention in a senior interview:**

- Distributed system complexity.
- Network failures and latency.
- Data consistency challenges.
- Monitoring and debugging across services.
- Deployment and infrastructure overhead.
- More complicated authentication and authorization.

**Senior-level point:** Don't choose microservices just because an application is large. A modular monolith is often a better starting point when independent deployment and scaling are not yet required.

## **5. Explain the Singleton pattern in Node.js.**

The Singleton pattern ensures that a particular object has only one shared instance within a defined application scope.

**Real-world example:** A database connection manager or application-wide configuration object.

```javascript
class DBConnection {
  constructor() {
    if (DBConnection.instance) {
      return DBConnection.instance;
    }

    this.connected = false;
    DBConnection.instance = this;
  }

  connect() {
    this.connected = true;
    console.log("Database connected");
  }
}

module.exports = new DBConnection();
```

Usage:

```javascript
const db1 = require("./DBConnection");
const db2 = require("./DBConnection");

console.log(db1 === db2); // true
```

**Why does this work?**

Node.js caches loaded CommonJS modules by resolved filename. Requiring the same module generally returns the same exported object.

**Important interview points:**

- A module-level exported object is often enough; a class-based Singleton is not always necessary.
- The instance is generally shared within one Node.js process.
- Multiple cluster workers or separate application instances have separate memory and separate Singleton instances.
- Avoid using a Singleton as a global container for mutable business state.

## **6. What is the Factory pattern?**

The Factory pattern centralizes object creation and hides the creation logic from the calling code.

It is useful when an application needs to create different implementations based on configuration or input.

**Real-world example:** A payment system supporting multiple payment providers.

```javascript
class CardPayment {
  pay(amount) {
    return `Card payment: ${amount}`;
  }
}

class UpiPayment {
  pay(amount) {
    return `UPI payment: ${amount}`;
  }
}

class PaymentFactory {
  static createPayment(type) {
    switch (type) {
      case "CARD":
        return new CardPayment();

      case "UPI":
        return new UpiPayment();

      default:
        throw new Error("Unsupported payment type");
    }
  }
}
```

Usage:

```javascript
const payment = PaymentFactory.createPayment("UPI");

console.log(payment.pay(5000));
```

<details><summary>Show Output</summary>


```plaintext
UPI payment: 5000
```

**Advantages:**

- Centralizes object creation.
- Reduces dependency on concrete classes.
- Makes it easier to add new implementations.
- Simplifies unit testing.

**Senior-level scenario:** Suppose a banking application supports UPI, NEFT and IMPS. A factory can select the appropriate payment implementation based on the payment type.

For a larger system, combine the Factory with dependency injection and a strategy interface rather than expanding a large `switch` indefinitely.


</details>

## **7. What is the Observer pattern?**

The Observer pattern establishes a one-to-many relationship between objects.

When one object (the subject or publisher) changes or emits an event, registered observers receive notifications.

Node.js provides the `EventEmitter` class to implement this pattern.

**Example:**

```javascript
const EventEmitter = require("events");

const emitter = new EventEmitter();

// Observer 1
emitter.on("user.registered", (user) => {
  console.log("Send welcome email:", user.email);
});

// Observer 2
emitter.on("user.registered", (user) => {
  console.log("Create user analytics:", user.id);
});

// Publisher
emitter.emit("user.registered", {
  id: 101,
  email: "user@example.com"
});
```

<details><summary>Show Output</summary>


```plaintext
Send welcome email: user@example.com
Create user analytics: 101
```

**Real-world applications:**

- User registration notifications.
- Audit logging.
- Payment status updates.
- Real-time dashboard updates.
- Application lifecycle events.

**Important distinction: Observer vs Event-driven architecture**

| Observer pattern            | Event-driven architecture                  |
| --------------------------- | ------------------------------------------ |
| A design pattern            | A broader architectural approach           |
| Often in-process            | Can operate across multiple services       |
| Usually direct notification | Can use brokers and asynchronous messaging |
| Example: EventEmitter       | Example: Kafka-based event communication   |

**Senior-level point:** EventEmitter listeners run synchronously by default. If a listener performs expensive work, it can delay the publisher's execution. Use background queues for expensive or durable work.


</details>

## **8. What is Middleware in Express.js architecture?**

Middleware is a function that executes during the HTTP request-response lifecycle.

It can access:

- `req`: Request object.
- `res`: Response object.
- `next`: Function to pass control to the next middleware.

**Basic syntax:**

```javascript
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
```

**Common middleware types:**

| Middleware     | Purpose                    |
| -------------- | -------------------------- |
| Logging        | Logs HTTP requests         |
| Authentication | Checks user identity       |
| Authorization  | Checks user permissions    |
| Validation     | Validates request data     |
| Body parsing   | Parses JSON request bodies |
| Error handling | Handles application errors |

**Real-world example: Authentication middleware**

```javascript
function authenticate(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  // In production, verify the token's signature,
  // expiry and relevant claims here.

  next();
}

app.get("/accounts", authenticate, (req, res) => {
  res.json({ message: "Account details" });
});
```

**Middleware execution flow:**

```plaintext
Incoming Request
      |
      v
Request Logger
      |
      v
Authentication
      |
      v
Authorization
      |
      v
Validation
      |
      v
Controller
      |
      v
Response
```

**Important interview points:**

- Middleware order matters.
- Call `next()` to continue, unless you have sent a response or intentionally ended the chain.
- Error-handling middleware has four arguments: `(err, req, res, next)`.
- Never trust a token merely because an authorization header exists; verify it properly.
- Authentication and authorization are different responsibilities.

## **9. What is the Repository pattern and why use it?**

The Repository pattern separates data-access logic from business logic.

Instead of allowing services to communicate directly with MongoDB or PostgreSQL, services interact with repository methods.

**Without Repository pattern:**

```javascript
async function getUser(userId) {
  return User.findById(userId);
}
```

Here, business logic may become tightly coupled to Mongoose.

**With Repository pattern:**

Project structure:

```plaintext
src/
 ├── controllers/
 │    └── userController.js
 ├── services/
 │    └── userService.js
 ├── repositories/
 │    └── userRepository.js
 └── models/
      └── User.js
```

**Repository – userRepository.js**

```javascript
class UserRepository {
  constructor(UserModel) {
    this.User = UserModel;
  }

  findById(userId) {
    return this.User.findById(userId);
  }

  findAll() {
    return this.User.find();
  }

  create(userData) {
    return this.User.create(userData);
  }
}

module.exports = UserRepository;
```

**Service – userService.js**

```javascript
class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async getUser(userId) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  }
}

module.exports = UserService;
```

**Why use it?**

1. Separates business logic from database queries.
2. Makes unit testing easier.
3. Makes database implementation changes easier.
4. Encourages reusable data-access methods.
5. Centralizes query logic.

**Senior-level point:** Repository abstraction is useful when it creates a meaningful boundary. Avoid creating unnecessary repository layers that simply forward every ORM method without adding value.

## **10. What is Dependency Injection (DI) in Node.js?**

Dependency Injection means providing an object with the dependencies it needs from outside, rather than creating those dependencies inside the object.

It reduces tight coupling and improves testability.

**Without Dependency Injection:**

```javascript
class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }
}
```

Problem: `UserService` is tightly coupled to the concrete `UserRepository` implementation.

**With Dependency Injection:**

```javascript
class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async getUser(id) {
    return this.userRepository.findById(id);
  }
}
```

Now inject the dependency:

```javascript
const repository = new UserRepository(User);
const userService = new UserService(repository);
```

**Unit testing becomes easier:**

```javascript
const fakeRepository = {
  findById: async (id) => ({
    id,
    name: "Test User"
  })
};

const service = new UserService(fakeRepository);

async function test() {
  const result = await service.getUser(101);
  console.log(result);
}

test();
```

You can test the service without connecting to a real database.

**Types of Dependency Injection:**

- Constructor injection – dependencies passed through the constructor.
- Setter injection – dependencies provided through setter methods.
- Method injection – dependencies passed as method parameters.

**Senior-level point:** Dependency Injection is a design principle; a DI container is just one way to manage it. You can implement DI manually in Node.js without installing any framework.

## **11. Explain Layered architecture in Node.js.**

Layered architecture divides an application into logical layers. Each layer has a clearly defined responsibility.

A common Node.js backend structure contains:

| Layer      | Responsibility                                   |
| ---------- | ------------------------------------------------ |
| Routes     | Defines API endpoints                            |
| Middleware | Authentication, authorization, validation        |
| Controller | Handles HTTP request and response                |
| Service    | Contains business logic                          |
| Repository | Handles database operations                      |
| Model      | Defines database schema or persistence structure |

**Real-world example: Fund transfer API**

Suppose a customer transfers ₹5,000 from one bank account to another.

**Route**

POST /transfers

**Middleware**

Authenticate and authorize

**Controller**

Read request and return response

**Service**

Validate balance and execute transfer rules

**Repository**

Read and update account records

**Database**

Persist transaction and account changes

**Example service logic:**

```javascript
class TransferService {
  constructor(transferRepository) {
    this.transferRepository = transferRepository;
  }

  async transfer(fromAccount, toAccount, amount) {
    if (amount <= 0) {
      throw new Error("Invalid transfer amount");
    }

    return this.transferRepository.executeTransfer(
      fromAccount,
      toAccount,
      amount
    );
  }
}
```

The repository should execute the actual database operations, ideally within an appropriate database transaction.

**Advantages:**

- Clear separation of responsibilities.
- Easier unit and integration testing.
- Better maintainability.
- Easier collaboration between developers.
- Business logic is independent of HTTP implementation.

**Senior-level interview point:** A controller should not contain complex business logic or direct database queries. Keep it thin and delegate business operations to services.

## **12. What is Domain-Driven Design (DDD) in Node.js?**

Domain-Driven Design is an approach to software design that organizes code around business concepts and rules rather than only technical components.

DDD is especially useful when business logic is complex.

**Important DDD concepts:**

| Concept         | Meaning                                                        | Banking example        |
| --------------- | -------------------------------------------------------------- | ---------------------- |
| Entity          | Object with a unique identity                                  | Bank Account           |
| Value Object    | Object defined by its values                                   | Money, Currency        |
| Aggregate       | Group of objects controlled through a consistency boundary     | Account aggregate      |
| Aggregate Root  | Entry point for modifying an aggregate                         | Account                |
| Repository      | Loads and saves domain objects                                 | AccountRepository      |
| Domain Service  | Business operation that doesn't naturally belong to one entity | Certain transfer rules |
| Domain Event    | Something important that happened in the domain                | MoneyTransferred       |
| Bounded Context | Boundary within which a domain model has a specific meaning    | Payments, Accounts     |

### **Example: Account domain**

**Value Object – Money**

```javascript
class Money {
  constructor(amount, currency) {
    if (!Number.isSafeInteger(amount) || amount < 0) {
      throw new Error("Invalid amount");
    }

    this.amount = amount;
    this.currency = currency;
    Object.freeze(this);
  }

  equals(other) {
    return (
      this.amount === other.amount &&
      this.currency === other.currency
    );
  }
}
```

For financial applications, represent monetary amounts using integer minor units or a suitable decimal library. Avoid ordinary floating-point arithmetic for currency calculations.

**Entity – Account**

```javascript
class Account {
  constructor(id, balance) {
    this.id = id;
    this.balance = balance;
  }

  debit(amount) {
    if (amount > this.balance) {
      throw new Error("Insufficient balance");
    }

    this.balance -= amount;
  }

  credit(amount) {
    this.balance += amount;
  }
}
```

This is an illustrative domain model. A production banking system also needs currency validation, transaction boundaries, concurrency control, authorization, ledger entries and auditability.

### **Bounded Context example**

A banking application can have separate business contexts:

## **Banking domain**

**Account Context**

Account, Balance, AccountStatus

**Payment Context**

Payment, Transfer, PaymentStatus

**Customer Context**

Customer, Profile, KYC

**Notification Context**

Email, SMS, Notification

Each bounded context owns its model and business rules. For example, a `Customer` model in the Customer context doesn't necessarily have the same structure as a customer representation in the Payment context.

**Why use DDD?**

- Organizes complex business rules.
- Improves communication between developers and business teams.
- Reduces coupling between business domains.
- Helps establish clear module and service boundaries.
- Makes domain logic easier to test.

**When should you use DDD?**

Use it when business rules are complex, domain terminology matters, and multiple teams or modules need clear ownership. It may be unnecessary for a small CRUD application.

