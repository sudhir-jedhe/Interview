### **Solution 4: Prevent mass assignment**

Vulnerable:

```typescript
await User.findByIdAndUpdate(id, req.body);
```

A client might submit:

```json
{
  "name": "John",
  "role": "admin",
  "isVerified": true
}
```

Safer:

```typescript
const { name, age } = parsed.data;

await User.findByIdAndUpdate(
  id,
  {
    $set: {
      name,
      age,
    },
  },
  {
    runValidators: true,
    new: true,
  },
);
```

### **Security checklist**

- Validate every input.
- Reject unexpected fields.
- Never accept arbitrary MongoDB operators.
- Use allowlisted filters and sorting fields.
- Apply authentication and authorization.
- Use least-privilege database credentials.
- Limit request body size.
- Rate-limit sensitive endpoints.
- Avoid exposing internal database errors.

**Senior interview point:** Input validation is not the only defense. The safest approach is to construct database queries from known fields and validated primitive values.

## **13. How do you implement authentication and role-based authorization?**

Authentication answers:

**Who are you?**

Authorization answers:

**What are you allowed to do?**

For example:

| Role     | Permissions                         |
| -------- | ----------------------------------- |
| Admin    | Manage users and products           |
| Manager  | Manage products and orders          |
| Customer | View products and manage own orders |

### **Authentication flow using JWT**

**1. User submits login credentials**

**2. Backend verifies password hash**

**3. Server issues access token**

**4. Client sends authenticated request**

Authorization: Bearer access-token

**5. Authentication middleware verifies token**

**6. Authorization middleware checks permissions**

### **JWT authentication middleware**

Example using `jsonwebtoken`:

```typescript
import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export function authenticate(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization;

  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  try {
    const secret = process.env.JWT_ACCESS_SECRET;

    if (!secret) {
      throw new Error("JWT secret is not configured");
    }

    const payload = jwt.verify(token, secret);

    if (
      typeof payload === "string" ||
      typeof payload.sub !== "string" ||
      typeof payload.role !== "string"
    ) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    req.user = {
      id: payload.sub,
      role: payload.role,
    };

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
```

### **Role-based authorization middleware**

```typescript
export function authorize(...allowedRoles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    next();
  };
}
```

### **Apply middleware to routes**

```typescript
router.get("/admin/users", authenticate, authorize("admin"), getUsers);

router.post(
  "/products",
  authenticate,
  authorize("admin", "manager"),
  createProduct,
);
```

### **401 vs 403**

| Status           | Meaning                                              |
| ---------------- | ---------------------------------------------------- |
| 401 Unauthorized | User is not authenticated or credentials are invalid |
| 403 Forbidden    | User is authenticated but lacks permission           |

### **Important production considerations**

- Store password hashes using Argon2id or bcrypt.
- Use short-lived access tokens.
- Keep signing secrets in a secure secret manager.
- Use HTTPS.
- Protect refresh tokens with appropriate rotation and reuse detection.
- Prefer secure, HttpOnly, appropriately configured cookies for browser refresh tokens.
- Protect cookie-based authentication against CSRF.
- Don't rely on the role sent by the client.
- Check resource ownership, not just roles.

For example, a customer should not be able to read another customer's order simply by changing the URL.

```typescript
const order = await Order.findOne({
  _id: orderId,
  customerId: req.user.id,
});
```

**Senior interview point:** Role-based access control (RBAC) is not sufficient for every application. Combine it with resource-level authorization and tenant isolation.

## **14. How do you handle multiple API requests concurrently?**

Node.js uses an event loop and asynchronous I/O. We can execute independent API requests concurrently without waiting for each request to finish before starting the next.

### **A. Sequential execution**

```typescript
const users = await fetchUsers();

const orders = await fetchOrders();

const products = await fetchProducts();
```

Execution:

```plaintext
fetchUsers → fetchOrders → fetchProducts
```

Each operation waits for the previous one.

### **B. Parallel execution using Promise.all()**

```typescript
const [users, orders, products] = await Promise.all([
  fetchUsers(),
  fetchOrders(),
  fetchProducts(),
]);
```

Execution:

```plaintext
fetchUsers  ──────────┐
fetchOrders ──────────┼── Promise.all()
fetchProducts ────────┘
```

Advantages:

- Faster for independent operations.
- Easy to understand.
- Rejects when one promise rejects.

Disadvantage:

\- If one operation fails, `Promise.all()` rejects, although other operations continue running.

