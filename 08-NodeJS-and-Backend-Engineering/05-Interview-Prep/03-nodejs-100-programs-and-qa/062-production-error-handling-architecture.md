# Production Error Handling Architecture (Operational vs Programmer Errors)

### 62. Production Error Handling Architecture (Operational vs Programmer Errors)

**Deep Dive:**
Robust Node services classify every error into two categories:

1. **Operational Errors:** Expected runtime failures caused by external inputs or dependencies (invalid payload `400`, missing record `404`, upstream timeout `504`, `ECONNRESET`). Catch, log with context, and map to a structured HTTP response without crashing the process.
2. **Programmer Errors:** Bugs in application logic (`TypeError: Cannot read properties of undefined`, assertion failures). The process state may now be inconsistent; log the full stack trace, drain active requests, and exit so the supervisor restarts a clean process.

```javascript
// operational-error-model.mjs
export class AppError extends Error {
  constructor(message, { statusCode = 500, code = "INTERNAL_ERROR", isOperational = true, cause } = {}) {
    super(message, { cause });
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export function isTrustedError(err) {
  return err instanceof AppError && err.isOperational === true;
}

```

---

