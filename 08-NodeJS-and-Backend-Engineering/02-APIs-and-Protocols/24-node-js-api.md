# **Node.js API Development – Senior Developer Interview Preparation**

Node.js API development involves building backend services that expose REST APIs, handle business logic, communicate with databases, authenticate users, and integrate with frontend applications such as React.

For a Senior React / Full Stack Developer interview, focus on these areas.

## **1. Node.js API architecture**

A typical Node.js + Express.js project follows this structure:

[Building Enterprise-Grade APIs with Node.js: A Practical Learning Journey | by Herbert Moroni Gois | Medium](https://images.openai.com/static-rsc-4/9fD95GA86OGP74LVqkKEenfZY-iGTA0kuP6o5PPANTS4LrNhqnw6SI-8YVFA3fVY1FNdu_eC3YtpNXRK6OR7XUMsAxI-4OfkJ6qenhQsl8RlEV8uHpyaLUPvA3_LUbblFM46Zbxk7EhqWBOc1xTdL_H6xDj75zBZ2gmV2KzKULI?purpose=inline)

[medium.com](https://medium.com/%40herbertmoroni/building-enterprise-grade-apis-with-node-js-a-practical-learning-journey-4fdf44c762c5?utm_source=chatgpt.com)

```plaintext
src/
 ├── config/
 │    └── database.js
 ├── controllers/
 │    └── user.controller.js
 ├── services/
 │    └── user.service.js
 ├── repositories/
 │    └── user.repository.js
 ├── routes/
 │    └── user.routes.js
 ├── middlewares/
 │    ├── auth.middleware.js
 │    └── error.middleware.js
 ├── validators/
 │    └── user.validator.js
 ├── app.js
 └── server.js
```

**Responsibilities:**

| Layer      | Responsibility                         |
| ---------- | -------------------------------------- |
| Routes     | Define API endpoints                   |
| Middleware | Authentication, logging, validation    |
| Controller | Handle HTTP request and response       |
| Service    | Business logic                         |
| Repository | Database operations                    |
| Config     | Database and environment configuration |

## **2. Practical REST API example**

Let's create a user API using Express.js.

**Install dependencies**

```bash
npm install express
npm install --save-dev nodemon
```

**server.js**

```javascript
const express = require("express");

const app = express();

app.use(express.json());

app.get("/api/users", (req, res) => {
  res.status(200).json({
    success: true,
    data: [
      { id: 1, name: "Sudhir" },
      { id: 2, name: "Rahul" }
    ]
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

API endpoint:

```http
GET http://localhost:3000/api/users
```

## **3. Important Node.js API interview topics**

| Topic              | What you should understand            |
| ------------------ | ------------------------------------- |
| Node.js Event Loop | How asynchronous operations work      |
| Express.js         | Routing and middleware                |
| REST API           | GET, POST, PUT, PATCH, DELETE         |
| Authentication     | JWT, sessions, cookies                |
| Authorization      | Role-based access control             |
| Middleware         | Request processing pipeline           |
| Error Handling     | Centralized error handling            |
| Database           | MongoDB, Mongoose, SQL                |
| Validation         | Request body and parameter validation |
| Security           | XSS, CSRF, CORS, rate limiting        |
| Performance        | Caching, clustering, pagination       |
| Testing            | Jest, Supertest                       |
| Deployment         | Docker, CI/CD, environment variables  |

## **4. Real-world banking API example**

Consider a banking application with these APIs:

| Method | Endpoint             | Purpose               |
| ------ | -------------------- | --------------------- |
| GET    | `/api/accounts`      | Get customer accounts |
| GET    | `/api/accounts/:id`  | Get account details   |
| GET    | `/api/transactions`  | Get transactions      |
| POST   | `/api/transfers`     | Transfer money        |
| GET    | `/api/users/profile` | Get customer profile  |
| PATCH  | `/api/users/profile` | Update profile        |

For a money transfer API, important considerations include:

- JWT authentication.
- Account ownership verification.
- Request validation.
- Sufficient balance checking.
- Database transactions.
- Idempotency to prevent duplicate transfers.
- Audit logging.
- Proper error handling.

## **5. Senior-level Node.js interview questions**

1. How does the Node.js Event Loop work?
2. What happens when multiple requests arrive simultaneously?
3. How do you handle errors in asynchronous APIs?
4. How do you implement centralized error handling in Express?
5. What is the difference between `process.nextTick()`, `setImmediate()` and `setTimeout()`?
6. How do you prevent duplicate API requests?
7. How do you implement JWT authentication and authorization?
8. How do you secure REST APIs?
9. How do you handle 10,000 concurrent API requests?
10. How do you implement pagination and filtering?
11. How do you optimize slow database queries?
12. How do you implement API rate limiting?
13. How do you handle database transactions?
14. How do you implement caching using Redis?
15. How do you structure a scalable Node.js application?

## **Let's start with a real-world interview question**

Senior-level scenario

**Question 1:**

You are developing a banking application using React and Node.js.

A customer clicks the Transfer Money button. The React application sends a POST request to the Node.js API.

```http
POST /api/transfers
```

```json
{
  "fromAccount": "ACC101",
  "toAccount": "ACC202",
  "amount": 5000
}
```

**How would you design this API to ensure:**

1. The customer is authenticated.
2. The customer owns the source account.
3. The account has sufficient balance.
4. Money is deducted and credited correctly.
5. Duplicate requests do not transfer money twice.
6. If any operation fails, the transaction is rolled back.

Try answering this as you would in a senior developer interview. I'll review your answer and explain the ideal architecture and implementation.

# **Design a secure money transfer API in Node.js**

For a banking application, I would design the transfer API using **Express.js, JWT authentication, database transactions, account-level authorization, and idempotency keys**.

The most important principle is that the entire money transfer must be atomic: either both debit and credit succeed, or neither happens.

## **1. High-level architecture**

**React frontend**

Customer clicks Transfer Money

**Node.js / Express API**

JWT authentication → Validation → Authorization

**Transfer service**

Idempotency → Balance check → Debit → Credit

**Database transaction**

Commit everything or rollback everything

## **2. Step-by-step implementation**

### **Step 1: Authenticate the customer using JWT**

The React application sends the JWT access token with the request.

```http
Authorization: Bearer <access_token>
```

Express middleware verifies the token.

```javascript
const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = {
      id: decoded.userId,
      role: decoded.role
    };

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}
```

**Important:** Never trust a customer ID sent in the request body. Get the authenticated user ID from the verified token.

### **Step 2: Verify source account ownership**

Before transferring money, check whether the authenticated customer owns the source account.

```javascript
const account = await Account.findOne({
  accountNumber: fromAccount,
  userId: req.user.id
});

if (!account) {
  throw new Error("Source account not found");
}
```

This prevents a customer from transferring money from another customer's account.

### **Step 3: Validate sufficient balance**

Check that:

- Amount is a valid positive number.
- Source and destination accounts are different.
- Both accounts are eligible for transfers.
- Source account has sufficient available balance.

Do not rely only on a balance check performed outside the database transaction. Another request could spend the balance simultaneously.

### **Step 4: Prevent duplicate transfers with idempotency**

The frontend sends a unique idempotency key for each transfer attempt.

```http
Idempotency-Key: 8f8a-1234-transfer-5678
```

The backend stores this key with the transfer request.

If the same key is received again, the backend returns the original result rather than processing another transfer.

Use a database unique constraint on the idempotency key, scoped appropriately to the authenticated customer.

### **Step 5: Use a database transaction**

This is the most important part.

Suppose a customer transfers ₹5,000:

- Source account: ₹20,000 → ₹15,000.
- Destination account: ₹10,000 → ₹15,000.

Both operations must succeed together.

If crediting the destination fails, the debit must also be rolled back.

## **3. Example implementation using Node.js, Express and MongoDB**

Assume we use Mongoose and MongoDB transactions.

**Transfer service**

```javascript
const mongoose = require("mongoose");

async function transferMoney({
  userId,
  fromAccount,
  toAccount,
  amount,
  idempotencyKey
}) {
  if (
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    fromAccount === toAccount
  ) {
    throw new Error("Invalid transfer details");
  }

  const session = await mongoose.startSession();

  try {
    let result;

    await session.withTransaction(async () => {
      // 1. Register this request.
      // A unique index on userId + idempotencyKey
      // prevents the same request being processed twice.
      const [request] = await Idempotency.create([{
        userId,
        key: idempotencyKey,
        status: "PROCESSING"
      }], { session });

      // 2. Debit only if the customer owns the account
      // and has sufficient balance.
      const debit = await Account.updateOne(
        {
          accountNumber: fromAccount,
          userId,
          status: "ACTIVE",
          balance: { $gte: amount }
        },
        {
          $inc: { balance: -amount }
        },
        { session }
      );

      if (debit.modifiedCount !== 1) {
        throw new Error("Insufficient balance or invalid source account");
      }

      // 3. Credit the destination account.
      const credit = await Account.updateOne(
        {
          accountNumber: toAccount,
          status: "ACTIVE"
        },
        {
          $inc: { balance: amount }
        },
        { session }
      );

      if (credit.modifiedCount !== 1) {
        throw new Error("Invalid destination account");
      }

      // 4. Save the transfer record.
      const [transfer] = await Transfer.create([{
        fromAccount,
        toAccount,
        amount,
        userId,
        status: "SUCCESS"
      }], { session });

      // 5. Save the original response for retries.
      result = {
        transferId: transfer._id,
        status: "SUCCESS"
      };

      await Idempotency.updateOne(
        { _id: request._id },
        {
          $set: {
            status: "COMPLETED",
            response: result
          }
        },
        { session }
      );
    });

    return result;

  } finally {
    await session.endSession();
  }
}
```

**Important implementation details:**

- Store money as integer minor units (for example, paise), or use a suitable decimal type. Avoid JavaScript floating-point arithmetic for currency.
- Create a unique compound index on `{ userId: 1, key: 1 }` in the idempotency collection.
- Compare a hash of the request payload when a key is reused. If the same key is used with a different amount or account, reject it with `409 Conflict`.
- If a duplicate-key error occurs during concurrent retries, retrieve the previously stored result and return it. Handle the case where the original request is still processing.
- MongoDB transactions require a replica set or a supported sharded cluster.

The conditional debit is important: it prevents two concurrent requests from both spending the same available balance.

## **4. API controller**

```javascript
app.post(
  "/api/transfers",
  authenticateToken,
  async (req, res, next) => {
    try {
      const { fromAccount, toAccount, amount } = req.body;

      const idempotencyKey =
        req.headers["idempotency-key"];

      if (!idempotencyKey) {
        return res.status(400).json({
          message: "Idempotency key is required"
        });
      }

      const result = await transferMoney({
        userId: req.user.id,
        fromAccount,
        toAccount,
        amount,
        idempotencyKey
      });

      return res.status(200).json({
        success: true,
        data: result
      });

    } catch (error) {
      next(error);
    }
  }
);
```

In production, add request-schema validation and map known errors to appropriate HTTP responses rather than returning every error as a generic `500`.

## **5. What happens if something fails?**

MongoDB's `withTransaction()` automatically aborts the transaction if an operation throws an error.

| Scenario                             | Expected result            |
| ------------------------------------ | -------------------------- |
| Invalid JWT                          | `401 Unauthorized`         |
| Customer does not own source account | Reject transfer            |
| Insufficient balance                 | `422 Unprocessable Entity` |
| Destination account invalid          | Reject and rollback debit  |
| Duplicate idempotency key            | Return original result     |
| Database operation fails             | Rollback all changes       |
| Same key, different request payload  | `409 Conflict`             |

For example:

**Transfer: ₹5,000**

Source account debit

Success

Destination account credit

Failed

Transaction

Rolled back

Final result: Both account balances remain unchanged.

## **6. Additional senior-level considerations**

For a real banking system, I would also consider:

1. **Double-entry ledger:** Maintain debit and credit entries for every transfer, with balanced accounting entries.
2. **Concurrency control:** Use conditional database updates and transactions to prevent overspending.
3. **Audit logging:** Record who initiated the transfer, when it happened and its status.
4. **Fraud detection:** Apply transaction limits, risk checks and additional verification where necessary.
5. **Reconciliation:** Periodically verify account balances against ledger entries.
6. **Observability:** Monitor failed transactions, duplicate requests and transaction latency.

## **7. Interview-ready answer**

I would design the money transfer API using Node.js, Express and MongoDB transactions.

First, I would authenticate the customer using JWT middleware and extract the customer ID from the verified token.

Next, I would verify that the customer owns the source account and validate the transfer amount and destination account.

To prevent duplicate transfers, I would implement idempotency using a unique idempotency key. If the same request is submitted again, the API would return the previously stored result instead of processing another transfer.

For the actual transfer, I would use a MongoDB transaction. Within the transaction, I would conditionally debit the source account, credit the destination account and create the transfer record.

If any operation fails, I would abort the transaction so that both account balances remain unchanged.

I would also implement proper error handling, audit logging, transaction limits, concurrency protection and monitoring.

My main focus would be transaction consistency, security, data integrity and preventing duplicate financial operations.

## **Next senior-level interview question**

**Scenario:** Two requests arrive simultaneously for the same bank account.

The account balance is ₹10,000.

- Request A tries to transfer ₹8,000.
- Request B tries to transfer ₹7,000.

Both requests initially read the balance as ₹10,000.

**How would you prevent both requests from succeeding and the account balance from becoming negative?**

This tests your understanding of race conditions, database transactions, atomic updates and concurrency control.

# **Node.js Senior Developer Interview Questions – Answers**

These 15 questions cover Node.js internals, Express.js, API security, performance, databases and scalable architecture.

I'll use practical examples, particularly from a banking application, and include the important points interviewers expect from a senior developer.

## **1. How does the Node.js Event Loop work?**

<details><summary>Show Answer</summary>


Node.js uses the V8 JavaScript engine to execute JavaScript on its main thread. The Event Loop allows Node.js to handle asynchronous operations without blocking that thread while waiting for I/O.

For example, when a Node.js application receives an API request and makes a database call, it can continue processing other work while waiting for the database response.

**Event Loop phases:**

[The Node.js Event Loop Explained](https://images.openai.com/static-rsc-4/P1RLdgSBBjeyATQOQsIdY-MsWwT9SXrtS-Em1XYFSjcnuzXR-bgDJvDsgq7zfzbkmN1ZPvFk5CniEt3rZXP6W__kCFkwwoeeSoHlshiMM93-svUmmAbrdcms751EY0MWFKx5maicXUxg9_Qw1lrfuau1VcTZOQAz8DKpS6orZvs?purpose=inline)

[blog.suprabhat.site](https://blog.suprabhat.site/the-node-js-event-loop-explained?utm_source=chatgpt.com)

| Phase             | Responsibility                                             |
| ----------------- | ---------------------------------------------------------- |
| Timers            | Executes eligible `setTimeout` and `setInterval` callbacks |
| Pending callbacks | Executes certain deferred system callbacks                 |
| Idle / Prepare    | Internal Node.js operations                                |
| Poll              | Processes I/O events and callbacks                         |
| Check             | Executes `setImmediate` callbacks                          |
| Close callbacks   | Executes close-event callbacks                             |

There are also two important queues:

- **Microtasks:** Promise callbacks and `queueMicrotask()`.
- **Next Tick queue:** `process.nextTick()` callbacks, which Node.js processes before continuing to the next Event Loop phase.

**Example:**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

setImmediate(() => {
  console.log("Immediate");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

process.nextTick(() => {
  console.log("Next Tick");
});

console.log("End");
```

Typical output in a CommonJS module:

```plaintext
Start
End
Next Tick
Promise
Timeout / Immediate
```

The relative order of `setTimeout(..., 0)` and `setImmediate()` at the top level is not guaranteed.

**Senior-level point:** CPU-intensive synchronous JavaScript blocks the Event Loop. For CPU-heavy work, use Worker Threads, separate worker processes or an external job-processing system.


</details>

## **2. What happens when multiple requests arrive simultaneously?**

<details><summary>Show Answer</summary>


Node.js can handle multiple concurrent I/O requests using its asynchronous, non-blocking architecture.

Suppose three customers call APIs simultaneously:

```plaintext
Request A → Get Account Details
Request B → Get Transactions
Request C → Get Customer Profile
```

The flow is:

1. Node.js receives the requests.
2. Each request enters its Express middleware and route handling.
3. Asynchronous database or network operations are initiated.
4. While waiting for I/O, Node.js can process other requests.
5. When an operation completes, its callback or Promise continuation becomes eligible to run.
6. Node.js processes the JavaScript callbacks on its Event Loop.

Example:

```javascript
app.get("/dashboard", async (req, res) => {
  const accountPromise = getAccounts();
  const transactionPromise = getTransactions();
  const profilePromise = getProfile();

  const [accounts, transactions, profile] =
    await Promise.all([
      accountPromise,
      transactionPromise,
      profilePromise
    ]);

  res.json({
    accounts,
    transactions,
    profile
  });
});
```

Here, the three independent API calls run concurrently rather than waiting for each other sequentially.

**Important:** Concurrent requests do not mean JavaScript executes on multiple threads. CPU-bound JavaScript normally executes one task at a time on the main thread.


</details>

## **3. How do you handle errors in asynchronous APIs?**

<details><summary>Show Answer</summary>


I use `try...catch` with async/await and pass errors to centralized Express error-handling middleware.

Example:

```javascript
app.get("/users/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user);

  } catch (error) {
    next(error);
  }
});
```

Important error categories:

| Error                   | HTTP status |
| ----------------------- | ----------- |
| Invalid request         | 400         |
| Unauthenticated         | 401         |
| Unauthorized            | 403         |
| Resource not found      | 404         |
| Business-rule conflict  | 409         |
| Validation failure      | 422         |
| Unexpected server error | 500         |
| Service unavailable     | 503         |

**Senior-level point:** I distinguish operational errors (invalid input, missing records, database unavailable) from programming errors (unexpected bugs). I log useful diagnostic details but never expose stack traces or sensitive information to clients.


</details>

## **4. How do you implement centralized error handling in Express?**

<details><summary>Show Answer</summary>


Instead of writing error-response logic in every API, I create a common error-handling middleware.

Express error middleware has four parameters:

```javascript
(err, req, res, next)
```

**Custom error class**

```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
```

**Controller**

```javascript
app.get("/users/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});
```

**Centralized error middleware**

```javascript
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  // Log full details securely on the server.
  console.error(err);

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal server error"
        : err.message
  });
}

app.use(errorHandler);
```

Register this middleware after all routes.

**Express 4 vs Express 5:**

- Express 4 generally requires rejected async route-handler Promises to be forwarded to `next(error)` or handled by an async wrapper.
- Express 5 automatically forwards rejected Promises from route handlers and middleware to error handling.

**Senior-level point:** Centralized error handling ensures consistent responses, logging, monitoring and easier debugging.


</details>

## **5. Difference between **`process.nextTick()`**, **`setImmediate()`** and **`setTimeout()`

All three schedule callbacks, but they behave differently.

| Function             | Execution                                                         |
| -------------------- | ----------------------------------------------------------------- |
| `process.nextTick()` | Runs after the current operation, before the Event Loop continues |
| `setImmediate()`     | Runs in the Check phase                                           |
| `setTimeout()`       | Runs in the Timers phase when its threshold has elapsed           |

**Example:**

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

setTimeout(() => {
  console.log("Timeout");
}, 0);

setImmediate(() => {
  console.log("Immediate");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Typical CommonJS output:

```plaintext
Start
End
Next Tick
Promise
Timeout / Immediate
```

The last two can appear in either order at top level.

**Important interview points:**

- Excessive `process.nextTick()` scheduling can starve the Event Loop.
- `setImmediate()` is useful for scheduling work in the Check phase.
- `setTimeout(fn, 0)` does not mean execute immediately; it means execute when eligible after the timer threshold.

## **6. How do you prevent duplicate API requests?**

<details><summary>Show Answer</summary>


I handle duplicate requests at both frontend and backend levels.

**Frontend:**

Disable the submit button while a request is processing.

```javascript
const [loading, setLoading] = useState(false);

const handleTransfer = async () => {
  if (loading) return;

  setLoading(true);

  try {
    await transferMoney();
  } finally {
    setLoading(false);
  }
};
```

This improves the user experience, but frontend protection alone is not sufficient.

**Backend: Idempotency**

For payment or banking APIs, I use an idempotency key.

```http
POST /api/transfers
Idempotency-Key: unique-request-id
```

Backend flow:

1. Check whether the key already exists for the customer.
2. If completed, return the previously stored response.
3. If the same key is currently processing, handle the retry safely.
4. If new, register the key with a database uniqueness constraint.
5. Process the transfer and save the result atomically.
6. Return the stored result for future retries.

**Example:**

A customer clicks Transfer Money twice due to a slow network.

Without idempotency:

- First request transfers ₹5,000.
- Second request may transfer another ₹5,000.

With idempotency:

- Both requests use the same key.
- Only one transfer is created.

**Senior-level point:** Idempotency is especially important when clients retry requests after timeouts, because a timeout does not necessarily mean the server failed to process the original request.


</details>

## **7. How do you implement JWT authentication and authorization?**

<details><summary>Show Answer</summary>


Authentication verifies who the user is. Authorization determines what the authenticated user is allowed to do.


</details>

### **JWT authentication flow**

**1. User logs in**

Email and password

**2. Backend verifies credentials**

Password hash comparison

**3. Backend issues access token**

Signed JWT with expiry

**4. Client sends token**

Authenticated API request

**5. Backend verifies token and permissions**

Authentication + Authorization

**JWT authentication middleware:**

```javascript
const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token required"
    });
  }

  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    next();
  } catch {
    res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}
```

**Role-based authorization:**

```javascript
function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    next();
  };
}
```

Usage:

```javascript
app.get(
  "/api/admin/users",
  authenticate,
  authorize("ADMIN"),
  getUsers
);
```

**Important security considerations:**

- Use short-lived access tokens.
- Validate token issuer, audience and allowed algorithm.
- Store signing secrets securely.
- Use refresh-token rotation and revocation where appropriate.
- Avoid storing sensitive information inside JWT payloads.
- For browser applications, consider Secure, HttpOnly, SameSite cookies and appropriate CSRF protection.

## **8. How do you secure REST APIs?**

<details><summary>Show Answer</summary>


I follow a defense-in-depth approach rather than depending on one security mechanism.

| Security measure           | Purpose                                              |
| -------------------------- | ---------------------------------------------------- |
| HTTPS                      | Encrypt communication                                |
| JWT/session authentication | Verify identity                                      |
| Authorization              | Restrict resource access                             |
| Input validation           | Reject invalid input                                 |
| Parameterized queries      | Prevent SQL injection                                |
| Password hashing           | Protect stored passwords                             |
| Rate limiting              | Reduce abuse                                         |
| CORS configuration         | Control browser cross-origin access                  |
| Helmet                     | Configure security-related HTTP headers              |
| CSRF protection            | Protect cookie-authenticated state-changing requests |
| Logging and monitoring     | Detect suspicious activity                           |

**Example using Helmet:**

```javascript
const helmet = require("helmet");

app.use(helmet());
```

**Example using request validation:**

```javascript
const { body, validationResult } =
  require("express-validator");

app.post(
  "/api/users",
  body("email").isEmail(),
  body("name").trim().notEmpty(),
  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(422).json({
        errors: errors.array()
      });
    }

    next();
  }
);
```

**Senior-level banking example:**

A customer should not be able to access another customer's account simply by changing:

```http
GET /api/accounts/ACC101
```

to:

```http
GET /api/accounts/ACC202
```

The backend must verify ownership on every request. This is protection against Broken Object Level Authorization (BOLA).


</details>

## **9. How do you handle 10,000 concurrent API requests?**

<details><summary>Show Answer</summary>


I would not try to handle all 10,000 requests by simply increasing the number of asynchronous functions in one Node.js process.

I would design the infrastructure to scale horizontally and protect downstream services.

**Architecture:**

[Why Load Balancing Matters in Node.js](https://images.openai.com/static-rsc-4/IE_8N7bzYb6J5QVCYzu0aNwpy9TfkQ6l7gwaUDjt9dzVj2jz8WZkkuXo1i0_4aIgfwmxcdaqgM1IV_4Ed_ycKBXlbazlpvdUnPjVxzBQ4ucPEpw5BaTLnn3etXN36UDvsBS4GeALX7RnBprIox7_VgB_OSIlP0DOGkOHrGWBB9E?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/why-load-balancing-matters-nodejs-sabari-b-0ydxc?utm_source=chatgpt.com)

My approach:

1. **Load balancer:** Distribute incoming requests across multiple Node.js instances.
2. **Horizontal scaling:** Run multiple instances using containers or a process manager.
3. **Database connection pooling:** Avoid opening a new database connection for every request.
4. **Redis caching:** Cache frequently requested data.
5. **Rate limiting:** Protect the application against excessive requests.
6. **Queue processing:** Move long-running tasks to background workers.
7. **Timeouts:** Set sensible timeouts for external services.
8. **Backpressure:** Limit concurrency when downstream systems are overloaded.
9. **Monitoring:** Monitor CPU, memory, Event Loop delay, latency, error rates and database connection usage.

**Example using Node.js cluster:**

```javascript
const cluster = require("node:cluster");
const os = require("node:os");

if (cluster.isPrimary) {
  const cpuCount = os.availableParallelism();

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }
} else {
  require("./server");
}
```

Each worker is a separate Node.js process with its own Event Loop.

**Senior-level point:** 10,000 concurrent connections and 10,000 requests per second are different capacity requirements. I would load-test the application to establish actual throughput and bottlenecks rather than promise a fixed capacity.


</details>

## **10. How do you implement pagination and filtering?**

<details><summary>Show Answer</summary>


Pagination helps avoid returning thousands of database records in a single API response.

There are two common approaches.


</details>

### **A. Offset-based pagination**

Request:

```http
GET /api/transactions?page=2&limit=10
```

Implementation:

```javascript
app.get("/api/transactions", async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(req.query.limit) || 10)
    );

    const skip = (page - 1) * limit;

    const transactions = await Transaction.find({
      userId: req.user.id
    })
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      page,
      limit,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
});
```

### **B. Cursor-based pagination**

Request:

```http
GET /api/transactions?cursor=transaction123&limit=10
```

Cursor pagination uses the last record's ordering key to fetch the next page.

```javascript
const query = {
  userId: req.user.id
};

if (req.query.cursor) {
  query._id = { $lt: req.query.cursor };
}

const transactions = await Transaction.find(query)
  .sort({ _id: -1 })
  .limit(10);
```

In production, the cursor should use a stable ordering, such as a combination of timestamp and unique ID, and be validated.

| Offset pagination               | Cursor pagination                          |
| ------------------------------- | ------------------------------------------ |
| Easy to implement               | Slightly more complex                      |
| Good for smaller datasets       | Good for large datasets                    |
| Large offsets can be slow       | Efficient indexed continuation             |
| Records can shift between pages | More stable for continuously changing data |

**Filtering example:**

```http
GET /api/transactions?status=SUCCESS&type=CREDIT
```

Always validate allowed filter fields and values. Never pass arbitrary user-provided query objects directly into a database query.

## **11. How do you optimize slow database queries?**

<details><summary>Show Answer</summary>


I follow a measurement-first approach.

1. Identify the slow API using logs and APM.
2. Inspect the actual database query.
3. Check whether appropriate indexes exist.
4. Analyze the execution plan.
5. Fetch only required fields.
6. Avoid unnecessary database calls.
7. Use pagination.
8. Optimize joins and aggregations.
9. Consider caching frequently accessed data.

**Example:**

Slow query:

```javascript
const transactions = await Transaction.find({
  userId: req.user.id
});
```

Improved query:

```javascript
const transactions = await Transaction.find({
  userId: req.user.id
})
  .select("amount status createdAt")
  .sort({ createdAt: -1 })
  .limit(20)
  .lean();
```

Create a suitable compound index:

```javascript
transactionSchema.index({
  userId: 1,
  createdAt: -1
});
```

Use MongoDB `explain("executionStats")` to inspect query execution.

**Senior-level point:** An index improves reads but adds storage and write overhead. I would create indexes based on real query patterns, not blindly index every field.


</details>

## **12. How do you implement API rate limiting?**

<details><summary>Show Answer</summary>


Rate limiting controls how many requests a client can make within a defined time window.

For example, a login API might allow only a limited number of attempts per account or client within a given period.

**Using express-rate-limit:**

```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many login attempts. Try again later."
  }
});

app.post("/api/login", loginLimiter, loginController);
```

**How it works:**

- Identify the client using an appropriate key.
- Count requests during the time window.
- Reject requests when the limit is exceeded.
- Reset or expire the counter.

**Senior-level point:**

For multiple Node.js instances, use a shared store such as Redis. An in-memory counter in each process cannot enforce a consistent global limit.

For banking applications, I would also consider account-based limits, IP-based limits, device signals and progressive delays. Configure trusted proxy handling carefully so clients cannot spoof their IP address.


</details>

## **13. How do you handle database transactions?**

<details><summary>Show Answer</summary>


A database transaction ensures that multiple database operations succeed or fail together.

I follow the ACID properties:

| Property    | Meaning                                                            |
| ----------- | ------------------------------------------------------------------ |
| Atomicity   | All operations succeed or none                                     |
| Consistency | Data remains valid                                                 |
| Isolation   | Concurrent transactions don't produce invalid intermediate results |
| Durability  | Committed changes persist                                          |

**Banking example:**

Customer transfers ₹5,000 from Account A to Account B.

```plaintext
Account A: ₹20,000
Account B: ₹10,000

Debit Account A: -₹5,000
Credit Account B: +₹5,000

Final:
Account A: ₹15,000
Account B: ₹15,000
```

If the credit operation fails, the debit must be rolled back.

**Example using MongoDB and Mongoose:**

```javascript
const session = await mongoose.startSession();

try {
  await session.withTransaction(async () => {
    await Account.updateOne(
      {
        accountNumber: "ACC101",
        balance: { $gte: 5000 }
      },
      {
        $inc: { balance: -5000 }
      },
      { session }
    );

    await Account.updateOne(
      { accountNumber: "ACC202" },
      { $inc: { balance: 5000 } },
      { session }
    );
  });

  console.log("Transfer successful");

} catch (error) {
  console.error("Transaction failed", error);

} finally {
  await session.endSession();
}
```

For production, check the result of both updates and throw an error if either operation does not modify exactly one expected account. Also validate ownership and use idempotency.

**Senior-level point:** Transactions provide atomicity, but they do not automatically solve every concurrency problem. I also consider conditional updates, transaction isolation, write conflicts and retry handling.


</details>

## **14. How do you implement caching using Redis?**

<details><summary>Show Answer</summary>


Redis is an in-memory data store commonly used for caching frequently accessed information.

For example, a banking dashboard may frequently request customer account details. Instead of querying the database for every request, I can cache the response in Redis.

**Architecture:**

**React Application**

**Node.js API**

**Redis**

Cache hit

**Database**

Cache miss

**Example using node-redis:**

```bash
npm install redis
```

```javascript
const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL
});

redisClient.on("error", console.error);

await redisClient.connect();
```

**Cache-aside implementation:**

```javascript
async function getAccountDetails(accountId) {
  const cacheKey = `account:${accountId}`;

  // 1. Check Redis
  const cachedData = await redisClient.get(cacheKey);

  if (cachedData) {
    return JSON.parse(cachedData);
  }

  // 2. Fetch from database
  const account = await Account.findOne({
    accountNumber: accountId
  }).lean();

  if (!account) {
    return null;
  }

  // 3. Store in Redis
  await redisClient.set(
    cacheKey,
    JSON.stringify(account),
    { EX: 300 }
  );

  return account;
}
```

**Cache invalidation:**

Whenever account data changes, invalidate or update the corresponding cache key.

```javascript
await Account.updateOne(
  { accountNumber: accountId },
  { $set: { status: "ACTIVE" } }
);

await redisClient.del(`account:${accountId}`);
```

**Senior-level considerations:**

- TTL to prevent stale cache entries.
- Cache invalidation after updates.
- Cache stampede prevention.
- Redis connection failures and fallback behavior.
- Avoid caching sensitive financial information without an appropriate security and isolation strategy.
- Don't use cached balances as the source of truth for financial transactions.


</details>

## **15. How do you structure a scalable Node.js application?**

<details><summary>Show Answer</summary>


I prefer a modular, layered architecture that separates routing, controllers, business logic, database access and infrastructure concerns.

**Recommended folder structure:**

```plaintext
src/
│
├── config/
│   ├── database.js
│   └── redis.js
│
├── modules/
│   ├── auth/
│   │   ├── auth.routes.js
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   └── auth.validation.js
│   │
│   ├── accounts/
│   │   ├── account.routes.js
│   │   ├── account.controller.js
│   │   ├── account.service.js
│   │   ├── account.repository.js
│   │   └── account.validation.js
│   │
│   └── transfers/
│       ├── transfer.routes.js
│       ├── transfer.controller.js
│       ├── transfer.service.js
│       ├── transfer.repository.js
│       └── transfer.validation.js
│
├── middlewares/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   └── rateLimit.middleware.js
│
├── utils/
│   ├── logger.js
│   └── response.js
│
├── app.js
└── server.js
```

**Layer responsibilities:**

| Layer        | Responsibility                      |
| ------------ | ----------------------------------- |
| Routes       | API endpoint definitions            |
| Controllers  | HTTP request and response           |
| Services     | Business logic                      |
| Repositories | Database operations                 |
| Middleware   | Authentication, validation, logging |
| Config       | Database and Redis configuration    |
| Utils        | Common reusable utilities           |

**Example request flow:**

```plaintext
POST /api/transfers
        |
        v
Transfer Route
        |
        v
Authentication Middleware
        |
        v
Validation Middleware
        |
        v
Transfer Controller
        |
        v
Transfer Service
        |
        v
Transfer Repository
        |
        v
Database
```


</details>

### **How I would make it scalable**

1. Keep modules independent and maintain clear interfaces.
2. Use dependency injection where it improves testability.
3. Use database connection pooling.
4. Implement Redis caching where appropriate.
5. Use queues for background processing.
6. Implement structured logging and centralized error handling.
7. Write unit, integration and API tests.
8. Use Docker and CI/CD for deployment.
9. Scale horizontally behind a load balancer.
10. Monitor application health and performance.

**Senior-level point:** I would start with a modular monolith rather than immediately introducing microservices. I would extract services when independent scaling, deployment, ownership or business boundaries justify the additional operational complexity.

## **Final revision – 15 questions and key concepts**

| #   | Interview question    | Key concept                  |
| --- | --------------------- | ---------------------------- |
| 1   | Event Loop            | Non-blocking I/O             |
| 2   | Multiple requests     | Concurrency                  |
| 3   | Async errors          | Try/catch                    |
| 4   | Centralized errors    | Express middleware           |
| 5   | Timer functions       | Event Loop scheduling        |
| 6   | Duplicate requests    | Idempotency                  |
| 7   | JWT                   | Authentication and RBAC      |
| 8   | REST security         | Defense in depth             |
| 9   | 10,000 requests       | Horizontal scaling           |
| 10  | Pagination            | Offset and cursor            |
| 11  | Slow queries          | Indexing and query plans     |
| 12  | Rate limiting         | Redis and request limits     |
| 13  | Transactions          | ACID                         |
| 14  | Caching               | Redis and cache invalidation |
| 15  | Scalable architecture | Modular design               |

## **Mock interview – test your understanding**

Let's test these concepts at senior developer level.

**Senior Node.js knowledge check**

0/5 answered

**1. Node.js receives a request that takes 5 seconds to fetch data from MongoDB. Can it process another request while waiting?**

No, it blocks the Event Loop

Yes, because database I/O is asynchronous

Only by creating a new thread for every request

Only when using cluster

**2. Two customers' requests try to withdraw ₹8,000 and ₹7,000 from an account with ₹10,000. What is the strongest basic protection?**

Check balance in React

Use setTimeout

Use an atomic conditional database update and transaction

Use console.log

**3. A payment API times out, and the client retries. How do you prevent a second payment?**

Use GET instead of POST

Use an idempotency key with a unique database constraint

Disable the submit button only

Increase the timeout

**4. You run four Node.js instances behind a load balancer. Where should a shared rate-limit counter live?**

In each process's local variable

In the browser

In a shared store such as Redis

In console logs

**5. Which architecture would you generally start with for a growing backend when microservices are not yet justified?**

A modular monolith

One database per API endpoint

A separate microservice for every function

A single giant controller

Submit answers

# **Preventing race conditions in Node.js – Banking API**

This is a very important Senior Node.js interview question. The problem is called a **Race Condition**.

Both requests read the same initial balance of ₹10,000. If we check the balance in JavaScript and then update it separately, both requests might pass the balance check.

## **1. Understand the problem**

**Initial account balance**

# **₹10,000**

**Request A**

# **₹8,000**

Transfer amount

**Request B**

# **₹7,000**

Transfer amount

Total requested: ₹15,000

Both requests cannot succeed because the account has only ₹10,000.

### **What goes wrong without concurrency control?**

| Execution | Request A               | Request B               |
| --------- | ----------------------- | ----------------------- |
| 1         | Reads ₹10,000           |                         |
| 2         |                         | Reads ₹10,000           |
| 3         | Checks ₹10,000 ≥ ₹8,000 |                         |
| 4         |                         | Checks ₹10,000 ≥ ₹7,000 |
| 5         | Deducts ₹8,000          |                         |
| 6         |                         | Deducts ₹7,000          |

Both requests pass the initial check. Depending on the update implementation, this can cause a lost update or an incorrect negative balance.

## **2. Best solution: Atomic conditional update**

Instead of reading the balance first and updating it later, perform the balance condition and deduction in a single database operation.

**MongoDB example:**

```javascript
const result = await Account.updateOne(
  {
    accountNumber: "ACC101",
    userId: authenticatedUserId,
    balance: { $gte: amount }
  },
  {
    $inc: {
      balance: -amount
    }
  }
);

if (result.modifiedCount !== 1) {
  throw new Error("Insufficient balance");
}
```

**Why does this work?**

MongoDB guarantees atomicity for a single-document update.

The balance condition is evaluated as part of the update itself.

### **Execution example**

**Initial balance: ₹10,000**

**Request A – ₹8,000**

Success

Atomic condition passes. New balance = ₹2,000.

**Request B – ₹7,000**

Rejected

Condition ₹2,000 ≥ ₹7,000 fails.

**Final balance**

# **₹2,000**

If Request B gets the database update first, B succeeds and A fails instead. Either way, only one request succeeds.

## **3. What if money must be transferred between two accounts?**

An atomic update protects the source account from overdrawing, but a money transfer involves at least two account updates.

We need a database transaction.

```javascript
async function transferMoney({
  fromAccount,
  toAccount,
  userId,
  amount
}) {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {

      // 1. Debit source account atomically.
      const debit = await Account.updateOne(
        {
          accountNumber: fromAccount,
          userId,
          balance: { $gte: amount }
        },
        {
          $inc: { balance: -amount }
        },
        { session }
      );

      if (debit.modifiedCount !== 1) {
        throw new Error("Insufficient balance");
      }

      // 2. Credit destination account.
      const credit = await Account.updateOne(
        {
          accountNumber: toAccount,
          status: "ACTIVE"
        },
        {
          $inc: { balance: amount }
        },
        { session }
      );

      if (credit.modifiedCount !== 1) {
        throw new Error("Destination account not found");
      }

      // 3. Save transaction record.
      await Transfer.create([{
        fromAccount,
        toAccount,
        amount,
        status: "SUCCESS"
      }], { session });

    });

    return { message: "Transfer successful" };

  } finally {
    await session.endSession();
  }
}
```

If crediting the destination fails, the debit is rolled back.

For production, also add idempotency keys, request validation, account ownership checks for both accounts, and transaction retry handling.

## **4. Other concurrency-control approaches**

| Approach             | How it works                                              |
| -------------------- | --------------------------------------------------------- |
| Atomic update        | Checks condition and updates in one operation             |
| Database transaction | Makes multiple updates succeed or fail together           |
| Optimistic locking   | Uses a version number to detect concurrent changes        |
| Pessimistic locking  | Locks records while a transaction is executing            |
| Idempotency          | Prevents duplicate processing of the same logical request |

### **Optimistic locking example**

```sql
UPDATE accounts
SET balance = balance - 8000,
    version = version + 1
WHERE account_id = 'ACC101'
  AND balance >= 8000
  AND version = 1;
```

If another request has already changed the version, this update affects zero rows and must be rejected or retried safely.

## **5. Interview-ready answer**

This is a race condition caused by concurrent requests accessing and modifying the same account balance.

I would not rely on checking the balance in application code and then updating it separately, because both requests could read the same initial balance and pass the validation.

Instead, I would use an atomic conditional database update. For example, in MongoDB, I would use `updateOne()` with a condition that the account balance must be greater than or equal to the transfer amount, along with `$inc` to deduct the amount.

Because the condition and update happen atomically, only one request can successfully deduct money when the available balance is insufficient for both requests.

For a complete money transfer involving debit and credit operations, I would use a database transaction so that both operations succeed together or roll back together.

I would also implement idempotency keys to prevent duplicate transfers and maintain proper transaction records.

My primary focus would be preventing negative balances, maintaining data consistency and ensuring financial operations are safe under concurrent requests.

## **6. Follow-up interview question**

**What is the difference between optimistic locking and pessimistic locking?**

And in a banking application with thousands of concurrent transactions, which approach would you choose and why?
