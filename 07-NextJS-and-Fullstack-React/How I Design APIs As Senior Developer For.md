This is a strong senior-level API design checklist. The important difference between a mid-level and senior developer is that a senior developer thinks beyond **whether an endpoint works** and considers its contract, security, data consistency, failure handling, performance, and long-term evolution.

Let's turn these 18 points into a practical API design guide using a **financial dashboard / transaction management application** as an example.

# **1. Start with requirements, not endpoints**

Before designing endpoints, understand the business requirement.

Example requirement:

> A customer should be able to view, search, filter, sort, and export their financial transactions.

Clarify:

- Who can access transactions?
- Can customers access only their own transactions?
- How many records can exist?
- Can transactions be modified?
- Do transactions update in real time?
- What happens when a transaction is pending?
- Is export synchronous or asynchronous?

These decisions affect the API architecture.

# **2. Define the API contract**

Define request and response structures before implementation.

Example:

`GET /api/v1/transactions`

Request:

```http
GET /api/v1/transactions?page=1&limit=20
Authorization: Bearer <access-token>
```

Response:

```json
{
  "data": [
    {
      "id": "txn_101",
      "description": "Monthly investment",
      "amount": 5000,
      "currency": "INR",
      "type": "debit",
      "status": "completed",
      "createdAt": "2026-12-30T10:00:00Z"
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

The frontend can now implement against a predictable contract.

# **3. Use consistent naming conventions**

Prefer resource-oriented URLs.

| Operation           | Endpoint            | Method |
| ------------------- | ------------------- | ------ |
| Get transactions    | `/transactions`     | GET    |
| Get transaction     | `/transactions/:id` | GET    |
| Create transaction  | `/transactions`     | POST   |
| Replace transaction | `/transactions/:id` | PUT    |
| Partially update    | `/transactions/:id` | PATCH  |
| Delete transaction  | `/transactions/:id` | DELETE |

Avoid inconsistent endpoint naming such as:

```plaintext
/getTransactions
/createTransaction
/deleteTransaction
```

The HTTP method already communicates the operation.

# **4. Choose the correct HTTP method**

Understand the difference between PUT and PATCH.

**PUT:** Replaces the resource representation.

```http
PUT /api/v1/users/101
```

```json
{
  "name": "Alex",
  "email": "alex@example.com"
}
```

**PATCH:** Updates selected fields.

```http
PATCH /api/v1/users/101
```

```json
{
  "name": "Alex"
}
```

Important interview point:

- GET should be safe.
- PUT and DELETE are defined as idempotent.
- POST is not inherently idempotent.
- PATCH is not inherently idempotent.

# **5. Design predictable response structures**

A consistent response makes frontend integration easier.

Success:

```json
{
  "success": true,
  "data": {
    "id": "txn_101",
    "amount": 5000
  }
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid transaction details",
    "details": [
      {
        "field": "amount",
        "message": "Amount must be greater than zero"
      }
    ]
  }
}
```

You don't necessarily need a `success` property in every response. Consistency and a documented contract matter more than the exact wrapper.

# **6. Handle errors using appropriate HTTP status codes**

| Status | Meaning               | Example                            |
| ------ | --------------------- | ---------------------------------- |
| 200    | OK                    | Successful GET                     |
| 201    | Created               | Resource created                   |
| 204    | No Content            | Successful deletion                |
| 400    | Bad Request           | Invalid request format             |
| 401    | Unauthorized          | Missing or invalid authentication  |
| 403    | Forbidden             | Insufficient permission            |
| 404    | Not Found             | Resource unavailable               |
| 409    | Conflict              | Duplicate or conflicting operation |
| 422    | Unprocessable Content | Semantic validation failure        |
| 429    | Too Many Requests     | Rate limit exceeded                |
| 500    | Internal Server Error | Unexpected server failure          |
| 503    | Service Unavailable   | Temporary service outage           |

Senior consideration: don't expose internal stack traces, SQL queries, secrets, or infrastructure details in production error responses.

# **7. Validate input on the server**

Frontend validation is for user experience.

Backend validation is for security and data integrity.

Example using Express and Zod:

```javascript
import { z } from "zod";

