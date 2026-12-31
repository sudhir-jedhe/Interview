# **Complete REST API Development with Node.js**

Let's use your HTTP Status Codes image as the starting point and build a practical **REST API using Node.js, Express.js and PostgreSQL**.

We'll approach this like a senior backend developer building an API for a real-world application, such as a financial dashboard or transaction management system.

By the end, you'll understand:

1. REST API fundamentals.
2. HTTP methods and status codes.
3. Node.js and Express project setup.
4. CRUD API development.
5. Request validation.
6. Middleware and centralized error handling.
7. Authentication and authorization.
8. Database integration.
9. Pagination, filtering and sorting.
10. Security, logging and testing.
11. Production deployment considerations.

## **1. Understand the HTTP status codes**

First, let's correct two mistakes in the uploaded infographic:

- `204` means **No Content**, not `200`.
- `503` means **Service Unavailable**, not `502`.

Here is the correct reference.

### **2xx – Success**

| Status | Name       | When to use                                  |
| ------ | ---------- | -------------------------------------------- |
| 200    | OK         | Request succeeded                            |
| 201    | Created    | Resource successfully created                |
| 202    | Accepted   | Request accepted for asynchronous processing |
| 204    | No Content | Request succeeded; no response body          |

Examples:

```javascript
// GET
res.status(200).json({
  message: "Transactions fetched",
  data: transactions,
});

// POST
res.status(201).json({
  message: "Transaction created",
  data: transaction,
});

// Async processing
res.status(202).json({
  message: "Report generation started",
  jobId: "job-123",
});

// DELETE
res.status(204).end();
```

### **3xx – Redirection and caching**

| Status | Name              | When to use                    |
| ------ | ----------------- | ------------------------------ |
| 301    | Moved Permanently | Resource permanently moved     |
| 302    | Found             | Temporary redirect             |
| 304    | Not Modified      | Cached resource is still valid |

Example:

```http
HTTP/1.1 304 Not Modified
ETag: "abc123"
```

A browser can reuse its cached representation rather than downloading it again.

### **4xx – Client errors**

| Status | Name                  | When to use                                   |
| ------ | --------------------- | --------------------------------------------- |
| 400    | Bad Request           | Invalid request structure or parameters       |
| 401    | Unauthorized          | Missing or invalid authentication             |
| 403    | Forbidden             | Authenticated user lacks permission           |
| 404    | Not Found             | Resource does not exist                       |
| 405    | Method Not Allowed    | HTTP method unsupported for endpoint          |
| 408    | Request Timeout       | Server did not receive the request in time    |
| 409    | Conflict              | Request conflicts with current resource state |
| 422    | Unprocessable Content | Request content fails semantic validation     |
| 429    | Too Many Requests     | Rate limit exceeded                           |

### **5xx – Server errors**

| Status | Name                  | When to use                                          |
| ------ | --------------------- | ---------------------------------------------------- |
| 500    | Internal Server Error | Unexpected server error                              |
| 501    | Not Implemented       | Server does not support the requested functionality  |
| 502    | Bad Gateway           | Gateway received an invalid upstream response        |
| 503    | Service Unavailable   | Server temporarily cannot handle requests            |
| 504    | Gateway Timeout       | Gateway did not receive an upstream response in time |

**Senior interview point:** Don't return `200` for every outcome. Choose status codes according to the actual result of the operation.

## **2. Understand REST API architecture**

Example API for a transaction management application:

**React Frontend**

HTTP request / response

**Node.js + Express API**

Routes and middleware

**Controller**

Handles HTTP request and response

**Service**

Business logic and rules

**Repository / Database Layer**

Database queries using PostgreSQL

**PostgreSQL Database**

Persistent application data

Why separate these layers?

| Layer      | Responsibility                      |
| ---------- | ----------------------------------- |
| Routes     | Define API endpoints                |
| Middleware | Authentication, validation, logging |
| Controller | Handle HTTP requests and responses  |
| Service    | Business logic                      |
| Repository | Database operations                 |
| Database   | Persist application data            |

For a small application, some layers can be combined. For a larger application, separation makes testing and maintenance easier.

## **3. Create a Node.js project**

We'll use:

- Node.js – JavaScript runtime.
- Express – HTTP framework.
- PostgreSQL – relational database.
- `pg` – PostgreSQL driver.
- Zod – request validation.
- `dotenv` – environment configuration.
- Helmet – security headers.
- `express-rate-limit` – rate limiting.
- Pino HTTP – request logging.

### **Step 1: Initialize the project**

```bash
mkdir transaction-api
cd transaction-api

npm init -y
```

Install dependencies:

```bash
npm install express pg dotenv zod helmet cors express-rate-limit pino-http
```

Install development dependencies:

```bash
npm install -D nodemon
```

Update `package.json`:

```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

### **Step 2: Project folder structure**

```plaintext
transaction-api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── transaction.controller.js
│   │
│   ├── services/
│   │   └── transaction.service.js
│   │
│   ├── repositories/
│   │   └── transaction.repository.js
│   │
│   ├── routes/
│   │   └── transaction.routes.js
│   │
│   ├── middleware/
│   │   ├── error.middleware.js
│   │   └── validate.middleware.js
│   │
│   ├── validators/
│   │   └── transaction.validator.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .gitignore
└── package.json
```

### **Step 3: Environment variables**

`.env`

```env
PORT=5000

DATABASE_URL=postgresql://postgres:password@localhost:5432/finance_db

NODE_ENV=development
```

`.gitignore`

```plaintext
node_modules
.env
coverage
```

Never commit actual database credentials or production secrets to Git.

## **4. Database design**

Create a PostgreSQL database:

```sql
CREATE DATABASE finance_db;
```

Create a transactions table:

```sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    description VARCHAR(255) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    type VARCHAR(20) NOT NULL
        CHECK (type IN ('income', 'expense')),
    category VARCHAR(100) NOT NULL,
    transaction_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

Add an index for common user/date queries:

```sql
CREATE INDEX idx_transactions_user_date
ON transactions(user_id, transaction_date DESC, id DESC);
```

Why use an index?

Without an appropriate index, the database may scan many rows to find a user's transactions.

With an index, it can locate matching records more efficiently.

### **Step 5: Database connection**

`src/config/db.js`

```javascript
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on("error", (error) => {
  console.error("Unexpected database pool error:", error);
});
```

A connection pool reuses database connections instead of creating a new connection for every API request.

## **5. Design REST API endpoints**

Before writing code, define the API contract.

Base URL:

```plaintext
/api/v1/transactions
```

| Method | Endpoint            | Purpose                      | Success |
| ------ | ------------------- | ---------------------------- | ------- |
| GET    | `/transactions`     | Get all transactions         | 200     |
| GET    | `/transactions/:id` | Get one transaction          | 200     |
| POST   | `/transactions`     | Create transaction           | 201     |
| PUT    | `/transactions/:id` | Replace transaction          | 200     |
| PATCH  | `/transactions/:id` | Partially update transaction | 200     |
| DELETE | `/transactions/:id` | Delete transaction           | 204     |

Example request:

```http
POST /api/v1/transactions
Content-Type: application/json
```

Body:

```json
{
  "description": "Monthly salary",
  "amount": 75000,
  "type": "income",
  "category": "Salary"
}
```

Example response:

```json
{
  "success": true,
  "message": "Transaction created successfully",
  "data": {
    "id": "b7d4c0a1-1234-4567-8901-123456789abc",
    "description": "Monthly salary",
    "amount": "75000.00",
    "type": "income",
    "category": "Salary"
  }
}
```

Notice that PostgreSQL `NUMERIC` values commonly arrive in Node.js as strings. This helps avoid silently losing decimal precision.

## **6. Request validation using Zod**

Never trust frontend input.

Even if React validates a form, a user can call your API directly.

`src/validators/transaction.validator.js`

```javascript
import { z } from "zod";

export const createTransactionSchema = z.object({
  description: z.string().trim().min(1).max(255),

  amount: z.number().positive().finite(),

  type: z.enum(["income", "expense"]),

  category: z.string().trim().min(1).max(100),
});

export const updateTransactionSchema = createTransactionSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });
```

### **Validation middleware**

`src/middleware/validate.middleware.js`

```javascript
export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(422).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    req.validatedBody = result.data;
    next();
  };
}
```

Why use `req.validatedBody`?

It ensures controllers and services work with validated, parsed data rather than repeatedly trusting `req.body`.

