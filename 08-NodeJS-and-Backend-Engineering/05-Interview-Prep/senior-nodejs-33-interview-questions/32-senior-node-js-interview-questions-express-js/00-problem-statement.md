# **Senior Node.js Interview Questions – Express.js Production Architecture**

These nine questions cover how to build secure, maintainable and scalable Express.js applications.

I'll use a banking application as the running example and include practical code, production considerations, common mistakes and interview-ready answers.

## **1. How do you handle errors in Express (error-handling middleware signature)?**

<details><summary>Show Answer</summary>


Express provides centralized error-handling middleware to handle errors consistently across the application.

The error-handling middleware has four parameters:

```javascript
(err, req, res, next)
```

The four parameters are important. Express identifies this as error-handling middleware based on its signature.


</details>

### **Basic example**

```javascript
const express = require("express");

const app = express();

app.get("/account/:id", (req, res, next) => {
  try {
    const account = null;

    if (!account) {
      throw new Error("Account not found");
    }

    res.json(account);

  } catch (error) {
    next(error);
  }
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(3000);
```

When `next(error)` is called, Express skips normal middleware and routes and looks for the next error-handling middleware.

### **Recommended production structure**

I prefer creating custom error classes so that we can distinguish expected application errors from unexpected server errors.

**errors/AppError.js**

```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
```

**Controller**

```javascript
const AppError = require("../errors/AppError");

async function getAccount(req, res, next) {
  try {
    const account = await Account.findById(
      req.params.id
    );

    if (!account) {
      throw new AppError("Account not found", 404);
    }

    res.json({
      success: true,
      data: account
    });

  } catch (error) {
    next(error);
  }
}
```

**Central error middleware**

```javascript
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      err.isOperational
        ? err.message
        : "Internal server error"
  });
}

module.exports = errorHandler;
```

Register it after all routes:

```javascript
app.use("/api/accounts", accountRoutes);

app.use(errorHandler);
```

### **Important production considerations**

- Don't expose stack traces or database errors to clients.
- Log the full error internally.
- Return appropriate HTTP status codes.
- Include a request or correlation ID in error logs.
- Handle validation, authentication and authorization errors consistently.
- Use a fallback for unexpected errors.

| HTTP status | Meaning                      |
| ----------- | ---------------------------- |
| 400         | Bad request                  |
| 401         | Unauthenticated              |
| 403         | Forbidden                    |
| 404         | Resource not found           |
| 409         | Conflict                     |
| 422         | Validation or semantic error |
| 429         | Too many requests            |
| 500         | Internal server error        |
| 503         | Service unavailable          |

**Senior-level interview answer:**

I use centralized error-handling middleware with the four-parameter signature `(err, req, res, next)`. Controllers pass errors using `next(error)`, and the central handler maps application errors to appropriate HTTP status codes. I use custom operational errors for expected failures and log unexpected errors internally without exposing sensitive implementation details to clients.

## **2. How do you structure routes and controllers in a production Express app?**

<details><summary>Show Answer</summary>


I follow a layered architecture where each layer has a clear responsibility.

The main objective is to separate HTTP handling, business logic and database operations.


</details>

### **Recommended architecture**

