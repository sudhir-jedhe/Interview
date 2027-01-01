# **API Design Best Practices — Senior Developer Interview Notes**

Your notes cover the key principles of REST API design. Let's connect them to real-world React + Node.js applications and the scenarios interviewers commonly ask about.

## **1. REST API design principles**

| Principle       | Recommended approach                   | Example                                 |
| --------------- | -------------------------------------- | --------------------------------------- |
| Versioning      | Version APIs explicitly                | `/api/v1/users`                         |
| Resource naming | Use plural nouns                       | `/users`, `/orders`                     |
| HTTP methods    | Use methods consistently               | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| Filtering       | Query parameters                       | `/users?status=active`                  |
| Sorting         | Explicit sort field and direction      | `/users?sort=createdAt&order=desc`      |
| Pagination      | Limit large responses                  | `/users?page=2&limit=20`                |
| Security        | HTTPS + authentication + authorization | Bearer token                            |
| Rate limiting   | Limit request frequency                | `429 Too Many Requests`                 |
| Monitoring      | Logs, metrics, traces                  | Request ID                              |
| Documentation   | OpenAPI / Swagger                      | API specification                       |

## **2. HTTP methods and idempotency**

Idempotency means repeating the same request has the same intended effect on server state as performing it once.

| Method | Idempotent?     | Typical purpose                      |
| ------ | --------------- | ------------------------------------ |
| GET    | Yes             | Read resource                        |
| POST   | No, by default  | Create resource or execute operation |
| PUT    | Yes             | Replace resource                     |
| PATCH  | Not necessarily | Partially update resource            |
| DELETE | Yes             | Delete resource                      |

**Interview scenario:** A user clicks the Delete button three times. What happens?

A good API design ensures that the resource ends up deleted. The first request might return `204`, while subsequent requests might return `404` or another documented response. The important point is that the final server state remains the same.

Note: PATCH can be designed to be idempotent, but the method itself does not guarantee it.

## **3. Filtering, sorting and pagination**

Example request:

```http
GET /api/v1/users?status=active&sort=createdAt&order=desc&page=1&limit=20
```

Example response:

```json
{
  "data": [
    {
      "id": 101,
      "name": "John",
      "status": "active"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

**Important production considerations:**

- Validate filter and sort fields against an allowlist.
- Set a maximum page size.
- Use deterministic sorting, including a unique tie-breaker such as `id`.
- Prefer cursor pagination for large, frequently changing datasets.
- Apply authorization filters on the backend, not just in React.

## **4. Security**

A secure API should consider several layers:

```plaintext
React Application
       |
       | HTTPS
       v
API Gateway / Backend
       |
       | Authentication
       v
Authorization
       |
       | Input Validation
       v
Business Logic
       |
       v
Database
```

Key protections:

- HTTPS for transport encryption.
- Authentication to establish user identity.
- Authorization to verify resource permissions.
- Input validation and parameterized database queries.
- Rate limiting and abuse detection.
- Secure cookie and token handling.
- CORS configuration and CSRF protection where applicable.

Remember: **Authentication is not authorization.** A logged-in user should not automatically be allowed to access every user's data.

## **5. Rate limiting**

Example response when a client exceeds its limit:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/json
```

```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Try again later."
  }
}
```

Common algorithms:

- Fixed window
- Sliding window
- Token bucket
- Leaky bucket

For a distributed Node.js backend, rate-limit state should generally be shared across instances, for example using Redis.

## **6. Logging and monitoring**

Track:

- Request ID / correlation ID
- HTTP method and route
- Response status
- Request duration
- Error details
- Authenticated user or tenant identifier, where appropriate
- Rate-limit events

Avoid logging passwords, access tokens, refresh tokens, or sensitive personal information.

Three important observability concepts:

| Concept | Purpose                           |
| ------- | --------------------------------- |
| Logs    | What happened?                    |
| Metrics | How often or how much?            |
| Traces  | Where did the request spend time? |

## **7. API versioning**

Suppose an existing endpoint returns:

```json
{
  "id": 1,
  "name": "John"
}
```

A new version introduces a different response structure:

```json
{
  "user": {
    "id": 1,
    "fullName": "John"
  }
}
```

You can maintain compatibility:

```http
GET /api/v1/users/1
GET /api/v2/users/1
```

Do not introduce a new version for every small change. Additive, backward-compatible changes often don't require a new major API version.

## **8. Senior React developer scenario questions**

These questions connect API design to the frontend and backend problems you've been studying.

Q1. Your API returns 10 million records. How would you design pagination?INTERVIEW ANSWERUse cursor pagination, indexed sort columns, bounded page sizes, and stable ordering. Avoid loading the entire dataset into React.Q2. Two users update the same user profile simultaneously. How do you prevent lost updates?INTERVIEW ANSWERUse ETag with If-Match or a version column. Reject stale updates with HTTP 412 or a documented conflict response.Q3. A user clicks Submit multiple times and creates duplicate orders. How do you prevent it?INTERVIEW ANSWERDisable duplicate UI submissions as a usability measure, and use an idempotency key enforced atomically by the backend.Q4. Your API returns 429. How should React handle it?INTERVIEW ANSWERRespect Retry-After, use bounded retries with jitter, and avoid retrying non-idempotent operations without an idempotency strategy.Q5. An API response takes 20 seconds. How do you handle it?INTERVIEW ANSWERUse request timeouts, cancellation, loading states, suitable server-side performance improvements, and asynchronous jobs for long-running operations.Q6. How do you prevent one user from accessing another user's orders?INTERVIEW ANSWEREnforce tenant and ownership authorization on every backend request. Never rely on hiding UI elements.Q7. Your API response structure changes and breaks the existing React application. What would you do?INTERVIEW ANSWERUse backward-compatible changes, versioning where necessary, contract tests, and controlled rollout.Q8. How would you handle 100 concurrent API requests from a dashboard?INTERVIEW ANSWERUse bounded concurrency, request deduplication, caching, batching, prioritization, and cancellation of obsolete requests.

## **9. End-to-end architecture to remember**

**React application**

UI · Hooks · API client · Query cache

**API Gateway**

HTTPS · Rate limiting · Request ID

**Node.js API**

Authentication · Authorization · Validation · Business logic

**Database / Cache / Message Queue**

Persistence · Consistency · Background processing

**Cross-cutting concerns**

Logging

Metrics

Tracing

Documentation

Contract tests

**Interview takeaway:** Good API design is not just about choosing the correct endpoint. It is about consistency, backward compatibility, security, scalability, reliability, and predictable behavior when requests fail or execute concurrently.

These six principles are the foundation of **production-grade API architecture**. For a senior React / Node.js developer interview, you should understand each principle with real-world scenarios, implementation strategies, and failure cases.

# **1. Consistency**

**Definition:** Every API should follow predictable conventions for endpoints, request formats, response structures, status codes, and error handling.

### **Example**

Inconsistent API responses:

```json
// API 1
{
  "users": []
}

// API 2
{
  "data": [],
  "status": "success"
}

// API 3
{
  "result": []
}
```

A consistent response structure:

```json
{
  "data": [],
  "meta": {
    "total": 100,
    "page": 1
  }
}
```

Standard error structure:

```json
{
  "error": {
    "code": "USER_NOT_FOUND",
    "message": "User not found",
    "requestId": "req-123"
  }
}
```

