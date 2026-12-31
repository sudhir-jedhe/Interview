# **Building a CRUD API with Node.js and MongoDB**

Let's build a complete REST API using **Node.js, Express, TypeScript, and MongoDB**.

We'll use a `User` resource as our example. The same architecture applies to products, orders, transactions, employees, and other resources.

CRUD stands for:

| Operation | HTTP method | Endpoint         | Purpose                |
| --------- | ----------- | ---------------- | ---------------------- |
| Create    | POST        | `/api/users`     | Create a user          |
| Read all  | GET         | `/api/users`     | Retrieve users         |
| Read one  | GET         | `/api/users/:id` | Retrieve one user      |
| Update    | PATCH       | `/api/users/:id` | Update selected fields |
| Delete    | DELETE      | `/api/users/:id` | Delete a user          |

## **1. Understand the architecture**

**React frontend**

HTTP requests using fetch or Axios

JSON / HTTP

**Express API**

Routes → Middleware → Controllers → Services

**Mongoose**

Schema validation and database operations

**MongoDB**

Users collection

**Responsibility of each layer:**

- Routes: Define API endpoints.
- Middleware: Authentication, validation, logging.
- Controllers: Handle HTTP request and response.
- Services: Contain business logic.
- Models: Define MongoDB document structure.
- Database: Persist application data.

## **2. Project setup**

Create the project:

```bash
mkdir node-mongodb-crud
cd node-mongodb-crud

npm init -y
```

Install dependencies:

```bash
npm install express mongoose dotenv cors helmet

npm install zod

npm install -D typescript tsx @types/node @types/express @types/cors
```

Initialize TypeScript:

```bash
npx tsc --init
```

Update `package.json` scripts:

```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

Use a TypeScript configuration suitable for Node.js:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noImplicitAny": true
  },
  "include": ["src"]
}
```

For NodeNext, use `.js` extensions in relative imports inside TypeScript source files so the emitted JavaScript resolves correctly.

## **3. Folder structure**

```plaintext
node-mongodb-crud/
│
├── src/
│   ├── config/
│   │   └── database.ts
│   │
│   ├── models/
│   │   └── user.model.ts
│   │
│   ├── validators/
│   │   └── user.validator.ts
│   │
│   ├── services/
│   │   └── user.service.ts
│   │
│   ├── controllers/
│   │   └── user.controller.ts
│   │
│   ├── routes/
│   │   └── user.routes.ts
│   │
│   ├── middleware/
│   │   ├── error.middleware.ts
│   │   └── not-found.middleware.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── .gitignore
├── package.json
└── tsconfig.json
```

## **4. Connect Node.js to MongoDB**

Create a MongoDB database using a local MongoDB server or MongoDB Atlas.

Create `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/crud_demo
NODE_ENV=development
```

Add `.gitignore`:

```gitignore
node_modules
dist
.env
```

Create `src/config/database.ts`:

```typescript
import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  await mongoose.connect(uri);

  console.log("MongoDB connected");
}
```

Mongoose manages the connection and provides schema-based modeling.

## **5. Create the User model**

Create `src/models/user.model.ts`:

```typescript
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    age: {
      type: Number,
      min: 1,
      max: 120,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export type User = InferSchemaType<typeof userSchema>;

export const UserModel = mongoose.model("User", userSchema);
```

MongoDB document example:

```json
{
  "_id": "677123456789012345678901",
  "name": "John",
  "email": "john@example.com",
  "age": 28,
  "createdAt": "2026-12-31T08:00:00.000Z",
  "updatedAt": "2026-12-31T08:00:00.000Z"
}
```

Important concepts:

- `_id`: Unique MongoDB document identifier.
- `timestamps`: Automatically maintains `createdAt` and `updatedAt`.
- `unique`: Creates a unique index; it is not a Mongoose validator.
- `trim`: Removes leading and trailing whitespace.
- `lowercase`: Normalizes email values.

For production, create and verify the unique email index through a controlled database migration or index-management process.

## **6. Validate API input using Zod**

Never trust frontend validation alone. A client can send any HTTP request.

Create `src/validators/user.validator.ts`:

```typescript
import { z } from "zod";

export const createUserSchema = z
  .object({
    name: z.string().trim().min(2).max(100),

    email: z.string().trim().email().max(254),

    age: z.number().int().min(1).max(120).optional(),
  })
  .strict();

export const updateUserSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),

    email: z.string().trim().email().max(254).optional(),

    age: z.number().int().min(1).max(120).optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required",
  );

export const listUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  search: z.string().trim().max(100).optional(),
});
```

Why use Zod?

- Validates incoming JSON.
- Rejects unexpected properties.
- Provides clear validation errors.
- Prevents users from submitting fields such as `_id`, `createdAt`, or internal permissions.

## **7. Implement the service layer**

Create `src/services/user.service.ts`:

