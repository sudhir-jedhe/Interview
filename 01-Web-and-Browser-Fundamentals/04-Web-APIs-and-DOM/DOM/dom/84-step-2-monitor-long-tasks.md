# Step 2: Monitor Long Tasks

Long Tasks indicate:

```text
Blocked Main Thread
Heavy JavaScript
Large DOM Updates
Layout Thrashing
```

Tasks exceeding roughly:

```text
50ms
```

are typically considered problematic. [3](https://unpacked.danielhowells.com/performance/performance-observer)

### Example

```javascript
new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    sendMetric({
      type: "longtask",
      duration: entry.duration,
    });
  });
}).observe({
  type: "longtask",
  buffered: true,
});
```

---