### **C. Promise.allSettled()**

Use when you want to collect every result, even when some operations fail.

```typescript
const results = await Promise.allSettled([
  fetchUsers(),
  fetchOrders(),
  fetchProducts(),
]);

for (const result of results) {
  if (result.status === "fulfilled") {
    console.log("Success:", result.value);
  } else {
    console.error("Failed:", result.reason);
  }
}
```

### **D. Limit concurrency**

Suppose you need to process 100 API requests but don't want to send all 100 simultaneously.

Use a concurrency pool.

```typescript
async function processWithLimit<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>,
): Promise<R[]> {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("Limit must be a positive integer");
  }

  const results = new Array<R>(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (true) {
      const index = nextIndex++;

      if (index >= items.length) {
        return;
      }

      results[index] = await worker(items[index]);
    }
  }

  const workerCount = Math.min(limit, items.length);

  await Promise.all(Array.from({ length: workerCount }, () => runWorker()));

  return results;
}
```

Usage:

```typescript
const userIds = Array.from({ length: 100 }, (_, index) => index + 1);

const results = await processWithLimit(userIds, 5, async (id) => {
  return fetchUser(id);
});
```

**Concurrency = 5**

**1**

**2**

**3**

**4**

**5**

**6**

**7**

**8**

**9**

**10**

Five tasks can run at a time. As one finishes, another starts.

### **E. Handle failures and timeouts**

```typescript
async function fetchWithTimeout(url: string) {
  const controller = new AbortController();

  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
```

### **Node.js concurrency concepts to understand**

| Concept            | Purpose                                                     |
| ------------------ | ----------------------------------------------------------- |
| Event loop         | Coordinates JavaScript execution and asynchronous callbacks |
| Promise.all        | Runs independent promises concurrently                      |
| Promise.allSettled | Collects successes and failures                             |
| Worker threads     | Execute CPU-intensive JavaScript away from the main thread  |
| BullMQ             | Background job processing using Redis                       |
| Rate limiting      | Controls request frequency                                  |
| Circuit breaker    | Prevents repeated calls to failing dependencies             |
| AbortController    | Cancels supported asynchronous operations                   |

**Senior interview scenario:**

You have 10,000 customer records and need to call an external API for each record.

A good solution should include:

1. A concurrency limit.
2. Request timeouts.
3. Retry with exponential backoff and jitter.
4. Rate limiting based on the external API's limits.
5. Failure tracking.
6. Idempotent processing.
7. Monitoring and structured logs.

Remember: concurrency is not the same as parallel execution. Node.js can handle many I/O operations concurrently, while CPU-intensive JavaScript generally needs worker threads or another execution process.

## **15. How do you structure a scalable Node.js application?**

A scalable application should separate responsibilities and keep business logic independent of HTTP and database implementation details.

### **Recommended architecture**

**Client**

React / Mobile / External API consumer

**API Layer**

Express routes, controllers, validation

**Business Layer**

Services, use cases, domain rules

**Data Access Layer**

Repositories, Mongoose models

**MongoDB**

**Redis**

**Supporting infrastructure**

Queue • Logging • Metrics • Tracing • Notifications

### **Recommended folder structure**

For a growing application, use a feature-based structure:

```plaintext
src/
│
├── config/
│   ├── database.ts
│   ├── redis.ts
│   └── env.ts
│
├── modules/
│   │
│   ├── users/
│   │   ├── user.model.ts
│   │   ├── user.routes.ts
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   ├── user.repository.ts
│   │   ├── user.validator.ts
│   │   └── user.types.ts
│   │
│   ├── products/
│   │   ├── product.model.ts
│   │   ├── product.routes.ts
│   │   ├── product.controller.ts
│   │   ├── product.service.ts
│   │   ├── product.repository.ts
│   │   └── product.validator.ts
│   │
│   └── orders/
│       ├── order.model.ts
│       ├── order.routes.ts
│       ├── order.controller.ts
│       ├── order.service.ts
│       └── order.repository.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   ├── error.middleware.ts
│   └── rate-limit.middleware.ts
│
├── shared/
│   ├── errors/
│   ├── utils/
│   └── types/
│
├── infrastructure/
│   ├── queue/
│   ├── cache/
│   └── logger/
│
├── app.ts
└── server.ts
```

### **Responsibilities of each layer**