```typescript
import { UserModel } from "../models/user.model.js";

type CreateUserInput = {
  name: string;
  email: string;
  age?: number;
};

type UpdateUserInput = Partial<CreateUserInput>;

export async function createUser(data: CreateUserInput) {
  return UserModel.create(data);
}

export async function getUsers(page: number, limit: number, search?: string) {
  const filter = search
    ? {
        name: {
          $regex: escapeRegex(search),
          $options: "i",
        },
      }
    : {};

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    UserModel.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    UserModel.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getUserById(id: string) {
  return UserModel.findById(id).lean();
}

export async function updateUser(id: string, data: UpdateUserInput) {
  return UserModel.findByIdAndUpdate(
    id,
    { $set: data },
    {
      new: true,
      runValidators: true,
    },
  ).lean();
}

export async function deleteUser(id: string) {
  return UserModel.findByIdAndDelete(id).lean();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
```

**Why separate services from controllers?**

A controller should understand HTTP. A service should understand business operations.

For example, later you might add:

- Check whether an email is already registered.
- Send a welcome notification.
- Write an audit record.
- Publish an event.
- Apply business rules.

These operations belong in the service or a dedicated domain layer, not directly inside the route.

## **8. Implement controllers**

Create `src/controllers/user.controller.ts`:

```typescript
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import {
  createUserSchema,
  updateUserSchema,
  listUsersQuerySchema,
} from "../validators/user.validator.js";

import * as userService from "../services/user.service.js";

export async function createUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = createUserSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: parsed.error.flatten(),
      });
    }

    const user = await userService.createUser(parsed.data);

    return res.status(201).json({
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

export async function getUsers(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = listUsersQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Invalid query parameters",
        errors: parsed.error.flatten(),
      });
    }

    const { page, limit, search } = parsed.data;

    const result = await userService.getUsers(page, limit, search);

    return res.status(200).json({
      message: "Users retrieved successfully",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getUserById(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await userService.getUserById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const parsed = updateUserSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: parsed.error.flatten(),
      });
    }

    const user = await userService.updateUser(id, parsed.data);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await userService.deleteUser(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}
```

Notice the important response codes:

| Status | Meaning                           |
| ------ | --------------------------------- |
| 200    | Successful read, update or delete |
| 201    | Resource created                  |
| 400    | Invalid request or input          |
| 404    | User doesn't exist                |
| 409    | Duplicate email                   |
| 500    | Unexpected server error           |

## **9. Create routes**

Create `src/routes/user.routes.ts`:

```typescript
import { Router } from "express";

import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";

const router = Router();

router.post("/", createUser);

router.get("/", getUsers);

router.get("/:id", getUserById);

router.patch("/:id", updateUser);

router.delete("/:id", deleteUser);

export default router;
```

## **10. Centralized error handling**

One of the most important backend architecture practices is handling errors consistently.

Create `src/middleware/error.middleware.ts`:

```typescript
import type { Request, Response, NextFunction } from "express";

import mongoose from "mongoose";

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      message: "Database validation failed",
      errors: Object.values(error.errors).map((item) => item.message),
    });
  }

  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      message: "Invalid database identifier",
    });
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  ) {
    return res.status(409).json({
      message: "Email already exists",
    });
  }

  console.error(error);

  return res.status(500).json({
    message: "Internal server error",
  });
}
```

The duplicate-key check is important because MongoDB's unique index enforces uniqueness at the database level. Two concurrent requests can both pass an application-level availability check, but only one should successfully insert the same unique email.

Create `src/middleware/not-found.middleware.ts`:

```typescript
import type { Request, Response } from "express";

export function notFoundHandler(req: Request, res: Response) {
  return res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}
```

## **11. Create Express application**

Create `src/app.ts`:

```typescript
import express from "express";
import cors from "cors";
import helmet from "helmet";

import userRoutes from "./routes/user.routes.js";
import { notFoundHandler } from "./middleware/not-found.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  }),
);

app.use(express.json({ limit: "100kb" }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API is running",
  });
});

app.use("/api/users", userRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
```

Middleware ordering matters:

1. Security and CORS middleware.
2. Body parser.
3. Application routes.
4. Not-found handler.
5. Error handler.

## **12. Start the server**

Create `src/server.ts`:

```typescript
import "dotenv/config";

import mongoose from "mongoose";

import app from "./app.js";
import { connectDB } from "./config/database.js";

const PORT = Number(process.env.PORT ?? 5000);

async function startServer() {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    async function shutdown(signal: string) {
      console.log(`${signal} received. Shutting down...`);

      server.close(async () => {
        try {
          await mongoose.disconnect();
          process.exit(0);
        } catch (error) {
          console.error("Shutdown failed", error);
          process.exit(1);
        }
      });

      setTimeout(() => {
        console.error("Forced shutdown after timeout");
        process.exit(1);
      }, 10_000).unref();
    }

    process.on("SIGTERM", () => void shutdown("SIGTERM"));
    process.on("SIGINT", () => void shutdown("SIGINT"));
  } catch (error) {
    console.error("Unable to start server", error);
    process.exit(1);
  }
}

void startServer();
```

