# Explain what OpenTelemetry is and its role in modern applications

### 73. Explain what OpenTelemetry is and its role in modern applications

OpenTelemetry (OTel) is a vendor-neutral, open-source observability framework providing a single set of APIs, SDKs, and instrumentation libraries to collect traces, metrics, and logs from distributed microservices.

```javascript
// tracing.js
const { NodeSDK } = require('@opentelemetry/sdk-node');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');

const sdk = new NodeSDK({
  instrumentations: [getNodeAutoInstrumentations()]
});
sdk.start();

```

---

