# Approach 3: Garbage collection monitoring

### **Approach 3: Garbage collection monitoring**

Node.js supports performance entries for garbage collection.

```javascript
const { PerformanceObserver } = require("node:perf_hooks");

const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log({
      type: entry.detail?.kind,
      durationMs: entry.duration,
    });
  }
});

observer.observe({
  entryTypes: ["gc"],
});
```