## **7. Build the repository layer**

`src/repositories/transaction.repository.js`

The repository contains database queries.

```javascript
import { pool } from "../config/db.js";
import crypto from "node:crypto";

export async function findAll(userId) {
  const result = await pool.query(
    `SELECT id, description, amount, type, category,
            transaction_date, created_at
     FROM transactions
     WHERE user_id = $1
     ORDER BY transaction_date DESC, id DESC`,
    [userId],
  );

  return result.rows;
}

export async function findById(id, userId) {
  const result = await pool.query(
    `SELECT *
     FROM transactions
     WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );

  return result.rows[0] ?? null;
}

export async function create(data, userId) {
  const id = crypto.randomUUID();

  const result = await pool.query(
    `INSERT INTO transactions
      (id, user_id, description, amount, type, category)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [id, userId, data.description, data.amount, data.type, data.category],
  );

  return result.rows[0];
}

export async function update(id, userId, data) {
  const result = await pool.query(
    `UPDATE transactions
     SET
       description = COALESCE($3, description),
       amount = COALESCE($4, amount),
       type = COALESCE($5, type),
       category = COALESCE($6, category),
       updated_at = NOW()
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [
      id,
      userId,
      data.description ?? null,
      data.amount ?? null,
      data.type ?? null,
      data.category ?? null,
    ],
  );

  return result.rows[0] ?? null;
}

