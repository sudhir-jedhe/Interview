### **Approach 2: Separate app and server**

Recommended project structure:

```plaintext
node-project/
│
├── src/
│   ├── app.js
│   ├── server.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── controllers/
│       └── userController.js
│
├── tests/
│   └── user.test.js
│
└── package.json
```

**app.js**

```javascript
const express = require("express");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP"
  });
});

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "David" }
  ]);
});

module.exports = app;
```

Notice that we export the Express application without starting the server.

**server.js**

```javascript
const app = require("./app");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### **Testing becomes easier**

We can import the application directly into our tests.

Install:

```bash
npm install --save-dev jest supertest
```

**user.test.js**

```javascript
const request = require("supertest");

const app = require("../src/app");

describe("GET /health", () => {
  test("should return UP status", async () => {
    const response = await request(app)
      .get("/health");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      status: "UP"
    });
  });
});
```

No need to manually start a server on port 3000 for this test.

### **Why is this important in production?**

Suppose we want to run:

- Unit tests.
- Integration tests.
- HTTP server.
- HTTPS server.
- Graceful shutdown.
- Different configurations for development and production.

Separating `app.js` and `server.js` makes these responsibilities easier to manage.

**Senior-level interview answer:**

I separate the Express application from the server startup code. The app file contains middleware, routes and application configuration, while the server file handles listening, server lifecycle and graceful shutdown. This allows me to test the Express app independently using tools such as Supertest without binding to a fixed port.

## **6. Explain the Reactor Pattern in Node.js.**

<details><summary>Show Answer</summary>


The Reactor Pattern is an event-driven design pattern used to handle multiple I/O operations efficiently.

Instead of blocking the application while waiting for an I/O operation to complete, the application registers interest in an event and processes the corresponding callback when the operation is ready.

Node.js uses this event-driven approach through its event loop and Libuv infrastructure.


</details>

### **How does the Reactor Pattern work?**

There are four important steps:

1. An application requests an I/O operation.
2. The operation is registered with the appropriate I/O mechanism.
3. The application continues processing other work.
4. When the operation completes or becomes ready, its callback is scheduled for execution.

**Reactor Pattern – simplified flow**

**Application requests I/O**

HTTP request / File read / Database operation

**I/O operation is registered**

OS facilities or Libuv thread pool, depending on operation

**Event loop continues other work**

Does not synchronously wait for the operation in JavaScript

**Completion / readiness notification**

Callback becomes eligible to execute

### **Practical example**

```javascript
const fs = require("node:fs");

console.log("Request started");

fs.readFile("users.txt", "utf8", (error, data) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log("File data:", data);
});

console.log("Continue processing other work");
```

Output:

```plaintext
Request started
Continue processing other work
File data: ...
```

The application does not block its JavaScript thread while waiting for the file read.

### **Reactor Pattern vs Proactor Pattern**

| Reactor                                                          | Proactor                                              |
| ---------------------------------------------------------------- | ----------------------------------------------------- |
| Notifies when an operation is ready for processing               | Notifies when an asynchronous operation has completed |
| Application or event handler performs the corresponding I/O step | Completion handler processes the result               |
| Commonly associated with readiness-based I/O                     | Commonly associated with completion-based I/O         |

**Senior-level clarification:** Node.js is commonly described using the Reactor Pattern, but its implementation is more nuanced. Libuv uses operating-system event notification mechanisms for network I/O and a thread pool for certain operations such as filesystem work.

## **7. What is Middleware in Express.js?**

<details><summary>Show Answer</summary>


Middleware is a function that executes during the request-response lifecycle.

It has access to:

- `req` – request object.
- `res` – response object.
- `next` – function used to pass control to the next middleware.

Middleware can:

- Validate requests.
- Authenticate users.
- Authorize access.
- Log requests.
- Parse request bodies.
- Handle errors.
- Add information to the request object.


</details>

### **Basic middleware syntax**

```javascript
function middleware(req, res, next) {
  console.log("Middleware executed");

  next();
}
```

### **Example 1: Logger middleware**

```javascript
function logger(req, res, next) {
  console.log({
    method: req.method,
    url: req.originalUrl,
    time: new Date().toISOString()
  });

  next();
}
```

Register middleware:

```javascript
const express = require("express");

const app = express();

app.use(logger);

app.get("/users", (req, res) => {
  res.json({
    message: "Users fetched"
  });
});

app.listen(3000);
```

Every incoming request passes through the logger middleware.

### **Example 2: Authentication middleware**

Suppose only authenticated users can access an account API.

```javascript
function authenticate(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  // In production, verify the token's
  // signature, issuer, audience and expiry.
  req.user = {
    id: 101,
    role: "CUSTOMER"
  };

  next();
}
```

Apply it to a route:

```javascript
app.get(
  "/account",
  authenticate,
  (req, res) => {
    res.json({
      message: "Account details",
      user: req.user
    });
  }
);
```

For demonstration, this middleware only checks that a header exists. A real application must cryptographically validate the token and enforce authorization.

### **Example 3: Role-based authorization**

```javascript
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden"
      });
    }

    next();
  };
}
```

Usage:

```javascript
app.get(
  "/admin/reports",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    res.json({
      message: "Admin report"
    });
  }
);
```

### **Example 4: Error-handling middleware**

Express error middleware has four parameters.

```javascript
function errorHandler(err, req, res, next) {
  console.error(err);

  res.status(err.status || 500).json({
    message: "Something went wrong"
  });
}

app.use(errorHandler);
```

Register error-handling middleware after routes.

### **Types of middleware**

| Type              | Example                    |
| ----------------- | -------------------------- |
| Application-level | `app.use()`                |
| Router-level      | `router.use()`             |
| Built-in          | `express.json()`           |
| Third-party       | `cors`, `helmet`, `morgan` |
| Error-handling    | `(err, req, res, next)`    |

### **Important: What happens if we don't call **`next()`**?**

If middleware neither sends a response nor calls `next()`, the request can remain pending.

### **Senior-level follow-up: What is the difference between **`next()`** and **`next(err)`**?**

- `next()` passes control to the next applicable middleware.
- `next(err)` passes control to error-handling middleware.
- `next("route")` skips the remaining callbacks for the current route and moves to the next matching route.

In Express 5, rejected Promises returned by route handlers and middleware are automatically forwarded to error handling. In Express 4, you generally need explicit forwarding or an async wrapper.

