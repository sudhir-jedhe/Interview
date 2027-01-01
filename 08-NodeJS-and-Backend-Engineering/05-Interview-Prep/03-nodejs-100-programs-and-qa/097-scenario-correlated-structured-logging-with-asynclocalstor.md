# Scenario: Correlated Structured Logging with AsyncLocalStorage & Pino

### 97. Scenario: Correlated Structured Logging with `AsyncLocalStorage` & Pino

**Architecture Breakdown:**
Combining `AsyncLocalStorage` with a child logger (`pino.child({ requestId, userId })`) ensures every log line emitted anywhere in the call stack—controllers, services, SQL repositories, outbound HTTP clients—automatically carries the correlation `requestId` without manually passing `req.log` into every helper function.

```javascript
// correlated-pino-logger.mjs
import pino from "pino";
import { AsyncLocalStorage } from "node:async_hooks";
import crypto from "node:crypto";

const baseLogger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: {
    paths: ["req.headers.authorization", "req.headers.cookie", "*.password", "*.token"],
    censor: "[REDACTED]",
  },
});

const loggerStorage = new AsyncLocalStorage();

export function getLogger() {
  return loggerStorage.getStore() ?? baseLogger;
}

export function requestLoggerMiddleware(req, res, next) {
  const requestId = req.headers["x-request-id"] ?? crypto.randomUUID();
  res.setHeader("X-Request-Id", requestId);

  const childLogger = baseLogger.child({ requestId, method: req.method, url: req.url });
  const start = performance.now();

  res.on("finish", () => {
    childLogger.info(
      { statusCode: res.statusCode, durationMs: Number((performance.now() - start).toFixed(2)) },
      "HTTP request completed"
    );
  });

  loggerStorage.run(childLogger, next);
}

```

---

