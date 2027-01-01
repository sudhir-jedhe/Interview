# How would you monitor and observe a production Node.js application?

### 65. How would you monitor and observe a production Node.js application?

Implement the **Three Pillars of Observability**:

1. **Logs:** Structured JSON logging using `pino` or `winston` sent to an aggregation service (Datadog, ELK).
2. **Metrics:** Export Prometheus metrics (`prom-client`) tracking event loop lag, memory leaks, GC pause times, and HTTP latency.
3. **Traces:** Distributed tracing via **OpenTelemetry** with unique trace/span IDs propagated across service boundaries.

---

