# Solution 1: Structured logging

## **Solution 1: Structured logging**

Use a logger such as Pino or Winston.

Example with Pino:

```javascript
import pino from "pino";

const logger = pino({
  redact: {
    paths: [
      "password",
      "token",
      "accessToken",
      "refreshToken",
      "authorization",
      "req.headers.authorization",
      "req.body.password",
      "req.body.cardNumber",
    ],
    censor: "[REDACTED]",
  },
});

logger.info({
  userId: "user-123",
  action: "LOGIN_SUCCESS",
});
```

