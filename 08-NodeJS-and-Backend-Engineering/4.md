These are six important API interview questions. Your explanations are a good starting point, but for a **senior React / Node.js developer interview**, there are a few nuances worth adding.

Let's review each one with practical examples, implementation details, and common interview traps.

# **1. REST vs GraphQL**

**Your explanation is directionally correct, but slightly oversimplified.**

- REST organizes APIs around resources and HTTP methods.
- GraphQL exposes a schema and lets clients specify the fields and relationships they need.

### **REST example**

```http
GET /api/users/101
```

Response:

```json
{
  "id": 101,
  "name": "Sudhir",
  "email": "user@example.com",
  "phone": "1234567890",
  "address": "Pune"
}
```

If the UI needs only the name, the other fields may be unnecessary.

### **GraphQL example**

Request:

```graphql
query {
  user(id: 101) {
    name
  }
}
```

Response:

```json
{
  "data": {
    "user": {
      "name": "Sudhir"
    }
  }
}
```

### **Senior-level comparison**

| REST                                         | GraphQL                                      |
| -------------------------------------------- | -------------------------------------------- |
| Resource-based endpoints                     | Schema-based queries                         |
| Server defines endpoint responses            | Client selects fields                        |
| HTTP caching is straightforward              | Caching often needs additional strategy      |
| Multiple requests may be needed              | Related data can often be requested together |
| Easier to use with conventional HTTP tooling | Requires schema and resolver management      |

**Important interview correction:** GraphQL does not automatically eliminate under-fetching, network requests, or performance problems. Poor resolver design can cause the N+1 query problem.

For example, fetching 100 users and then querying each user's orders individually can produce 101 database queries. DataLoader-style batching can help.

**Interview answer:** REST is often a good choice for resource-oriented services and straightforward caching. GraphQL is useful when clients need flexible data shapes, especially across complex relationships and multiple frontend applications.

# **2. Over-fetching vs under-fetching**

### **Over-fetching**

The API returns more fields than the UI needs.

```http
GET /api/users/101
```

The UI needs:

```json
{
  "name": "Sudhir"
}
```

But receives:

```json
{
  "id": 101,
  "name": "Sudhir",
  "email": "user@example.com",
  "phone": "1234567890",
  "address": "Pune",
  "createdAt": "2026-01-01"
}
```

### **Under-fetching**

The UI needs information from multiple resources.

```http
GET /api/users/101
GET /api/users/101/orders
GET /api/users/101/transactions
```

This creates additional network round trips.

### **How can REST address these problems?**

REST APIs can also support:

- Field selection: `GET /users/101?fields=name,email`
- Embedded resources: `GET /users/101?include=orders`
- Aggregated endpoints: `GET /dashboard/101`
- Pagination and filtering.

GraphQL provides field selection through its query language.

**Senior-level consideration:** Don't optimize only the number of requests. Consider payload size, database query count, latency, authorization, and caching.

# **3. HTTP methods**

| Method | Purpose           | Typical example        | Idempotent?     |
| ------ | ----------------- | ---------------------- | --------------- |
| GET    | Read resource     | Fetch user             | Yes             |
| POST   | Create or process | Create payment request | No, generally   |
| PUT    | Replace resource  | Replace user profile   | Yes             |
| PATCH  | Partially update  | Update email           | Not necessarily |
| DELETE | Delete resource   | Delete user            | Yes             |

### **Examples**

**GET**

```http
GET /api/users/101
```

**POST**

```http
POST /api/users
Content-Type: application/json
```

```json
{
  "name": "John",
  "email": "john@example.com"
}
```

**PUT**

```http
PUT /api/users/101
```

```json
{
  "name": "John",
  "email": "john@example.com",
  "phone": "9999999999"
}
```

PUT generally represents replacement of the target resource.

**PATCH**

```http
PATCH /api/users/101
```

```json
{
  "email": "john.new@example.com"
}
```

PATCH updates selected parts of a resource. Its idempotency depends on the operation.

**DELETE**

```http
DELETE /api/users/101
```

### **Interview trap: Is GET allowed to modify data?**

No. GET should be safe: it should not request a business-state change.

For example, this is a bad design:

```http
GET /api/users/101/delete
```

Use DELETE instead.

# **4. HTTP status codes**

Your list is correct. Add these important codes:

| Status | Meaning               | Example                           |
| ------ | --------------------- | --------------------------------- |
| 200    | OK                    | Successful read/update            |
| 201    | Created               | New user created                  |
| 202    | Accepted              | Background job accepted           |
| 204    | No Content            | Successful deletion               |
| 400    | Bad Request           | Invalid request format            |
| 401    | Unauthorized          | Missing or invalid authentication |
| 403    | Forbidden             | Authenticated but not permitted   |
| 404    | Not Found             | Resource unavailable              |
| 409    | Conflict              | Duplicate email or state conflict |
| 422    | Unprocessable Content | Validation failure                |
| 429    | Too Many Requests     | Rate limit exceeded               |
| 500    | Internal Server Error | Unexpected server failure         |
| 502    | Bad Gateway           | Invalid upstream response         |
| 503    | Service Unavailable   | Service temporarily unavailable   |
| 504    | Gateway Timeout       | Upstream timeout                  |

