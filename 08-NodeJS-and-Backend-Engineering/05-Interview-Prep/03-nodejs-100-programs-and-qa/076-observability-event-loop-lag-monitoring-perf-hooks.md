# Observability & Event Loop Lag Monitoring (perf_hooks)

### 76. Observability & Event Loop Lag Monitoring (`perf_hooks`)

**Deep Dive:**
CPU percentage alone is a misleading metric in Node.js: a single blocked event loop on a 4-core VM shows only **25% total CPU usage** while 100% of HTTP requests time out.

* **Event Loop Utilization (ELU) & Lag:**
* `perf_hooks.monitorEventLoopDelay()` measures high-resolution nanosecond timer drift to detect event loop stalls.
* `performance.eventLoopUtilization()` calculates the exact ratio of active work time vs idle poll wait time (`0.0` to `1.0`). When ELU crosses `0.85`, latency degrades non-linearly and horizontal autoscaling should trigger.

```javascript
// event-loop-telemetry.mjs
import { monitorEventLoopDelay, performance } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({ resolution: 20 });
histogram.enable();
let prevElu = performance.eventLoopUtilization();

const timer = setInterval(() => {
  const currentElu = performance.eventLoopUtilization();
  const deltaElu = performance.eventLoopUtilization(currentElu, prevElu);
  prevElu = currentElu;

  const mem = process.memoryUsage();
  console.log(
    JSON.stringify({
      eventLoopUtilization: Number(deltaElu.utilization.toFixed(3)),
      lagP99Ms: Number((histogram.percentile(99) / 1e6).toFixed(2)),
      rssMb: Math.round(mem.rss / 1024 / 1024),
      heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
    })
  );
  histogram.reset();
}, 10_000);

timer.unref();

```

---

