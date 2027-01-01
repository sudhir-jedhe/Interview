These 25 concepts form a strong **API engineering foundation**. For senior React + Node.js interviews, the next step is understanding how these concepts work together in a real application, including failure scenarios, concurrency, security and scalability.

Below is a technical review with important corrections and senior-level interview points.

# **1. Core architecture and basics**

### **1. Endpoint**

An endpoint identifies an API operation on a resource.

```http
GET    /api/v1/users/101
POST   /api/v1/users
PATCH  /api/v1/users/101
DELETE /api/v1/users/101
```

**Senior-level considerations:**

- Use nouns for resources rather than action-based URLs.
- Apply authorization to every resource.
- Validate path parameters.
- Avoid exposing internal database implementation details.

### **2. HTTP methods**

| Method | Purpose                   | Idempotent?     |
| ------ | ------------------------- | --------------- |
| GET    | Retrieve resource         | Yes             |
| POST   | Create/process resource   | Generally no    |
| PUT    | Replace resource          | Yes             |
| PATCH  | Partially update resource | Not necessarily |
| DELETE | Delete resource           | Yes             |

Important interview distinction:

```http
PUT /users/101
```

Usually replaces the resource representation.

```http
PATCH /users/101
```

Updates selected fields.

An important detail: DELETE is idempotent in terms of its intended effect, even if repeated requests return different status codes.

### **3. Request-response cycle**

```plaintext

React Browser
     |
     | HTTPS Request
     v
CDN / Load Balancer
     |
     v
API Gateway
     |
     v
Node.js API
     |
     +---- Authentication
     |
     +---- Authorization
     |
     +---- Validation
     |
     v
Business Logic
     |
     v
Database / Redis / External API
     |
     v
HTTP Response
     |
     v
React UI

```

A request typically contains:

- HTTP method and URL.
- Headers.
- Optional request body.

A response typically contains:

- Status code.
- Headers.
- Optional response body.

### **4. HTTP status codes**

| Status | Meaning               | Example                                |
| ------ | --------------------- | -------------------------------------- |
| 200    | OK                    | Successful GET                         |
| 201    | Created               | Resource created                       |
| 202    | Accepted              | Background job accepted                |
| 204    | No Content            | Successful operation without body      |
| 400    | Bad Request           | Invalid request                        |
| 401    | Unauthorized          | Missing or invalid authentication      |
| 403    | Forbidden             | Insufficient permission                |
| 404    | Not Found             | Resource doesn't exist or is concealed |
| 409    | Conflict              | Business or state conflict             |
| 412    | Precondition Failed   | Failed If-Match check                  |
| 422    | Unprocessable Content | Semantically invalid input             |
| 429    | Too Many Requests     | Rate limit exceeded                    |
| 500    | Internal Server Error | Unexpected server failure              |
| 502    | Bad Gateway           | Invalid upstream response              |
| 503    | Service Unavailable   | Temporary service unavailability       |
| 504    | Gateway Timeout       | Upstream timeout                       |

**Important React interview point:**

`fetch()` does not reject its promise for HTTP 400 or 500 responses.

```javascript
const response = await fetch("/api/users");

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}

const data = await response.json();
```

Also, don't call `response.json()` blindly for a 204 response because there is no response body to parse.

# **2. Security and access control**

### **5. Authentication vs authorization**

| Authentication         | Authorization                         |
| ---------------------- | ------------------------------------- |
| Who are you?           | What can you do?                      |
| Verifies identity      | Checks permissions                    |
| JWT/session validation | Roles, permissions, ownership         |
| Usually happens first  | Happens after identity is established |

Example:

A user successfully authenticates but tries to access another user's financial record.

Authentication succeeds, but authorization must reject the request.

```javascript
async function getAccount(req, res) {
  const account = await Account.findById(req.params.id);

  if (!account || account.userId !== req.user.id) {
    return res.status(404).json({
      code: "ACCOUNT_NOT_FOUND",
    });
  }

  return res.json(account);
}
```

The example illustrates ownership checking; production code should also handle database errors and use an appropriately scoped database query.

### **6. Access tokens**

A common architecture:

```plaintext

Login
  |
  v
Authentication Server
  |
  +---- Short-lived Access Token
  |       Stored in application memory
  |
  +---- Refresh Token
          HttpOnly + Secure Cookie
  |
  v
API Request
Authorization: Bearer <access-token>
  |
  v
Token Validation
  |
  v
Authorization Check
  |
  v
Protected Resource

```

Important considerations:

- Short-lived access tokens.
- Refresh token rotation.
- Token expiration.
- Revocation strategy.
- Secure cookie configuration.
- CSRF protection when cookie authentication is used.
- Avoid storing sensitive tokens in browser-accessible persistent storage.

### **7. OAuth 2.0**

OAuth 2.0 is primarily an authorization framework, not an authentication protocol by itself.

For user authentication, OpenID Connect (OIDC) adds an identity layer.

Example:

```plaintext
React Application
       |
       v
Authorization Server
       |
       v
User Consent
       |
       v
Authorization Code
       |
       v
Token Exchange
       |
       v
Protected API
```

For modern browser applications, Authorization Code Flow with PKCE is an important interview topic.

# **3. Traffic control and performance**

### **8. Rate limiting**

Rate limiting controls how many requests a client can make during a time window.

Example:

```plaintext
User A: 100 requests/minute
User B: 100 requests/minute
```

When the limit is exceeded:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
```

Common algorithms:

| Algorithm      | Description                            |
| -------------- | -------------------------------------- |
| Fixed Window   | Count requests within fixed intervals  |
| Sliding Window | Calculate usage over a moving interval |
| Token Bucket   | Allow controlled bursts                |
| Leaky Bucket   | Smooth outgoing traffic                |

For distributed Node.js applications, use shared state such as Redis rather than relying on process-local memory.

### **9. Rate limiting vs throttling**

These concepts are related but different.

- **Rate limiting:** Enforces a request quota.
- **Throttling:** Controls the rate at which work is processed, potentially by delaying or queueing requests.

Example:

```plaintext
Incoming requests: 10,000/sec
Processing capacity: 1,000/sec

         |
         v
      Queue
         |
         v
  Controlled processing
```

A queue needs backpressure and maximum capacity. Otherwise, it can become an unbounded memory problem.

### **10. Pagination**

Two common strategies:

| Offset pagination                             | Cursor pagination                  |
| --------------------------------------------- | ---------------------------------- |
| `?page=2&limit=20`                            | `?cursor=abc&limit=20`             |
| Simple implementation                         | Better for large changing datasets |
| Large offsets can be expensive                | Requires stable ordering           |
| Can skip or duplicate records as data changes | More consistent traversal          |

Example response:

```json
{
  "data": [
    { "id": 101, "name": "User A" },
    { "id": 102, "name": "User B" }
  ],
  "pagination": {
    "nextCursor": "eyJpZCI6MTAyfQ",
    "hasNextPage": true
  }
}
```

For cursor pagination, use a stable ordering with a unique tie-breaker, such as `createdAt` plus `_id`.

### **11. Caching**

Typical caching architecture:

```plaintext

React Application
       |
       v
Browser Cache
       |
       v
CDN Cache
       |
       v
API Server
       |
       v
Redis Cache
       |
       v
Database

```

Important HTTP cache headers:

```http
Cache-Control: public, max-age=300
ETag: "user-version-10"
```

Conditional request:

```http
If-None-Match: "user-version-10"
```

If the resource hasn't changed:

```http
304 Not Modified
```

Important distinction:

- `no-cache`: Stored responses must be revalidated before reuse.
- `no-store`: Do not store the response.

For sensitive user-specific responses, carefully configure caching to prevent one user's data from being served to another.

# **4. Design and integration patterns**

### **12. Idempotency**

Idempotency ensures repeated execution of the same logical request doesn't create repeated effects.

Example: duplicate order prevention.

```http
POST /api/orders
Idempotency-Key: order-request-123
```

Backend flow:

```plaintext

Receive POST
    |
    v
Read Idempotency Key
    |
    v
Check Database
    |
    +---- Existing completed request
    |          |
    |          v
    |     Return stored response
    |
    +---- New request
               |
               v
        Reserve unique key
               |
               v
        Create order
               |
               v
        Save response
               |
               v
        Return response

```

Senior-level considerations:

- Use a database uniqueness constraint.
- Store a payload fingerprint.
- Reject reuse of the same key with a different payload.
- Handle concurrent requests with the same key.
- Keep idempotency records for an appropriate retention period.

### **13. Webhooks**

Webhooks allow one system to notify another system about events.

Example:

```plaintext
Payment Provider
       |
       | POST payment.completed
       v
Your Webhook Endpoint
       |
       v
Verify Signature
       |
       v
Persist Event
       |
       v
Queue Background Job
       |
       v
Process Event
       |
       v
Update Payment Status
```

Important edge cases:

- Duplicate webhook delivery.
- Out-of-order events.
- Invalid signatures.
- Retry delivery.
- Slow processing.
- Events arriving before the original API response.

Use unique event IDs, durable persistence and idempotent processing. Acknowledge the webhook after it has been safely persisted, rather than waiting for all downstream processing.

### **14. API versioning**

Examples:

```http
GET /api/v1/users
GET /api/v2/users
```

Version when introducing incompatible contract changes.

Use:

- Shared business logic.
- Version-specific DTOs.
- Contract tests.
- Deprecation policies.
- Consumer usage monitoring.

### **15. OpenAPI / Swagger**

OpenAPI describes the API contract in a machine-readable format.

Example:

```yaml
openapi: 3.1.0

info:
  title: User API
  version: 1.0.0

paths:
  /users/{id}:
    get:
      summary: Get user
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
      responses:
        "200":
          description: User found
        "404":
          description: User not found
```

Useful applications:

- Generate API documentation.
- Generate TypeScript clients.
- Validate request and response schemas.
- Generate mock servers.
- Run contract compatibility checks in CI/CD.

# **5. Architectural paradigms and infrastructure**

### **16. REST vs GraphQL**

| REST                                    | GraphQL                              |
| --------------------------------------- | ------------------------------------ |
| Multiple resource endpoints             | Often one query endpoint             |
| Server defines response shape           | Client selects fields                |
| HTTP caching is straightforward for GET | Requires additional caching strategy |
| Simple operational model                | More flexible query model            |
| Over-fetching can occur                 | Can reduce over-fetching             |

Example REST:

```http
GET /users/101
GET /users/101/orders
```

Example GraphQL:

```graphql
query {
  user(id: "101") {
    name
    orders {
      id
      total
    }
  }
}
```

GraphQL trade-offs:

- Query complexity limits.
- Depth limits.
- Authorization at field and object levels.
- N+1 query problem and DataLoader.
- Caching and persisted queries.

GraphQL isn't automatically faster than REST.

### **17. API Gateway**

The API Gateway is an entry point for requests to backend services.

```plaintext

             React Application
                     |
                     v
                API Gateway
                     |
          +----------+----------+
          |          |          |
          v          v          v
       User       Order      Payment
      Service    Service     Service
          |          |          |
          v          v          v
       User DB    Order DB   Payment DB

```

Responsibilities:

- Routing.
- Authentication integration.
- Rate limiting.
- TLS termination.
- Request/response transformation.
- Logging and tracing.

Don't put all business logic into the gateway. Domain-specific rules belong in the relevant service.

### **18. Microservices**

Microservices divide an application into independently deployable services.

Advantages:

- Independent deployment.
- Independent scaling.
- Team ownership.
- Technology flexibility.

Challenges:

- Distributed transactions.
- Network failures.
- Eventual consistency.
- Service discovery.
- Observability.
- Operational complexity.

**Senior-level insight:** Microservices aren't automatically better than a modular monolith. Start with clear domain boundaries and introduce distributed services when there is a meaningful organizational or scaling need.

### **19. Error handling**

Use a predictable error contract.

Example:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      {
        "field": "email",
        "code": "INVALID_FORMAT"
      }
    ],
    "requestId": "req-123"
  }
}
```

A React application can handle errors consistently:

