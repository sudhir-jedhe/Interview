# **7. How do you measure the performance of asynchronous operations?**

<details><summary>Show Answer</summary>


Measuring duration tells us how long one operation takes.

Measuring performance is broader. We need to understand how the application behaves under different workloads and whether it meets performance requirements.

For a production Node.js application, I monitor:

1. Response time.
2. Throughput.
3. CPU utilization.
4. Memory utilization.
5. Event-loop delay.
6. Event-loop utilization.
7. Error rate.
8. Database and external API latency.


</details>

### **1. Measure execution time**

Use `performance.now()` to measure individual operation duration.

```javascript
const {
  performance
} = require("node:perf_hooks");

async function fetchData() {
  const start = performance.now();

  await new Promise(resolve => {
    setTimeout(resolve, 500);
  });

  const duration = performance.now() - start;

  console.log("Duration:", duration);
}

fetchData();
```

### **2. Measure event-loop delay**

If the event loop is blocked, callbacks and timers execute later than expected.

Node.js provides `monitorEventLoopDelay()`.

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
    mean: histogram.mean / 1e6,
    max: histogram.max / 1e6,
    p99: histogram.percentile(99) / 1e6
  });

  histogram.reset();
}, 10000);
```

The values are converted from nanoseconds into milliseconds.

This helps identify event-loop delays, but it does not by itself tell us exactly what caused them. 

[image](https://www.google.com/s2/favicons?domain=https://nodejs.org\&sz=32)

Node.js v26.9.0 Documentation+1

### **3. Measure event-loop utilization**

Node.js also provides `performance.eventLoopUtilization()`.

```javascript
const {
  performance
} = require("node:perf_hooks");

let previous = performance.eventLoopUtilization();

setInterval(() => {
  const current = performance.eventLoopUtilization(
    previous
  );

  console.log({
    utilization: current.utilization
  });

  previous = performance.eventLoopUtilization();
}, 5000);
```

Event-loop utilization helps understand how busy the event loop is.

High utilization can indicate that the event loop is spending substantial time active, but it does not automatically prove CPU saturation.

### **4. Monitor CPU and memory**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    cpu: process.cpuUsage(),
    rss: memory.rss,
    heapUsed: memory.heapUsed,
    heapTotal: memory.heapTotal,
    external: memory.external
  });
}, 5000);
```

This provides useful process-level diagnostic information.

### **5. Measure API performance under load**

We should test the application with realistic concurrent requests.

For example, using k6:

```javascript
import http from "k6/http";
import { check } from "k6";

export const options = {
  vus: 100,
  duration: "30s"
};

export default function () {
  const response = http.get(
    "http://localhost:3000/api/accounts"
  );

  check(response, {
    "status is 200": (r) => r.status === 200
  });
}
```

Run:

```bash
k6 run test.js
```

This helps evaluate how the application behaves with concurrent users.

### **Important performance metrics**

| Metric                 | Meaning                                       |
| ---------------------- | --------------------------------------------- |
| Latency                | Time taken to complete a request              |
| p50                    | Median response time                          |
| p95                    | 95% of requests complete within this duration |
| p99                    | 99% of requests complete within this duration |
| Throughput             | Requests processed per second                 |
| Error rate             | Percentage of failed requests                 |
| CPU utilization        | CPU resources consumed                        |
| Memory usage           | Memory consumed by the process                |
| Event-loop delay       | Delay in event-loop scheduling                |
| Event-loop utilization | Proportion of time the event loop is active   |

### **Example production monitoring dashboard**

**Illustrative monitoring metrics**

API p95 latency

# **250 ms**

Throughput

# **1,200**

Requests/sec

Event-loop delay p99

# **18 ms**

Error rate