### **401 vs 403 — common interview question**

- **401:** Authentication failed or is missing.
- **403:** Authentication succeeded, but access is denied.

Example:

A user is logged in but tries to access an administrator-only endpoint. Return 403.

### **Node.js example**

```javascript
app.get("/api/users/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});
```

# **5. Idempotency**

This is especially important in payment APIs, order creation, and distributed systems.

**Definition:** An operation is idempotent if repeating it produces the same intended server-side effect as performing it once.

One nuance: idempotency does not necessarily mean every response is identical.

### **Example: Dangerous payment API**

```http
POST /api/payments
```

Suppose the client sends a payment request, but the network times out before receiving the response.

The client retries.

Without idempotency, the server might process the payment twice.

### **Solution: Idempotency key**

Client sends:

```http
POST /api/payments
Idempotency-Key: order-123-payment
```

Node.js implementation concept:

```javascript
app.post("/api/payments", async (req, res, next) => {
  try {
    const key = req.headers["idempotency-key"];

    if (!key) {
      return res.status(400).json({
        message: "Idempotency key required",
      });
    }

    const existing = await Payment.findOne({
      idempotencyKey: key,
    });

    if (existing) {
      return res.status(200).json(existing);
    }

    const payment = await createPayment({
      ...req.body,
      idempotencyKey: key,
    });

    return res.status(201).json(payment);
  } catch (error) {
    next(error);
  }
});
```

Important: simplified example

This code alone is not safe under concurrent requests. Two requests can both check before either inserts.

Production implementation needs:

1. A database unique constraint on the idempotency key, scoped to the appropriate customer or account.
2. Atomic reservation or insert.
3. Request-payload consistency checks.
4. Stored processing status and final result.
5. Safe handling of retries while the first request is still processing.
6. A defined retention policy.

### **Idempotency examples**

| Method / operation                | Idempotent?         |
| --------------------------------- | ------------------- |
| GET user                          | Yes                 |
| PUT user with same representation | Yes                 |
| DELETE same resource repeatedly   | Yes, intended state |
| POST create user                  | Generally no        |
| PATCH set email to a fixed value  | Usually yes         |
| PATCH increment balance           | No                  |

**Senior-level point:** Idempotency is an application-level design concern, not just an HTTP method property.

# **6. API rate limiting**

Rate limiting controls how frequently a client can access an API.

Example policy:

```plaintext
100 requests per minute per authenticated user
```

When the limit is exceeded:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
```

### **Common rate-limiting algorithms**

| Algorithm      | How it works                            | Trade-off                |
| -------------- | --------------------------------------- | ------------------------ |
| Fixed window   | Counts requests in fixed time windows   | Boundary bursts          |
| Sliding window | Tracks requests over a moving period    | More tracking            |
| Token bucket   | Tokens replenish over time              | Allows controlled bursts |
| Leaky bucket   | Processes requests at a controlled rate | Smooth traffic           |

### **Express implementation**

For a basic single-instance application:

```bash
npm install express-rate-limit
```

```javascript
import express from "express";
import rateLimit from "express-rate-limit";

const app = express();

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many requests. Try again later.",
  },
});

app.use("/api", apiLimiter);
```

For multiple Node.js instances, use a shared store such as Redis. An in-memory counter on each server does not enforce one global limit.

### **Production considerations**

- Apply different limits to login, search, and payment endpoints.
- Identify clients using authenticated user IDs where possible.
- Configure trusted proxy handling correctly.
- Avoid trusting arbitrary client-supplied IP headers.
- Return `429` and useful retry information.
- Monitor rejected requests.
- Use separate abuse detection for suspicious traffic.

# **7. Senior-level interview scenarios**

These scenarios test whether you can apply all six concepts together.

**API design knowledge check**

0/5 answered

**1. A user clicks Pay. The server processes the payment, but the response times out. The frontend retries. What prevents duplicate payment processing?**

GET instead of POST

Idempotency key with atomic server-side handling

Increase the request timeout only

Disable HTTP status codes

**2. Your dashboard needs user details, transactions, and portfolio information. Three REST requests create a slow page. What would you consider?**

Always replace REST with GraphQL

An aggregated endpoint, parallel requests, or GraphQL based on ownership and data needs

Use GET to create a dashboard record

Return every database column

**3. A logged-in user requests an administrator-only API. Which status code is appropriate?**

200

401

403

429

**4. Your API runs on five Node.js instances. Each instance has its own in-memory rate limiter. What is the problem?**

It is globally consistent

Each instance counts separately, so the effective limit can multiply

GET requests stop working

HTTP automatically synchronizes counters

**5. A client sends PUT /users/10 twice with the same representation. What should the intended result be?**

Create two users

Apply the same final resource state

Return 500 on the second request

Always increment the user's version

Check answersReset

**My recommendation for interview preparation:** Don't stop at memorizing HTTP definitions. Be ready to explain how REST/GraphQL, status codes, idempotency, retries, and rate limiting work together in a real payment or order-processing API. That is where senior-level answers stand out.
