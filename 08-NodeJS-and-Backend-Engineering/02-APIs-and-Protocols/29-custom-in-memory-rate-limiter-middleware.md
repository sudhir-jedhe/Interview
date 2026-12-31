# 11

**1. Custom In-Memory Rate Limiter Middleware**

* **Prompt:** Implement an Express middleware that restricts each client IP to a maximum number of requests within a sliding/fixed time window.
* **Example:**

```javascript
const rateLimitMap = new Map();

function rateLimiter({ windowMs = 60000, max = 5 } = {}) {
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress;
    const now = Date.now();

    if (!rateLimitMap.has(ip)) {
      rateLimitMap.set(ip, []);
    }

    const timestamps = rateLimitMap.get(ip).filter((ts) => now - ts < windowMs);
    timestamps.push(now);
    rateLimitMap.set(ip, timestamps);

    if (timestamps.length > max) {
      return res.status(429).json({ error: 'Too many requests. Try again later.' });
    }

    next();
  };
}

```

---

**2. Async Error Handling Wrapper**

* **Prompt:** Implement an `asyncHandler` wrapper that catches rejected promises from async controller routes and forwards them to the Express global error handler.
* **Example:**

```javascript
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Global Error Handler Middleware
const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    status: 'error',
    message: err.message || 'Internal Server Error'
  });
};

// Usage:
// app.get('/users/:id', asyncHandler(async (req, res) => {
//   const user = await findUser(req.params.id);
//   res.json(user);
// }));

```

---

**3. JWT Authentication & Role Authorization Middleware**

* **Prompt:** Implement middleware to verify a Bearer JWT access token and authorize specific user roles.
* **Example:**

```javascript
const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: Missing token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = payload;
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Forbidden: Invalid token' });
  }
}

function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
    }
    next();
  };
}

```

---

**4. Request Body Validation Middleware (Zod/Joi style)**

* **Prompt:** Build a validation middleware that parses and validates `req.body`, `req.query`, or `req.params` against a schema before reaching the controller.
* **Example:**

```javascript
const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json({
      error: 'Validation failed',
      details: error.errors?.map(e => e.message) || error.message
    });
  }
};

// Usage with a simple parser or library:
// app.post('/register', validate(registerSchema), registerController);

```

---

**5. Streaming File Processing API**

* **Prompt:** Implement a route that streams a large CSV/file line-by-line without buffering the entire dataset into server memory.
* **Example:**

```javascript
const fs = require('fs');
const readline = require('readline');

function streamCsvRoute(req, res) {
  const fileStream = fs.createReadStream('./data/large-dataset.csv');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  res.setHeader('Content-Type', 'application/json');
  res.write('[\n');

  let isFirst = true;
  rl.on('line', (line) => {
    const rowData = JSON.stringify({ line: line.split(',') });
    res.write(`${isFirst ? '' : ',\n'}${rowData}`);
    isFirst = false;
  });

  rl.on('close', () => {
    res.write('\n]');
    res.end();
  });

  fileStream.on('error', (err) => {
    res.status(500).json({ error: err.message });
  });
}

```

---

**6. Graceful Server Shutdown**

* **Prompt:** Write a Node.js process lifecycle handler to close database connections and finish inflight HTTP requests on `SIGTERM` / `SIGINT`.
* **Example:**

```javascript
function setupGracefulShutdown(server, dbConnection) {
  const shutdown = async (signal) => {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    
    server.close(async () => {
      console.log('HTTP server closed.');
      try {
        if (dbConnection) await dbConnection.close();
        console.log('Database connections closed.');
        process.exit(0);
      } catch (err) {
        console.error('Error during database teardown:', err);
        process.exit(1);
      }
    });

    setTimeout(() => {
      console.error('Forceful shutdown after timeout.');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

```

---

**7. Cursor-Based Pagination Helper**

* **Prompt:** Build an offset/cursor pagination utility for API queries that fetches the next slice of items efficiently.
* **Example:**

```javascript
function paginate({ limit = 10, cursor = null } = {}) {
  const take = Math.min(parseInt(limit, 10) || 10, 100);
  const where = cursor ? { id: { $gt: cursor } } : {};

  return {
    take: take + 1, // Fetch one extra to determine hasNextPage
    where,
    formatResult(items) {
      const hasNextPage = items.length > take;
      const data = hasNextPage ? items.slice(0, -1) : items;
      const nextCursor = hasNextPage ? data[data.length - 1].id : null;

      return {
        data,
        pageInfo: {
          hasNextPage,
          nextCursor
        }
      };
    }
  };
}

```