**Important practices:**

- Consistent naming conventions.
- Standard HTTP status codes.
- Common error response format.
- Consistent date and timezone formats.
- Consistent pagination structure.

**Interview scenario:** Ten React components consume the same API. How do you avoid each component handling responses differently?

**Answer:** Create a centralized API client, standard response contracts, shared error handling, and reusable data-fetching hooks.

# **2. Backward compatibility**

**Definition:** New API changes should not unexpectedly break existing clients.

### **Scenario**

Your existing API:

```http
GET /api/v1/users/101
```

Response:

```json
{
  "id": 101,
  "name": "John"
}
```

You want to introduce `fullName`.

Backward-compatible change:

```json
{
  "id": 101,
  "name": "John",
  "fullName": "John Smith"
}
```

Existing clients can continue reading `name`.

Breaking change:

```json
{
  "id": 101,
  "fullName": "John Smith"
}
```

Removing `name` may break existing applications.

### **Safe evolution strategy**

1. Add new fields without removing existing ones.
2. Mark old fields as deprecated.
3. Notify consumers.
4. Monitor old-field usage.
5. Introduce a new major version if necessary.
6. Remove old fields only after the migration period.

**Interview scenario:** Your backend team deploys a new API response, but the old React application is still running. What happens?

Your API should support the old contract during the migration window. Frontend and backend deployments should not require perfectly synchronized releases.

# **3. Security**

**Definition:** Protect APIs against unauthorized access, malicious requests, data exposure, and abuse.

### **Security layers**

| Layer                    | Protection                            |
| ------------------------ | ------------------------------------- |
| HTTPS                    | Encrypt network communication         |
| Authentication           | Verify user identity                  |
| Authorization            | Verify permissions                    |
| Input validation         | Reject invalid input                  |
| Rate limiting            | Control request frequency             |
| CSRF protection          | Protect cookie-authenticated requests |
| XSS protection           | Prevent script injection              |
| SQL injection protection | Use parameterized queries             |

### **Example: Authentication vs authorization**

```http
GET /api/v1/orders/500
Authorization: Bearer <access-token>
```

A user is authenticated, but the order belongs to another user.

The backend must check ownership:

```javascript
const order = await Order.findOne({
  _id: req.params.orderId,
  userId: req.user.id,
});

if (!order) {
  return res.status(404).json({
    error: "Order not found",
  });
}
```

Never trust a user ID supplied by the frontend as proof of ownership.

**Interview scenario:** React hides the Admin button for normal users. Is that sufficient security?

No. Backend authorization must independently validate the user's permissions.

# **4. Scalability**

**Definition:** An API should handle increasing users, requests, and data volumes without unacceptable performance degradation.

### **Scenario**

Your financial dashboard has:

- 100,000 users.
- 50,000 transactions per user.
- Multiple dashboard widgets.
- Frequent data updates.

Loading all transactions in one request is not scalable.

### **Recommended architecture**

**React Dashboard**

**API Gateway / Load Balancer**

**API Instance 1**

**API Instance 2**

**Redis Cache**

**Database**

### **Techniques**

- Pagination and filtering.
- Database indexing.
- Redis caching.
- Horizontal scaling.
- Connection pooling.
- Background jobs and queues.
- Request batching.
- CDN for static resources.
- Virtualization on the frontend.

**Interview scenario:** Your dashboard makes 20 API calls when loading. What would you optimize?

Consider combining related endpoints, parallelizing independent requests, caching shared data, lazy-loading widgets, and prioritizing critical API calls.

# **5. Reliability**

**Definition:** An API should continue operating correctly despite temporary failures, network problems, service interruptions, and unexpected inputs.

### **Important techniques**

| Technique            | Purpose                                      |
| -------------------- | -------------------------------------------- |
| Timeout              | Prevent indefinite waiting                   |
| Retry                | Recover from transient failures              |
| Exponential backoff  | Avoid overwhelming services                  |
| Circuit breaker      | Stop repeatedly calling an unhealthy service |
| Idempotency          | Prevent duplicate operations                 |
| Health checks        | Detect unhealthy instances                   |
| Graceful degradation | Keep essential features working              |

### **Example: Retry with exponential backoff**

```javascript
async function retryRequest(request, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await request();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const delay = 1000 * Math.pow(2, attempt);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}
```

This is a simplified example. In production, retry only transient failures, add jitter, honor `Retry-After`, and avoid blindly retrying non-idempotent operations.

**Interview scenario:** Your backend is temporarily unavailable. Should React continuously retry?

No. Use bounded retries, backoff, appropriate error UI, and a recovery strategy.

# **6. Predictable behavior during failures and concurrent requests**

This is particularly important in senior-level interviews.

**Definition:** API behavior should remain correct when requests overlap, responses arrive late, network connections fail, or the backend processes a request without the client receiving its response.

### **Scenario A: Two users update the same record**

Initial balance:

```plaintext
Balance = 1000
```

Two requests read the same balance.

```plaintext
Request A: Add 100
Request B: Add 200
```

Without concurrency control, one update could overwrite the other.

**Solution:** Use database atomic updates or transactions. For resource editing, use optimistic concurrency with ETag and `If-Match`.

### **Scenario B: Duplicate POST request**

A user clicks Submit twice.

```http
POST /api/v1/orders
Idempotency-Key: order-operation-123
```

Backend behavior:

1. Check the idempotency key.
2. Reserve it atomically.
3. Process the order.
4. Store the result.
5. Return the existing result for duplicate requests.

### **Scenario C: React receives responses out of order**

User searches:

```plaintext
Request 1: GET /users?q=react
Request 2: GET /users?q=redux
```

The first request takes longer than the second.

Without protection, the old React result could overwrite the new result.

