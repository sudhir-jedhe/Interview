***Production-Ready RESTful API: Node.js, Express, Postgres (pg), & JWT Authentication.md***

### Production-Ready RESTful API: Node.js, Express, Postgres (pg), & JWT Authentication

This complete, modular implementation covers all core requirements: scalable Express routing, custom error handling middleware, CRUD operations via a PostgreSQL database (`pg` driver), and secure JWT authentication.

---

### Phase 1: Database Setup & Schema (`db/database.js` & `schema.sql`)

#### 1. SQL Schema (`schema.sql`)

Run this in your PostgreSQL instance to initialize tables:

```sql
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

```

#### 2. Postgres Connection Pool (`db/database.js`)

```javascript
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "rest_api_db",
  port: process.env.DB_PORT || 5432,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};
```

---

### Phase 2: Middleware Architecture (`middleware/`)

#### 1. Auth Middleware (`middleware/auth.js`)

```javascript
const jwt = require("jsonwebtoken");

const verifyJWT = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ error: "Access token missing or malformed" });
  }

  jwt.verify(
    token,
    process.env.JWT_SECRET || "super-secret-key",
    (err, decoded) => {
      if (err) {
        return res.status(403).json({ error: "Invalid or expired token" });
      }
      req.user = decoded; // Attach { userId, email } to request context
      next();
    },
  );
};

module.exports = { verifyJWT };
```

#### 2. Global Error Handling Middleware (`middleware/errorHandler.js`)

```javascript
const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${err.message}`, err.stack);

  // Handle specific database unique constraint violations (Postgres Error Code: 23505)
  if (err.code === "23505") {
    return res
      .status(409)
      .json({ error: "Conflict: Resource already exists." });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || "Internal Server Error",
  });
};