```javascript
async function apiRequest(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(error?.error?.message || `HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
```

In production, also handle network failures, timeouts, cancellation, non-JSON error bodies and malformed successful responses.

# **6. Protocols and reliability patterns**

### **20. gRPC**

gRPC is a contract-first RPC framework using Protocol Buffers and HTTP/2.

Example schema:

```protobuf
syntax = "proto3";

service UserService {
  rpc GetUser (GetUserRequest) returns (User);
}

message GetUserRequest {
  string id = 1;
}

message User {
  string id = 1;
  string name = 2;
}
```

Useful for:

- Internal service communication.
- Strongly typed contracts.
- Streaming.
- Efficient binary serialization.

REST is often simpler for public browser-facing APIs. Browser applications generally need gRPC-Web or a compatible proxy to communicate with gRPC services.

### **21. WebSockets vs SSE**

| Feature       | WebSocket                        | SSE                            |
| ------------- | -------------------------------- | ------------------------------ |
| Communication | Bidirectional                    | Server to client               |
| Transport     | WebSocket protocol               | HTTP                           |
| Reconnection  | Application-managed              | Built-in browser support       |
| Typical use   | Chat, multiplayer, collaboration | Notifications, live dashboards |
| Data          | Text or binary                   | UTF-8 text events              |

Example SSE:

```javascript
const source = new EventSource("/api/events");

source.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log(data);
};

source.onerror = () => {
  console.log("Connection interrupted");
};
```

Remember to close the connection when the component no longer needs it:

```javascript
return () => source.close();
```

For authenticated SSE, consider the browser's cookie-based authentication support or a fetch-based streaming approach if custom authorization headers are required.

### **22. CORS**

CORS controls whether browsers permit frontend JavaScript to access cross-origin responses.

Example:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

Important:

- CORS is enforced by browsers.
- CORS is not authentication or authorization.
- Non-browser clients aren't restricted by browser CORS enforcement.
- Credentialed requests cannot use `Access-Control-Allow-Origin: *`.
- Preflight `OPTIONS` requests must be handled correctly.

### **23. Retries and exponential backoff**

Example delay calculation:

\\[ delay = \min(maxDelay,\ baseDelay \times 2^{attempt}) \\]

Add random jitter to avoid synchronized retry storms.

```javascript
function retryDelay(attempt) {
  const base = 500;
  const max = 10000;

  const exponential = Math.min(max, base * 2 ** attempt);

  return Math.random() * exponential;
}
```

Retry only appropriate failures:

| Failure              | Retry?                                         |
| -------------------- | ---------------------------------------------- |
| Network interruption | Usually                                        |
| 429                  | Yes, respect Retry-After                       |
| 500                  | Sometimes                                      |
| 502 / 503 / 504      | Often                                          |
| 400                  | No                                             |
| 401                  | Only through controlled authentication refresh |
| 403                  | No                                             |
| POST timeout         | Only with idempotency protection               |

Use bounded attempts, an overall deadline and cancellation. Don't retry indefinitely.

### **24. Circuit breaker**

A circuit breaker prevents repeated calls to a failing dependency.

## **Circuit breaker lifecycle**

**CLOSED**

Requests flow normally

**OPEN**

Fail fast

**HALF-OPEN**

Test recovery

Conceptual states; transitions depend on configured failure thresholds and recovery timing.

Example:

```plaintext
CLOSED
  |
  | Failure threshold reached
  v
OPEN
  |
  | Recovery timeout
  v
HALF-OPEN
  |
  +---- Successful probe ---> CLOSED
  |
  +---- Failed probe -------> OPEN
```

Important distinction:

- Retry attempts to recover from temporary failures.
- Circuit breaker prevents repeatedly calling an unhealthy dependency.

They are complementary patterns, not replacements for each other.

# **7. How the 25 concepts work together in a real application**

Consider a financial dashboard built with React and Node.js.

[Fintech SaaS Dashboard Design by Ripon Ahmed on Dribbble](https://images.openai.com/static-rsc-4/lW3MdlD-vEfx1hP3HE4c1Hg3s1OxrnCtHofRoC6P5uj5AwFES-KqnWlyfi0-YPtDRIGlw8XR58YzTH8_niJ2pqEjw1m9kLrvASQS1639xwqj-UruDH2ZonfeJPvKAK3UdRosPci753E5bURs6thKVQpb691t6Cy3w7FsLvAD-9M?purpose=inline)

[dribbble.com](https://dribbble.com/shots/26976845-Fintech-SaaS-Dashboard-Design?utm_source=chatgpt.com)

| Requirement                  | Concepts involved                    |
| ---------------------------- | ------------------------------------ |
| User login                   | Authentication, OAuth, access tokens |
| Read account details         | Endpoints, GET, status codes         |
| Protect account data         | Authorization, CORS                  |
| Load 50,000 transactions     | Pagination, caching                  |
| Prevent excessive traffic    | Rate limiting, throttling            |
| Submit a transaction         | POST, idempotency                    |
| Receive transaction updates  | Webhooks, SSE or WebSockets          |
| Support older applications   | API versioning                       |
| Document API contracts       | OpenAPI                              |
| Communicate between services | REST or gRPC                         |
| Handle service failures      | Retries, backoff, circuit breaker    |
| Standardize failures         | Error handling                       |
| Route requests               | API Gateway                          |
| Scale business domains       | Microservices where justified        |

# **8. Senior-level interview questions**

Here are 15 scenario-based questions that combine these concepts.

**Scenario practice**

1 / 15

Select a question to practise.

1.Authentication and authorizationA user has a valid JWT but attempts to access another user's account. How do you prevent this?2.Token refresh3.Rate limiting4.Pagination5.Caching6.Idempotency7.Webhooks8.API versioning9.OpenAPI10.GraphQL11.API Gateway12.Microservices13.CORS14.Retries15.Circuit breaker

Explain selected scenario

**My recommended study order:** HTTP fundamentals → Authentication and authorization → Pagination and caching → Idempotency → Webhooks → Retries and circuit breakers → API versioning → API Gateway and microservices.

This order builds from individual API requests toward distributed-system reliability, which is the progression expected in many senior full-stack interviews.

# **Scenario: A user has a valid JWT but attempts to access another user's account**

Core security concept: Authorization

This is a classic **Broken Object Level Authorization (BOLA)** vulnerability, also commonly called **Insecure Direct Object Reference (IDOR)**.

The important interview point is:

**A valid JWT proves the user's identity. It does not prove that the user owns or has permission to access a requested account.**

For example:

- User A logs in and receives a valid JWT.
- User A requests `/api/accounts/101`.
- Account 101 belongs to User A, so access is allowed.
- User A changes the URL to `/api/accounts/202`.
- Account 202 belongs to User B.

Even though User A has a valid JWT, the backend must reject access to account 202.

## **1. Authentication vs authorization**

| Authentication                     | Authorization                        |
| ---------------------------------- | ------------------------------------ |
| Who are you?                       | What can you access?                 |
| Validates JWT signature and expiry | Checks ownership and permissions     |
| Identifies user                    | Protects individual resources        |
| Usually middleware                 | Middleware and resource-level checks |

A common mistake is implementing authentication middleware but forgetting resource-level authorization.

## **2. Architecture diagram**

```plaintext

             React Application
                    |
                    | GET /api/accounts/202
                    | Authorization: Bearer JWT
                    v
              Node.js API
                    |
                    v
          Authentication Middleware
                    |
                    | Verify JWT
                    | Extract userId = 101
                    v
           Authorization Check
                    |
                    | Does account 202
                    | belong to user 101?
                    v
               Database
                    |
             +------+------+
             |             |
          Allowed        Denied
             |             |
             v             v
         Account Data   403 / 404
             |             |
             v             v
          React UI     Error Handling

```

The backend must make the authorization decision. Hiding account links or buttons in React is not security.

## **3. Node.js implementation using Express and JWT**

Let's implement this using:

- Node.js + Express
- `jsonwebtoken` for JWT verification
- MongoDB + Mongoose for account data
- Resource-level authorization

### **Step 1: Example JWT payload**

After successful login, the authentication server issues a signed JWT:

```json
{
  "sub": "user-101",
  "role": "user",
  "iat": 1798761600,
  "exp": 1798765200
}
```

Here:

- `sub` identifies the authenticated user.
- `role` identifies the user's role.
- `exp` defines token expiration.

The server signs this token. The client must not be trusted to supply or modify these claims.

### **Step 2: Authentication middleware**

This middleware verifies the JWT and extracts the authenticated user's identity.

```javascript
const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      code: "AUTHENTICATION_REQUIRED",
      message: "Access token is required",
    });
  }

  const token = authHeader.slice(7);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    if (typeof decoded.sub !== "string" || !decoded.sub) {
      return res.status(401).json({
        code: "INVALID_TOKEN",
      });
    }

    // Identity comes from the verified JWT,
    // never from request parameters or body.
    req.user = {
      id: decoded.sub,
      role: decoded.role,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      code: "INVALID_OR_EXPIRED_TOKEN",
    });
  }
}
```

In production, use secure secret management, key rotation and an appropriate token-validation policy. For public-key JWTs, verify using the trusted issuer's public key and validate the expected issuer and audience as well.

### **Step 3: Resource-level authorization**

Suppose your MongoDB account documents look like this:

```json
{
  "_id": "account-202",
  "ownerId": "user-202",
  "accountType": "savings",
  "balance": 50000
}
```

The critical implementation is to query using both the account ID and authenticated user ID.

```javascript
const express = require("express");
const Account = require("./models/Account");

const router = express.Router();

router.get(
  "/accounts/:accountId",
  authenticateToken,
  async (req, res, next) => {
    try {
      const account = await Account.findOne({
        _id: req.params.accountId,
        ownerId: req.user.id,
      }).lean();

      if (!account) {
        return res.status(404).json({
          code: "ACCOUNT_NOT_FOUND",
          message: "Account not found",
        });
      }

      return res.status(200).json({
        data: account,
      });
    } catch (error) {
      next(error);
    }
  },
);

module.exports = router;
```

Key security check

```javascript
{
  _id: req.params.accountId,
  ownerId: req.user.id
}
```

This ensures the database only returns an account that belongs to the authenticated user.

Notice what we did not do:

```javascript
// WRONG: Do not trust client-provided ownership.
const account = await Account.findOne({
  _id: req.params.accountId,
  ownerId: req.body.userId,
});
```

A malicious client could change `req.body.userId` to another user's ID.

### **Step 4: Alternative using SQL**

The same security principle applies to relational databases.

```sql
SELECT id, account_type, balance
FROM accounts
WHERE id = $1
  AND owner_id = $2;
```

Node.js:

```javascript
const result = await db.query(
  `SELECT id, account_type, balance
   FROM accounts
   WHERE id = $1 AND owner_id = $2`,
  [req.params.accountId, req.user.id],
);

if (result.rows.length === 0) {
  return res.status(404).json({
    code: "ACCOUNT_NOT_FOUND",
  });
}
```

Using a parameterized query also protects against SQL injection.

## **4. What if accounts can be shared?**

Real applications often support joint accounts, family accounts or organizational accounts.

In that situation, checking only `ownerId` is insufficient.

Instead, introduce an account membership model:

```plaintext

Users
  |
  +---- User 101
  |
  +---- User 202

Account Memberships
  |
  +---- User 101 -> Account 500 -> OWNER
  |
  +---- User 202 -> Account 500 -> VIEWER
  |
  +---- User 101 -> Account 600 -> ADMIN

```

Example MongoDB query:

```javascript
const membership = await AccountMember.findOne({
  accountId: req.params.accountId,
  userId: req.user.id,
  status: "ACTIVE",
  permission: {
    $in: ["OWNER", "VIEWER", "ADMIN"],
  },
});

if (!membership) {
  return res.status(404).json({
    code: "ACCOUNT_NOT_FOUND",
  });
}
```

For a write operation, the permission check must be stronger:

```javascript
const canUpdate = ["OWNER", "ADMIN"].includes(membership.permission);

