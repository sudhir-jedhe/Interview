# Basic Pattern: Wrapping and Rethrowing

Rethrowing errors in JavaScript historically meant either losing the original stack trace or manually concatenating error messages. Using the standardized `cause` property (`new Error(message, { cause })`, supported across all modern browsers and Node.js 16.9+) allows you to add high-level application context at each architectural boundary while preserving the underlying root cause for logging and debugging.

### 1. Basic Pattern: Wrapping and Rethrowing

When catching a low-level error (e.g., from `fetch`, a database driver, or `JSON.parse`), wrap it in a domain-specific error and pass the original error via `{ cause }`.

```javascript
async function fetchUserProfile(userId) {
  try {
    const response = await fetch(`/api/users/${userId}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    // Add domain context without losing the original network/parse error
    throw new Error(`Failed to load profile for user ${userId}`, { cause: err });
  }
}

```

### 2. Building Custom Application Error Classes

For application-wide error handling, define a base `AppError` class that standardizes `cause` assignment, HTTP status codes, and operational flags.

```javascript
export class AppError extends Error {
  constructor(message, { cause, code = 'INTERNAL_ERROR', statusCode = 500, isOperational = true } = {}) {
    super(message, { cause });
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    
    // Maintains proper stack trace in V8 (Node/Chrome)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export class DatabaseError extends AppError {
  constructor(message, options = {}) {
    super(message, { code: 'DB_ERROR', statusCode: 503, ...options });
  }
}

```

**Usage across application layers:**

```javascript
// Data Access Layer
async function getOrderFromDb(orderId) {
  try {
    return await db.query('SELECT * FROM orders WHERE id = $1', [orderId]);
  } catch (dbErr) {
    throw new DatabaseError(`Query failed for order ${orderId}`, { cause: dbErr });
  }
}

// Service Layer
async function processOrder(orderId) {
  try {
    const order = await getOrderFromDb(orderId);
    // ... business logic
  } catch (err) {
    throw new AppError(`Order processing aborted`, { 
      cause: err, 
      code: 'ORDER_PROCESS_FAILED',
      statusCode: 422 
    });
  }
}

```

### 3. Traversing the Error Chain for Centralized Logging

Standard `console.error(err)` in modern runtimes automatically prints `[cause]: ...` recursively. However, for structured JSON loggers (like Pino, Winston, or Datadog) or global error boundaries, you need a serializer that walks the `cause` chain safely without hitting circular references.

```javascript
export function serializeErrorChain(error) {
  const chain = [];
  const seen = new Set();
  let current = error;

  while (current && !seen.has(current)) {
    seen.add(current);
    
    if (current instanceof Error) {
      chain.push({
        name: current.name,
        message: current.message,
        code: current.code,
        stack: current.stack,
      });
      current = current.cause;
    } else {
      // Handle cases where a non-Error primitive or object was thrown
      chain.push({ thrownValue: String(current) });
      break;
    }
  }

  return chain;
}

```

### 4. Global Error Handler Integration

At the top boundary of your application (e.g., Express/Fastify middleware or `window.onunhandledrejection`), inspect the top-level error for user-facing responses while logging the full serialized chain internally.

```javascript
// Example: Express Global Error Middleware
function globalErrorHandler(err, req, res, next) {
  const errorChain = serializeErrorChain(err);

  // 1. Log the entire causal chain internally for engineers
  logger.error({
    requestId: req.id,
    errorChain,
  }, err.message);

  // 2. Send safe, high-level context to the client
  const statusCode = err.statusCode || 500;
  const responseMessage = err.isOperational 
    ? err.message 
    : 'An unexpected internal error occurred.';

  res.status(statusCode).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: responseMessage,
    }
  });
}

```

### Key Best Practices

* **Don't swallow non-Error throws:** JavaScript allows `throw "string"` or `throw { code: 123 }`. Passing those directly as `{ cause: err }` works—`err.cause` simply holds that value.
* **Avoid redundant message concatenation:** Don't write `new Error(`Failed to save: ${err.message}`, { cause: err })`. Keep the new message focused on *what* failed at the current layer, and let `cause` hold the *why*.
* **TypeScript support:** Ensure `"target": "es2022"` (or `"lib": ["es2022"]`) is set in `tsconfig.json` so TypeScript recognizes the `cause` property on `Error` and `ErrorOptions`.
