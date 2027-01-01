# Scenario: Centralized Error Handling with Cause Chains & Safe Client Envelopes

### 95. Scenario: Centralized Error Handling with Cause Chains & Safe Client Envelopes

**Architecture Breakdown:**
A centralized error handler converts heterogeneous failures (Zod validation errors, PostgreSQL unique-constraint violations `23505`, `AppError` domain errors, and unexpected runtime bugs) into a uniform JSON contract while attaching `requestId` for log correlation and stripping internal stack traces in production.

```javascript
// centralized-error-handler.mjs
export function centralErrorMiddleware(err, req, res, _next) {
  // Handle PostgreSQL unique constraint violation cleanly
  if (err.code === "23505") {
    return res.status(409).json({
      error: {
        code: "RESOURCE_CONFLICT",
        message: "Resource already exists",
        requestId: req.id,
      },
    });
  }

  const statusCode = Number.isInteger(err.statusCode) ? err.statusCode : 500;
  const isServerFault = statusCode >= 500;

  req.log?.error(
    {
      err,
      cause: err.cause,
      requestId: req.id,
      method: req.method,
      path: req.originalUrl,
    },
    err.message
  );

  res.status(statusCode).json({
    error: {
      code: err.code ?? (isServerFault ? "INTERNAL_SERVER_ERROR" : "BAD_REQUEST"),
      message: isServerFault ? "An unexpected error occurred" : err.message,
      requestId: req.id,
    },
  });
}

```

---