Run the project:

```bash
npm run dev
```

Expected output:

```plaintext
MongoDB connected
Server running on port 5000
```

## **13. Test all CRUD APIs**

Use Postman, Insomnia, or curl.

**API testing reference**

**Create user**

POST

[http://localhost:5000/api/users](http://localhost:5000/api/users?utm_source=chatgpt.com)

```json
{
  "name": "John",
  "email": "john@example.com",
  "age": 28
}
```

Expected: `201 Created`

**Get all users**

GET

[http://localhost:5000/api/users?page=1&limit=10](http://localhost:5000/api/users?page=1&limit=10&utm_source=chatgpt.com)

Expected: `200 OK`

**Get one user**

GET

[http://localhost:5000/api/users/USER_ID](http://localhost:5000/api/users/USER_ID?utm_source=chatgpt.com)

Expected: `200 OK` or `404 Not Found`

**Update user**

PATCH

[http://localhost:5000/api/users/USER_ID](http://localhost:5000/api/users/USER_ID?utm_source=chatgpt.com)

```json
{
  "name": "John Smith",
  "age": 30
}
```

Expected: `200 OK`

**Delete user**

DELETE

[http://localhost:5000/api/users/USER_ID](http://localhost:5000/api/users/USER_ID?utm_source=chatgpt.com)

Expected: `200 OK`

Example curl commands:

```bash
# Create
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","age":28}'

# Get all
curl "http://localhost:5000/api/users?page=1&limit=10"

# Get one
curl http://localhost:5000/api/users/USER_ID

# Update
curl -X PATCH http://localhost:5000/api/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"John Smith"}'

# Delete
curl -X DELETE http://localhost:5000/api/users/USER_ID
```

## **14. Advanced backend edge cases**

A basic CRUD API is not production-ready until you handle these situations.

| Scenario                                | Expected behavior                          |
| --------------------------------------- | ------------------------------------------ |
| Invalid MongoDB ID                      | Return 400                                 |
| Valid ID, missing user                  | Return 404                                 |
| Duplicate email                         | Return 409                                 |
| Invalid email                           | Return 400                                 |
| Empty update object                     | Return 400                                 |
| Unknown input fields                    | Reject with 400                            |
| MongoDB unavailable                     | Fail startup or report service unavailable |
| Large JSON body                         | Reject with 413                            |
| Concurrent duplicate creation           | Unique index allows only one               |
| Invalid pagination limit                | Return 400                                 |
| Search string contains regex characters | Treat them literally                       |

### **Important senior-level improvements**

**1. Authentication and authorization**

CRUD endpoints should not automatically be public.

- Authenticate the caller.
- Check whether they can access the requested resource.
- Enforce authorization on the backend, not only in React.
- Avoid exposing private fields in API responses.

**2. Password handling**

If the resource contains passwords:

- Never store plaintext passwords.
- Use a suitable password-hashing algorithm such as Argon2id or bcrypt.
- Never return password hashes from the API.
- Implement rate limiting on authentication endpoints.

**3. Pagination**

For large collections, offset pagination using `skip()` can become expensive.

Consider cursor pagination:

```plaintext
GET /api/users?limit=20&after=LAST_USER_ID
```

Use a stable sort and an indexed cursor field. For rapidly changing datasets, define clearly whether the pagination should represent a consistent snapshot or a moving result set.

**4. Database indexes**

For frequently queried fields:

```typescript
userSchema.index({ email: 1 }, { unique: true });

userSchema.index({ createdAt: -1, _id: -1 });
```

The email index is already requested by `unique: true` in the schema above; don't create a duplicate index for it. The second index supports the example sort order.

**5. Avoid unbounded queries**

Always limit list results:

```typescript
.limit(Math.min(requestedLimit, 100))
```

Also validate filters and avoid accepting arbitrary MongoDB operators from request bodies.

**6. Use transactions when multiple writes must succeed together**

For example, creating an order and reducing inventory may require a MongoDB transaction when both operations must be atomic. Transactions require a replica set or sharded cluster.

## **15. Connect the API to React**

Example using React and TypeScript:

```typescript
type User = {
  _id: string;
  name: string;
  email: string;
  age?: number;
};

async function fetchUsers(): Promise<User[]> {
  const response = await fetch(
    "http://localhost:5000/api/users?page=1&limit=10",
  );

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const result = await response.json();

  return result.users;
}
```

Create a user:

```typescript
async function createUser(user: Omit<User, "_id">): Promise<User> {
  const response = await fetch("http://localhost:5000/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Create failed");
  }

  const result = await response.json();

  return result.data;
}
```

Update a user:

```typescript
async function updateUser(
  id: string,
  updates: Partial<Omit<User, "_id">>,
): Promise<User> {
  const response = await fetch(`http://localhost:5000/api/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error("Update failed");
  }

  const result = await response.json();

  return result.data;
}
```

Delete a user:

```typescript
async function deleteUser(id: string): Promise<void> {
  const response = await fetch(`http://localhost:5000/api/users/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Delete failed");
  }
}
```

For a larger React application, move these functions into an API service and use TanStack Query or RTK Query for caching, loading states, retries, and invalidation.

## **16. Testing checklist**

Before calling the CRUD API complete, verify:

**CRUD API test progress**

# **0/18**

MongoDB connection succeeds

Create a valid user

Reject invalid email

Reject missing required fields

Reject unknown properties

Reject duplicate email

Retrieve all users

Search users

Test pagination

Retrieve user by ID

Reject malformed ObjectId

Return 404 for missing user

Update only supplied fields

Reject empty update

Delete user

Return 404 after deleting a missing user

Handle MongoDB connection failure

Verify API authorization before production

Reset checklist

## **17. Senior Node.js interview questions**

1. What is the difference between MongoDB and Mongoose?
2. What is the difference between `findOne()`, `findById()`, and `find()`?
3. What is the difference between `save()` and `findByIdAndUpdate()`?
4. Why should we use `runValidators: true` during updates?
5. What is the difference between PUT and PATCH?
6. How do you handle duplicate MongoDB records?
7. Why is a unique index important for concurrent requests?
8. What is the difference between offset and cursor pagination?
9. What is MongoDB aggregation?
10. How do MongoDB indexes improve query performance?
11. How do you handle transactions in MongoDB?
12. How do you prevent NoSQL injection?
13. How do you implement authentication and role-based authorization?
14. How do you handle multiple API requests concurrently?
15. How do you structure a scalable Node.js application?

## **18. Recommended next step: extend this into a real backend project**

The natural progression is to build a **complete Node.js backend for a restaurant application**:

## **Restaurant management API**

[Menu - The Brixton San Francisco](https://images.openai.com/static-rsc-4/D7Pj0queFC-FbTYT1EOF6hPrwHh-40ortaC-dOaXeeHA997CgCCTuDFPSvTjMONtv9XaQQG9f415yZBwudDGxl055eWTGcVUKG_VKB_AyynoO7Jzat5l2ACPiT_7l8NJPMgvgHDyNDLRjhaCQR1i_mrw821Tvw6nBOikSnTBdQE?purpose=inline)

**Menu API**

CRUD, categories, search, pagination

[Software POS con Pedidos Online Integrados | Lithos POS](https://images.openai.com/static-rsc-4/5FTl6JmK2QCXNlD3-k2_kqjJsuBO6Og2CUKRlO56oA89xMDdn53LQVrl0Ac15oQ6fd2jrd8jfIhxB7KkNcOkQpM3aVfRN8139g2NviPciAtDgHI72GaAKYOKc3KEK2-GYGKL24x2ZBeieiAmEDh1BSoNKSLov2erGch-z5xHJyE?purpose=inline)

**Cart and order API**

Cart management, checkout, order history

[Essential Licenses for Restaurant Success — Over Easy Office](https://images.openai.com/static-rsc-4/eRV29ui3zUDGspHhWeGnbgr78quwNw4Q8c1hlLzmD0ZN2FE4Zh-9QCkDNEyrNWqE63Z4Dc3hSM29Biew2DYLXUY2FDAsYBzXMCJLVDwnJdwSbfu0LJAYcneH5IVGO5PRl11ahYJiihn0Vdhu6ti9Xq6DS5bCc-FQswwG8wqgxEU?purpose=inline)

**Order processing**

Order status, inventory, validation

[Food Delivery Services Within City - Fast & Reliable - Shiprocket Quick](https://images.openai.com/static-rsc-4/OCrz-CllF5mTOKG5tPRu2hvlYgYbUDtewsoHBrXGAqZjazq__NlI5PyKzMBkuIMl_mqO6pe9Au9aOX-dTgPhPtMXI_JDM1WaT2wTb9GfhHIreB5_ZKuQfcuvgVaf577-kTvhZz6tOucY0T-e2chpUE72SsEaktexyRv4ZMCUEPU?purpose=inline)

**Real-time tracking**

WebSockets, events, status updates

This progression takes you from basic CRUD to authentication, database design, transactions, error handling, caching, testing, and real-time backend architecture.\

# **15 Senior-Level Node.js + MongoDB Interview Questions and Answers**

These questions cover MongoDB fundamentals, Mongoose, database performance, API security, concurrency, and backend architecture.

For each question, we'll cover:

- What it means.
- Practical code examples.
- Real-world scenarios.
- Senior-level considerations and interview follow-ups.

## **1. What is the difference between MongoDB and Mongoose?**

**MongoDB** is a NoSQL document database. **Mongoose** is an ODM (Object Document Mapper) library that helps Node.js applications interact with MongoDB.

| MongoDB                          | Mongoose                             |
| -------------------------------- | ------------------------------------ |
| Database                         | ODM library                          |
| Stores BSON documents            | Maps application models to documents |
| Provides database operations     | Provides model methods               |
| Supports collections and indexes | Provides schemas and validation      |
| Supports aggregation             | Provides aggregation API             |
| Supports transactions            | Exposes transaction support          |

### **MongoDB native driver example**

```typescript
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI!);

await client.connect();

const db = client.db("company");

const users = db.collection("users");

await users.insertOne({
  name: "John",
  email: "john@example.com",
});
```

### **Mongoose example**

```typescript
import mongoose, { Schema } from "mongoose";

await mongoose.connect(process.env.MONGODB_URI!);

const userSchema = new Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", userSchema);

await User.create({
  name: "John",
  email: "john@example.com",
});
```

### **When should you choose each?**

- Native MongoDB driver: More direct control, less abstraction, and access to native driver features.
- Mongoose: Schema-based modeling, middleware, validation, and convenient model operations.

**Senior interview point:** Mongoose does not replace MongoDB. It runs on top of the MongoDB Node.js driver. Mongoose validation also does not replace database constraints such as unique indexes.

## **2. What is the difference between **`findOne()`**, **`findById()`**, and **`find()`**?**

All three retrieve documents, but they return different results.

| Method       | Purpose                      | Return             |
| ------------ | ---------------------------- | ------------------ |
| `findOne()`  | Find first matching document | Document or `null` |
| `findById()` | Find by `_id`                | Document or `null` |
| `find()`     | Find all matching documents  | Array              |

### **findOne()**

```typescript
const user = await User.findOne({
  email: "john@example.com",
});
```

Useful for login or checking whether a record exists.

### **findById()**

```typescript
const user = await User.findById("677123456789012345678901");
```

Internally, this is essentially a query on `_id`.

Equivalent:

```typescript
const user = await User.findOne({
  _id: "677123456789012345678901",
});
```

### **find()**

```typescript
const users = await User.find({
  age: { $gte: 18 },
});
```

Returns all matching documents.

### **Important edge cases**

```typescript
await User.findOne({ email: "missing@example.com" });
// null

await User.find({ age: 18 });
// []

await User.findById("invalid-id");
// Usually a CastError for an invalid ObjectId
```

Use `.lean()` when you only need plain objects and don't need Mongoose document features:

```typescript
const users = await User.find().select("name email").lean();
```

**Senior interview point:** `find()` can return a very large result set. Always consider projection, indexes, and pagination.

## **3. What is the difference between **`save()`** and **`findByIdAndUpdate()`**?**

Both can persist changes, but their execution paths differ.

### **Using save()**

```typescript
const user = await User.findById(userId);

if (!user) {
  throw new Error("User not found");
}

user.name = "John Smith";

await user.save();
```

The document is loaded first, modified in memory, and then saved.

### **Using findByIdAndUpdate()**

```typescript
const user = await User.findByIdAndUpdate(
  userId,
  {
    $set: {
      name: "John Smith",
    },
  },
  {
    new: true,
    runValidators: true,
  },
);
```

The update is performed directly through a database query.

| `save()`                          | `findByIdAndUpdate()`                      |
| --------------------------------- | ------------------------------------------ |
| Loads document first              | Direct update query                        |
| Document validation               | Update validators when enabled             |
| Document `save` middleware        | Query `findOneAndUpdate` middleware        |
| Can use document methods          | Does not load document first               |
| Useful for complex business logic | Useful for straightforward partial updates |

### **Important middleware difference**

```typescript
userSchema.pre("save", function () {
  console.log("Save middleware");
});

userSchema.pre("findOneAndUpdate", function () {
  console.log("Update query middleware");
});
```

Calling `findByIdAndUpdate()` does not trigger the `save` middleware.

### **Which should you use?**

Use `save()` when:

- You need document-level business logic.
- You need to inspect existing document state.
- You rely on document middleware.

Use `findByIdAndUpdate()` when:

- You need a simple targeted update.
- You want to avoid loading the entire document.

**Senior-level edge case:** Neither approach automatically prevents lost updates in every concurrent workflow. For important state transitions, use conditional updates, version checks, or transactions.

## **4. Why should we use **`runValidators: true`** during updates?**

Mongoose schema validation does not run on update operations by default.

Consider this schema:

```typescript
const userSchema = new Schema({
  age: {
    type: Number,
    min: 18,
    max: 100,
  },
});
```

### **Without runValidators**

```typescript
await User.findByIdAndUpdate(userId, {
  $set: {
    age: 10,
  },
});
```

The update can bypass the schema's minimum-age validator.

### **With runValidators**

```typescript
await User.findByIdAndUpdate(
  userId,
  {
    $set: {
      age: 10,
    },
  },
  {
    runValidators: true,
    new: true,
  },
);
```

Now Mongoose runs applicable update validators and rejects the invalid value.

### **Important limitations**

`runValidators: true`:

1. Runs only on updated paths.
2. Has different behavior for different update operators.
3. Does not behave exactly like full document validation.
4. Does not guarantee cross-field business rules remain valid under concurrent updates.
5. Does not replace request validation or database constraints.

**Real-world example:** If a user has `minimumAge = 18`, don't assume validating only the updated age field is enough for every business rule involving multiple fields.

## **5. What is the difference between PUT and PATCH?**

Both are HTTP methods used to update resources.

- **PUT:** Replaces the resource representation.
- **PATCH:** Applies partial modifications to a resource.

### **PUT example**

Existing user:

```json
{
  "_id": "123",
  "name": "John",
  "email": "john@example.com",
  "age": 28
}
```

Request:

```http
PUT /api/users/123
```

```json
{
  "name": "John Smith",
  "email": "johnsmith@example.com"
}
```

Under replacement semantics, the omitted `age` field is removed.

Implementation:

```typescript
const user = await User.findByIdAndUpdate(
  id,
  {
    $set: {
      name: body.name,
      email: body.email,
    },
    $unset: {
      age: 1,
    },
  },
  {
    new: true,
    runValidators: true,
  },
);
```

A production PUT handler should validate a complete replacement representation and explicitly handle fields that are omitted.

### **PATCH example**

Request:

```http
PATCH /api/users/123
```

```json
{
  "name": "John Smith"
}
```

Only the name changes. Email and age remain unchanged.

Implementation:

```typescript
const user = await User.findByIdAndUpdate(
  id,
  {
    $set: {
      name: body.name,
    },
  },
  {
    new: true,
    runValidators: true,
  },
);
```

### **Comparison**

| Feature        | PUT                     | PATCH               |
| -------------- | ----------------------- | ------------------- |
| Purpose        | Replace resource        | Partially modify    |
| Request body   | Complete representation | Changed fields      |
| Omitted fields | Generally removed/reset | Generally unchanged |
| Idempotency    | Defined as idempotent   | Can be idempotent   |
| Common use     | Replace profile         | Update profile name |

**Senior interview point:** PATCH is not automatically idempotent. For example, an increment operation can produce a different result on every retry. Design retryable APIs with idempotency in mind.

## **6. How do you handle duplicate MongoDB records?**

The most reliable way to prevent duplicate values is a **unique index**.

Suppose users must have unique email addresses.

### **Step 1: Create a unique index**

```typescript
userSchema.index({ email: 1 }, { unique: true });
```

### **Step 2: Normalize email**

```typescript
email: {
  type: String,
  required: true,
  lowercase: true,
  trim: true,
}
```

### **Step 3: Handle duplicate-key errors**

```typescript
try {
  const user = await User.create({
    name: "John",
    email: "john@example.com",
  });

  return user;
} catch (error: any) {
  if (error.code === 11000) {
    throw new Error("Email already exists");
  }

  throw error;
}
```

A better production implementation uses a custom error type to map the database conflict to HTTP `409 Conflict`.

### **Why not just use findOne()?**

A common implementation is:

```typescript
const existing = await User.findOne({ email });

if (existing) {
  throw new Error("Email already exists");
}

await User.create({ name, email });
```

This has a race condition.

**Concurrent request example**

**Request A**

1\. Checks email

Not found

2\. Inserts user

**Request B**

1\. Checks email

Not found

2\. Attempts insert

**Unique index decides the winner**

One insert succeeds

One receives E11000

### **Senior-level considerations**

- A unique index is the final enforcement mechanism.
- Check for and resolve existing duplicates before creating the index.
- Normalize values consistently before indexing.
- Consider compound unique indexes, such as `{ tenantId: 1, email: 1 }`.
- Handle duplicate errors gracefully.
- Don't expose raw MongoDB error details to clients.

## **7. Why is a unique index important for concurrent requests?**

A unique index ensures that MongoDB enforces uniqueness atomically when multiple requests try to insert the same value.

### **Without a unique index**

Two requests can both check that an email is available and then both insert it.

### **With a unique index**

MongoDB guarantees that only one document can hold the indexed unique value.

Example:

```typescript
userSchema.index({ email: 1 }, { unique: true });
```

MongoDB enforces this constraint at the database level.

### **Compound unique index**

Suppose an application has multiple organizations, and each organization can have one account per email address.

```typescript
userSchema.index(
  {
    organizationId: 1,
    email: 1,
  },
  {
    unique: true,
  },
);
```

This permits:

```plaintext
Organization A → john@example.com
Organization B → john@example.com
```

But prevents:

```plaintext
Organization A → john@example.com
Organization A → john@example.com
```

### **Senior interview follow-up: Is a unique index enough for idempotency?**

No.

A unique index prevents duplicate indexed values, but it doesn't necessarily prevent a payment or order from being processed twice.

For idempotent operations, use a client-supplied idempotency key, store its result under a unique constraint, and ensure the business operation and idempotency record are coordinated.

For example:

```typescript
idempotencySchema.index(
  {
    userId: 1,
    idempotencyKey: 1,
  },
  {
    unique: true,
  },
);
```

## **8. What is the difference between offset and cursor pagination?**

Both approaches divide large datasets into smaller pages.

### **A. Offset pagination**

Uses `skip()` and `limit()`.

```typescript
const page = 3;
const limit = 10;

const users = await User.find()
  .sort({ createdAt: -1, _id: -1 })
  .skip((page - 1) * limit)
  .limit(limit);
```

API:

```http
GET /api/users?page=3&limit=10
```

Advantages:

- Easy to implement.
- Supports jumping directly to a page.
- Useful for small or moderately sized datasets.

Disadvantages:

- Large skip values can become expensive.
- New records can shift records between pages.
- Deep pagination can be slow.

### **B. Cursor pagination**

Uses a value from the last record of the previous page.

Example:

```typescript
const users = await User.find({
  _id: { $lt: lastUserId },
})
  .sort({ _id: -1 })
  .limit(10);
```

API:

```http
GET /api/users?limit=10&after=LAST_USER_ID
```

Advantages:

- Efficient for large datasets with an appropriate index.
- Avoids scanning and skipping large offsets.
- More stable when new records are inserted before the current page.

Disadvantages:

- Directly jumping to page 50 is not straightforward.
- Requires cursor management.
- Updates and deletions can still change the result set.

### **Comparison**

| Offset                      | Cursor                              |
| --------------------------- | ----------------------------------- |
| Uses `skip()`               | Uses indexed cursor condition       |
| Page numbers                | Continuation token                  |
| Deep pages can be expensive | Efficient for sequential navigation |
| New inserts may shift pages | Less affected by new inserts        |
| Simple UI integration       | Better for feeds and large datasets |

### **Production cursor example**

For descending creation time, use a compound cursor containing `createdAt` and `_id`.

```typescript
const filter = cursor
  ? {
      $or: [
        {
          createdAt: {
            $lt: cursor.createdAt,
          },
        },
        {
          createdAt: cursor.createdAt,
          _id: {
            $lt: cursor.id,
          },
        },
      ],
    }
  : {};

const users = await User.find(filter)
  .sort({
    createdAt: -1,
    _id: -1,
  })
  .limit(20);
```

Index:

```typescript
userSchema.index({
  createdAt: -1,
  _id: -1,
});
```

The next cursor is derived from the last returned record.

**Senior interview point:** A production cursor should be opaque, validated, and preferably signed if clients must not modify its contents. For stable snapshots across multiple pages, additional consistency mechanisms may be necessary.

## **9. What is MongoDB aggregation?**

Aggregation is a framework for processing documents through multiple stages called a **pipeline**.

It is similar to SQL operations such as:

- WHERE
- GROUP BY
- ORDER BY
- JOIN
- SELECT

### **Example: Calculate total orders per customer**

Suppose the `orders` collection contains:

```json
[
  {
    "customerId": "C1",
    "amount": 1000,
    "status": "completed"
  },
  {
    "customerId": "C1",
    "amount": 2000,
    "status": "completed"
  },
  {
    "customerId": "C2",
    "amount": 1500,
    "status": "pending"
  }
]
```

Aggregation:

```typescript
const result = await Order.aggregate([
  {
    $match: {
      status: "completed",
    },
  },
  {
    $group: {
      _id: "$customerId",
      totalAmount: {
        $sum: "$amount",
      },
      orderCount: {
        $sum: 1,
      },
    },
  },
  {
    $sort: {
      totalAmount: -1,
    },
  },
]);
```

Output:

```json
[
  {
    "_id": "C1",
    "totalAmount": 3000,
    "orderCount": 2
  }
]
```

### **Important aggregation stages**

| Stage      | Purpose                                  |
| ---------- | ---------------------------------------- |
| `$match`   | Filter documents                         |
| `$group`   | Group and calculate                      |
| `$sort`    | Sort results                             |
| `$project` | Select or reshape fields                 |
| `$lookup`  | Join another collection                  |
| `$unwind`  | Expand array elements                    |
| `$limit`   | Limit output                             |
| `$skip`    | Skip output documents                    |
| `$count`   | Count documents                          |
| `$facet`   | Run multiple pipelines on the same input |

### **Example: Join customers with orders**

```typescript
const result = await Order.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "customerId",
      foreignField: "_id",
      as: "customer",
    },
  },
  {
    $unwind: "$customer",
  },
  {
    $project: {
      amount: 1,
      status: 1,
      customerName: "$customer.name",
    },
  },
]);
```

### **Aggregation vs populate()**

| Aggregation `$lookup`              | Mongoose `populate()`                |
| ---------------------------------- | ------------------------------------ |
| Database pipeline                  | Mongoose relationship resolution     |
| Supports complex transformations   | Convenient reference loading         |
| Supports grouping and calculations | Primarily loads referenced documents |
| Returns aggregation results        | Can return Mongoose documents        |

**Senior interview point:** Use aggregation for reporting, analytics, joins, and complex transformations. Filter early with `$match` and understand the cost of stages that sort or expand large datasets.

## **10. How do MongoDB indexes improve query performance?**

An index is a data structure that allows MongoDB to find documents without scanning the entire collection.

Think of a book's index: instead of reading every page to find a topic, you look up the topic in the index.

### **Without an index**

```typescript
const users = await User.find({
  email: "john@example.com",
});
```

MongoDB may perform a collection scan (`COLLSCAN`).

### **With an index**

```typescript
userSchema.index({
  email: 1,
});
```

MongoDB can use an index scan (`IXSCAN`) to locate matching documents.

### **Types of MongoDB indexes**

**1. Single-field index**

```typescript
userSchema.index({
  email: 1,
});
```

**2. Compound index**

```typescript
userSchema.index({
  status: 1,
  createdAt: -1,
});
```

Useful for queries filtering by status and sorting by creation date.

**3. Unique index**

```typescript
userSchema.index({ email: 1 }, { unique: true });
```

Prevents duplicate indexed values.

**4. Text index**

```typescript
userSchema.index({
  name: "text",
  description: "text",
});
```

Supports MongoDB text search.

**5. TTL index**

```typescript
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
```

Allows MongoDB to automatically remove expired documents. TTL deletion is asynchronous, not an exact-time scheduler.

**6. Multikey index**

Used for fields containing arrays.

```typescript
productSchema.index({
  tags: 1,
});
```

### **How to analyze query performance**

Use `explain()`:

```typescript
const result = await User.find({
  email: "john@example.com",
}).explain("executionStats");

console.log(result);
```

Important fields:

| Field                 | Meaning             |
| --------------------- | ------------------- |
| `COLLSCAN`            | Collection scan     |
| `IXSCAN`              | Index scan          |
| `nReturned`           | Documents returned  |
| `totalDocsExamined`   | Documents examined  |
| `totalKeysExamined`   | Index keys examined |
| `executionTimeMillis` | Execution time      |

### **Important compound index rule**

Consider:

```typescript
userSchema.index({
  status: 1,
  createdAt: -1,
  email: 1,
});
```

The field order matters. Compound indexes support queries using the leading fields and certain prefixes, not arbitrary combinations equally efficiently.

### **Can too many indexes be harmful?**

Yes.

- More storage consumption.
- More memory usage.
- Slower inserts.
- Slower updates when indexed fields change.
- More maintenance overhead.

**Senior interview point:** Don't create indexes blindly. Use real query patterns, execution plans, and production metrics to determine which indexes are useful.

## **11. How do you handle transactions in MongoDB?**

A transaction allows multiple database operations to succeed or fail together.

Consider a bank transfer:

- Account A sends ₹1,000.
- Account B receives ₹1,000.

Both operations must succeed together. Otherwise, the account balances become inconsistent.

### **Without transaction**

```typescript
await Account.updateOne({ _id: senderId }, { $inc: { balance: -1000 } });

await Account.updateOne({ _id: receiverId }, { $inc: { balance: 1000 } });
```

If the first update succeeds and the second fails, the operation is incomplete.

### **With Mongoose transaction**

```typescript
import mongoose from "mongoose";

async function transferMoney(
  senderId: string,
  receiverId: string,
  amount: number,
) {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Invalid transfer amount");
  }

  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      const sender = await Account.updateOne(
        {
          _id: senderId,
          balance: { $gte: amount },
        },
        {
          $inc: {
            balance: -amount,
          },
        },
        { session },
      );

      if (sender.modifiedCount !== 1) {
        throw new Error("Insufficient funds or sender not found");
      }

      const receiver = await Account.updateOne(
        { _id: receiverId },
        {
          $inc: {
            balance: amount,
          },
        },
        { session },
      );

      if (receiver.matchedCount !== 1) {
        throw new Error("Receiver not found");
      }
    });

    return { success: true };
  } finally {
    await session.endSession();
  }
}
```

### **How does it work?**

1. Start a session and transaction.
2. Debit the sender's account.
3. Credit the receiver's account.
4. Commit if all operations succeed.
5. Abort if an operation fails.

### **Important considerations**

- Transactions require a replica set or sharded cluster; a standalone MongoDB server does not support multi-document transactions.
- Every operation must use the same session.
- Avoid external API calls inside transaction callbacks.
- Keep transactions short.
- Don't run parallel operations such as `Promise.all()` within one transaction session.
- `withTransaction()` can retry certain transient failures, so its callback must be safe to execute more than once.

### **Senior-level follow-up: What if payment processing involves an external payment gateway?**

A MongoDB transaction cannot atomically commit a database change and an external payment gateway operation.

Use a combination of:

- Idempotency keys.
- Durable payment state.
- Transactional outbox.
- Retryable background processing.
- Reconciliation.

This is where the Saga pattern and transactional outbox become useful.

## **12. How do you prevent NoSQL injection?**

NoSQL injection happens when untrusted user input is interpreted as a MongoDB query operator or expression.

### **Vulnerable example**

```typescript
const user = await User.findOne({
  email: req.body.email,
  password: req.body.password,
});
```

Suppose an attacker sends:

```json
{
  "email": {
    "$ne": null
  },
  "password": {
    "$ne": null
  }
}
```

If these values reach a query without proper validation, they can alter its meaning.