| Layer          | Responsibility                                |
| -------------- | --------------------------------------------- |
| Routes         | Define endpoints                              |
| Controllers    | Handle HTTP request/response                  |
| Validators     | Validate incoming data                        |
| Services       | Business logic                                |
| Repositories   | Database access                               |
| Models         | MongoDB schema and document structure         |
| Middleware     | Authentication, authorization, errors         |
| Infrastructure | Redis, queues, logging, external integrations |

### **Example: Controller**

```typescript
export async function createProductController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const product = await productService.createProduct(req.body);

    return res.status(201).json({
      data: product,
    });
  } catch (error) {
    next(error);
  }
}
```

### **Example: Service**

```typescript
export async function createProduct(data: CreateProductInput) {
  if (data.price < 0) {
    throw new Error("Invalid product price");
  }

  return productRepository.create(data);
}
```

### **Example: Repository**

```typescript
export async function create(data: CreateProductInput) {
  return ProductModel.create(data);
}
```

The controller does not need to know how MongoDB stores products. The service does not need to know about Express request objects.

### **What makes this architecture scalable?**

**1. Caching**

Use Redis for frequently requested data.

```plaintext
Request → Redis cache
              |
          Cache miss
              |
           MongoDB
              |
          Update cache
```

**2. Background jobs**

Move slow tasks outside the HTTP request:

- Sending emails.
- Generating PDF reports.
- Processing uploaded images.
- Sending notifications.

Use BullMQ with Redis, for example.

**3. Horizontal scaling**

Run multiple Node.js application instances behind a load balancer.

```plaintext
              Load Balancer
              /     |     \
          Node 1  Node 2  Node 3
              \     |     /
               MongoDB
```

Avoid relying on in-memory sessions or local process state when requests can reach different instances.

**4. Observability**

Use:

- Structured logging.
- Request correlation IDs.
- Metrics.
- Distributed tracing.
- Error monitoring.

**5. Testing**

Use:

- Unit tests for services.
- Integration tests for repositories and APIs.
- End-to-end tests for complete workflows.
- Load tests for performance.

**6. Security**

Use:

- Input validation.
- Authentication and authorization.
- Rate limiting.
- Secure headers.
- Secret management.
- Database least-privilege credentials.
- Audit logging for sensitive operations.

**Senior interview point:** Don't introduce microservices or micro-frontends just because the application is growing. A well-structured modular monolith is often the better starting point. Split services when independent deployment, scaling, ownership, or isolation requirements justify the operational complexity.

# **Final senior interview revision**

These are the core concepts to remember:

| Question                  | Key concept                               |
| ------------------------- | ----------------------------------------- |
| 1. MongoDB vs Mongoose    | Database vs ODM                           |
| 2. findOne/findById/find  | Single document vs collection             |
| 3. save vs update         | Document lifecycle vs query update        |
| 4. runValidators          | Update validation                         |
| 5. PUT vs PATCH           | Replacement vs partial modification       |
| 6. Duplicate records      | Unique index and E11000                   |
| 7. Concurrent requests    | Atomic database constraint                |
| 8. Pagination             | Offset vs cursor                          |
| 9. Aggregation            | Data processing pipeline                  |
| 10. Indexes               | Query optimization                        |
| 11. Transactions          | Atomic multi-document operations          |
| 12. NoSQL injection       | Validation and safe query construction    |
| 13. Authentication        | JWT, RBAC, resource ownership             |
| 14. Concurrency           | Promise APIs and concurrency pools        |
| 15. Scalable architecture | Modular design and separation of concerns |

## **Practical exercises**

Use these exercises to check whether you can implement the concepts rather than just explain them.

**Hands-on implementation tracker**

# **0/12**

Implement CRUD APIs using Mongoose and TypeScript.

Create a compound unique index for tenantId and email.

Implement cursor-based pagination.

Build an aggregation pipeline for monthly sales.

Compare COLLSCAN and IXSCAN using explain().

Implement an atomic inventory decrement.

Build a transaction for order creation and inventory updates.

Prevent NoSQL injection using Zod validation.

Implement JWT authentication and role-based authorization.

Build a concurrency pool for 100 API calls with a limit of five.

Implement Redis caching with cache invalidation.

Create a modular monolith with users, products, and orders.

**My recommendation:** Implement these in one Node.js + TypeScript + MongoDB restaurant backend, rather than building 12 unrelated demos. You'll get to explain real-world CRUD, transactions, indexes, pagination, authentication, caching, and concurrency in a single architecture.