const transactionSchema = z.object({
  description: z.string().min(1).max(150),
  amount: z.number().positive(),
  currency: z.enum(["INR", "USD"]),
  type: z.enum(["credit", "debit"]),
});

app.post("/api/v1/transactions", async (req, res) => {
  const result = transactionSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(422).json({
      error: {
        code: "VALIDATION_ERROR",
        details: result.error.issues,
      },
    });
  }

  // Continue with validated data.
});
```

Also validate query parameters, headers, path parameters, and uploaded files.

# **8. Authentication vs authorization**

These are different responsibilities.

- Authentication: Who are you?
- Authorization: What are you allowed to do?

Example:

```plaintext
User logs in
    |
    v
Access token issued
    |
    v
Request reaches API
    |
    v
Verify token
    |
    v
Check user permissions
    |
    v
Check resource ownership
    |
    v
Return data
```

Example ownership check:

```javascript
const transaction = await Transaction.findOne({
  _id: req.params.id,
  userId: req.user.id,
});

if (!transaction) {
  return res.status(404).json({
    error: {
      code: "TRANSACTION_NOT_FOUND",
      message: "Transaction not found",
    },
  });
}
```

Never rely on a frontend check to protect another user's data.

# **9. Return only required information**

Avoid exposing internal database objects directly.

Bad:

```javascript
res.json(user);
```

Better:

```javascript
res.json({
  id: user.id,
  name: user.name,
  email: user.email,
});
```

Use response DTOs (Data Transfer Objects) to control which fields leave your backend.

# **10. Plan pagination early**

For small datasets, offset pagination is straightforward.

```http
GET /api/v1/transactions?page=1&limit=20
```

For large or frequently changing datasets, cursor pagination is often preferable.

```http
GET /api/v1/transactions?limit=20&cursor=txn_120
```

Example response:

```json
{
  "data": [],
  "pagination": {
    "nextCursor": "txn_100",
    "hasNextPage": true
  }
}
```

| Offset pagination               | Cursor pagination                                |
| ------------------------------- | ------------------------------------------------ |
| Easy to implement               | More complex                                     |
| Supports page numbers           | Uses continuation tokens                         |
| Large offsets can be expensive  | Often better for large datasets                  |
| Inserts can shift page contents | More stable traversal with a consistent sort key |

Always define a deterministic sort order, such as `createdAt DESC, id DESC`.

# **11. Support filtering and sorting**

Example:

```http
GET /api/v1/transactions?type=debit&status=completed&sortBy=createdAt&order=desc
```

Backend:

```javascript
const filter = {
  userId: req.user.id,
};

if (req.query.type) {
  filter.type = req.query.type;
}

if (req.query.status) {
  filter.status = req.query.status;
}

const transactions = await Transaction.find(filter)
  .sort({ createdAt: -1, _id: -1 })
  .limit(20);
```

Senior considerations:

- Whitelist permitted sort fields.
- Validate filter values.
- Add suitable database indexes.
- Limit page sizes.
- Prevent arbitrary query construction.

# **12. Prevent duplicate operations with idempotency**

Consider a payment request:

```plaintext
Frontend sends payment
       |
       v
Backend processes payment
       |
       v
Network timeout occurs
       |
       v
Frontend retries
       |
       v
Could payment happen twice?
```

Use an idempotency key.

```http
POST /api/v1/payments
Idempotency-Key: payment-request-123
```

Backend concept:

```javascript
async function createPayment(req, res) {
  const key = req.headers["idempotency-key"];

  if (!key) {
    return res.status(400).json({
      error: {
        code: "IDEMPOTENCY_KEY_REQUIRED",
      },
    });
  }

  // Atomically reserve the key.
  // If already completed, return its stored result.
  // If processing, handle the in-progress request safely.
  // Otherwise execute the operation and store its result.
}
```

The actual implementation needs durable storage, atomic uniqueness constraints, and careful handling of concurrent requests.

# **13. Consider performance**

A common mistake is returning everything:

```javascript
const transactions = await Transaction.find({
  userId: req.user.id,
});
```

Better:

```javascript
const transactions = await Transaction.find({
  userId: req.user.id,
})
  .select("description amount status createdAt")
  .limit(20)
  .lean();