if (!canUpdate) {
  return res.status(403).json({
    code: "INSUFFICIENT_PERMISSION",
  });
}
```

The exact permission rules should be defined by the business requirements.

# **5. React frontend integration**

The React application sends the access token and account ID.

It does not send the user ID as proof of ownership.

### **API service**

```typescript
interface Account {
  _id: string;
  accountType: string;
  balance: number;
}

async function getAccount(
  accountId: string,
  accessToken: string,
): Promise<Account> {
  const response = await fetch(
    `/api/accounts/${encodeURIComponent(accountId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    },
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(error?.message || `Request failed: ${response.status}`);
  }

  const result = await response.json();

  return result.data;
}
```

### **React component**

```typescript
import { useEffect, useState } from "react";

function AccountDetails({
  accountId,
  accessToken
}: {
  accountId: string;
  accessToken: string;
}) {
  const [account, setAccount] = useState<Account | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAccount() {
      setLoading(true);
      setError("");
      setAccount(null);

      try {
        const response = await fetch(
          `/api/accounts/${encodeURIComponent(accountId)}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            },
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? "Please sign in again."
              : response.status === 403
                ? "You do not have permission."
                : "Account not found or unavailable."
          );
        }

        const result = await response.json();

        if (!controller.signal.aborted) {
          setAccount(result.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Something went wrong"
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadAccount();

    return () => controller.abort();
  }, [accountId, accessToken]);

  if (loading) return <p>Loading account...</p>;

  if (error) return <p role="alert">{error}</p>;

  if (!account) return null;

  return (
    <div>
      <h2>{account.accountType}</h2>
      <p>Balance: {account.balance}</p>
    </div>
  );
}
```

This component demonstrates loading, error handling and request cancellation. In a larger application, you can use TanStack Query for caching, request deduplication and query lifecycle management.

**Security reminder:** React's role is to display the result. Even if someone modifies the URL manually, calls the API through Postman, or changes frontend state, the backend authorization check must still reject unauthorized access.

# **6. HTTP 401 vs 403 vs 404**

This is a frequently asked interview question.

| Status | Meaning                           | Example                           |
| ------ | --------------------------------- | --------------------------------- |
| 401    | Unauthenticated                   | JWT missing or invalid            |
| 403    | Authenticated but unauthorized    | User cannot edit a shared account |
| 404    | Resource unavailable or concealed | Account does not belong to user   |

When account existence is sensitive, returning 404 for both nonexistent and unauthorized accounts prevents revealing whether another user's account exists.

For example:

```http
GET /api/accounts/account-202
```

User A receives:

```json
{
  "code": "ACCOUNT_NOT_FOUND",
  "message": "Account not found"
}
```

The response is identical whether the account doesn't exist or belongs to somebody else.

For a known resource with a permission restriction, returning 403 may be appropriate instead. Choose a consistent policy.

# **7. Important edge cases**

These are the cases that distinguish a basic implementation from a senior-level implementation.

| Scenario                                       | Expected behavior                                 |
| ---------------------------------------------- | ------------------------------------------------- |
| JWT is missing                                 | 401                                               |
| JWT is expired                                 | 401                                               |
| JWT signature is invalid                       | 401                                               |
| User changes account ID in URL                 | Reject unauthorized access                        |
| User changes `userId` in request body          | Ignore client ownership claim                     |
| Account doesn't exist                          | 404                                               |
| User has viewer permission and attempts update | 403                                               |
| User has revoked membership                    | Reject access                                     |
| User belongs to multiple accounts              | Check membership for requested account            |
| User changes role in localStorage              | No effect on backend permissions                  |
| Admin accesses another account                 | Allow only according to explicit admin policy     |
| Account ownership changes during a request     | Enforce current authorization policy consistently |

### **Additional security considerations**

**1. Check every endpoint**

Don't protect only GET requests.

```http
GET    /accounts/:id
PATCH  /accounts/:id
DELETE /accounts/:id
GET    /accounts/:id/transactions
POST   /accounts/:id/transfers
```

Each operation needs its own authorization rules.

**2. Avoid mass assignment**

Never blindly update a database using the entire request body.

```javascript
// Dangerous
await Account.findByIdAndUpdate(accountId, req.body);
```

A client might attempt to modify `ownerId`, `role` or other protected fields.

Instead:

```javascript
const allowedUpdates = {
  nickname: req.body.nickname,
};

await Account.updateOne(
  {
    _id: accountId,
    ownerId: req.user.id,
  },
  {
    $set: allowedUpdates,
  },
);
```

Validate `nickname` before updating.

**3. Protect nested resources**

Checking ownership of the account alone isn't enough if transactions can be accessed independently.

For example:

```http
GET /api/transactions/transaction-900
```

The backend must verify that the transaction belongs to an account the user is permitted to access.

**4. Don't rely exclusively on JWT roles**

JWT claims can become stale when permissions change.

For sensitive operations, check current permissions in the database or use a suitable permission-revocation mechanism.

**5. Protect against concurrent permission changes**

For especially sensitive operations, authorization and the associated database operation should be coordinated using an appropriate transaction or atomic database operation. Avoid checking permission and then performing a separate unrestricted update.

# **8. Testing authorization**

A senior developer should demonstrate that the security rules are tested.

Example using Jest and Supertest:

```javascript
describe("GET /api/accounts/:accountId", () => {
  it("allows the account owner", async () => {
    const response = await request(app)
      .get("/api/accounts/account-101")
      .set("Authorization", `Bearer ${userAToken}`);

    expect(response.status).toBe(200);
  });

  it("rejects access to another user's account", async () => {
    const response = await request(app)
      .get("/api/accounts/account-202")
      .set("Authorization", `Bearer ${userAToken}`);

    expect(response.status).toBe(404);
  });

  it("rejects requests without a token", async () => {
    const response = await request(app).get("/api/accounts/account-101");

    expect(response.status).toBe(401);
  });
});
```

Also test:

- User A cannot access User B's account through any HTTP method.
- User A cannot modify `ownerId`.
- Viewer cannot perform owner-only operations.
- Revoked memberships no longer work.
- Nested transaction endpoints enforce account permissions.
- Concurrent requests don't bypass permission changes.

Use separate test identities and realistic database records rather than mocking away the authorization logic.

# **9. Follow-up interview questions**

These are natural questions an interviewer may ask after your initial answer.

1\. What is the difference between IDOR and BOLA?2. Is validating the JWT signature enough to protect an API?No. Signature validation establishes token authenticity. The backend must additionally validate claims and enforce resource-level permissions.3. Can we solve this problem by hiding account IDs in React?4. Should userId be stored inside the JWT?5. What if an administrator needs access to all accounts?6. What if permissions change after JWT issuance?7. How do you prevent BOLA in microservices?8. How do you secure nested resources?9. What is the difference between RBAC and ABAC?10. How would you audit unauthorized access attempts?

# **10. Interview-ready answer**

If the interviewer asks this question, you can give the following concise answer:

> I would separate authentication from authorization.
>
> First, I verify the JWT signature, expiration, issuer and audience, and extract the authenticated user's ID from the trusted `sub` claim.
>
> Then, for every account-related API operation, I perform object-level authorization. Instead of fetching an account using only the account ID, I scope the database query using both the requested account ID and the authenticated user's ID.
>
> For example, in MongoDB, I use `findOne({ _id: accountId, ownerId: req.user.id })`.
>
> If the account is shared, I check the user's active membership and required permission, such as OWNER, VIEWER or ADMIN.
>
> I enforce these checks on the backend for GET, POST, PATCH and DELETE operations. React-side validation is only for user experience, never security.
>
> Finally, I add automated authorization tests, audit logging, and consistent 401, 403 or 404 responses to prevent BOLA vulnerabilities.

**Remember this fundamental principle:**

# **Valid JWT ≠ Resource Access**

Authentication establishes identity.

Authorization establishes permission.

Database-level resource scoping enforces ownership.

# **Scenario: Multiple React tabs receive 401 responses simultaneously. How do you avoid concurrent refresh-token rotation?**

Core concepts: Authentication + Concurrency + Distributed Coordination

This is a common senior-level frontend and backend security scenario.

The problem occurs when a user opens the same React application in multiple browser tabs and the access token expires.

All tabs may attempt to refresh the token at approximately the same time.

If your backend uses **refresh-token rotation**, this can cause a race condition in which one tab succeeds while another tab attempts to reuse an already-rotated refresh token.

Let's understand the problem and implement a solution.

# **1. Understand the problem**

Assume the user has:

- Access token: `AT-1`
- Refresh token: `RT-1`

Both tokens have different lifetimes.

- Access token: 5–15 minutes (illustrative).
- Refresh token: longer-lived, subject to its expiration and rotation policy.

The user opens three React tabs.

```plaintext

                  Browser
                     |
          +----------+----------+
          |          |          |
          v          v          v
        Tab A      Tab B      Tab C
          |          |          |
          |          |          |
          +----------+----------+
                     |
              Access Token
                   AT-1
                     |
                API Server
                     |
              HTTP 401 Expired
                     |
          +----------+----------+
          |          |          |
          v          v          v
       Refresh    Refresh    Refresh
        RT-1       RT-1       RT-1
          |          |          |
          v          v          v
       Request    Request    Request
          |          |          |
          +----------+----------+

```

Suppose the backend rotates refresh tokens:

| Request          | Result                 |
| ---------------- | ---------------------- |
| Tab A sends RT-1 | Success; receives RT-2 |
| Tab B sends RT-1 | Reuse detected         |
| Tab C sends RT-1 | Reuse detected         |

Depending on the backend's security policy, reuse detection might revoke the refresh-token family.

Now the user may be logged out even though Tab A successfully refreshed the session.

This is a **cross-tab concurrency problem**.

# **2. Why a single-tab refresh lock is insufficient**

A common Axios implementation uses a shared promise:

```javascript
let refreshPromise = null;

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = performRefresh();
  }

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}
```

This works when multiple requests originate from the same JavaScript application instance.

However:

- Tab A has its own JavaScript memory.
- Tab B has its own JavaScript memory.
- Tab C has its own JavaScript memory.

Each tab has a different `refreshPromise`.

Therefore, all three tabs can independently call the refresh endpoint.

**Interview takeaway:** A JavaScript promise provides single-flight coordination within one tab, not across browser tabs.

# **3. Recommended architecture**

There are two coordination problems to solve:

1. **Browser coordination:** Prevent multiple tabs from independently starting refresh operations.
2. **Backend coordination:** Prevent concurrent refresh requests from rotating the same refresh-token family incorrectly.

For a production application, I would consider a **Backend-for-Frontend (BFF)** architecture. The browser uses a secure session cookie, while the backend manages access and refresh tokens.

```plaintext

                Browser
                   |
          +--------+--------+
          |        |        |
          v        v        v
        Tab A    Tab B    Tab C
          |        |        |
          +--------+--------+
                   |
            Shared Session Cookie
             HttpOnly + Secure
                   |
                   v
             Node.js BFF
                   |
            Session Refresh Check
                   |
             Redis / Database
                   |
            Per-session Lock
                   |
                   v
           Refresh Token Provider
                   |
             New Token Pair
                   |
                   v
          Update Session Atomically
                   |
                   v
             Protected APIs

```

The browser never needs to read or distribute the refresh token.

## **4. Solution A: Web Locks API + BroadcastChannel**

For applications where multiple tabs coordinate browser-side authentication, two browser APIs are useful.

**Web Locks API**

Provides an origin-wide lock so only one participating tab performs a particular operation at a time.

**BroadcastChannel API**

Notifies other tabs that the session has been refreshed or that logout has occurred.

Important security rule: **Do not broadcast access tokens or refresh tokens through BroadcastChannel or localStorage.**

Broadcast only events such as:

```javascript
{
  type: "SESSION_REFRESHED";
}
{
  type: "SESSION_EXPIRED";
}
```

### **Step 1: Create a shared authentication channel**

```javascript
// authChannel.js

export const authChannel = new BroadcastChannel("app-auth");