module.exports = { errorHandler };
```

---

### Phase 3: Controllers / Business Logic (`controllers/`)

#### 1. Auth Controller (`controllers/authController.js`)

```javascript
const db = require("../db/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key";

exports.register = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, created_at`;
    const { rows } = await db.query(query, [email, hashedPassword]);

    res
      .status(201)
      .json({ message: "User registered successfully", user: rows[0] });
  } catch (error) {
    next(error); // Forward to global error handler
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { rows } = await db.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (
      rows.length === 0 ||
      !(await bcrypt.compare(password, rows[0].password))
    ) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = rows[0];
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ message: "Login successful", accessToken: token });
  } catch (error) {
    next(error);
  }
};
```

#### 2. Post CRUD Controller (`controllers/postController.js`)

```javascript
const db = require("../db/database");

exports.createPost = async (req, res, next) => {
  try {
    const { title, body } = req.body;
    const userId = req.user.userId; // Extracted from verified JWT

    const query = `INSERT INTO posts (title, body, user_id) VALUES ($1, $2, $3) RETURNING *`;
    const { rows } = await db.query(query, [title, body, userId]);

    res.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
};

exports.getPosts = async (req, res, next) => {
  try {
    const query = `SELECT posts.*, users.email as author_email FROM posts JOIN users ON posts.user_id = users.id`;
    const { rows } = await db.query(query);
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, body } = req.body;
    const userId = req.user.userId;

    // Ensure the post belongs to the authenticated user
    const checkQuery = `SELECT * FROM posts WHERE id = $1 AND user_id = $2`;
    const checkResult = await db.query(checkQuery, [id, userId]);
    if (checkResult.rows.length === 0) {
      return res
        .status(403)
        .json({ error: "Unauthorized to update this post" });
    }

    const updateQuery = `UPDATE posts SET title = $1, body = $2 WHERE id = $3 RETURNING *`;
    const { rows } = await db.query(updateQuery, [title, body, id]);

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const checkQuery = `SELECT * FROM posts WHERE id = $1 AND user_id = $2`;
    const checkResult = await db.query(checkQuery, [id, userId]);
    if (checkResult.rows.length === 0) {
      return res
        .status(403)
        .json({ error: "Unauthorized to delete this post" });
    }

    await db.query(`DELETE FROM posts WHERE id = $1`, [id]);
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    next(error);
  }
};
```

---

### Phase 4: Routers & Main Server Setup (`routes/` & `server.js`)

#### 1. API Routing Configuration (`routes/apiRoutes.js`)

```javascript
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const postController = require("../controllers/postController");
const { verifyJWT } = require("../middleware/auth");

// Auth Endpoints
router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);

// Post CRUD Endpoints (Protected via verifyJWT middleware)
router.get("/posts", postController.getPosts);
router.post("/posts", verifyJWT, postController.createPost);
router.put("/posts/:id", verifyJWT, postController.updatePost);
router.delete("/posts/:id", verifyJWT, postController.deletePost);

module.exports = router;
```

#### 2. Express Server Root (`server.js`)

```javascript
const express = require("express");
const cors = require("cors");
const apiRoutes = require("./routes/apiRoutes");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();

// Core Middleware
app.use(express.json());
app.use(cors());

// Mount API Routes
app.use("/api", apiRoutes);

// Catch-All 404 Route Not Found Middleware
app.use((req, res, next) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Global Error Handler Middleware (Must be defined last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

Here is a curated set of interview questions based on your **Node.js, Express, PostgreSQL (`pg`), & JWT Authentication** REST API (`schema.sql`, `db/database.js`, `middleware/`, `controllers/`, `routes/apiRoutes.js`, `server.js`), progressing from **fundamentals** to **architecture, race conditions, and security**.

---

## 1. Basic / Fundamentals

### Q1. Why do all queries in `authController.js` and `postController.js` use parameterized placeholders (`$1`, `$2`, `$3`) instead of template strings like ``SELECT * FROM users WHERE email = '${email}'``?

* **Answer:** Parameterized queries separate SQL **code** from user-supplied **data**. PostgreSQL compiles the query plan with placeholders first, then binds the values safely—preventing **SQL Injection (SQLi)** even if a user submits `' OR '1'='1`.

### Q2. Why must `app.use(errorHandler)` be registered *after* all routes and the 404 middleware in `server.js`?

* **Answer:** Express runs middleware strictly in the order it is registered. An error-handling middleware has a special 4-argument signature `(err, req, res, next)`—Express only routes errors passed via `next(err)` to it if it sits downstream of the route that threw/forwarded the error.

### Q3. Why is `pg`'s `Pool` used in `db/database.js` instead of creating a new `Client` on every request?

* **Answer:** Opening and closing a new TCP/TLS connection to PostgreSQL per HTTP request adds heavy latency and can quickly exhaust the database's `max_connections` limit. `Pool` maintains reusable open connections, checks them out for each query, and returns them automatically.

---

## 2. Intermediate / Code-Specific Bug & Design Hunting

### Q4. Look at `updatePost` and `deletePost` in `postController.js`

```javascript
const checkQuery = `SELECT * FROM posts WHERE id = $1 AND user_id = $2`;
const checkResult = await db.query(checkQuery, [id, userId]);
if (checkResult.rows.length === 0) {
  return res.status(403).json({ error: "Unauthorized to update this post" });
}
const updateQuery = `UPDATE posts SET title = $1, body = $2 WHERE id = $3 RETURNING *`;

```

What **two issues** exist here?

* **Race condition (TOCTOU) + extra round-trip:** Between the `SELECT` and the `UPDATE`/`DELETE`, another request could modify or delete the row. You can do it atomically in **one query**:

```sql
UPDATE posts SET title = $1, body = $2
WHERE id = $3 AND user_id = $4
RETURNING *;

```

* **Wrong status code for non-existent resources:** Returning `403 Forbidden` when a post ID doesn't exist at all conflates *"doesn't exist"* (`404`) with *"exists, not yours"* (`403`).

### Q5. In `errorHandler.js`, you return `res.status(statusCode).json({ error: err.message || "Internal Server Error" })`. What happens on an unexpected `500` database error?

* **Answer:** Raw PostgreSQL or Node error messages (such as column names, constraint details, or internal query syntax) get sent straight to the client (**Information Disclosure**). For `5xx` errors in production, log the full error server-side and return a generic `"Internal Server Error"` message to the client.

### Q6. In `getPosts`, you run `SELECT posts.*, users.email ...` with no `LIMIT`/`OFFSET`. What happens when the `posts` table grows to 500,000 rows?

* **Answer:** The query loads all 500,000 rows into Node.js memory, serializes a massive JSON payload, and likely triggers high latency or an out-of-memory (OOM) crash. Production list endpoints need **pagination** (preferably cursor-based for large tables, or `LIMIT`/`OFFSET`).

---

## 3. Advanced / Real-World Scenarios

### Q7. Scenario: In `authController.js`, `jwt.sign` uses a 1-hour expiry (`expiresIn: "1h"`). A user logs out or their account is compromised. How do you revoke their JWT immediately?

* **Answer:** Standard JWTs are stateless, so `jwt.verify()` will keep accepting the token until it expires. To support immediate revocation:
* Use **short-lived access tokens** (e.g., 10–15 minutes) paired with **refresh tokens stored in PostgreSQL or Redis** that can be revoked on logout.
* Optionally maintain a **Redis token denylist (blacklist)** keyed by the JWT's `jti` claim until its natural expiration.

### Q8. Scenario: Your server receives `POST /api/auth/register` with `email: "not-an-email"` or `password: "1"`, or `PUT /api/posts/abc` (non-numeric ID). What happens?

* **Answer:**
* `register` currently only checks `if (!email || !password)`—it accepts invalid emails and weak passwords. Use a schema validator like **Zod** or **Joi** in middleware.
* `PUT /api/posts/abc` passes `"abc"` to PostgreSQL for an `INT` column, throwing Postgres error code **`22P02`** (`invalid_text_representation`). Since `errorHandler.js` only handles `23505`, it falls through to a `500` instead of a clean `400 Bad Request`.

### Q9. How would you handle **graceful shutdown** for `server.js` and `db/database.js` when Docker/Kubernetes sends `SIGTERM`?

* **Answer:** Stop accepting new HTTP requests via `server.close(...)`, let in-flight requests finish, then close the Postgres pool (`await pool.end()`) before exiting cleanly (`process.exit(0)`). Currently, `db/database.js` doesn't even export `pool` or `end()`.

---

## 4. Security-Related Questions

### Q10. Look at `JWT_SECRET` in both `middleware/auth.js` and `controllers/authController.js`

```javascript
const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key";

```

Why is the fallback `"super-secret-key"` dangerous?

* **Answer:** If a production deployment forgets to set `process.env.JWT_SECRET`, the server **silently starts up using a hardcoded, publicly known secret**. Any attacker could forge valid JWTs for any `userId`.
* **Fix:** Fail fast on startup (`if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is required")`).

### Q11. What security vulnerability does `app.use(cors());` in `server.js` introduce?

* **Answer:** Calling `cors()` with no options sets `Access-Control-Allow-Origin: *`, allowing *any* website to make cross-origin API requests. Always configure an explicit allowlist of trusted origins (`origin: ['[https://app.example.com](https://app.example.com)']`)—especially before ever enabling `credentials: true` for `HttpOnly` cookies.

### Q12. Notice there is no **rate limiting**, **security headers**, or **body size limit** in `server.js`. What attacks is this API exposed to?

* **Brute-force / credential stuffing** on `/api/auth/login` (add `express-rate-limit` backed by Redis in multi-instance setups).
* **Clickjacking / MIME-sniffing / header leakage** (add `helmet()`).
* **Large payload DoS** (configure `express.json({ limit: '10kb' })`).

### Q13. In `authController.js`, why is returning the same error message (`"Invalid email or password"`) for both missing users and wrong passwords important?

* **Answer:** It helps prevent **user enumeration**—an attacker can't tell whether an email address is registered in your database just by probing `/api/auth/login`.

---

Here are the **complete answers** to **Question 1** (plus the remaining three questions of your 4-question backend mock interview) based on your **Node.js, Express, PostgreSQL (`pg`), and JWT** API.

---

### **Question 1: Concurrency, SQL Design & HTTP Semantics (`updatePost`)**

1. **Race condition / inefficiency & atomic fix:**
Doing a `SELECT` followed by an `UPDATE` creates an extra database round-trip and a **TOCTOU (Time-of-Check to Time-of-Use)** race condition—between the `SELECT` and the `UPDATE`, another request could delete or reassign the row. Rewrite it as a single atomic query:

```sql
UPDATE posts
SET title = $1, body = $2
WHERE id = $3 AND user_id = $4
RETURNING *;

```

1. **Distinguishing `404 Not Found` vs. `403 Forbidden`:**
If `rows.length === 0`, the update didn't match either because the post doesn't exist **or** because it belongs to someone else. Do a lightweight follow-up check:

```javascript
const exists = await db.query('SELECT 1 FROM posts WHERE id = $1', [id]);
if (exists.rows.length === 0) {
  return res.status(404).json({ error: 'Post not found' });
}
return res.status(403).json({ error: 'Unauthorized to update this post' });

```

*(Security note: Some APIs intentionally return `404` for both cases so attackers can't probe which post IDs exist.)*

---

### **Question 2: JWT Security & Revocation**

* **Question:** Why is `const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key"` dangerous in `auth.js` and `authController.js`, and how do you revoke a JWT immediately on logout?
* **Answer:**
* **Hardcoded fallback risk:** If `JWT_SECRET` is accidentally unset in production, the server silently boots with a known secret, allowing anyone to forge valid JWTs for any `userId`. **Fail fast on startup:**

```javascript
if (!process.env.JWT_SECRET) {
  throw new Error('FATAL: JWT_SECRET environment variable is missing.');
}

```

* **Immediate revocation:** Stateless JWTs remain valid until `expiresIn` elapses. Use **short-lived access tokens** (10–15 minutes) paired with **revocable refresh tokens** stored in PostgreSQL or Redis. On logout, delete/revoke the refresh token; if you need instant access-token invalidation too, maintain a **Redis denylist** keyed by the JWT's `jti` claim until its expiry.

---

### **Question 3: Input Validation & Postgres Error Handling**

* **Question:** What happens when a client calls `PUT /api/posts/abc` or sends an invalid email/weak password to `POST /api/auth/register`?
* **Answer:**
* `PUT /api/posts/abc` passes `"abc"` into an `INT` column (`id`), causing PostgreSQL to throw error code **`22P02`** (`invalid_text_representation`). Since `errorHandler.js` only catches `23505`, it falls through to a `500 Internal Server Error` instead of `400 Bad Request`—and exposes `err.message`.
* `POST /api/auth/register` only checks `if (!email || !password)`, accepting malformed emails and trivial passwords. Add **schema validation middleware** (e.g., **Zod**) for both body payloads and `:id` route params, handle `22P02` explicitly in `errorHandler.js` as `400`, and return a generic `"Internal Server Error"` for unexpected `5xx` responses in production.

---

### **Question 4: Scalability, Hardening & Graceful Shutdown**

* **Question:** What three production gaps exist in `server.js` and `postController.js` under real traffic?
* **Answer:**

1. **Unbounded queries (`getPosts`):** `SELECT posts.*, users.email FROM posts JOIN users ...` has no `LIMIT`/`OFFSET` or cursor pagination—as the table grows, it risks high latency and Node.js OOM crashes.
2. **Missing HTTP hardening:** `app.use(cors())` defaults to `*`, `express.json()` has no body size limit (e.g., `{ limit: '10kb' }`), there is no `helmet()`, and `/api/auth/login` has no rate limiting (`express-rate-limit` backed by Redis in multi-instance setups).
3. **No graceful shutdown:** `db/database.js` doesn't export `pool.end()`, and `server.js` doesn't handle `SIGTERM`/`SIGINT` to stop accepting new requests (`server.close()`), wait for in-flight queries to finish, and close the Postgres pool cleanly before exiting.

---
