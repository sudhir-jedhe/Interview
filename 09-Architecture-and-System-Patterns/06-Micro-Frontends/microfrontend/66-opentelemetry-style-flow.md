# OpenTelemetry Style Flow

```text
Trace 123

Header MFE
      ↓

Cart MFE
      ↓

Checkout MFE
      ↓

Payment API
```

All logs contain:

```text
traceId=123
```

Distributed tracing, correlation and trace context propagation are frequently recommended observability patterns.

---