export async function remove(id, userId) {
  const result = await pool.query(
    `DELETE FROM transactions
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [id, userId],
  );

  return result.rowCount > 0;
}
```

**Important:** These queries use parameterized SQL. Never concatenate untrusted user input into SQL strings.

Also, the example uses a fixed user ID only later in the controller until authentication is implemented. In a real API, always obtain it from a verified authenticated identity.

## **8. Build the service layer**

`src/services/transaction.service.js`

The service handles business logic.

```javascript
import * as repository from "../repositories/transaction.repository.js";

export async function getTransactions(userId) {
  return repository.findAll(userId);
}

export async function getTransaction(id, userId) {
  const transaction = await repository.findById(id, userId);

  if (!transaction) {
    const error = new Error("Transaction not found");
    error.statusCode = 404;
    throw error;
  }

  return transaction;
}

export async function createTransaction(data, userId) {
  return repository.create(data, userId);
}

export async function updateTransaction(id, userId, data) {
  const transaction = await repository.update(id, userId, data);

  if (!transaction) {
    const error = new Error("Transaction not found");
    error.statusCode = 404;
    throw error;
  }

  return transaction;
}

export async function deleteTransaction(id, userId) {
  const deleted = await repository.remove(id, userId);

  if (!deleted) {
    const error = new Error("Transaction not found");
    error.statusCode = 404;
    throw error;
  }
}
```

Why put business logic in a service?

Imagine you later add:

- Transaction limits.
- Account balance checks.
- Category rules.
- Monthly spending restrictions.
- Audit logging.

These belong in the service/domain layer rather than being scattered across HTTP controllers.

## **9. Build the controller layer**

`src/controllers/transaction.controller.js`

The controller translates service results into HTTP responses.

```javascript
import * as service from "../services/transaction.service.js";

export async function getAll(req, res) {
  const data = await service.getTransactions(req.user.id);

  res.status(200).json({
    success: true,
    data,
  });
}

export async function getOne(req, res) {
  const data = await service.getTransaction(req.params.id, req.user.id);

  res.status(200).json({
    success: true,
    data,
  });
}

export async function create(req, res) {
  const data = await service.createTransaction(req.validatedBody, req.user.id);

  res.status(201).json({
    success: true,
    message: "Transaction created successfully",
    data,
  });
}

export async function update(req, res) {
  const data = await service.updateTransaction(
    req.params.id,
    req.user.id,
    req.validatedBody,
  );

  res.status(200).json({
    success: true,
    message: "Transaction updated successfully",
    data,
  });
}

export async function remove(req, res) {
  await service.deleteTransaction(req.params.id, req.user.id);

  res.status(204).end();
}
```

These controllers assume authentication middleware sets `req.user.id`. We'll add that middleware in the authentication section.

## **10. Build routes**

`src/routes/transaction.routes.js`

```javascript
import express from "express";

import * as controller from "../controllers/transaction.controller.js";

import { validate } from "../middleware/validate.middleware.js";

import {
  createTransactionSchema,
  updateTransactionSchema,
} from "../validators/transaction.validator.js";

const router = express.Router();

router.get("/", controller.getAll);

router.get("/:id", controller.getOne);

router.post("/", validate(createTransactionSchema), controller.create);

router.put("/:id", validate(createTransactionSchema), controller.update);

router.patch("/:id", validate(updateTransactionSchema), controller.update);

router.delete("/:id", controller.remove);

export default router;
```

We will add authentication middleware to these routes later.

## **11. Middleware in Express**

Middleware is a function that executes during the request-response lifecycle.

A middleware can:

- Read or modify the request.
- Validate data.
- Authenticate users.
- Authorize access.
- Log requests.
- Pass control using `next()`.
- Return a response.
- Forward errors using `next(error)`.

### **Middleware execution flow**

1

**Incoming HTTP request**

2

**Request logger**

3

**CORS and security headers**

4

**JSON body parser**

5

**Authentication middleware**

6

**Validation middleware**

7

**Route controller**

8

**Service and database**

9

**HTTP response**

### **Types of middleware**

| Type              | Example                 |
| ----------------- | ----------------------- |
| Application-level | `app.use()`             |
| Router-level      | `router.use()`          |
| Built-in          | `express.json()`        |
| Third-party       | `cors()`, `helmet()`    |
| Error-handling    | `(err, req, res, next)` |

### **Authentication middleware**

For the next example, assume the application uses signed JWT access tokens.

```javascript
// middleware/auth.middleware.js

import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  const token = header.slice(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
      issuer: "https://auth.example.com",
      audience: "financial-api",
    });

    req.user = {
      id: payload.sub,
      role: payload.role,
    };

    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}
```

### **Authorization middleware**

Authentication verifies identity. Authorization verifies permission.

```javascript
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission",
      });
    }

    next();
  };
}
```

Usage:

```javascript
router.delete("/:id", authenticate, authorize("admin"), controller.remove);
```

Important: Role-based checks are not enough for every application. You must also check ownership and resource-level permissions. For example, a customer should only access their own transactions.

## **12. Centralized error handling**

A common beginner mistake is handling errors differently in every controller.

Instead, create one centralized error middleware.

`src/middleware/error.middleware.js`

```javascript
export function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);

  error.statusCode = 404;

  next(error);
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? "Internal server error" : err.message,
  });
}
```

Why centralize error handling?

- Consistent error responses.
- Less repeated `try/catch`.
- Easier monitoring.
- Easier debugging.
- Prevents exposing internal implementation details.

**Express version detail:** Express 5 automatically forwards rejected promises from async route handlers to error middleware. With Express 4, use `try/catch` with `next(error)` or an async wrapper.

## **13. Create the Express application**

`src/app.js`

```javascript
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import pinoHttp from "pino-http";

import transactionRoutes from "./routes/transaction.routes.js";

import { notFound, errorHandler } from "./middleware/error.middleware.js";

import { authenticate } from "./middleware/auth.middleware.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(
  express.json({
    limit: "100kb",
  }),
);

app.use(pinoHttp());

app.use(
  "/api/",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  }),
);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
  });
});

app.use("/api/v1/transactions", authenticate, transactionRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
```

The CORS configuration above is illustrative. Configure the exact frontend origins for each environment. CORS is not authentication or authorization.

Also, the in-memory rate limiter shown here is suitable as a starting point for a single instance. A horizontally scaled production application generally needs a shared rate-limit store.

### **Start the server**

`src/server.js`

```javascript
import app from "./app.js";
import { pool } from "./config/db.js";

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

async function shutdown(signal) {
  console.log(`${signal} received`);

  server.close(async () => {
    try {
      await pool.end();
      process.exit(0);
    } catch (error) {
      console.error("Shutdown failed", error);
      process.exit(1);
    }
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
```

One additional production consideration: configure a shutdown timeout so the process does not wait indefinitely for outstanding requests.

## **14. Pagination, filtering and sorting**

Suppose your application has 100,000 transactions.

You should not return all 100,000 records in one API response.

Instead, support pagination.

Example:

```http
GET /api/v1/transactions?page=1&limit=20
```

### **Offset pagination**

```javascript
const page = Math.max(1, Number(req.query.page) || 1);

const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

const offset = (page - 1) * limit;
```

SQL:

```sql
SELECT *
FROM transactions
WHERE user_id = $1
ORDER BY transaction_date DESC, id DESC
LIMIT $2 OFFSET $3;
```

Response:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 250,
    "totalPages": 13
  }
}
```

### **Filtering**

Example:

```http
GET /api/v1/transactions?type=expense
```

SQL:

```sql
SELECT *
FROM transactions
WHERE user_id = $1
  AND type = $2;
