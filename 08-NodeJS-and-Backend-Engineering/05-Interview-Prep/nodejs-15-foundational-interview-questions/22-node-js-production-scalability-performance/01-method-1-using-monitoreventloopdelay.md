# Method 1: Using monitorEventLoopDelay

### **Method 1: Using **`monitorEventLoopDelay`

Node.js provides a built-in API through `perf_hooks`.

```javascript
const {
  monitorEventLoopDelay
} = require("node:perf_hooks");

const histogram = monitorEventLoopDelay({
  resolution: 20
});

histogram.enable();

setInterval(() => {
  console.log({
    min: histogram.min / 1e6,
    max: histogram.max / 1e6,
    mean: histogram.mean / 1e6,
    p99: histogram.percentile(99) / 1e6
  });

  histogram.reset();
}, 5000);
```

The measurements are converted from nanoseconds to milliseconds.