[Building Enterprise-Grade APIs with Node.js: A Practical Learning Journey | by Herbert Moroni Gois | Medium](https://images.openai.com/static-rsc-4/9fD95GA86OGP74LVqkKEenfZY-iGTA0kuP6o5PPANTS4LrNhqnw6SI-8YVFA3fVY1FNdu_eC3YtpNXRK6OR7XUMsAxI-4OfkJ6qenhQsl8RlEV8uHpyaLUPvA3_LUbblFM46Zbxk7EhqWBOc1xTdL_H6xDj75zBZ2gmV2KzKULI?purpose=inline)

[medium.com](https://medium.com/%40herbertmoroni/building-enterprise-grade-apis-with-node-js-a-practical-learning-journey-4fdf44c762c5?utm_source=chatgpt.com)

A typical request flow:

1. Client sends an HTTP request.
2. Middleware handles authentication and validation.
3. Router matches the endpoint.
4. Controller handles the HTTP request and response.
5. Service executes business logic.
6. Repository or model communicates with the database.
7. Controller returns the response.

### **Example folder structure**

```plaintext
src/
├── config/
│   └── database.js
├── middleware/
│   ├── auth.middleware.js
│   ├── validation.middleware.js
│   └── error.middleware.js
├── modules/
│   └── accounts/
│       ├── account.routes.js
│       ├── account.controller.js
│       ├── account.service.js
│       ├── account.repository.js
│       └── account.validation.js
├── utils/
│   └── AppError.js
├── app.js
└── server.js
```

### **Step 1: Routes**

Routes define the API endpoints and connect middleware with controllers.

**account.routes.js**

```javascript
const express = require("express");

const router = express.Router();

const accountController = require("./account.controller");

const { authenticate } = require("../../middleware/auth.middleware");

router.get(
  "/:id",
  authenticate,
  accountController.getAccount
);

router.post(
  "/",
  authenticate,
  accountController.createAccount
);

module.exports = router;
```

### **Step 2: Controller**

The controller handles HTTP-specific responsibilities.

**account.controller.js**

```javascript
const accountService = require("./account.service");

exports.getAccount = async (req, res, next) => {
  try {
    const account = await accountService.getAccount(
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: account
    });

  } catch (error) {
    next(error);
  }
};
```

### **Step 3: Service**

The service contains business logic.

**account.service.js**

```javascript
const accountRepository = require("./account.repository");
const AppError = require("../../utils/AppError");

exports.getAccount = async (accountId) => {
  const account = await accountRepository.findById(
    accountId
  );

  if (!account) {
    throw new AppError("Account not found", 404);
  }

  return account;
};
```

### **Step 4: Repository**

The repository handles database operations.

**account.repository.js**

```javascript
const Account = require("./account.model");

exports.findById = async (accountId) => {
  return Account.findById(accountId);
};
```

### **Step 5: Register routes in app.js**

```javascript
const express = require("express");

const app = express();

const accountRoutes = require(
  "./modules/accounts/account.routes"
);

const errorHandler = require(
  "./middleware/error.middleware"
);

app.use(express.json());

app.use("/api/v1/accounts", accountRoutes);

app.use(errorHandler);

module.exports = app;
```

Keep `server.js` responsible for starting the HTTP server and managing its lifecycle.

### **Why use this architecture?**

| Layer      | Responsibility                      |
| ---------- | ----------------------------------- |
| Routes     | Endpoint definitions                |
| Middleware | Authentication, validation, logging |
| Controller | HTTP request and response           |
| Service    | Business rules                      |
| Repository | Database operations                 |
| Model      | Data structure and persistence      |

### **Real-world banking scenario**

Suppose we implement a money transfer API.

The controller should not contain all the payment logic.

Instead:

- Controller validates HTTP-level inputs and calls the service.
- Service checks business rules, account status and transfer limits.
- Repository performs database operations.
- Database transaction ensures debit and credit are atomic.

**Important:** A money transfer must not be implemented as two unrelated database updates. Use a transaction, appropriate locking or concurrency controls, and idempotency.

### **Senior-level interview answer**

I follow a layered or feature-based architecture. Routes define endpoints, controllers handle HTTP concerns, services contain business logic, and repositories isolate database operations. This separation improves testability, maintainability and reusability. For critical operations such as money transfers, I keep business rules in the service layer and use database transactions to maintain data consistency.

## **3. How do you implement modular routing (feature-based routing)?**

<details><summary>Show Answer</summary>


Modular routing means organizing routes by business feature instead of putting every endpoint into one large route file.

For example, in a banking application, we can have separate modules for:

- Authentication.
- Customers.
- Accounts.
- Payments.
- Transactions.
- Notifications.


</details>

### **Example folder structure**

```plaintext
src/
├── modules/
│   ├── auth/
│   │   ├── auth.routes.js
│   │   └── auth.controller.js
│   ├── accounts/
│   │   ├── account.routes.js
│   │   └── account.controller.js
│   ├── payments/
│   │   ├── payment.routes.js
│   │   └── payment.controller.js
│   └── transactions/
│       ├── transaction.routes.js
│       └── transaction.controller.js
├── app.js
└── server.js
```

### **Step 1: Create account routes**

**modules/accounts/account.routes.js**

```javascript
const express = require("express");

const router = express.Router();

const controller = require("./account.controller");

router.get("/", controller.getAllAccounts);

router.get("/:id", controller.getAccountById);

module.exports = router;
```

### **Step 2: Create payment routes**

**modules/payments/payment.routes.js**

```javascript
const express = require("express");

const router = express.Router();

const controller = require("./payment.controller");

router.post("/", controller.createPayment);

router.get("/:id", controller.getPayment);

module.exports = router;
```

### **Step 3: Combine modules in app.js**

```javascript
const express = require("express");

const app = express();

const accountRoutes = require(
  "./modules/accounts/account.routes"
);

const paymentRoutes = require(
  "./modules/payments/payment.routes"
);

app.use(express.json());

app.use("/api/v1/accounts", accountRoutes);

app.use("/api/v1/payments", paymentRoutes);

module.exports = app;
```

Now the endpoints become:

```http
GET  /api/v1/accounts
GET  /api/v1/accounts/101

POST /api/v1/payments
GET  /api/v1/payments/501
```

### **Benefits of feature-based routing**

1. Better code organization.
2. Easier maintenance.
3. Independent feature development.
4. Easier unit and integration testing.
5. Reduced coupling between modules.
6. Easier onboarding for developers.

### **Senior-level follow-up: What if eight developers work on the same Express application?**

I would assign ownership by feature where possible.

For example:

| Team member | Module                  |
| ----------- | ----------------------- |
| Developer 1 | Authentication          |
| Developer 2 | Accounts                |
| Developer 3 | Payments                |
| Developer 4 | Transactions            |
| Developer 5 | Notifications           |
| Developer 6 | Reporting               |
| Developer 7 | Shared middleware       |
| Developer 8 | Integration and testing |

Shared interfaces, code reviews, API contracts and integration tests help prevent conflicts between modules.

**Senior-level interview answer:**

I use feature-based modular routing, where each business feature owns its routes, controllers, services and validations. The main application registers these modules under a common API prefix. This keeps the application modular, makes parallel development easier and avoids maintaining one large route file.

## **4. How do you write custom middleware for authentication and authorization?**

<details><summary>Show Answer</summary>


Authentication and authorization are two different concepts.

- **Authentication:** Verifies who the user is.
- **Authorization:** Determines what the authenticated user is allowed to do.

For example, a customer may be authenticated but should not be allowed to access another customer's account.


</details>

### **Architecture**

[Node.js Express Login example with PostgreSQL - DEV Community](https://images.openai.com/static-rsc-4/y3W8GCko17BKQAtPqWws7ksdocdwUq3nzRir4iaXLbmMOpeMp9nCNjTIPwGYdDfoxpKeGiCWfkhwW7VJmODiut5YpEY5uUESHm3T7NPkJywfnc2zCpbyk8raV6UQeurXSJZWpzx8x-m0Zwj9iQ0w938yJUKeJpWjea8Y7jLcI6s?purpose=inline)

[dev.to](https://dev.to/tienbku/node-js-express-login-example-with-postgresql-5676?utm_source=chatgpt.com)

### **Step 1: Authentication middleware**

Suppose the client sends a JWT token:

```http
GET /api/accounts/101
Authorization: Bearer eyJhbGciOi...
```

Middleware verifies the token.

```javascript
const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"]
      }
    );

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}

module.exports = authenticate;
```

This example assumes the application issues tokens using HS256. In production, use a securely managed signing key and explicitly configure the expected algorithm and issuer/audience where appropriate.

### **Step 2: Authorization middleware**

Suppose only administrators can access a particular endpoint.

```javascript
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required"
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    next();
  };
}

module.exports = authorize;
```

### **Step 3: Apply middleware to routes**

```javascript
const authenticate = require("./authenticate");
const authorize = require("./authorize");

router.get(
  "/admin/reports",
  authenticate,
  authorize("ADMIN"),
  reportController.getReports
);
```

Only users with the `ADMIN` role can access this endpoint.

### **Step 4: Resource-level authorization**

A role check alone is not enough for many banking APIs.

Suppose customer A requests:

```http
GET /api/accounts/200
```

But account 200 belongs to customer B.

We need to verify resource ownership or permissions in the service layer.

```javascript
async function getAccountForUser(accountId, user) {
  const account = await Account.findById(accountId);

  if (!account) {
    throw new AppError("Account not found", 404);
  }

  if (
    account.customerId.toString() !== user.id &&
    user.role !== "ADMIN"
  ) {
    throw new AppError("Access denied", 403);
  }

  return account;
}
```

### **Authentication vs Authorization**

| Authentication             | Authorization                         |
| -------------------------- | ------------------------------------- |
| Verifies identity          | Checks permissions                    |
| Usually happens first      | Happens after authentication          |
| Uses credentials or tokens | Uses roles, permissions and ownership |
| Failure: 401               | Failure: 403                          |

### **Important security considerations**

- Use HTTPS.
- Validate JWT signature and claims.
- Keep secrets outside source code.
- Use short-lived access tokens and an appropriate refresh strategy.
- Never trust role information supplied directly by the client.
- Check ownership of individual resources.
- Apply least-privilege access.
- Avoid exposing sensitive token details in logs.

**Senior-level interview answer:**

I implement authentication middleware to verify the access token and attach the authenticated user to the request. I implement authorization middleware separately to check roles or permissions. For sensitive banking resources, I also enforce resource-level authorization, because having a valid token or an ADMIN-like role is not sufficient unless the user is actually permitted to access that particular resource.

## **5. What's the difference between synchronous errors and async errors in Express routes?**

<details><summary>Show Answer</summary>


Synchronous errors occur while executing normal JavaScript code.

Asynchronous errors occur during asynchronous operations, such as database queries, API calls, timers or file operations.

The important difference is how errors reach Express's centralized error handler.


</details>

### **A. Synchronous error**

Express automatically catches synchronous exceptions thrown inside route handlers.

```javascript
app.get("/account", (req, res) => {
  throw new Error("Something went wrong");
});
```

Express forwards this error to the error-handling middleware.

### **B. Asynchronous error using a callback**

When using callback-based APIs, pass errors to `next(error)`.

```javascript
const fs = require("node:fs");

app.get("/file", (req, res, next) => {
  fs.readFile("./data.txt", (error, data) => {
    if (error) {
      return next(error);
    }

    res.send(data);
  });
});
```

### **C. Asynchronous error using async/await**

This behavior depends on the Express version.

**Express 4:**

Rejected Promises from async route handlers are not automatically forwarded to error middleware.

```javascript
app.get("/account", async (req, res, next) => {
  try {
    const account = await Account.findById("101");

    res.json(account);

  } catch (error) {
    next(error);
  }
});
```

Alternatively, create a reusable wrapper:

```javascript
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next))
      .catch(next);
  };
};
```

Usage:

```javascript
app.get(
  "/account",
  asyncHandler(async (req, res) => {
    const account = await Account.findById("101");

    res.json(account);
  })
);
```

**Express 5:**

Express 5 automatically forwards rejected Promises returned by route handlers and middleware to the error-handling middleware.

```javascript
app.get("/account", async (req, res) => {
  const account = await Account.findById("101");

  res.json(account);
});
```

If the Promise rejects, Express forwards the error.

### **Comparison**

| Type                 | Example                 | Error handling                                           |
| -------------------- | ----------------------- | -------------------------------------------------------- |
| Synchronous          | `throw new Error()`     | Express catches it                                       |
| Callback-based async | `fs.readFile()`         | Call `next(error)`                                       |
| Promise-based        | `Promise.reject()`      | Return/catch and forward                                 |
| Async/await          | `await databaseQuery()` | Express 5 forwards rejection; Express 4 needs forwarding |

### **Important senior-level follow-up**

What happens if an error occurs inside `setTimeout()`?

```javascript
app.get("/test", (req, res) => {
  setTimeout(() => {
    throw new Error("Timer error");
  }, 1000);

  res.send("Request completed");
});
```

This error occurs outside the synchronous route-handler execution. Express cannot automatically catch it.

For example:

```javascript
app.get("/test", (req, res, next) => {
  setTimeout(() => {
    try {
      throw new Error("Timer error");
    } catch (error) {
      next(error);
    }
  }, 1000);
});
```

### **Senior-level interview answer**

Express automatically handles synchronous route errors. For callback-based asynchronous operations, I explicitly forward errors using `next(error)`. For Promise-based routes, Express 5 automatically forwards rejected Promises, while Express 4 requires a try/catch or async wrapper. I use centralized error middleware to keep error responses consistent.

## **6. How do you implement request validation, and where should it live?**

<details><summary>Show Answer</summary>


Request validation ensures that incoming data follows the expected structure and business rules before it reaches the application logic.

For example, a payment API may require:

- Valid account ID.
- Positive payment amount.
- Supported currency.
- Required recipient details.

Validation should happen at the API boundary, generally through middleware before the controller executes.


</details>

### **Recommended request flow**

[What Is Middleware in Express and How It Works - DEV Community](https://images.openai.com/static-rsc-4/uhlwoJ66w1TUpnMctpGgJCwLQhh3f2XbY7sjk1K8hieZKjW4JZV4tWcfUY4vwd0fvtW_wJAd0UbhB6wSChZgER0EiUCUZWzW8MS1Qcr667nXzmopXp7pLKL42j2_Z9Tmh8lNJc2_LYULhBgL5SQJUycV_pTbqPbTX4Qs1-xRDX0?purpose=inline)

[dev.to](https://dev.to/pratham69/what-is-middleware-in-express-and-how-it-works-2dml?utm_source=chatgpt.com)

### **Example using Zod**

Install:

```bash
npm install zod
```

**payment.validation.js**

```javascript
const { z } = require("zod");

const paymentSchema = z.object({
  body: z.object({
    fromAccount: z.string().min(1),

    toAccount: z.string().min(1),

    amount: z.number().positive(),

    currency: z.enum(["INR", "USD", "EUR"])
  })
});

module.exports = paymentSchema;
```

### **Create reusable validation middleware**

```javascript
function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map(issue => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    req.validated = result.data;

    next();
  };
}

module.exports = validate;
```

### **Apply validation to the route**

```javascript
const express = require("express");

const router = express.Router();

const validate = require("./validate");
const paymentSchema = require("./payment.validation");

router.post(
  "/payments",
  validate(paymentSchema),
  paymentController.createPayment
);
```

### **Controller**

```javascript
exports.createPayment = async (req, res, next) => {
  try {
    const paymentData = req.validated.body;

    const payment = await paymentService.createPayment(
      paymentData
    );

    res.status(201).json({
      success: true,
      data: payment
    });

  } catch (error) {
    next(error);
  }
};
```

### **Where should validation live?**

There are different levels of validation.

| Validation type             | Recommended location     |
| --------------------------- | ------------------------ |
| Request body structure      | Validation middleware    |
| URL parameter format        | Validation middleware    |
| Query parameter format      | Validation middleware    |
| Business rules              | Service layer            |
| Database constraints        | Database layer           |
| Authorization and ownership | Middleware/service layer |

### **Real-world banking example**

A payment request may pass basic validation:

```json
{
  "fromAccount": "ACC100",
  "toAccount": "ACC200",
  "amount": 5000,
  "currency": "INR"
}
```

But it may still fail business validation because:

- The account is frozen.
- The customer has insufficient balance.
- The daily transfer limit is exceeded.
- The recipient account is inactive.

These checks belong in the business logic layer, not just the request schema.

### **Important senior-level considerations**

- Validate body, query and route parameters.
- Reject unexpected fields when appropriate.
- Never trust client-side validation alone.
- Use parameterized database queries.
- Apply request-size limits.
- Normalize input carefully.
- Do not convert malformed financial values silently.
- Use decimal-safe monetary representations rather than ordinary floating-point arithmetic.

**Senior-level interview answer:**

I implement schema-based validation using a library such as Zod or Joi. Validation middleware checks the request body, query parameters and route parameters before calling the controller. Business validations, such as account status and transaction limits, remain in the service layer. Database constraints provide the final protection for data integrity. This separation makes validation reusable and keeps controllers clean.

## **7. How do you implement rate limiting and request throttling?**

<details><summary>Show Answer</summary>


Rate limiting restricts how many requests a client can make within a specific time window.

It protects APIs against:

- Brute-force login attempts.
- API abuse.
- Excessive requests.
- Denial-of-service risks.
- Unintended traffic spikes.


</details>

### **Example scenario**

Suppose a banking login API allows a maximum of five attempts within 15 minutes per client identity or applicable rate-limit key.

If the limit is exceeded, the API returns:

```http
HTTP/1.1 429 Too Many Requests
```