```

Other techniques:

- Database indexing.
- Query optimization.
- Caching.
- Compression.
- Pagination.
- Connection pooling.
- Avoiding N+1 queries.
- Avoiding unnecessary API calls.

# **14. Handle concurrent updates**

Imagine two users editing the same record.

```plaintext
User A reads version 1
User B reads version 1

User A updates → version 2
User B updates → attempts update based on version 1
```

Without concurrency protection, User B might overwrite User A's changes.

Use optimistic concurrency with a version field or HTTP conditional requests.

Example:

```http
GET /api/v1/profile/101
```

Response header:

```http
ETag: "version-5"
```

Update:

```http
PATCH /api/v1/profile/101
If-Match: "version-5"
```

If the resource has changed, return:

```http
412 Precondition Failed
```

The frontend can then refresh the data and ask the user to resolve the conflict.

# **15. Make APIs observable**

Three important observability pillars:

| Pillar  | Purpose                         |
| ------- | ------------------------------- |
| Logs    | Understand individual events    |
| Metrics | Measure system health           |
| Traces  | Follow requests across services |

Track:

- Request volume.
- Error rate.
- Latency percentiles (p50, p95, p99).
- Database query duration.
- External service failures.
- Rate-limit events.

Use correlation or trace IDs to connect related events across services.

Never log access tokens, passwords, or sensitive personal information.

# **16. Document APIs**

Use OpenAPI to describe API contracts.

Example:

```yaml
openapi: 3.0.3

paths:
  /transactions:
    get:
      summary: Get transactions
      parameters:
        - name: limit
          in: query
          schema:
            type: integer
            maximum: 100
      responses:
        "200":
          description: Transactions retrieved
        "401":
          description: Unauthorized
```

Benefits:

- Contract clarity.
- Easier frontend integration.
- Generated API clients.
- Mock APIs.
- Automated contract validation.

# **17. Maintain backward compatibility**

Suppose an existing response is:

```json
{
  "id": "101",
  "name": "Alex"
}
```

Changing `name` to `fullName` can break existing consumers.

Safer evolution:

- Add optional fields.
- Preserve existing behavior.
- Deprecate old fields with notice.
- Introduce a new API version for breaking changes.
- Monitor old-client usage before removing functionality.

# **18. Test failure scenarios**

Don't test only successful responses.

| Scenario                | Expected behavior                                    |
| ----------------------- | ---------------------------------------------------- |
| Invalid input           | Validation error                                     |
| Missing token           | 401                                                  |
| Insufficient permission | 403                                                  |
| Missing resource        | 404                                                  |
| Empty collection        | 200 with empty data                                  |
| Duplicate request       | Idempotent result or conflict, according to contract |
| Too many requests       | 429                                                  |
| Database unavailable    | Controlled server error                              |
| External API timeout    | Timeout handling                                     |
| Concurrent modification | Conflict or precondition failure                     |

# **9 senior-level API design questions to practise**

1. How would you design an API supporting 10 million transactions?
2. How would you prevent duplicate payment processing when the client retries?
3. How would you handle two users updating the same record?
4. How would you design cursor-based pagination?
5. How would you prevent users from accessing another customer's resources?
6. How would you handle an external API timeout?
7. How would you version an API without breaking existing frontend applications?
8. How would you design APIs for real-time dashboards?
9. How would you debug an API that is fast locally but slow in production?

**My recommended senior-developer design sequence:**

```plaintext
Requirements
    ↓
API contract
    ↓
Data model
    ↓
Authentication & authorization
    ↓
Validation
    ↓
Business logic
    ↓
Database and transactions
    ↓
Error handling
    ↓
Performance and scalability
    ↓
Observability
    ↓
Documentation and testing
```

The key interview message: **A good API is not just an endpoint that returns data. It is a reliable contract between systems, even when requests fail, users act concurrently, networks retry, and the application scales.**