```

### **Sorting**

Example:

```http
GET /api/v1/transactions?sortBy=amount&order=desc
```

Never directly interpolate user-supplied SQL column names.

Use an allowlist:

```javascript
const allowedColumns = ["amount", "transaction_date", "created_at"];

const sortBy = allowedColumns.includes(req.query.sortBy)
  ? req.query.sortBy
  : "transaction_date";

const order = req.query.order === "asc" ? "ASC" : "DESC";
```

Then construct the SQL using only the allowlisted identifier and the fixed `ASC`/`DESC` values.

### **Cursor pagination**

For large datasets, cursor pagination is often more stable and efficient than high-offset pagination.

Example:

```http
GET /api/v1/transactions?limit=20&cursor=2026-12-01T10:00:00Z
```

A real cursor should encode the complete ordering key, such as `(transaction_date, id)`, to avoid ambiguity when multiple records share the same timestamp.

## **15. API security checklist**

| Security area  | Protection                                     |
| -------------- | ---------------------------------------------- |
| SQL injection  | Parameterized SQL                              |
| XSS            | Safe output encoding and sanitization          |
| CSRF           | SameSite cookies, CSRF tokens where applicable |
| Authentication | Verified JWT or secure sessions                |
| Authorization  | Role and resource-level permission checks      |
| Brute force    | Login rate limiting                            |
| Sensitive data | Avoid logging passwords and tokens             |
| Transport      | HTTPS                                          |
| HTTP headers   | Helmet and appropriate CSP                     |
| Input          | Zod validation                                 |
| Secrets        | Environment variables and secret manager       |
| Dependencies   | Dependency scanning and updates                |
| Request size   | Body-size limits                               |

For a financial API, additional important controls include audit trails, transaction idempotency, strong access controls and reconciliation.

## **16. Test APIs using Postman**

Once your server is running, use Postman to test the endpoints.

**API testing examples**

GET

**200 OK**

/api/v1/transactions

Fetch all transactions

GET

**404 Not Found**

/api/v1/transactions/:id

Fetch a missing transaction

POST

**201 Created**

/api/v1/transactions

Create a transaction

PATCH

**200 OK**

/api/v1/transactions/:id

Update a transaction

DELETE

**204 No Content**

/api/v1/transactions/:id

Delete a transaction

GET

**401 Unauthorized**

/api/v1/transactions

Request without authentication

For automated testing, consider:

- Jest or Vitest for unit tests.
- Supertest for HTTP integration tests.
- Testcontainers for integration tests against a real PostgreSQL database.

Example integration test:

```javascript
import request from "supertest";
import app from "../src/app.js";