export function notifySessionRefreshed() {
  authChannel.postMessage({
    type: "SESSION_REFRESHED",
  });
}

export function notifySessionExpired() {
  authChannel.postMessage({
    type: "SESSION_EXPIRED",
  });
}
```

### **Step 2: Coordinate refresh using Web Locks**

The following example assumes a cookie-backed BFF session. The browser does not need to receive or store the provider's refresh token.

```javascript
// auth.js

import { notifySessionRefreshed } from "./authChannel";

export async function coordinateRefresh() {
  return navigator.locks.request("app-session-refresh", async () => {
    // Another tab might already have refreshed
    // while this tab was waiting for the lock.
    const response = await fetch("/api/session/status", {
      credentials: "include",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Session expired");
    }

    const session = await response.json();

    if (session.authenticated) {
      return true;
    }

    const refreshResponse = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    });

    if (!refreshResponse.ok) {
      throw new Error("Unable to refresh session");
    }

    notifySessionRefreshed();

    return true;
  });
}
```

This is illustrative: `/api/session/status` must indicate whether the session's access credentials are still usable. A session-generation or expiry check is preferable to a simple authenticated boolean.

The lock is shared across same-origin tabs that participate in the same locking protocol. It does not coordinate different devices or different browsers.

### **Step 3: Listen for events from other tabs**

```javascript
// authListener.js

import { authChannel } from "./authChannel";

authChannel.onmessage = (event) => {
  switch (event.data?.type) {
    case "SESSION_REFRESHED":
      console.log("Session updated in another tab");
      break;

    case "SESSION_EXPIRED":
      window.location.assign("/login");
      break;
  }
};
```

In a React application, register and remove this listener in an effect rather than creating a new listener on every render.

**Important distinction:** BroadcastChannel is a notification mechanism, not a secure token-sharing mechanism. With a BFF, the follower tab can simply retry its cookie-authenticated API request after receiving the notification.

# **5. Node.js backend implementation**

Now let's implement the important backend part.

The backend must protect against concurrent refresh operations even if:

- Web Locks are unsupported.
- Two browser tabs make requests simultaneously.
- Two Node.js server instances receive requests.
- A user opens the application on multiple devices.

For this reason, the backend needs a **distributed lock or equivalent atomic coordination mechanism**, such as Redis.

### **Step 1: Session storage**

A simplified session record might look like this:

```json
{
  "sessionId": "session-101",
  "userId": "user-101",
  "accessTokenEncrypted": "...",
  "refreshTokenEncrypted": "...",
  "accessTokenExpiresAt": "2027-01-01T06:30:00Z",
  "version": 4,
  "status": "ACTIVE"
}
```

Store refresh tokens encrypted at rest, not as plaintext. Use a secure session identifier in an HttpOnly cookie.

### **Step 2: Refresh endpoint**

The following is an illustrative Express implementation. The helper functions represent infrastructure that should be implemented using your Redis client, session database and identity provider SDK.

```javascript
const express = require("express");

const router = express.Router();

router.post("/auth/refresh", async (req, res, next) => {
  try {
    const sessionId = req.cookies.session_id;

    if (!sessionId) {
      return res.status(401).json({
        code: "SESSION_NOT_FOUND",
      });
    }

    // Lock is shared across Node.js instances.
    const result = await withDistributedLock(
      `refresh:${sessionId}`,
      async () => {
        // Always reload session after acquiring lock.
        const session = await getSession(sessionId);

        if (!session || session.status !== "ACTIVE") {
          throw new Error("SESSION_EXPIRED");
        }

        // Another request may already have refreshed it.
        if (session.accessTokenExpiresAt > Date.now() + 30000) {
          return {
            refreshed: false,
          };
        }

        const refreshToken = decrypt(session.refreshTokenEncrypted);

        // Call the trusted identity provider.
        const tokenResponse = await identityProvider.refresh(refreshToken);

        // Persist new credentials and increment version.
        await updateSessionAtomically({
          sessionId,
          expectedVersion: session.version,
          accessTokenEncrypted: encrypt(tokenResponse.access_token),
          refreshTokenEncrypted: encrypt(tokenResponse.refresh_token),
          accessTokenExpiresAt: Date.now() + tokenResponse.expires_in * 1000,
          newVersion: session.version + 1,
        });

        return {
          refreshed: true,
        };
      },
    );

    return res.status(200).json({
      success: true,
      refreshed: result.refreshed,
    });
  } catch (error) {
    if (error.message === "SESSION_EXPIRED") {
      return res.status(401).json({
        code: "SESSION_EXPIRED",
      });
    }

    next(error);
  }
});

module.exports = router;
```

This example illustrates the coordination flow, not a drop-in production implementation. In particular, `withDistributedLock` and `updateSessionAtomically` must enforce the concurrency guarantees described below.

### **Step 3: Implement distributed locking**

A Redis lock can be acquired using an atomic operation:

```plaintext
SET refresh:session-101 unique-lock-value NX PX 10000
```

Meaning:

- `NX`: Acquire only if the lock doesn't exist.
- `PX 10000`: Lock expires after 10 seconds.
- `unique-lock-value`: Identifies the lock owner.

Release the lock only if its stored value still matches the caller's unique value. Use an atomic Redis Lua script for this comparison and deletion.

Why?

Imagine:

1. Tab A acquires the lock.
2. Tab A takes longer than expected.
3. Its lock expires.
4. Tab B acquires the lock.
5. Tab A finishes and tries to release the lock.

Without an ownership check, Tab A could accidentally delete Tab B's lock.

### **Step 4: Atomic session update**

The database update must ensure the session hasn't changed unexpectedly.

For example:

```sql
UPDATE sessions
SET
  access_token_encrypted = $1,
  refresh_token_encrypted = $2,
  access_token_expires_at = $3,
  version = version + 1
WHERE session_id = $4
  AND version = $5
  AND status = 'ACTIVE';
```

Check the number of affected rows. If zero rows were updated, another operation changed the session and the caller must reload and reconcile.

**Important:** A Redis lock alone is not sufficient. Database conditional updates provide another layer of protection.

### **Critical production caveat**

There is a subtle failure case:

1. Your backend sends RT-1 to the identity provider.
2. The provider rotates RT-1 into RT-2.
3. Your backend crashes before persisting RT-2.
4. Your database still contains RT-1.

The next refresh may fail because RT-1 has already been invalidated.

A local database transaction cannot atomically include an external identity provider.

You need to account for the provider's documented rotation and recovery semantics. Depending on provider support, use:

- A documented concurrent-refresh grace period.
- Idempotent refresh behavior.
- A recoverable session state and reauthentication path.
- A provider-supported rotation/reuse policy.

Do not assume every OAuth provider supports returning the same rotated token pair for concurrent requests.

# **6. React integration with the BFF**

With the BFF architecture, React doesn't manage access or refresh tokens directly.

It sends a session cookie automatically with requests.

### **API client**

```typescript
let refreshPromise: Promise<void> | null = null;

