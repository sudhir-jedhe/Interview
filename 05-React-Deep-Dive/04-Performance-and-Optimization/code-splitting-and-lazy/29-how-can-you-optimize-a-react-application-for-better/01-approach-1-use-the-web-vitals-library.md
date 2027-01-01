# Approach 1: Use the web-vitals library

### **Approach 1: Use the web-vitals library**

Install:

```bash
npm install web-vitals
```

Example:

```javascript
import {
  onLCP,
  onINP,
  onCLS
} from "web-vitals";

function sendToAnalytics(metric) {
  const body = JSON.stringify({
    name: metric.name,
    value: metric.value,
    rating: metric.rating,
    id: metric.id,
    page: window.location.pathname
  });

  navigator.sendBeacon(
    "/api/performance-metrics",
    new Blob([body], {
      type: "application/json"
    })
  );
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
```

This collects metrics in real user sessions and sends them to a backend analytics endpoint.

In production, I would also consider sampling, privacy, consent requirements and reliable delivery of metric reports.

