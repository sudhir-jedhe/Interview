# Method 2: Simple event-loop lag measurement

### **Method 2: Simple event-loop lag measurement**

```javascript
const interval = 1000;

setInterval(() => {
  const expected = Date.now() + interval;

  setTimeout(() => {
    const lag = Date.now() - expected;

    console.log("Event loop lag:", lag, "ms");
  }, interval);
}, interval);
```

This is a simple approximation; for production monitoring, prefer a well-maintained metric implementation and aggregate percentiles.