async function refreshSession(): Promise<void> {
  if (!refreshPromise) {
    refreshPromise = coordinateRefresh().then(() => undefined);
  }

  try {
    await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

export async function apiRequest(url: string, options: RequestInit = {}) {
  const requestOptions: RequestInit = {
    ...options,
    credentials: "include",
  };

  let response = await fetch(url, requestOptions);

  if (response.status === 401) {
    await refreshSession();

    // Retry the original request only once.
    response = await fetch(url, requestOptions);
  }

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
```

The `refreshPromise` prevents duplicate refresh calls within one tab. The Web Lock coordinates participating tabs. The backend distributed lock protects against requests from other tabs, devices and server instances.

For production, also:

- Exclude the refresh endpoint from automatic refresh interception.
- Retry only once.
- Don't automatically replay non-idempotent operations without appropriate idempotency protection.
- Preserve the original request body when retrying.
- Handle refresh failures by clearing the local authenticated UI state.

### **Example React component**

```typescript
import { useEffect, useState } from "react";
import { apiRequest } from "./apiClient";

function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    apiRequest("/api/dashboard")
      .then(result => {
        if (active) setData(result);
      })
      .catch(error => {
        if (active) setError(error.message);
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Loading dashboard...</p>;

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```

### **What happens when three tabs receive 401?**

```plaintext

Tab A             Tab B             Tab C
  |                 |                 |
  | 401             | 401             | 401
  |                 |                 |
  v                 v                 v
Acquire lock     Wait for lock     Wait for lock
  |
  v
Check session
  |
  v
Refresh RT-1
  |
  v
Persist RT-2
  |
  v
Release lock
  |
  +---------- SESSION_REFRESHED ----------+
                 |                        |
                 v                        v
              Tab B                    Tab C
                 |                        |
          Acquire lock              Acquire lock
                 |                        |
          Check session              Check session
                 |                        |
          Already refreshed          Already refreshed
                 |                        |
                 v                        v
          Retry API request      Retry API request

```

The result is one refresh operation rather than three competing rotations, assuming all requests use the same session and participate in the coordination protocol.

# **7. What if you cannot use a BFF?**

This is an important interview follow-up.

Some React applications communicate directly with an API using bearer access tokens.

In that architecture:

- Access tokens are kept in memory.
- Refresh tokens are held in HttpOnly Secure cookies.
- Web Locks can coordinate the refresh operation.
- BroadcastChannel can notify other tabs that refresh completed.

But there is a complication: each tab has its own in-memory access token.

A notification does not give the other tabs the new access token.

There are three possible approaches:

| Approach                          | Consideration                                                               |
| --------------------------------- | --------------------------------------------------------------------------- |
| BFF                               | Browser uses cookie-authenticated API calls; no access-token sharing needed |
| SharedWorker                      | Centralizes token-dependent operations across participating tabs            |
| Backend refresh grace/idempotency | Backend safely handles concurrent refresh attempts using the same old token |

For a direct bearer-token architecture, a SharedWorker can act as a central token manager, provided the application and browser support it.

I would avoid solving this by putting access or refresh tokens in localStorage or broadcasting them through BroadcastChannel.

**My interview preference:** Explain the BFF approach first, then discuss Web Locks and SharedWorker as alternatives depending on architecture.

# **8. Important edge cases**

A senior developer should consider these scenarios before implementing the solution.

| Scenario                                       | Expected handling                                                       |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| Three tabs receive 401 simultaneously          | Coordinate refresh using Web Locks and backend locking                  |
| Tab A refreshes successfully, Tab B waits      | Tab B checks the latest session before refreshing                       |
| Refresh token expires                          | Invalidate session and require login                                    |
| Refresh endpoint returns 401                   | Clear authenticated UI state and redirect to login                      |
| Refresh endpoint returns 500                   | Handle temporary failure; don't immediately log out                     |
| Network timeout during refresh                 | Treat outcome as unknown; reconcile session with backend                |
| Browser tab closes during refresh              | Lock is eventually released; backend lock also expires                  |
| Redis lock expires during refresh              | Use ownership checks, appropriate TTL and database concurrency controls |
| Two Node.js instances receive refresh requests | Use distributed coordination, not in-memory promises                    |
| User logs out in another tab                   | Broadcast logout notification and invalidate the server session         |
| BroadcastChannel message is missed             | Recheck server session state rather than trusting messages              |
| Web Locks API is unavailable                   | Use backend coordination as the security boundary                       |
| Refresh succeeds but API retry fails           | Handle the original API error independently                             |

## **Additional security considerations**

**1. CSRF protection**

When using cookie-based authentication, protect state-changing endpoints, including refresh and logout.

Consider:

- `Secure` and `HttpOnly` cookie attributes.
- Appropriate `SameSite` configuration.
- CSRF tokens where required.
- Origin/Referer validation.
- Strict CORS allowlists.

CORS alone does not prevent CSRF.

**2. Avoid infinite refresh loops**

Consider this sequence:

```plaintext
API request
    |
    v
401 Unauthorized
    |
    v
Refresh token
    |
    v
Retry API
    |
    v
401 Unauthorized
```

Never retry indefinitely.

A request should be retried at most once after a successful refresh. If it still returns an authentication error, handle the session failure.

**3. Distinguish authentication errors from other errors**

Don't refresh indiscriminately for every 401.

Use a structured error response:

```json
{
  "code": "ACCESS_TOKEN_EXPIRED",
  "message": "Access token has expired"
}
```

Refresh only when the response represents an expired or refreshable access credential. A revoked session or invalid credentials should follow the appropriate failure path.

**4. Handle uncertain refresh outcomes**

A network timeout does not mean the refresh operation failed.

The provider might have rotated the token even though your backend didn't receive the response.

Don't blindly retry the old refresh token. Reconcile the session using provider-supported recovery mechanisms or require reauthentication if recovery is impossible.

# **9. Testing strategy**

I would write tests for concurrency, not just individual refresh requests.

| Test                                               | Expected result                         |
| -------------------------------------------------- | --------------------------------------- |
| 10 simultaneous requests in one tab                | One refresh operation                   |
| 10 simultaneous requests across tabs               | Coordinated refresh                     |
| Requests across two Node.js instances              | One effective rotation                  |
| Two requests using the same old refresh token      | No unintended token-family revocation   |
| Refresh provider times out                         | Recoverable session state               |
| User logs out during refresh                       | Session must not become active again    |
| Refresh succeeds but persistence fails             | Recovery or reauthentication            |
| Refresh token is genuinely reused after revocation | Apply provider's reuse-detection policy |

An especially useful concurrency test:

```javascript
it("should avoid concurrent refresh operations", async () => {
  const requests = Array.from({ length: 10 }, () => refreshSessionForTest());

  const results = await Promise.all(requests);

  expect(refreshProviderCallCount).toBe(1);
  expect(results.every(Boolean)).toBe(true);
});
```

This is a simplified test of one shared session and one coordination mechanism. For production, also run integration tests against actual Redis and your session database, including multiple application instances.

# **10. Follow-up interview questions**

**Interview follow-ups**

1\. Why is a shared JavaScript promise insufficient?2. What is the difference between Web Locks and Redis locks?3. Why should tokens not be broadcast through BroadcastChannel?4. What happens if the browser closes while a refresh is running?5. Why is a distributed lock alone insufficient?6. What is refresh-token rotation?7. What is refresh-token reuse detection?8. Why is BFF useful?9. What if two different devices refresh the same session?10. How would you implement logout across tabs?

# **11. Interview-ready answer**

If the interviewer asks this question, you can answer:

> When multiple React tabs receive 401 responses simultaneously, they can independently attempt to refresh the same refresh token. With refresh-token rotation, the first request may invalidate the old token, causing subsequent requests to trigger reuse detection.
>
> I solve this at two levels.
>
> On the frontend, I use a single-flight promise for requests within one tab, Web Locks API for coordination across tabs, and BroadcastChannel for session notifications. I never broadcast tokens.
>
> On the backend, I use a distributed lock keyed by session ID, reload the session after acquiring the lock, check whether another request has already refreshed it, and persist the new token pair using an atomic database update.
>
> I also account for failures between provider rotation and local persistence using the provider's documented recovery and token-reuse behavior.
>
> For a new application, I would consider a BFF architecture so browser tabs use a secure HttpOnly session cookie rather than managing access and refresh tokens themselves.
>
> Finally, I implement bounded retries, CSRF protection, session invalidation and concurrency integration tests.

## **12. Final revision: remember these five concepts**

**1. Web Locks API**

Cross-tab coordination.

**2. BroadcastChannel**

Cross-tab notifications, never token distribution.

**3. Redis distributed lock**

Backend coordination across server instances.

**4. Atomic database update**

Prevent inconsistent session state.

**5. BFF architecture**

Keep provider tokens out of browser JavaScript.

**The key senior-level insight:** Don't rely on a frontend lock to guarantee authentication correctness. Browser coordination improves efficiency, but backend coordination, atomic persistence and provider-specific refresh-token semantics must provide the actual security guarantees.

# **15 Important API Concepts — Detailed Senior-Level Guide**

These concepts are closely connected. In a real-world application, you rarely implement them independently. A production API might use **rate limiting, cursor pagination, caching, idempotency, webhooks, retries, and circuit breakers together**.

We'll use a React frontend, Node.js/Express backend, and a database in the examples.

## **1. Rate Limiting**

**Rate limiting controls how many requests a client can make within a defined period.**

It protects APIs from excessive traffic, accidental request loops, abuse, and resource exhaustion.

### **Example**

Suppose an API allows:

- 100 requests per user per minute.
- 1,000 requests per IP per minute.
- 10 login attempts per account per 15 minutes.

If a user exceeds the configured limit, the server returns:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
```

```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Try again later."
  }
}
```

### **Rate-limiting algorithms**

**1. Fixed window**

[Rate limiting: Protect your APIs with best practices](https://images.openai.com/static-rsc-4/2q9TmnCJnlZfytxK2mdav0KE11EHnXEUnyt7cLI-S1ZZ_M3_zjR4a0XgFFTb7cVUHcmWfVaKljH1122zrO5_yfU3h9Xvs1OifDbHUMjWDcP7jonnJfQUbovTG50sFouSkX9ubEXt73xcq7tyW99PjO2nDSPbpGfrEQH2ddqHJeI?purpose=inline)

[expressvpn.com](https://www.expressvpn.com/blog/rate-limiting/?utm_source=chatgpt.com)

- Allow 100 requests per minute.
- Counter resets at the beginning of each minute.
- Simple and efficient.
- Problem: traffic can burst around window boundaries.

**2. Sliding window**

[A Guide to Rate Limiting Strategies - ByteByteGo Newsletter](https://images.openai.com/static-rsc-4/UV3tX2ga0QW-apLh0CrJvIWaoHz6WqadyuK42pRP4qiXt-fOWzWKCRPCZW0HCfyD9RNe0nTfYk7zEy3kF6pVU0micQII94bwhDN_9etaXqnJo3R6Y78bM93aFmFXan-ehulzShuwNEt2AiKBDfZMUxjVrVVcx4BXjBnAEJ0YFNM?purpose=inline)

[blog.bytebytego.com](https://blog.bytebytego.com/p/a-guide-to-rate-limiting-strategies?utm_source=chatgpt.com)

- Considers requests over the previous rolling time interval.
- More accurate than fixed windows.
- Can use a Redis sorted set or a sliding-window counter.

**3. Token bucket**

[Understanding API Rate Limiting: Best Practices & Solutions](https://images.openai.com/static-rsc-4/d9G7dUuteheDHvqhSVRP8NXm27y_P-cAIju6YwHg1EXhEolAVDtbTzfzH4_eONX4Rz2S-s7yOf6T15TeQvFkjpuso-nssDdZCmaorOdkw6HEepmSLRD-boE-Nm9pxxXYPO7rCcRFsVshNpwnZrqvzO0AsfrUlMK-vUFMk7siMM8?purpose=inline)

[fastpix.io](https://www.fastpix.io/blog/rate-limiting-protecting-your-systems-from-overload?utm_source=chatgpt.com)

- Tokens are added at a fixed rate.
- Every request consumes a token.
- Requests are rejected when no tokens remain.
- Supports controlled bursts.
- Common choice for APIs.

**4. Leaky bucket**

[Design a Distributed Scalable API Rate Limiter](https://images.openai.com/static-rsc-4/vSvJj3vxxmM2xr1X3SdRRVdaCO243_K7nOzmonQx-RzCPgjANkzl5-jX-QZB9AiQ5RzupMjHDi9zmfznKQVCan35BqdQqK56__N6Cpbuz2pc5PZGhCGu9w1WvtLbABgIonW8LsgN4m1eMAJkaOWUHoYBzNdz7m0TXZj_WtcX58g?purpose=inline)

[systemsdesign.cloud](https://systemsdesign.cloud/SystemDesign/RateLimiter?utm_source=chatgpt.com)

- Requests are processed at a controlled rate.
- Excess requests are queued or rejected.
- Helps smooth traffic.

### **Node.js example: Express rate limiter**

```javascript
import rateLimit from "express-rate-limit";

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    error: "Too many requests",
  },
});

app.use("/api", apiLimiter);
```

For a distributed application with multiple Node.js instances, use a shared store such as Redis. An in-memory counter on one server cannot enforce a consistent global limit.

### **Important edge cases**

- Identify clients using authenticated user IDs where possible, not only IP addresses.
- Account for NAT and shared IP addresses.
- Apply stricter limits to login, password reset, and expensive endpoints.
- Avoid trusting client-provided identity headers.
- Use atomic Redis operations to avoid concurrent counter races.
- Define separate limits for different subscription tiers or API operations.

**Rate limiting vs throttling**

| Rate limiting            | Throttling                        |
| ------------------------ | --------------------------------- |
| Restricts request volume | Controls request processing speed |
| May reject requests      | May delay or queue requests       |
| Protects capacity        | Smooths traffic                   |

**Interview question:** What happens if your application runs on 10 Node.js instances?

**Answer:** Use a centralized rate-limit store such as Redis, with atomic counter operations or a token-bucket implementation. All instances must enforce the same policy.

## **2. Pagination**

Pagination divides large datasets into smaller responses instead of returning everything at once.

### **Why is pagination necessary?**

Imagine a transaction API contains 1 million records.

Returning all records creates:

- Large response payloads.
- High database memory and CPU usage.
- Slow network transfers.
- Poor frontend rendering performance.
- Increased timeout risk.

Instead:

```http
GET /api/transactions?page=1&limit=20
```

### **A. Offset-based pagination**

```http
GET /api/users?page=2&limit=10
```

SQL:

```sql
SELECT *
FROM users
ORDER BY created_at DESC, id DESC
LIMIT 10 OFFSET 10;
```

Response:

```json
{
  "data": [
    {
      "id": 11,
      "name": "User 11"
    }
  ],
  "pagination": {
    "page": 2,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

**Advantages**

- Easy to understand.
- Supports page numbers.
- Convenient for smaller datasets.

**Disadvantages**

- Large offsets can be expensive.
- Concurrent inserts/deletes can cause duplicate or skipped records between pages.

### **B. Cursor-based pagination**

Instead of saying "give me page 2", the client says "give me records after this last record."

```http
GET /api/transactions?limit=20&cursor=abc123
```

Example response:

```json
{
  "data": [
    {
      "id": "txn_101",
      "amount": 500
    },
    {
      "id": "txn_102",
      "amount": 700
    }
  ],
  "nextCursor": "eyJjcmVhdGVkQXQiOi..."
}
```

The cursor can encode the last record's sort values, such as `createdAt` and `id`.

SQL example:

```sql
SELECT *
FROM transactions
WHERE user_id = $1
  AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC
LIMIT 21;
```

The extra row helps determine whether another page exists.

**Important:** Cursor ordering must be stable and include a unique tie-breaker, such as `id`. Add a matching database index.

### **Offset vs cursor**

| Feature            | Offset            | Cursor         |
| ------------------ | ----------------- | -------------- |
| Page numbers       | Yes               | Usually no     |
| Large datasets     | Less efficient    | Usually better |
| Concurrent inserts | Can shift results | More stable    |
| Implementation     | Simple            | More complex   |
| Infinite scrolling | Possible          | Excellent fit  |

### **React example**

```javascript
function TransactionList() {
  const [items, setItems] = React.useState([]);
  const [cursor, setCursor] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  async function loadMore() {
    if (loading) return;

    setLoading(true);

    try {
      const params = new URLSearchParams({ limit: "20" });

      if (cursor) {
        params.set("cursor", cursor);
      }

      const response = await fetch(`/api/transactions?${params}`);

      if (!response.ok) {
        throw new Error("Failed to load transactions");
      }

      const result = await response.json();

      setItems((previous) => [...previous, ...result.data]);

      setCursor(result.nextCursor);
    } finally {
      setLoading(false);
    }
  }

  return null; // Render the list and Load More control here.
}
```

For production, also handle errors, query changes, cancellation, duplicate records, and concurrent load requests.

**Senior interview question:** How would you paginate 50 million financial transactions?

**Answer:** Use cursor-based pagination, indexed stable ordering, user-scoped database queries, bounded page sizes, and asynchronous export jobs for large downloads.

## **3. API Caching**

Caching stores previously retrieved data so that repeated requests can be served faster.

### **Why caching?**

Without caching:

```plaintext
React → Node API → Database
                    ↓
                 Query every time
```

With caching:

```plaintext
React → Node API → Redis
                    ↓
              Cache HIT → Return data

              Cache MISS → Database → Redis → Return data
```

### **Common caching layers**

| Layer          | Purpose                                                   |
| -------------- | --------------------------------------------------------- |
| Browser cache  | Avoid unnecessary network requests                        |
| CDN            | Cache public content close to users                       |
| Reverse proxy  | Cache responses before they reach the application         |
| Redis          | Share cached data across backend instances                |
| Database cache | Reuse frequently accessed database pages or query results |

### **HTTP caching headers**

**1. Cache-Control**

```http
Cache-Control: public, max-age=3600
```

The response can be cached for one hour.

For private user-specific data:

```http
Cache-Control: private, max-age=60
```

For sensitive financial information:

```http
Cache-Control: no-store
```

Important distinction:

- `no-cache`: may store the response, but must revalidate before reusing it.
- `no-store`: must not store the response in an HTTP cache.

**2. ETag**

An ETag identifies a particular representation.

First request:

```http
GET /api/users/101
```

Response:

```http
HTTP/1.1 200 OK
ETag: "user-v5"

{
  "id": 101,
  "name": "Alex"
}
```

Next request:

```http
GET /api/users/101
If-None-Match: "user-v5"
```

If unchanged:

```http
HTTP/1.1 304 Not Modified
```

The server avoids sending the full response again.

### **Redis caching example**

```javascript
async function getUser(userId) {
  const key = `user:${userId}`;

  const cached = await redis.get(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const user = await User.findById(userId);

  if (!user) {
    return null;
  }

  await redis.set(key, JSON.stringify(user), "EX", 300);

  return user;
}
```

This uses the cache-aside pattern.

### **Cache invalidation**

Suppose a user updates their profile.

If Redis still contains the old profile, the application returns stale data.

One approach is:

```javascript
await User.updateOne({ _id: userId }, { $set: { name: newName } });

await redis.del(`user:${userId}`);
```

The next read retrieves the updated database record.

### **Common caching strategies**

- **Cache-aside:** Application checks cache, then database on a miss.
- **Write-through:** Writes update the cache and underlying store together.
- **Write-behind:** Cache accepts writes and persistence happens asynchronously.
- **Read-through:** Cache layer retrieves missing data from the underlying store.

### **Senior-level edge cases**

1. Cache stampede: many requests simultaneously miss the same key.
2. Cache penetration: repeated requests for nonexistent data.
3. Cache poisoning: untrusted input affects cached content.
4. Stale data: cache is not invalidated after an update.
5. User data leakage: cache key does not include the correct tenant/user context.
6. Redis outage: application needs a fallback strategy.

**Interview question:** Would you cache a user's bank balance?

**Answer:** Not with an ordinary shared cache and an assumed freshness guarantee. Financial balances require authoritative, strongly consistent reads for sensitive operations. If caching is used for display, define its freshness and invalidation rules clearly.

## **4. Idempotency**

**Idempotency means executing the same operation multiple times produces the same intended result as executing it once.**

This is especially important for payment, order creation, booking, and other operations where duplicate processing is harmful.

### **The real-world problem**

Imagine a customer clicks "Place Order".

```plaintext
React → POST /api/orders → Node API
                            ↓
                       Order created
                            ↓
                      Response lost
```

The browser times out. The customer clicks again.

Without protection:

```plaintext
Request 1 → Order 101 created
Request 2 → Order 102 created
```

The customer gets two orders.

### **Solution: Idempotency key**

The client generates a unique key for one logical operation.

```http
POST /api/orders
Idempotency-Key: order-request-abc123
Content-Type: application/json
```

```json
{
  "productId": "product-101",
  "quantity": 2
}
```

If the same request is retried with the same key, the server returns the original result instead of creating another order.

### **Request lifecycle**

**React sends POST + idempotency key**

**Backend checks the key in database**

**Key exists**

Return the stored result.

No duplicate

**New key**

Create order and save result.

Process request

### **Database design**

```sql
CREATE TABLE idempotency_keys (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL,
  idempotency_key VARCHAR(255) NOT NULL,
  request_hash VARCHAR(64) NOT NULL,
  status VARCHAR(20) NOT NULL,
  response_body JSONB,
  created_at TIMESTAMP DEFAULT NOW(),

  UNIQUE (user_id, idempotency_key)
);
```

The unique constraint is critical: it prevents two concurrent requests from independently reserving the same key.

### **Node.js example — simplified**

```javascript
app.post("/api/orders", async (req, res) => {
  const key = req.headers["idempotency-key"];

  if (!key) {
    return res.status(400).json({
      error: "Idempotency-Key is required",
    });
  }

  const requestHash = hashRequest(req.body);

  const result = await db.transaction(async (tx) => {
    const record = await reserveKey(tx, {
      userId: req.user.id,
      key,
      requestHash,
    });

    if (record.existing) {
      if (record.requestHash !== requestHash) {
        throw new ConflictError("Idempotency key reused with different data");
      }

      if (record.status === "COMPLETED") {
        return record.responseBody;
      }

      throw new RequestInProgressError();
    }

    const order = await createOrder(tx, req.body);

    await completeKey(tx, key, {
      status: "COMPLETED",
      responseBody: order,
    });

    return order;
  });

  res.status(201).json(result);
});
```

This is illustrative; `reserveKey` must use an atomic insert/unique constraint and handle database conflicts correctly. The key reservation, order creation, and result persistence should be coordinated in the same database transaction.

### **Important edge cases**

| Scenario                     | Expected behavior                   |
| ---------------------------- | ----------------------------------- |
| Same key, same payload       | Return original result              |
| Same key, different payload  | Reject, usually 409                 |
| Two simultaneous requests    | Only one creates the order          |
| First request still running  | Return in-progress response or wait |
| Server crashes before commit | Transaction rolls back              |
| Client retries after timeout | Return saved result if completed    |

**Important:** An idempotency key does not automatically make external operations idempotent. If your backend calls a payment provider, use that provider's idempotency mechanism too.

**Interview question:** Should the frontend generate a new key on every retry?

**Answer:** No. Generate a key once per logical operation and reuse it for retries. Generate a new key only for a genuinely new operation.

## **5. Webhooks**

A webhook is an HTTP callback through which one system notifies another system about an event.

Instead of repeatedly asking a provider whether something happened, your backend receives a notification when it happens.

### **Polling vs webhooks**

**Polling**

```plaintext
Your API → Payment Provider: Is payment complete?
Your API → Payment Provider: Is payment complete?
Your API → Payment Provider: Is payment complete?
```

**Webhook**

```plaintext
Payment Provider → Your API: Payment completed!
```

### **Example: Payment workflow**

**React creates payment**

**Node API → Payment Provider**

**Provider processes payment**

**Provider sends webhook to Node API**

**Verify signature → Persist event → Process**

**React retrieves updated payment status**

### **Example webhook payload**

```json
{
  "id": "evt_1001",
  "type": "payment.succeeded",
  "data": {
    "paymentId": "pay_101",
    "amount": 500
  }
}
```

### **Node.js webhook endpoint**

```javascript
app.post(
  "/webhooks/payment",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const signature = req.headers["provider-signature"];

    const valid = verifyProviderSignature(req.body, signature);

    if (!valid) {
      return res.sendStatus(401);
    }

    const event = JSON.parse(req.body.toString());

    try {
      await persistWebhookEvent(event);
      return res.sendStatus(200);
    } catch {
      return res.sendStatus(500);
    }
  },
);
```

`verifyProviderSignature` must use the provider's documented signing algorithm, secret/key, and timestamp rules. The raw body must be preserved if the provider's signature scheme requires it.

### **Why persist before acknowledging?**

Suppose your endpoint returns `200 OK` before saving the event. The process then crashes.

The provider may consider the event delivered, while your application has lost it.

A safer approach:

1. Verify signature.
2. Persist event durably.
3. Enforce uniqueness on the provider event ID.
4. Return a successful acknowledgement.
5. Process the event asynchronously.

### **Webhook reliability problems**

| Problem                  | Solution                          |
| ------------------------ | --------------------------------- |
| Duplicate webhook        | Unique event ID                   |
| Invalid signature        | Reject event                      |
| Out-of-order events      | State machine/version checks      |
| Temporary server failure | Provider retry mechanism          |
| Processing failure       | Queue retry and dead-letter queue |
| Server crash             | Durable event storage             |
| Lost notification        | Reconciliation job                |

### **Important: out-of-order events**

Suppose you receive:

```plaintext
payment.succeeded
payment.pending
```

The older pending event must not overwrite a completed payment.

Use provider sequence/version information when available, enforce valid state transitions, and retrieve the provider's canonical payment state when ordering is uncertain.

**Interview question:** Can webhooks guarantee exactly-once delivery?

**Answer:** Usually not. Design for at-least-once delivery and idempotent processing. Duplicate delivery should not produce duplicate business effects.

## **6. API Versioning**

API versioning allows an API to evolve without unexpectedly breaking existing consumers.

Imagine three React applications use the same backend:

```plaintext
Admin Dashboard  → API
Customer Portal  → API
Mobile App       → API
```

If the backend changes a response field, all three clients could be affected.

Versioning provides a controlled migration path.

### **Common versioning strategies**

**1. URI/path versioning**

```http
GET /api/v1/users
GET /api/v2/users
```

Advantages:

- Easy to understand.
- Explicit in logs and monitoring.
- Simple routing and documentation.

**2. Header versioning**

```http
GET /api/users
API-Version: 2
```

Advantages:

- URL remains unchanged.
- Version is part of request metadata.

**3. Query parameter versioning**

```http
GET /api/users?version=2
```

Easy to implement, but can be less clear when mixed with ordinary query parameters.

**4. Media type versioning**

```http
Accept: application/vnd.example.user-v2+json
```

Useful for APIs with formal content negotiation, but less straightforward for many frontend teams.

### **What is a breaking change?**

| Change                                | Usually breaking? |
| ------------------------------------- | ----------------- |
| Add optional response field           | No                |
| Remove existing response field        | Yes               |
| Rename response field                 | Yes               |
| Change string to number               | Yes               |
| Make optional request field mandatory | Yes               |
| Change response structure             | Yes               |
| Add an enum value                     | Potentially       |
| Change default sorting                | Potentially       |

Even additive changes can affect strict clients that reject unknown fields.

### **Node.js implementation**

```javascript
app.get("/api/v1/users/:id", async (req, res) => {
  const user = await getUser(req.params.id);

  res.json({
    id: user.id,
    name: user.fullName,
  });
});

app.get("/api/v2/users/:id", async (req, res) => {
  const user = await getUser(req.params.id);

  res.json({
    id: user.id,
    profile: {
      fullName: user.fullName,
    },
  });
});
```

Both routes can reuse the same domain service while using separate response serializers.

### **Safe migration strategy**

Use the **expand–migrate–contract** approach:

1. Expand: support both old and new formats.
2. Migrate: update consumers gradually.
3. Measure: identify remaining old-version traffic.
4. Deprecate: announce the removal timeline.
5. Contract: remove the old version after migration.

Deprecation information can be communicated with HTTP headers such as:

```http
Deprecation: @2027-06-01
Sunset: Thu, 30 Dec 2027 23:59:59 GMT
```

Use valid HTTP-date formatting for the actual `Sunset` value.

**Interview question:** Should you create a new API version whenever you add a field?

**Answer:** Generally, no. Additive, backward-compatible changes normally do not require a new major API version.

## **7. OpenAPI / Swagger**

OpenAPI is a specification for describing HTTP APIs in a machine-readable format.

Swagger is a collection of tools associated with working with OpenAPI specifications.

It describes:

- Endpoints and HTTP methods.
- Request parameters.
- Request and response bodies.
- Authentication schemes.
- Status codes.
- Schemas and data types.

### **Example OpenAPI specification**

```yaml
openapi: 3.1.0

info:
  title: User API
  version: 1.0.0

paths:
  /users/{id}:
    get:
      summary: Get user by ID

      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string

      responses:
        "200":
          description: User found
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/User"

        "404":
          description: User not found

components:
  schemas:
    User:
      type: object
      required:
        - id
        - name
      properties:
        id:
          type: string
        name:
          type: string
        email:
          type: string
```

### **Architecture**

```plaintext
OpenAPI Specification
       |
       ├── Swagger UI → Interactive documentation
       |
       ├── Client Generator → TypeScript API client
       |
       ├── Server Generator → Server scaffolding
       |
       ├── Contract Tests → API validation
       |
       └── Schema Validation → Request/response checks
```

### **Why is it useful?**

Without a shared contract:

```plaintext
Backend expects: userId
Frontend sends: id
```

This can cause integration failures.

With OpenAPI, frontend and backend teams share an explicit contract.

### **React TypeScript integration**

A generated client can provide typed API functions:

```typescript
type User = {
  id: string;
  name: string;
};

async function getUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`);

  if (!response.ok) {
    throw new Error("Unable to fetch user");
  }

  return response.json();
}
```

In a real project, generate types and client methods from the OpenAPI document instead of manually duplicating the schemas.

### **Important edge cases**

- Keep the specification synchronized with actual backend behavior.
- Document error responses, not only successful responses.
- Define authentication schemes correctly.
- Validate request and response schemas.
- Add contract tests to detect breaking changes.
- Avoid exposing internal implementation details in public API documentation.

**Interview question:** Is Swagger UI the same thing as OpenAPI?

**Answer:** No. OpenAPI is the specification; Swagger UI is a tool that renders documentation from that specification.

## **8. GraphQL**

GraphQL is an API query language and runtime that allows clients to request exactly the fields they need.

In REST, you commonly have multiple endpoints:

```http
GET /api/users/101
GET /api/users/101/orders
GET /api/users/101/profile
```

In GraphQL, a client can request related data through a single query.

### **GraphQL example**

```graphql
query GetUserDashboard {
  user(id: "101") {
    id
    name

    orders {
      id
      amount
      status
    }
  }
}
```

Possible response:

```json
{
  "data": {
    "user": {
      "id": "101",
      "name": "Alex",
      "orders": [
        {
          "id": "order-1",
          "amount": 500,
          "status": "COMPLETED"
        }
      ]
    }
  }
}
```

### **Main GraphQL concepts**

| Concept      | Purpose                                                  |
| ------------ | -------------------------------------------------------- |
| Schema       | Defines available types and operations                   |
| Query        | Reads data                                               |
| Mutation     | Changes data                                             |
| Subscription | Receives updates over a supported subscription transport |
| Resolver     | Fetches or modifies data                                 |
| Scalar       | Primitive type such as String or Int                     |
| Input type   | Defines mutation input                                   |

### **Schema example**

```graphql
type User {
  id: ID!
  name: String!
  orders: [Order!]!
}

type Order {
  id: ID!
  amount: Float!
  status: String!
}

type Query {
  user(id: ID!): User
}

type Mutation {
  updateUserName(id: ID!, name: String!): User
}
```

### **Node.js resolver example**

```javascript
const resolvers = {
  Query: {
    user: async (_, { id }, context) => {
      return context.db.user.findUnique({
        where: { id },
      });
    },
  },

  User: {
    orders: async (user, _, context) => {
      return context.db.order.findMany({
        where: {
          userId: user.id,
        },
      });
    },
  },
};
```

### **The N+1 problem**

Suppose you fetch 100 users and then resolve orders separately for each user.

```plaintext
1 query → Fetch 100 users
100 queries → Fetch orders for each user

Total = 101 queries
```

This is the N+1 query problem.

**Solution: DataLoader**

Batch related database lookups:

```javascript
import DataLoader from "dataloader";

const orderLoader = new DataLoader(async (userIds) => {
  const orders = await db.order.findMany({
    where: {
      userId: { in: userIds },
    },
  });

  return userIds.map((userId) =>
    orders.filter((order) => order.userId === userId),
  );
});
```

Then:

```javascript
const resolvers = {
  User: {
    orders: (user, _, context) => context.orderLoader.load(user.id),
  },
};
```

Create loaders per request when authorization or user-specific data affects their results.

### **REST vs GraphQL**

| Feature        | REST                         | GraphQL                          |
| -------------- | ---------------------------- | -------------------------------- |
| API structure  | Multiple resources/endpoints | Schema and operations            |
| Data selection | Server-defined response      | Client selects fields            |
| Over-fetching  | Possible                     | Can be reduced                   |
| Under-fetching | May need multiple requests   | Related data in one query        |
| HTTP caching   | Straightforward with GET     | More involved                    |
| Learning curve | Lower                        | Higher                           |
| File uploads   | Standard HTTP approaches     | Usually separate upload strategy |

### **GraphQL security and performance concerns**

- Query depth limits.
- Query complexity limits.
- Pagination for collections.
- Resolver authorization.
- DataLoader to avoid N+1.
- Request timeouts.
- Rate limiting by query cost, not just request count.
- Avoiding sensitive field exposure.

**Interview question:** Is GraphQL always better than REST?

**Answer:** No. GraphQL is useful when clients need flexible, connected data. REST can be simpler and more efficient for resource-oriented services, public APIs, file downloads, and conventional HTTP caching.

## **9. API Gateway**

An API Gateway is a centralized entry point through which clients access backend services.

Instead of React calling many internal services directly, requests go through a gateway.

### **Without API Gateway**

```plaintext
React
  ├── User Service
  ├── Order Service
  ├── Payment Service
  └── Notification Service
```

### **With API Gateway**

```plaintext
                  React
                    |
                    v
               API Gateway
                    |
          ┌─────────┼──────────┐
          v         v          v
       User       Order     Payment
      Service    Service    Service
```

### **Responsibilities**

1. Request routing.
2. Authentication and token validation.
3. Rate limiting.
4. Request/response transformation.
5. Logging and tracing.
6. TLS termination.
7. API version routing.
8. Load balancing integration.
9. Sometimes response aggregation.

### **Example routing**

```plaintext
/api/users/*     → User Service
/api/orders/*    → Order Service
/api/payments/*  → Payment Service
```

### **Example Express gateway**

```javascript
import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(
  "/users",
  createProxyMiddleware({
    target: "http://user-service:3001",
    changeOrigin: true,
  }),
);

app.use(
  "/orders",
  createProxyMiddleware({
    target: "http://order-service:3002",
    changeOrigin: true,
  }),
);
```

This is a basic routing example, not a complete production gateway.

### **API Gateway vs Load Balancer**

| API Gateway                      | Load Balancer                                              |
| -------------------------------- | ---------------------------------------------------------- |
| Routes API requests              | Distributes traffic across instances                       |
| Can enforce API policies         | Focuses on availability and traffic distribution           |
| Can transform requests           | Usually does not handle API business-level transformations |
| Often handles API authentication | May handle TLS and some access controls                    |

They can work together.

### **Important edge cases**

- Gateway becomes a single point of failure if not deployed redundantly.
- Gateway timeouts must be coordinated with downstream timeouts.
- Avoid excessive transformations that turn the gateway into a business-logic layer.
- Preserve request IDs and tracing context.
- Protect internal services from direct unauthorized access.

**Interview question:** Should all business logic live in the API Gateway?

**Answer:** No. The gateway handles cross-cutting concerns and routing. Domain rules belong in the relevant backend services.

## **10. Microservices**

Microservices is an architectural approach where an application is divided into independently deployable services, each responsible for a specific business capability.

### **Monolithic architecture**

```plaintext
              Single Backend
                   |
       ┌───────────┼───────────┐
       v           v           v
     Users       Orders      Payments
       |           |           |
       └───────────┼───────────┘
                   |
                Database
```

Everything is deployed as one application.

### **Microservices architecture**

```plaintext
                 React
                   |
              API Gateway
                   |
       ┌───────────┼────────────┐
       v           v            v
  User Service  Order Service  Payment Service
       |           |            |
   User DB      Order DB     Payment DB
                   |
                Message Broker
                   |
             Notification Service
```

Each service owns its business logic and typically its own data.

### **Why use microservices?**

- Independent deployments.
- Independent scaling.
- Separate technology choices where justified.
- Clear ownership by business domain.
- Fault isolation when designed properly.

### **Example: E-commerce order workflow**

```plaintext
1. React sends order request.
2. Order Service creates PENDING order.
3. Order Service publishes OrderCreated event.
4. Payment Service processes payment.
5. Payment Service publishes PaymentSucceeded.
6. Order Service marks order CONFIRMED.
7. Notification Service sends confirmation.
```

The services communicate using:

- Synchronous HTTP or gRPC.
- Asynchronous messaging using Kafka, RabbitMQ, or similar brokers.
- Events and webhooks where appropriate.

### **Distributed transactions and Saga**

A database transaction cannot normally span independent service databases.

For example:

```plaintext
Order created
     |
Payment processed
     |
Inventory reservation fails
```

Now the system must handle the partially completed workflow.

The Saga pattern coordinates a sequence of local transactions and compensating actions.

Example:

| Step | Operation         | Compensation      |
| ---- | ----------------- | ----------------- |
| 1    | Create order      | Cancel order      |
| 2    | Reserve inventory | Release inventory |
| 3    | Process payment   | Refund payment    |

A compensation is a new business operation, not a rollback of an already committed external transaction.

### **Important microservices concepts**

| Concept             | Purpose                                     |
| ------------------- | ------------------------------------------- |
| Service discovery   | Locate service instances                    |
| API Gateway         | Central client entry point                  |
| Message broker      | Async communication                         |
| Saga                | Coordinate distributed workflows            |
| Outbox pattern      | Reliably publish events                     |
| Circuit breaker     | Isolate failing dependencies                |
| Distributed tracing | Follow requests across services             |
| CQRS                | Separate read and write models where useful |

### **Challenges**

- Network failures.
- Distributed data consistency.
- Duplicate messages.
- Event ordering.
- More complex deployments.
- Service discovery.
- Observability.
- Increased operational costs.

### **Monolith vs microservices**

| Monolith                    | Microservices                      |
| --------------------------- | ---------------------------------- |
| Easier to start             | More infrastructure                |
| Simpler local transactions  | Distributed consistency challenges |
| Usually one deployment unit | Independent deployments            |
| Can scale as a whole        | Services can scale independently   |
| Easier debugging initially  | Requires distributed tracing       |

**Senior interview question:** Would you convert a new React + Node application into microservices immediately?

**Answer:** Usually not. Start with a well-structured modular monolith unless independent deployment, scaling, team ownership, or domain boundaries justify the added distributed-system complexity.

## **11. CORS**

CORS stands for Cross-Origin Resource Sharing.

It is a browser security mechanism that controls whether JavaScript running on one origin can access resources from another origin.

### **What is an origin?**

An origin consists of:

```plaintext
scheme + hostname + port
```

For example:

```plaintext
Frontend: https://app.example.com
Backend:  https://api.example.com
```

These are different origins because the hostnames differ.

### **Same-origin vs cross-origin**

```plaintext
https://app.example.com
https://app.example.com/api/users
```

Same origin.

```plaintext
https://app.example.com
https://api.example.com
```

Different origins.

### **How CORS works**

For a simple cross-origin request, the browser sends:

```http
GET /api/users HTTP/1.1
Origin: https://app.example.com
```

The backend responds:

```http
Access-Control-Allow-Origin: https://app.example.com
```

The browser checks whether the response is permitted to be exposed to the calling JavaScript.

### **Preflight request**

For certain requests, the browser first sends an `OPTIONS` request to check whether the actual request is permitted.

For example, a cross-origin request using:

```http
PATCH /api/users/101
Authorization: Bearer token
Content-Type: application/json
```

May trigger:

```http
OPTIONS /api/users/101
Origin: https://app.example.com
Access-Control-Request-Method: PATCH
Access-Control-Request-Headers: authorization,content-type
```

The backend can respond:

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
```

### **Node.js Express configuration**

```javascript
import cors from "cors";

app.use(
  cors({
    origin: "https://app.example.com",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
```

For production, use an explicit origin allowlist rather than trusting arbitrary origins.

### **CORS with cookie authentication**

If the frontend and backend use cookies:

Frontend:

```javascript
fetch("https://api.example.com/profile", {
  credentials: "include",
});
```

Backend must return:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
```

You cannot combine credentialed requests with:

```http
Access-Control-Allow-Origin: *
```

Cookie settings may include:

```http
Set-Cookie: session=...; HttpOnly; Secure; SameSite=None
```

The exact SameSite configuration depends on the deployment and cross-site requirements. Cookie-based authentication also needs appropriate CSRF protection.

### **Important interview distinctions**

| Question                                                  | Answer |
| --------------------------------------------------------- | ------ |
| Does CORS authenticate users?                             | No     |
| Does CORS authorize account access?                       | No     |
| Does CORS prevent all CSRF?                               | No     |
| Is CORS enforced by browsers?                             | Yes    |
| Can Postman call an API without browser CORS enforcement? | Yes    |
| Does CORS replace backend authorization?                  | No     |

**Interview question:** Your API works in Postman but fails in React. Why?

**Answer:** The browser may be blocking access due to a CORS configuration issue, such as a missing allowed origin, unsupported method, missing allowed header, or incorrect credentials configuration.

## **12. Retries**

Retries mean attempting a failed operation again, usually when the failure may be temporary.

### **Example**

A React application calls:

```http
GET /api/users
```

The API temporarily returns:

```http
503 Service Unavailable
```

The client waits and retries.

### **Retry strategy**

A robust retry strategy usually includes:

- Maximum retry attempts.
- Exponential backoff.
- Random jitter.
- Request timeout.
- Retryable error classification.
- Respect for `Retry-After`.
- Idempotency for operations with side effects.

### **Exponential backoff**

A simple formula:

\\[ delay = \min(maxDelay,\ baseDelay \times 2^{attempt}) \\]

Example with a 500 ms base delay:

| Attempt | Delay before retry |
| ------- | ------------------ |
| 1       | 500 ms             |
| 2       | 1,000 ms           |
| 3       | 2,000 ms           |
| 4       | 4,000 ms           |

Actual delays can include random jitter.

### **Why jitter?**

Imagine 10,000 clients receive a 503 response simultaneously.

Without jitter:

```plaintext
All retry after 2 seconds
          |
          v
   Server overloaded again
```

With jitter:

```plaintext
Client 1 → 1.2 seconds
Client 2 → 1.7 seconds
Client 3 → 2.1 seconds
Client 4 → 2.5 seconds
```

Traffic becomes more distributed.

### **Node.js retry example**

```javascript
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retryRequest(request, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await request();

      if (![429, 502, 503, 504].includes(response.status)) {
        return response;
      }

      if (attempt >= maxRetries) {
        return response;
      }

      const retryAfter = Number(response.headers.get("Retry-After"));

      const exponentialDelay = Math.min(500 * 2 ** attempt, 8000);

      const jitter = Math.random() * 300;

      const delay =
        Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : exponentialDelay + jitter;

      await sleep(delay);
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const delay = Math.min(500 * 2 ** attempt, 8000) + Math.random() * 300;

      await sleep(delay);
    }
  }
}
```

This is an illustrative retry loop. A production implementation also needs an overall deadline, cancellation, proper `Retry-After` HTTP-date parsing, and error classification. It must not blindly retry every network exception.

### **Which requests should be retried?**

| Request                  | Retry considerations                                           |
| ------------------------ | -------------------------------------------------------------- |
| GET                      | Usually safe for transient failures                            |
| PUT                      | Idempotent by intended effect, but verify application behavior |
| DELETE                   | Idempotent by intended effect                                  |
| POST order               | Use an idempotency key                                         |
| POST payment             | Use provider and application idempotency                       |
| Validation error 400     | Usually do not retry                                           |
| Authentication error 401 | Refresh authentication if appropriate, then retry once         |
| Rate limit 429           | Respect `Retry-After`                                          |

### **Retry pitfalls**

1. Retrying non-idempotent operations can create duplicate side effects.
2. Too many retries can increase server overload.
3. Retrying all 5xx errors is not always appropriate.
4. A timeout does not prove the server did not process the request.
5. Nested retries across several services can multiply traffic.

**Interview question:** Should a POST request always be retried after a timeout?

**Answer:** No. The server may have completed the operation even though the response was lost. Retry with the same idempotency key, or reconcile the operation's status.

## **13. Circuit Breaker**

A circuit breaker prevents an application from continuously calling a dependency that is failing.

Think of it as an automatic protective switch.

### **The three states**

CLOSED

**Requests are allowed**

Failures are monitored. The circuit opens when the failure threshold is reached.

OPEN

**Requests are blocked**

The application fails fast or uses a fallback.

HALF-OPEN

**Limited test requests are allowed**

Success closes the circuit; failure opens it again.

The state machine repeats as the dependency recovers or fails.

### **Real-world example**

Suppose your application calls a recommendation service.

```plaintext
React → Node API → Recommendation Service
```

The recommendation service becomes unavailable.

Without a circuit breaker:

```plaintext
Every request
     |
     v
Recommendation Service
     |
     v
Timeout after 10 seconds
```

The backend wastes resources waiting for a failing service.

With a circuit breaker:

```plaintext
Failure threshold reached
          |
          v
     Circuit OPEN
          |
          v
Skip recommendation call
          |
          v
Return dashboard without recommendations
```

This is graceful degradation.

### **Node.js example using Opossum**

```javascript
import CircuitBreaker from "opossum";

async function getRecommendations(userId) {
  const response = await fetch(
    `http://recommendation-service/users/${userId}`,
    {
      signal: AbortSignal.timeout(3000),
    },
  );

  if (!response.ok) {
    throw new Error("Recommendation service failed");
  }

  return response.json();
}

const breaker = new CircuitBreaker(getRecommendations, {
  timeout: 3500,
  errorThresholdPercentage: 50,
  resetTimeout: 10000,
  volumeThreshold: 10,
});

breaker.fallback(() => []);

const recommendations = await breaker.fire("user-101");
```

The example uses a library to manage circuit state. In production, configure failure classification, metrics, fallback behavior, and concurrency appropriately.

### **Circuit breaker vs retry**

| Retry                         | Circuit breaker                                 |
| ----------------------------- | ----------------------------------------------- |
| Tries an operation again      | Prevents repeated calls to a failing dependency |
| Useful for temporary failures | Useful for sustained failures                   |
| Can increase traffic          | Helps reduce traffic                            |
| Has attempt limits            | Has state transitions                           |

They can work together:

```plaintext
Request
   |
   v
Circuit Breaker
   |
   v
Retry Policy
   |
   v
Downstream Service
```

The circuit breaker should prevent repeated retries when the dependency is already known to be unhealthy.

### **Important edge cases**

- A high failure percentage with very few requests may be misleading.
- Count only appropriate failures, not normal validation errors.
- Half-open state must limit test requests.
- Multiple backend instances may have separate circuit states.
- Fallback data must not misrepresent critical business information.
- Monitor circuit transitions and dependency latency.

**Interview question:** Would you use a circuit breaker for a payment service?

**Answer:** Yes, to protect the application from an unhealthy provider, but never treat a circuit-open response as proof that a payment failed. Return an appropriate pending/unknown state and reconcile the payment with the provider.

## **14. Retries vs Circuit Breaker vs Rate Limiting vs Throttling**

These concepts are often confused in interviews.

| Concept         | Main responsibility                 | Example                                  |
| --------------- | ----------------------------------- | ---------------------------------------- |
| Rate limiting   | Restrict request volume             | 100 requests/minute                      |
| Throttling      | Control processing rate             | Process 20 jobs/second                   |
| Retry           | Try a failed operation again        | Retry after 503                          |
| Circuit breaker | Stop calling unhealthy dependencies | Block calls for 10 seconds               |
| Timeout         | Bound how long an operation waits   | Stop waiting after 3 seconds             |
| Bulkhead        | Isolate resource consumption        | Separate payment and report worker pools |

### **How they work together**

**React client**

**API Gateway — Rate limiting**

**Node API — Authentication and authorization**

**Timeout + Circuit Breaker**

**Bounded Retry**

**Downstream Service**

## **15. Senior-Level Interview Scenario: Design a Reliable Financial Dashboard API**

Let's combine all these concepts into one practical architecture.

**Requirement:** Build a financial dashboard with:

- Millions of transactions.
- Multiple React applications.
- Payment provider integration.
- High request volume.
- Real-time payment status.
- External services that occasionally fail.

### **Proposed architecture**

```plaintext
                 React Applications
                         |
                         v
                    API Gateway
                         |
             Authentication / Rate Limit
                         |
                         v
                    Node.js API
                         |
          ┌──────────────┼──────────────┐
          v              v              v
      User Service   Transaction    Payment Service
                         Service         |
          |              |               v
          v              v         Payment Provider
       User DB       Transaction DB       |
                         |                |
                         v                v
                       Redis           Webhooks
                         |
                         v
                   Message Broker
                         |
              ┌──────────┴──────────┐
              v                     v
       Notification Service    Reconciliation
```

### **Where each concept fits**

| Concept         | Implementation                                       |
| --------------- | ---------------------------------------------------- |
| Rate limiting   | Protect gateway and expensive endpoints              |
| Pagination      | Cursor pagination for transactions                   |
| Caching         | Redis for suitable frequently accessed data          |
| Idempotency     | Prevent duplicate payment/order processing           |
| Webhooks        | Receive payment provider events                      |
| API versioning  | Support multiple frontend consumers                  |
| OpenAPI         | Shared API contract and generated clients            |
| GraphQL         | Optional flexible dashboard data aggregation         |
| API Gateway     | Routing, authentication policies, rate limiting      |
| Microservices   | Separate payment, user, and transaction capabilities |
| CORS            | Allow approved frontend origins                      |
| Retries         | Retry eligible transient failures                    |
| Circuit breaker | Protect services from unhealthy dependencies         |

### **15 senior interview questions to practise**

**Practice questions**

15/15 explored

1.Rate limitingHow would you enforce a consistent rate limit across 10 Node.js instances?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

2.PaginationHow would you paginate millions of transactions without skipping or duplicating records?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

3.CachingHow would you prevent stale financial information from being displayed?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

4.IdempotencyWhat happens if two identical payment requests arrive simultaneously?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

5.WebhooksHow would you handle duplicate and out-of-order payment webhooks?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

6.API versioningHow would you migrate three frontend applications without breaking older clients?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

7.OpenAPIHow would you ensure frontend and backend API contracts remain synchronized?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

8.GraphQLHow would you solve N+1 queries and prevent expensive GraphQL queries?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

9.API GatewayHow would you prevent the gateway from becoming a single point of failure?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

10.MicroservicesHow would you maintain consistency across order, inventory, and payment services?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

11.CORSWhy does an API work in Postman but fail in a browser?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

12.RetriesHow would you retry a timed-out POST without creating duplicate records?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

13.Circuit breakerHow would you recover from a failing downstream service without retry storms?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

14.Combined reliabilityHow would you combine timeouts, retries, circuit breakers, and bulkheads?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

15.ArchitectureHow would you design a reliable API for a dashboard receiving 100 WebSocket updates per second?

Think about architecture, failure scenarios, concurrency, data consistency, observability, and security before writing code.

**Recommended learning order:** Understand rate limiting, pagination, and caching first; then idempotency and webhooks; then versioning, OpenAPI, and GraphQL; finally study API Gateway, microservices, CORS, retries, and circuit breakers.

The key senior-level skill is not just knowing each definition. It is understanding how these mechanisms work together when requests fail, services become unavailable, and multiple users perform operations concurrently.
