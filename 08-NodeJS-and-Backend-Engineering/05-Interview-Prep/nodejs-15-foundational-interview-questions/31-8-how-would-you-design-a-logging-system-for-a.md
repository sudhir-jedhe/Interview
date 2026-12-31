# **8. How would you design a logging system for a distributed Node.js application?**

### **Scenario**

Suppose we have these services:

- Authentication Service.
- Account Service.
- Payment Service.
- Notification Service.

A user reports that a payment failed. We need to trace the same request across all services.

### **Architecture**

**Auth Service**

Structured JSON logs

**Account Service**

Structured JSON logs

**Payment Service**

Structured JSON logs

**Notification Service**

Structured JSON logs

**Log collector**

Fluent Bit / Fluentd

**Centralized log storage**

ELK / Grafana Loki / CloudWatch

**Search, dashboards and alerts**

### **What should each log contain?**

Example:

```javascript
{
  timestamp: "2026-12-26T10:30:00.000Z",
  level: "error",
  service: "payment-service",
  requestId: "req-123",
  traceId: "trace-456",
  userId: "user-101",
  event: "PAYMENT_FAILED",
  errorCode: "PAYMENT_TIMEOUT"
}
```

### **Example using Pino**

```javascript
const pino = require("pino");

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  base: {
    service: "payment-service"
  },
  timestamp: pino.stdTimeFunctions.isoTime
});

logger.info({
  requestId: "req-123",
  traceId: "trace-456",
  event: "PAYMENT_STARTED"
});

logger.error({
  requestId: "req-123",
  traceId: "trace-456",
  event: "PAYMENT_FAILED",
  errorCode: "PAYMENT_TIMEOUT"
});
```

In production, request IDs and trace IDs should be propagated across service boundaries, typically using standardized trace-context headers such as W3C `traceparent`.

### **How do you debug a production issue?**

Suppose a payment request fails.

1. Search using the trace ID.
2. Find the corresponding logs in the payment service.
3. Follow the same trace into the account service.
4. Identify where the failure occurred.
5. Check related errors and latency.
6. Use metrics and traces to confirm the root cause.

### **Senior-level best practices**

- Use structured JSON rather than unstructured text.
- Add service name, environment, timestamp and correlation IDs.
- Use appropriate log levels.
- Avoid logging passwords, tokens, card numbers or sensitive personal data.
- Centralize logs and configure retention.
- Add alerting for critical errors.
- Avoid duplicate logging at every layer.
- Make logging resilient without blocking request processing.

**Interview answer:**

I would use structured logging with Pino or Winston and forward logs from all services to a centralized platform such as ELK or Grafana Loki.

Every log would include common fields such as service name, timestamp, request ID and trace ID. This allows us to search across services and reconstruct what happened during a request. I would also configure log levels, retention, alerting and sensitive-data masking. For end-to-end request flow, I would integrate distributed tracing with OpenTelemetry.