describe("Health API", () => {
  it("should return 200", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
```

## **17. API request lifecycle – complete example**

Let's trace what happens when React calls your transaction API.

```http
POST /api/v1/transactions
Authorization: Bearer ACCESS_TOKEN
Content-Type: application/json
```

Request:

```json
{
  "description": "Electricity bill",
  "amount": 2500,
  "type": "expense",
  "category": "Utilities"
}
```

Execution sequence:

1. Express receives the HTTP request.
2. Helmet adds security headers.
3. CORS middleware checks the requesting origin.
4. JSON middleware parses the body.
5. Rate limiter checks request frequency.
6. Authentication middleware verifies the access token.
7. Zod validates the request body.
8. Controller receives the validated data.
9. Service executes business rules.
10. Repository executes parameterized SQL.
11. PostgreSQL creates the record.
12. Controller returns `201 Created`.
13. React receives the response and updates its UI.

## **18. Important API development scenarios**

These are common senior Node.js interview questions.

| Scenario                        | Expected handling               |
| ------------------------------- | ------------------------------- |
| User sends invalid JSON         | 400 Bad Request                 |
| Required field missing          | 422 Unprocessable Content       |
| User is not logged in           | 401 Unauthorized                |
| User lacks permission           | 403 Forbidden                   |
| Transaction doesn't exist       | 404 Not Found                   |
| Duplicate transaction reference | 409 Conflict                    |
| Too many requests               | 429 Too Many Requests           |
| Database connection unavailable | 503 or appropriate server error |
| Unexpected backend exception    | 500 Internal Server Error       |
| Upstream service times out      | 504 when acting as a gateway    |

A few important distinctions:

- `401` means authentication is missing or invalid.
- `403` means the user is authenticated but not permitted.
- `404` means the requested resource cannot be found.
- `409` means the operation conflicts with current state.
- `500` means an unexpected server-side failure.

### **What happens if the database is down?**

Your application should:

1. Stop accepting operations that require the database.
2. Return a controlled error response.
3. Log the internal error.
4. Alert monitoring systems.
5. Recover when the database becomes available.

Do not return raw database errors or connection strings to the frontend.

### **What happens if the client submits a request twice?**

For ordinary read operations, this usually isn't a problem.

For important business operations, such as payments or order creation, implement idempotency.

Example:

```http
POST /api/v1/payments
Idempotency-Key: 8d8f-1234-payment
```

The backend should persist the key and operation result, with an appropriate uniqueness constraint and transaction strategy.

If the same key is received again, return the original result rather than creating a second payment.

**Important:** Disabling a React button is useful UX, but backend idempotency is what protects the business operation.

## **19. Production deployment architecture**

A typical deployment looks like this:

**React Frontend**

Static files served through CDN

**Load Balancer / API Gateway**

TLS, routing and request limits

**Node API 1**

**Node API 2**

**PostgreSQL**

Persistent data

**Redis**

Cache and shared coordination

Production considerations:

- Dockerize the Node application.
- Store secrets in a secret manager.
- Use health and readiness endpoints.
- Use database migrations.
- Configure connection pools carefully.
- Add structured logging.
- Monitor API latency and error rates.
- Use graceful shutdown.
- Configure backups and database recovery.
- Deploy using rolling, blue-green or canary strategies.

## **20. Complete API development learning roadmap**

Here is the recommended sequence for mastering Node.js REST API development.

**Node.js API mastery checklist**

0/12 completed

**1. Node.js Fundamentals**

Event loop, asynchronous programming, modules, streams, buffers, Worker Threads

**2. Express Fundamentals**

Server creation, routing, middleware, request and response lifecycle

**3. REST API Design**

HTTP methods, status codes, naming, response formats, versioning

**4. Database Integration**

PostgreSQL, SQL, joins, indexes, transactions, connection pooling

**5. CRUD API Development**

GET, POST, PUT, PATCH, DELETE, repository and service layers

**6. Validation and Error Handling**

Zod, centralized errors, custom errors, async error handling

**7. Authentication and Authorization**

JWT, sessions, refresh rotation, RBAC, resource permissions

**8. API Security**

SQL injection, XSS, CSRF, CORS, rate limiting, security headers

**9. Advanced API Features**

Pagination, filtering, sorting, caching, file uploads, idempotency

**10. Testing**

Unit tests, integration tests, mocks, Supertest, database tests

**11. Performance and Scalability**

Redis, query optimization, event loop monitoring, queues, clustering

**12. Production Deployment**

Docker, CI/CD, AWS, observability, health checks, rollback

Reset progress

## **What you should be able to build independently**

At the end of this roadmap, aim to implement these five projects:

1. **User Management API:** Registration, login, JWT, refresh token rotation, roles and permissions.
2. **Transaction Management API:** CRUD, PostgreSQL, pagination, filtering, sorting and validation.
3. **E-commerce API:** Products, cart, orders, inventory, checkout and idempotency.
4. **Notification API:** Redis, BullMQ, background workers, retries and dead-letter handling.
5. **Financial Dashboard API:** Aggregations, caching, transaction history, reporting and audit logs.

**My recommendation:** Start with the Transaction Management API above. Complete its authentication, database integration, CRUD, pagination, testing and security before moving to microservices.

That gives you a strong end-to-end Node.js API project to discuss in senior full-stack interviews.