**Solution: AbortController**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchUsers() {
    try {
      const response = await fetch(`/api/users?q=${query}`, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const result = await response.json();
      setUsers(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  fetchUsers();

  return () => controller.abort();
}, [query]);
```

### **Scenario D: Backend processes request, but response is lost**

This is a critical distributed-systems problem.

```plaintext
React
  |
  | POST /orders
  v
Backend
  |
  | Creates order successfully
  v
Database
  |
  | Response lost due to network failure
  X
React
```

React doesn't know whether the order was created.

If it blindly retries, a duplicate order could be created.

**Solution:**

- Use an idempotency key.
- Persist operation status on the backend.
- Reuse the same key for retries.
- Provide an endpoint to retrieve operation status.
- Return the stored result for duplicate requests.

# **7. How the six principles connect**

## **Production API quality model**

**Consistency**

Predictable contracts and responses

**Backward compatibility**

Existing clients continue working

**Security**

Protect identity, permissions and data

**Scalability**

Handle growth in traffic and data

**Reliability**

Recover from temporary failures

**Concurrency safety**

Prevent races and duplicate operations

## **8. Senior interview practice**

Try answering these without looking at the explanations.

**Practice questions**

0/8 reviewed

1\. How do you maintain backward compatibility when multiple React applications consume the same API?

2\. How do you prevent lost updates when two users edit the same record?

3\. How do you prevent duplicate orders when a POST response is lost?

4\. How would you design an API for millions of records?

5\. How do you handle a downstream service failure without taking down the entire application?

6\. How do you prevent stale API responses from updating React state?

7\. How do you coordinate token refresh across multiple browser tabs?

8\. How would you design a reliable payment API using idempotency and webhooks?

Explain all 8 questions

**Remember this interview statement:**

A production-ready API is not simply an API that returns a successful response. It must provide consistent contracts, preserve compatibility, enforce security, scale with demand, recover from failures, and maintain correct data when requests execute concurrently.

# **8 Senior API Architecture Interview Questions — Detailed Answers**

These scenarios test more than REST fundamentals. They evaluate whether you can design systems that remain correct when multiple frontend applications, backend instances, users, and external services interact.

We'll use a common architecture throughout:

```plaintext
React Applications
       |
       v
API Gateway / Load Balancer
       |
       v
Node.js Services
       |
       +------ Redis
       |
       +------ Database
       |
       +------ Message Queue
       |
       +------ External Providers
```

For each question, focus on four things:

1. The problem and its root cause.
2. The architecture or design decision.
3. A practical implementation.
4. Failure scenarios and trade-offs.

# **1. How do you maintain backward compatibility when multiple React applications consume the same API?**

Key concept: API contract evolution

## **Scenario**

Imagine your organization has three React applications:

| Application     | Consumer       |
| --------------- | -------------- |
| Customer Portal | Customers      |
| Admin Dashboard | Administrators |
| Mobile Web App  | Mobile users   |

All three applications consume:

```http
GET /api/v1/users/101
```

Initially, the API returns:

```json
{
  "id": 101,
  "name": "John",
  "email": "john@example.com"
}
```

Now the backend team wants to rename `name` to `fullName`.

A breaking change would be:

```json
{
  "id": 101,
  "fullName": "John Smith",
  "email": "john@example.com"
}
```

The old applications still expect `name` and may crash or display empty values.

## **Solution: Evolve contracts safely**

### **Step 1: Add fields instead of immediately removing fields**

Return both fields:

```json
{
  "id": 101,
  "name": "John",
  "fullName": "John Smith",
  "email": "john@example.com"
}
```

Existing applications continue working. New applications can use `fullName`.

### **Step 2: Create a shared API contract**

For example, use TypeScript:

```typescript
export interface UserV1 {
  id: number;
  name: string;
  email: string;
}

export interface UserV1Extended extends UserV1 {
  fullName?: string;
}
```

You can publish API schemas through OpenAPI and generate TypeScript clients from them.

Avoid assuming that sharing a TypeScript interface alone guarantees runtime compatibility. Validate incoming responses where necessary.

### **Step 3: Introduce a deprecation period**

```http
Deprecation: true
Sunset: Sat, 01 Jan 2028 00:00:00 GMT
```

The actual sunset date must be coordinated with consumers.

### **Step 4: Monitor consumer usage**

Track:

- Which application calls the endpoint.
- Which API version it uses.
- Which deprecated fields are still consumed.
- Error rates after deployments.

### **Step 5: Version only when necessary**

```http
GET /api/v1/users/101
GET /api/v2/users/101
```

A new major version is appropriate for incompatible changes. Small additive changes generally don't need a new version.

## **Node.js example: Versioned serializers**

```javascript
function serializeUser(user, version) {
  if (version === "v1") {
    return {
      id: user.id,
      name: user.fullName,
      email: user.email,
    };
  }

  if (version === "v2") {
    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
    };
  }

  throw new Error("Unsupported API version");
}
```

```javascript
app.get("/api/:version/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      error: "User not found",
    });
  }

  try {
    return res.json(serializeUser(user, req.params.version));
  } catch {
    return res.status(400).json({
      error: "Unsupported API version",
    });
  }
});
```

In production, validate the version at the routing layer and centralize error handling.

## **Edge cases**

- An old application remains open in a browser for several days.
- A mobile client cannot be upgraded immediately.
- A new field is returned as `null` rather than omitted.
- A backend deployment happens before the frontend deployment.
- A deprecated field is still used by an important customer.
- A database migration changes the underlying structure.

**Senior-level answer:** API compatibility should be independent of deployment timing. Use contract testing, additive changes, deprecation policies, versioned representations, and consumer monitoring.

### **Follow-up questions**

1. How do you detect which applications still consume an old API version?
2. What is the difference between a backward-compatible and breaking database migration?
3. How would you perform a zero-downtime API deployment?
4. Would you version APIs using URL paths, headers, or content negotiation?

# **2. How do you prevent lost updates when two users edit the same record?**

Key concept: Optimistic concurrency control

## **Scenario**

Two administrators edit the same customer profile.

Initial database record:

```json
{
  "id": 101,
  "name": "John",
  "city": "Pune",
  "version": 1
}
```

Both users read version 1.

- User A changes the city to Mumbai.
- User B changes the name to Rahul.

If both submit complete record updates, the second write may overwrite the first.

This is called a **lost update**.

## **Solution A: ETag and If-Match**

ETag represents a particular version of a resource.

### **Step 1: GET request**

```http
GET /api/v1/users/101
```

Response:

```http
HTTP/1.1 200 OK
ETag: "user-101-v1"
```

```json
{
  "id": 101,
  "name": "John",
  "city": "Pune"
}
```

### **Step 2: User A updates the record**

```http
PATCH /api/v1/users/101
If-Match: "user-101-v1"
Content-Type: application/json
```

```json
{
  "city": "Mumbai"
}
```

The backend verifies the ETag and updates the record.

New version:

```http
ETag: "user-101-v2"
```

### **Step 3: User B submits the old version**

```http
PATCH /api/v1/users/101
If-Match: "user-101-v1"
```

Response:

```http
HTTP/1.1 412 Precondition Failed
```

The backend rejects the stale update.

The frontend can now fetch the latest record and ask the user to resolve the conflict.

## **Node.js + MongoDB example**

The following assumes a `version` field is maintained on each document.

```javascript
app.patch("/api/users/:id", async (req, res) => {
  const { version, ...changes } = req.body;

  const updated = await User.findOneAndUpdate(
    {
      _id: req.params.id,
      version,
    },
    {
      $set: changes,
      $inc: { version: 1 },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updated) {
    return res.status(412).json({
      error: "Record has changed. Refresh and retry.",
    });
  }

  return res.json(updated);
});
```

The version check and update happen atomically in MongoDB.

For an HTTP ETag implementation, derive the validator from the resource version and compare the incoming `If-Match` header with the current representation's validator.

## **Solution B: Database transactions and atomic updates**

For financial balances or inventory, a simple read-modify-write operation is dangerous.

Bad approach:

```javascript
const account = await Account.findById(id);

account.balance -= 100;

await account.save();
```

Two requests can read the same balance and overwrite each other's results.

Prefer an atomic conditional update:

```javascript
const result = await Account.updateOne(
  {
    _id: accountId,
    balance: { $gte: 100 },
  },
  {
    $inc: { balance: -100 },
  },
);

if (result.modifiedCount !== 1) {
  throw new Error("Insufficient funds or concurrent update");
}
```

For transfers involving multiple accounts, use a database transaction and appropriate consistency constraints.

## **Edge cases**

- Both users update different fields: can field-level merging be safe?
- Two requests have the same version and arrive simultaneously.
- A client retries after receiving a timeout.
- A user edits an old browser tab.
- A record is deleted while another user edits it.
- A database transaction fails midway.

**Senior-level answer:** Use optimistic concurrency for collaborative editing, atomic updates for simple state changes, and transactions when multiple records must change together.

### **Follow-up questions**

1. ETag vs database version column?
2. `409 Conflict` vs `412 Precondition Failed`?
3. When would you use pessimistic locking?
4. How would you merge changes when two users edit different fields?

# **3. How do you prevent duplicate orders when a POST response is lost?**

Key concept: Idempotency

## **Scenario**

A customer submits an order.

```http
POST /api/v1/orders
```

The backend successfully creates the order, but the network connection fails before the response reaches React.

The user clicks Submit again.

Without protection:

```plaintext
First request  -> Order #1001 created
Second request -> Order #1002 created
```

The user now has two orders.

The crucial problem: **A network timeout does not tell us whether the backend processed the request.**

## **Solution: Idempotency key**

Generate a unique key for one logical order operation.

```javascript
const operationId = crypto.randomUUID();
```

Send the same key for every retry of that operation:

```http
POST /api/v1/orders
Idempotency-Key: 2d90f5a2-...
Content-Type: application/json
```

```json
{
  "productId": 101,
  "quantity": 2
}
```

## **Backend design**

Create an idempotency table:

| key     | payload_hash | status    | response    |
| ------- | ------------ | --------- | ----------- |
| abc-123 | hash-A       | COMPLETED | Order #1001 |

Database constraint:

```sql
CREATE TABLE idempotency_keys (
  key VARCHAR(255) PRIMARY KEY,
  payload_hash VARCHAR(255) NOT NULL,
  status VARCHAR(20) NOT NULL,
  response JSONB
);
```

### **Processing workflow**

```plaintext
Receive POST request
       |
       v
Check idempotency key
       |
       +---- Existing COMPLETED?
       |          |
       |          v
       |     Return stored response
       |
       +---- Existing PROCESSING?
       |          |
       |          v
       |     Return documented in-progress response
       |
       v
Atomically reserve key
       |
       v
Create order
       |
       v
Store completed response
       |
       v
Return response
```

## **Node.js example: Transaction-based processing**

This is illustrative PostgreSQL-style pseudocode using a database transaction.

```javascript
async function createOrder({ key, payload, userId }) {
  const payloadHash = hashCanonicalJson(payload);

  return db.transaction(async (tx) => {
    const inserted = await tx.query(
      `INSERT INTO idempotency_keys
       (key, payload_hash, status)
       VALUES ($1, $2, 'PROCESSING')
       ON CONFLICT (key) DO NOTHING
       RETURNING key`,
      [key, payloadHash],
    );

    if (inserted.rowCount === 0) {
      const existing = await tx.one(
        `SELECT * FROM idempotency_keys
         WHERE key = $1 FOR UPDATE`,
        [key],
      );

      if (existing.payload_hash !== payloadHash) {
        throw new Error("IDEMPOTENCY_KEY_REUSED");
      }

      if (existing.status === "COMPLETED") {
        return existing.response;
      }

      throw new Error("REQUEST_IN_PROGRESS");
    }

    const order = await tx.one(
      `INSERT INTO orders (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [userId, payload.productId, payload.quantity],
    );

    const response = { order };

    await tx.query(
      `UPDATE idempotency_keys
       SET status = 'COMPLETED', response = $2
       WHERE key = $1`,
      [key, response],
    );

    return response;
  });
}
```

`hashCanonicalJson` represents a stable payload-hashing function; ordinary JSON serialization alone may produce different strings for equivalent objects with different key ordering.

In this design, the reservation, order creation, and result storage commit together. Concurrent requests with the same key are serialized by the database uniqueness constraint and transaction behavior.

## **Important edge cases**

| Situation                        | Expected behavior                               |
| -------------------------------- | ----------------------------------------------- |
| Same key, same payload           | Return original result                          |
| Same key, different payload      | Reject, typically 409                           |
| Different keys                   | Treat as different operations                   |
| First request still processing   | Return in-progress response or wait             |
| Response lost after commit       | Retry returns stored result                     |
| Backend crashes before commit    | Transaction rolls back                          |
| External payment provider called | Use provider idempotency and reconciliation too |

**Important:** A database transaction cannot atomically commit a database change and an external payment-provider operation. Use provider-side idempotency and a durable workflow for that boundary.

### **Follow-up questions**

1. Why is disabling the Submit button insufficient?
2. Why should the idempotency key be stored in the database?
3. How do you handle a backend crash during processing?
4. How do you handle duplicate requests across multiple Node.js instances?
5. What is the difference between idempotency and deduplication?

# **4. How would you design an API for millions of records?**

Key concept: Data scalability and query efficiency

## **Scenario**

You are building a financial transaction dashboard.

Requirements:

- 10 million transactions.
- Users can filter by transaction type.
- Users can sort by transaction date.
- Users can search transactions.
- Users can export reports.
- Multiple React widgets request transaction data simultaneously.

A poor implementation:

```javascript
app.get("/api/transactions", async (req, res) => {
  const transactions = await Transaction.find();

  res.json(transactions);
});
```

Problems:

- Loads too many records into memory.
- Creates large network responses.
- Increases database workload.
- Slows down React rendering.
- Can cause timeouts and high infrastructure costs.

## **Solution A: Pagination**

For ordinary datasets, offset pagination is straightforward.

```http
GET /api/v1/transactions?page=1&limit=20
```

Node.js example:

```javascript
app.get("/api/transactions", async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);

  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Transaction.find({ userId: req.user.id })
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Transaction.countDocuments({
      userId: req.user.id,
    }),
  ]);

  res.json({
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
});
```

This is useful for moderate datasets, but large offsets can become expensive because the database may need to scan and skip many records.

## **Solution B: Cursor pagination**

For large datasets, cursor pagination is often preferable.

Request:

```http
GET /api/v1/transactions?limit=20&cursor=eyJ...
```

Instead of asking for page 5000, the client asks for records after the last record it received.

Example database query:

```javascript
const filter = {
  userId: req.user.id,
};

if (req.query.cursor) {
  const cursor = decodeCursor(req.query.cursor);

  filter.$or = [
    { createdAt: { $lt: cursor.createdAt } },
    {
      createdAt: cursor.createdAt,
      _id: { $lt: cursor.id },
    },
  ];
}

const data = await Transaction.find(filter)
  .sort({ createdAt: -1, _id: -1 })
  .limit(limit + 1)
  .lean();

const hasNextPage = data.length > limit;
const items = data.slice(0, limit);

const nextCursor = hasNextPage
  ? encodeCursor({
      createdAt: items.at(-1).createdAt,
      id: items.at(-1)._id,
    })
  : null;

res.json({
  data: items,
  pageInfo: {
    hasNextPage,
    nextCursor,
  },
});
```

The cursor should be opaque, validated, and ideally integrity-protected. The database sort fields must have a stable, unique ordering.

## **Solution C: Database indexing**

Without a suitable index, the database may scan many records.

Example compound index:

```javascript
transactionSchema.index({
  userId: 1,
  createdAt: -1,
  _id: -1,
});
```

This supports queries filtering by user and sorting by date and ID.

Indexes should match real query patterns. Too many indexes increase write costs and storage usage.

## **Solution D: Filtering and sorting**

Request:

```http
GET /api/v1/transactions
    ?type=credit
    &from=2026-01-01
    &to=2026-12-31
    &sort=createdAt
    &order=desc
```

Validate user-provided sort fields:

```javascript
const allowedSortFields = ["createdAt", "amount"];

const sortField = allowedSortFields.includes(req.query.sort)
  ? req.query.sort
  : "createdAt";

const direction = req.query.order === "asc" ? 1 : -1;

const sort = {
  [sortField]: direction,
  _id: direction,
};
```

Never directly concatenate arbitrary user input into SQL or database query expressions.

## **Solution E: Handle exports separately**

Don't return millions of records in one HTTP response.

Use asynchronous exports:

```plaintext
React
  |
  | POST /exports
  v
Node.js API
  |
  | Create export job
  v
Message Queue
  |
  v
Background Worker
  |
  | Generate CSV
  v
Object Storage
  |
  v
React receives download URL
```

Example:

```http
POST /api/v1/exports
```

Response:

```json
{
  "jobId": "export-101",
  "status": "PROCESSING"
}
```

React can poll the job status or receive an event through SSE/WebSocket.

## **React implementation: Infinite scrolling**

```javascript
function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  async function loadMore() {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const params = new URLSearchParams({
        limit: "20",
      });

      if (cursor) {
        params.set("cursor", cursor);
      }

      const response = await fetch(`/api/transactions?${params}`);

      if (!response.ok) {
        throw new Error("Unable to load transactions");
      }

      const result = await response.json();

      setTransactions((previous) => [...previous, ...result.data]);

      setCursor(result.pageInfo.nextCursor);
      setHasMore(result.pageInfo.hasNextPage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {transactions.map((transaction) => (
        <div key={transaction.id}>{transaction.description}</div>
      ))}

      <button disabled={loading || !hasMore} onClick={loadMore}>
        {loading ? "Loading..." : "Load more"}
      </button>
    </div>
  );
}
```

This is a simplified example. Production code should handle errors, cancellation, query changes, duplicate records, and component unmounting. An intersection observer can replace the button.

## **Edge cases**

1. Records are inserted while the user is paging.
2. Records are deleted between page requests.
3. Multiple records have identical timestamps.
4. A user changes filters while a previous request is running.
5. The requested page size is extremely large.
6. A user requests another user's transactions.
7. The database count query becomes expensive.

**Senior-level answer:** Use cursor pagination, appropriate indexes, bounded response sizes, validated filtering, caching where useful, and asynchronous processing for expensive exports. Enforce user-level authorization in the database query.

### **Follow-up questions**

- Offset pagination vs cursor pagination?
- How do you prevent duplicate records across pages?
- How would you implement full-text search?
- How do you handle 100 concurrent requests for the same dashboard?
- When would you use Redis caching?
- How do you invalidate cached transaction data after a mutation?

# **5. How do you handle a downstream service failure without taking down the entire application?**

Key concept: Resilience patterns

## **Scenario**

Your Node.js application depends on three external services:

```plaintext
Order API
   |
   +---- Payment Service
   |
   +---- Inventory Service
   |
   +---- Notification Service
```

Suppose the notification service becomes unavailable.

Should order creation fail?

Usually, no. A customer should not lose an order simply because an email notification service is unavailable.

This is where resilience patterns become important.

## **Solution A: Timeout**

Every external call should have a bounded waiting time.

```javascript
async function callService(url) {
  const controller = new AbortController();

  const timer = setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
```

A timeout prevents your application from waiting indefinitely.

Important: An aborted client request does not prove the downstream server stopped processing.

## **Solution B: Retry with exponential backoff**

For temporary failures, retries may help.

```javascript
async function retry(fn, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const delay = 500 * Math.pow(2, attempt);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}
```

Production improvements:

- Add random jitter.
- Respect `Retry-After`.
- Set an overall deadline.
- Retry only transient errors.
- Avoid retrying non-idempotent operations unless protected by idempotency.
- Prevent retries from multiplying across multiple service layers.

## **Solution C: Circuit breaker**

Suppose a payment provider is failing repeatedly.

Continuously sending requests makes the situation worse.

A circuit breaker has three states:

**CLOSED**

Requests are allowed normally.

Failure threshold reached

**OPEN**

Requests fail fast; downstream service gets recovery time.

Recovery timeout elapsed

**HALF-OPEN**

Allow limited test requests to check recovery.

Success → CLOSEDFailure → OPEN

A simplified implementation:

```javascript
class CircuitBreaker {
  constructor({ threshold = 5, resetTime = 10000 } = {}) {
    this.threshold = threshold;
    this.resetTime = resetTime;
    this.failures = 0;
    this.state = "CLOSED";
    this.openedAt = null;
  }

  async execute(fn) {
    if (this.state === "OPEN") {
      if (Date.now() - this.openedAt < this.resetTime) {
        throw new Error("Circuit is open");
      }

      this.state = "HALF_OPEN";
    }

    try {
      const result = await fn();

      this.failures = 0;
      this.state = "CLOSED";

      return result;
    } catch (error) {
      this.failures++;

      if (this.state === "HALF_OPEN" || this.failures >= this.threshold) {
        this.state = "OPEN";
        this.openedAt = Date.now();
      }

      throw error;
    }
  }
}
```

This is a teaching example, not a production-ready breaker. A production implementation needs concurrency-safe half-open probes, rolling failure windows, timeouts, metrics, and careful classification of failures.

## **Solution D: Graceful degradation**

Not every feature needs to fail together.

| Service failure        | Application behavior                                    |
| ---------------------- | ------------------------------------------------------- |
| Notification service   | Order still created; notification queued                |
| Recommendation service | Show default recommendations                            |
| Analytics service      | Continue core workflow                                  |
| Inventory service      | Prevent confirmation if availability cannot be verified |
| Payment service        | Keep payment pending; don't falsely confirm             |

The important decision is whether a dependency is essential to the business operation.

## **Solution E: Queue-based processing**

For non-critical work, use a message queue.

```plaintext
Order API
   |
   v
Database Transaction
   |
   +---- Save Order
   |
   +---- Save Outbox Event
             |
             v
       Outbox Publisher
             |
             v
          Queue
             |
             v
      Notification Worker
             |
             v
       Email Provider
```

Use the transactional outbox pattern to ensure the order and its event are committed together. Workers should be idempotent because queue messages can be delivered more than once.

## **Edge cases**

- Downstream returns HTTP 500.
- Downstream responds slowly but eventually succeeds.
- Retry causes duplicate external operations.
- The circuit breaker opens during a legitimate traffic spike.
- A queue grows faster than workers can process it.
- The downstream service recovers, but your breaker remains open.
- Multiple Node.js instances maintain separate breaker states.

**Senior-level answer:** Use timeouts, bounded retries with jitter, circuit breakers, bulkheads, queues, and graceful degradation. Identify which dependencies are essential and preserve the core business transaction.

### **Follow-up questions**

1. Retry vs circuit breaker?
2. What is the bulkhead pattern?
3. How do you prevent retry storms?
4. What is a dead-letter queue?
5. How do you monitor downstream service health?
6. What happens when the queue is full?

# **6. How do you prevent stale API responses from updating React state?**

Key concept: Race condition and request cancellation

## **Scenario**

Imagine an autocomplete search.

A user types:

```plaintext
r → re → rea → reac → react
```

React sends five requests:

```plaintext
Request 1: ?q=r
Request 2: ?q=re
Request 3: ?q=rea
Request 4: ?q=reac
Request 5: ?q=react
```

Suppose the network responds in this order:

```plaintext
Request 5 → 100ms
Request 4 → 200ms
Request 3 → 300ms
Request 2 → 400ms
Request 1 → 500ms
```

The oldest request finishes last.

Without protection, the UI might display results for `r` instead of `react`.

This is a **race condition**.

## **Solution A: AbortController**

Cancel the previous request when the query changes.

```javascript
import { useEffect, useState } from "react";

function SearchUsers({ query }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setUsers([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function search() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/users?q=${encodeURIComponent(query)}`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    search();

    return () => controller.abort();
  }, [query]);

  if (error) return <p>{error}</p>;

  return (
    <div>
      {loading && <p>Loading...</p>}

      {users.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

### **What happens?**

1. User enters `react`.
2. React starts a request.
3. User changes the query to `redux`.
4. The effect cleanup aborts the old request.
5. The new effect starts the `redux` request.
6. Only the current request should update the displayed results.

## **Solution B: Request ID**

Sometimes cancellation isn't available or isn't sufficient.

Use a request ID to identify the latest request.

```javascript
import { useRef, useState } from "react";

function SearchUsers() {
  const requestId = useRef(0);
  const [users, setUsers] = useState([]);

  async function search(query) {
    const currentId = ++requestId.current;

    try {
      const response = await fetch(`/api/users?q=${encodeURIComponent(query)}`);

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();

      if (currentId === requestId.current) {
        setUsers(data);
      }
    } catch (error) {
      if (currentId === requestId.current) {
        console.error(error);
      }
    }
  }

  return <div>{/* Connect search() to your input */}</div>;
}
```

The request ID prevents an older response from overwriting a newer result.

For component unmounting, invalidate the outstanding request ID during cleanup or use an AbortController as well.

## **Solution C: TanStack Query**

For real applications, a query library can handle much of the lifecycle.

```javascript
import { useQuery } from "@tanstack/react-query";

function UserSearch({ query }) {
  const result = useQuery({
    queryKey: ["users", query],

    queryFn: async ({ signal }) => {
      const response = await fetch(
        `/api/users?q=${encodeURIComponent(query)}`,
        { signal },
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      return response.json();
    },

    enabled: query.trim().length > 0,
  });

  if (result.isPending) return <p>Loading...</p>;

  if (result.isError) {
    return <p>{result.error.message}</p>;
  }

  return result.data.map((user) => <div key={user.id}>{user.name}</div>);
}
```

The query key separates results for different search terms. The supplied signal allows cancellation when the query becomes obsolete, depending on the query lifecycle.

## **Important edge cases**

| Situation                  | Correct handling                   |
| -------------------------- | ---------------------------------- |
| Component unmounts         | Abort or ignore obsolete result    |
| Search term changes        | Cancel/invalidate previous request |
| Same request happens twice | Consider in-flight deduplication   |
| Request returns 500        | Show error state                   |
| Network disconnects        | Show retry/recovery state          |
| React Strict Mode          | Implement correct effect cleanup   |
| Old request finishes last  | Prevent stale state update         |

### **Important distinction**

Aborting a browser request does not guarantee that the backend stopped processing it.

For GET searches, this is usually acceptable. For POST operations such as creating an order, backend idempotency is still necessary.

**Senior-level answer:** I use AbortController to cancel obsolete work, request IDs to guard against out-of-order responses, and a query library for caching, deduplication, and request lifecycle management.

### **Follow-up questions**

1. AbortController vs request ID?
2. Why does React Strict Mode execute effects more than once in development?
3. How do you prevent stale Redux updates?
4. How do you handle race conditions in pagination?
5. Can two components share one in-flight request?
6. What happens if one component aborts a shared request?

# **7. How do you coordinate token refresh across multiple browser tabs?**

Key concept: Authentication lifecycle and cross-tab synchronization

## **Scenario**

A user opens your application in three browser tabs.

```plaintext
Tab 1: Customer Dashboard
Tab 2: Transaction History
Tab 3: Account Settings
```

All three tabs share the same authentication session.

Suppose the access token expires.

All three tabs send API requests:

```plaintext
Tab 1 → API → 401
Tab 2 → API → 401
Tab 3 → API → 401
```

All three independently attempt refresh.

This can create a race condition, especially when the backend rotates refresh tokens.

## **Why is this a problem?**

Suppose the refresh token is:

```plaintext
Refresh Token A
```

The first refresh request succeeds:

```plaintext
Token A → Token B
```

The backend invalidates Token A.

But another tab simultaneously tries to use Token A.

That request may fail because the old token has already been rotated.

The user might unexpectedly get logged out.

## **Solution A: Understand token storage first**

A common architecture is:

| Token         | Storage                           |
| ------------- | --------------------------------- |
| Access token  | In-memory JavaScript state        |
| Refresh token | HttpOnly, Secure, SameSite cookie |

Example cookie:

```http
Set-Cookie: refreshToken=...;
HttpOnly;
Secure;
SameSite=Lax;
Path=/api/auth/refresh
```

An HttpOnly cookie prevents JavaScript from reading the refresh token. It does not eliminate CSRF risk, so the refresh endpoint still needs appropriate CSRF protections and origin checks.

## **Solution B: Coordinate refresh using Web Locks**

The Web Locks API allows tabs in the same browser context to coordinate access to a named lock.

Concept:

```plaintext
Tab 1 ───┐
Tab 2 ───┼── Refresh Lock
Tab 3 ───┘
             |
             v
      One tab refreshes
             |
             v
      Other tabs wait
             |
             v
       Share new state
```

Example:

```javascript
async function refreshAccessToken() {
  return navigator.locks.request("auth-refresh-lock", async () => {
    // Check whether another tab already refreshed.
    const latestToken = authStore.getAccessToken();

    if (latestToken && !isExpired(latestToken)) {
      return latestToken;
    }

    const response = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Session expired");
    }

    const data = await response.json();

    authStore.setAccessToken(data.accessToken);

    return data.accessToken;
  });
}
```

Important: The in-memory `authStore` is not automatically shared across tabs. This example needs a cross-tab notification mechanism and a way to retrieve the latest usable authentication state. The backend must also safely handle concurrent refresh requests.

## **Solution C: BroadcastChannel**

Use BroadcastChannel to notify other tabs that authentication state has changed.

```javascript
const authChannel = new BroadcastChannel("auth-channel");

function notifyTokenRefreshed() {
  authChannel.postMessage({
    type: "TOKEN_REFRESHED",
  });
}

authChannel.onmessage = (event) => {
  if (event.data.type === "TOKEN_REFRESHED") {
    // Reconcile authentication state.
    // Do not broadcast the refresh token.
  }
};
```

You should not send access tokens or refresh tokens through BroadcastChannel.

A useful design is:

1. One tab acquires the refresh lock.
2. It calls the refresh endpoint.
3. Backend rotates the refresh token cookie.
4. The tab notifies other tabs that refresh completed.
5. Other tabs recheck their authentication state or coordinate their own authenticated request through the backend.

If the access token is stored only in memory, each tab needs a secure way to obtain a usable access token. Another option is a backend-for-frontend (BFF) architecture where the browser uses an HttpOnly session cookie and the backend manages access tokens.

## **Solution D: Axios refresh interceptor**

Within one tab, prevent multiple requests from triggering multiple refresh calls.

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axios
          .post("/api/auth/refresh", {}, { withCredentials: true })
          .then((response) => {
            authStore.setAccessToken(response.data.accessToken);

            return response.data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const token = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${token}`;

      return api(originalRequest);
    } catch (refreshError) {
      authStore.clear();
      return Promise.reject(refreshError);
    }
  },
);
```

This handles concurrent refresh attempts within one JavaScript context, not across separate tabs.

Also, don't blindly refresh on every 401. Exclude authentication endpoints and distinguish an expired session from other authentication failures. Ensure a retried request cannot enter an infinite retry loop.

## **Edge cases**

- Browser tab closes during refresh.
- Two tabs refresh simultaneously.
- Refresh token is rotated while another request is using the old token.
- Refresh endpoint returns 500.
- User logs out in one tab.
- User opens a new tab.
- Web Locks API is unavailable.
- Browser storage is cleared.
- Refresh token reuse is detected by the backend.

**Senior-level answer:** Use secure cookie-based refresh-token storage, single-flight refresh within each tab, cross-tab coordination with Web Locks or another synchronization mechanism, and BroadcastChannel for notifications. The backend must remain authoritative for refresh-token rotation and session validity.

### **Follow-up questions**

1. Why should refresh tokens not be stored in localStorage?
2. Web Locks vs BroadcastChannel?
3. What is refresh-token rotation?
4. How do you detect refresh-token reuse?
5. How do you handle logout across multiple tabs?
6. How do you prevent a refresh loop?

# **8. How would you design a reliable payment API using idempotency and webhooks?**

Key concept: Distributed transactions and reliable event processing

This is one of the most important senior-level system design questions because it combines:

- API design.
- Idempotency.
- Database transactions.
- Webhooks.
- Message queues.
- Concurrency.
- Failure recovery.
- Reconciliation.

## **Scenario**

A customer purchases an item worth ₹5,000.

Your system communicates with an external payment provider.

The workflow is:

```plaintext
React Checkout
      |
      v
Node.js Payment API
      |
      v
Payment Provider
      |
      v
Bank / Payment Network
```

Potential failures:

1. Customer clicks Pay twice.
2. API request times out.
3. Provider processes payment but response is lost.
4. Webhook is delivered multiple times.
5. Webhook arrives before the API response.
6. Backend crashes while processing the webhook.
7. Two backend instances receive the same webhook.
8. Provider sends events out of order.

A reliable design must account for all of them.

## **Step 1: Create a local payment record first**

Before contacting the provider, create an internal payment record.

Example:

```json
{
  "paymentId": "pay-101",
  "orderId": "order-101",
  "userId": "user-101",
  "amount": 5000,
  "currency": "INR",
  "status": "PENDING",
  "providerPaymentId": null
}
```

This gives your system its own payment identifier, independent of the provider.

## **Step 2: React sends the payment request**

```http
POST /api/v1/payments
Idempotency-Key: payment-operation-123
Content-Type: application/json
```

```json
{
  "orderId": "order-101",
  "amount": 5000,
  "currency": "INR"
}
```

The frontend should not be trusted to determine the final amount. The backend should retrieve the order and calculate the authoritative payable amount.

React example:

```javascript
async function initiatePayment(orderId, operationKey) {
  const response = await fetch("/api/v1/payments", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": operationKey,
    },
    body: JSON.stringify({ orderId }),
  });

  if (!response.ok) {
    throw new Error("Unable to initiate payment");
  }

  return response.json();
}
```

Generate one operation key per logical payment attempt and retain it when retrying that attempt. Don't generate a new key for every network retry.

## **Step 3: Backend validates and reserves the operation**

Backend responsibilities:

1. Authenticate the customer.
2. Verify order ownership.
3. Calculate the amount from trusted order data.
4. Validate payment eligibility.
5. Atomically reserve the idempotency key.
6. Create or retrieve the local payment record.
7. Initiate the provider operation using its idempotency mechanism if supported.

Example conceptual Node.js code:

```javascript
app.post("/api/v1/payments", async (req, res) => {
  const idempotencyKey = req.get("Idempotency-Key");

  if (!idempotencyKey) {
    return res.status(400).json({
      error: "Idempotency key required",
    });
  }

  const order = await Order.findOne({
    _id: req.body.orderId,
    userId: req.user.id,
  });

  if (!order) {
    return res.status(404).json({
      error: "Order not found",
    });
  }

  // Amount must come from the trusted order,
  // not from the browser.
  const amount = order.totalAmount;

  // Reserve operation and create local payment
  // using a database transaction and unique constraint.
  const payment = await createOrGetPayment({
    idempotencyKey,
    orderId: order.id,
    userId: req.user.id,
    amount,
  });

  return res.status(202).json({
    paymentId: payment.id,
    status: payment.status,
  });
});
```

The `createOrGetPayment` function must be implemented with atomic database operations. The example deliberately separates that important transaction from the route handler.

## **Step 4: Initiate payment with the provider**

```javascript
const providerPayment = await paymentProvider.createPayment({
  amount: payment.amount,
  currency: payment.currency,
  metadata: {
    internalPaymentId: payment.id,
  },
  idempotencyKey: payment.id,
});
```

The provider's idempotency support and semantics must be verified from its documentation.

The internal payment ID in provider metadata helps correlate webhook events even if the provider response and webhook arrive in an unexpected order.

Persist the provider payment ID when available.

## **Step 5: Handle webhooks**

The provider sends an event to your backend:

```http
POST /api/v1/webhooks/payment-provider
```

Example event:

```json
{
  "eventId": "evt-1001",
  "type": "payment.succeeded",
  "paymentId": "provider-pay-101",
  "metadata": {
    "internalPaymentId": "pay-101"
  },
  "version": 3
}
```

The backend must verify the webhook signature using the provider's documented method. Some providers require the original raw request body for signature verification.

Example:

```javascript
app.post(
  "/api/v1/webhooks/payment-provider",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    let event;

    try {
      event = verifyProviderWebhook(
        req.body,
        req.headers["provider-signature"],
      );
    } catch {
      return res.status(400).send("Invalid signature");
    }

    await persistWebhookEvent(event);

    return res.sendStatus(200);
  },
);
```

`persistWebhookEvent` should durably accept the event, usually using a unique event ID and database transaction. It should not merely put the event into an in-memory array.

## **Step 6: Prevent duplicate webhook processing**

Payment providers may deliver the same webhook more than once.

Create a table:

```sql
CREATE TABLE processed_webhooks (
  event_id VARCHAR(255) PRIMARY KEY,
  received_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

Use a transaction:

```plaintext
Receive webhook
      |
      v
Verify signature
      |
      v
Begin database transaction
      |
      v
Insert event ID
      |
      +---- Duplicate?
      |        |
      |        v
      |     Skip duplicate
      |
      v
Update payment state
      |
      v
Insert outbox event
      |
      v
Commit transaction
      |
      v
Acknowledge webhook
```

For durable processing, the webhook event record, payment state update, and outbox event should be committed together.

If the event was already processed, return a successful acknowledgement rather than causing endless provider retries.

## **Step 7: Use a transactional outbox**

Suppose payment status is updated successfully, but the backend crashes before publishing an event to the order service.

The payment database and message queue are separate systems. A normal database transaction cannot atomically commit to both.

Use the transactional outbox pattern.

```sql
BEGIN;

UPDATE payments
SET status = 'SUCCESS'
WHERE id = 'pay-101';

INSERT INTO outbox_events (
  event_type,
  aggregate_id,
  payload
)
VALUES (
  'PAYMENT_SUCCEEDED',
  'pay-101',
  '{"paymentId":"pay-101"}'
);

COMMIT;
```

A background worker reads unpublished outbox events and publishes them to the queue.

If publishing succeeds but the worker crashes before marking the event published, it may publish the same event again. Consumers must therefore be idempotent too.

## **Step 8: Model payment status transitions**

A useful state model:

**PENDING**

**SUCCESS**

Confirmed payment

**FAILED**

Payment failed

Provider-specific later events

**REFUNDED / REVERSED**

Subsequent financial lifecycle events

This is illustrative, not a universal payment state machine. Real providers may have states such as authorization, capture, settlement, cancellation, partial refund, dispute, and reversal.

Use provider-defined lifecycle rules and event versions. Do not blindly overwrite a newer payment state with an older webhook.

## **Step 9: Handle out-of-order events**

Imagine:

```plaintext
Event 1: payment.pending (version 1)
Event 2: payment.succeeded (version 3)
Event 3: payment.pending (version 2)
```

If event 3 is processed last and blindly updates the database, it could incorrectly move a successful payment back to pending.

Use provider versions or sequence numbers where available:

```sql
UPDATE payments
SET status = $1,
    provider_version = $2
WHERE id = $3
  AND provider_version < $2;
```

Also validate transitions against your payment state machine.

If the provider doesn't supply reliable ordering information, retrieve its canonical payment status before applying ambiguous events.

## **Step 10: React should query authoritative payment status**

React should not assume that a successful initiation response means payment has completed.

Example:

```javascript
function PaymentStatus({ paymentId }) {
  const [status, setStatus] = useState("PENDING");

  useEffect(() => {
    if (!paymentId) return;

    let stopped = false;
    let timer;
    let controller;

    async function poll() {
      controller = new AbortController();

      try {
        const response = await fetch(`/api/v1/payments/${paymentId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch payment status");
        }

        const payment = await response.json();

        if (stopped) return;

        setStatus(payment.status);

        if (["SUCCESS", "FAILED", "CANCELLED"].includes(payment.status)) {
          stopped = true;
          return;
        }

        timer = setTimeout(poll, 3000);
      } catch (error) {
        if (error.name !== "AbortError" && !stopped) {
          timer = setTimeout(poll, 5000);
        }
      }
    }

    poll();

    return () => {
      stopped = true;
      clearTimeout(timer);
      controller?.abort();
    };
  }, [paymentId]);

  return <p>Payment status: {status}</p>;
}
```

For production, add bounded polling duration, exponential backoff, `Retry-After` handling, and a clear pending/unknown state. You can use SSE or WebSockets instead of polling for faster updates, while retaining the status endpoint as the authoritative recovery mechanism.

## **Step 11: Add reconciliation**

Webhooks are essential, but they should not be your only recovery mechanism.

Imagine:

- Provider processes payment.
- Webhook delivery fails.
- Your backend never receives the event.

A reconciliation worker periodically checks pending payments against the provider.

```plaintext
Find old PENDING payments
          |
          v
Query payment provider
          |
          v
Compare provider status
          |
          v
Update local payment
          |
          v
Publish resulting event
```

This helps recover from missed events and prolonged processing failures.

## **Important payment edge cases**

| Failure                             | Correct design                               |
| ----------------------------------- | -------------------------------------------- |
| Customer clicks Pay twice           | Idempotency key                              |
| Provider response is lost           | Reuse provider idempotency key               |
| Webhook arrives before API response | Correlate using internal payment ID metadata |
| Webhook delivered three times       | Unique event ID                              |
| Backend crashes after DB commit     | Outbox and idempotent consumers              |
| Events arrive out of order          | Version checks and state machine             |
| Webhook is forged                   | Signature verification                       |
| Webhook is never delivered          | Reconciliation                               |
| Two instances process same event    | Database uniqueness and transactions         |
| Provider reports uncertain state    | Keep payment pending and reconcile           |

**Senior-level answer:** Build the payment workflow around an authoritative local payment record, idempotent API operations, provider-side idempotency, verified and deduplicated webhooks, transactional outbox, idempotent consumers, state transition validation, and reconciliation. Never mark a payment successful merely because the browser says it succeeded.

### **Follow-up questions**

1. What is the difference between exactly-once delivery and effectively-once processing?
2. Why do webhooks use at-least-once delivery?
3. Why should webhook processing be asynchronous?
4. What happens if a payment succeeds but the backend crashes?
5. How do you prevent two backend instances from processing the same webhook?
6. What is the transactional outbox pattern?
7. How do you handle partial refunds?
8. How do you reconcile payments that remain pending for a long time?

# **Final revision: The 8 questions and their core concepts**

| #   | Interview question                  | Core concept              | Important technologies                        |
| --- | ----------------------------------- | ------------------------- | --------------------------------------------- |
| 1   | Backward compatibility              | API contract evolution    | OpenAPI, versioning, contract tests           |
| 2   | Prevent lost updates                | Optimistic concurrency    | ETag, If-Match, transactions                  |
| 3   | Prevent duplicate orders            | Idempotency               | Unique constraints, database transactions     |
| 4   | Design APIs for millions of records | Scalability               | Cursor pagination, Redis, indexes             |
| 5   | Handle downstream failures          | Resilience                | Retry, circuit breaker, queues                |
| 6   | Prevent stale React responses       | Race-condition handling   | AbortController, request IDs, TanStack Query  |
| 7   | Coordinate token refresh            | Cross-tab synchronization | Web Locks, BroadcastChannel, HttpOnly cookies |
| 8   | Reliable payment API                | Distributed systems       | Webhooks, outbox, idempotency, reconciliation |

## **How these concepts connect**

**One real-world application: Financial dashboard**

1. **API contracts**

   Multiple React applications consume compatible API versions.

2. **Concurrency control**

   Two administrators cannot silently overwrite each other's changes.

3. **Idempotency**

   Duplicate order submissions don't create duplicate orders.

4. **Scalability**

   Millions of transactions are retrieved through indexed cursor pagination.

5. **Resilience**

   Failure of a notification service doesn't stop the core workflow.

6. **Frontend correctness**

   Older API responses cannot overwrite newer search results.

7. **Authentication**

   Multiple browser tabs coordinate session refresh safely.

8. **Payment reliability**

   Webhooks, database transactions, queues, and reconciliation maintain payment consistency.

## **My recommendation for interview preparation**

Study these in this order:

1. HTTP methods, status codes, headers, and caching.
2. Authentication, authorization, CORS, CSRF, and XSS.
3. Promises, concurrency pools, cancellation, and race conditions.
4. Idempotency, database transactions, and optimistic locking.
5. Pagination, indexing, caching, and API scalability.
6. Retry, circuit breaker, queues, and distributed systems.
7. Webhooks, transactional outbox, and payment workflows.

**The most important distinction to remember:**

- React manages UI state and browser-side request lifecycles.
- The API layer manages communication, retries, and request coordination.
- The backend manages authorization and business rules.
- The database manages durable state and transactional consistency.
- Queues and workers manage reliable asynchronous processing.

If you can explain these boundaries, demonstrate the failure scenarios, and implement the solutions, you're addressing the architectural thinking expected of a senior full-stack developer.
