# **13. What are the best practices for Node.js performance optimization?**

### **Real-world scenario**

Suppose an e-commerce application has:

- 100,000 active users.
- High API traffic.
- Slow product searches.
- Increased database load.
- High memory consumption.

As a senior developer, I would optimize the application across multiple layers.

### **1. Avoid blocking the Event Loop**

Avoid synchronous operations in request handlers.

Bad:

```javascript
const fs = require("node:fs");

app.get("/file", (req, res) => {
  const data = fs.readFileSync("large.txt");

  res.send(data);
});
```

Better:

```javascript
const fs = require("node:fs/promises");

app.get("/file", async (req, res, next) => {
  try {
    const data = await fs.readFile("large.txt");

    res.send(data);
  } catch (error) {
    next(error);
  }
});
```

For very large files, use streams rather than reading the entire file into memory.

### **2. Implement caching**

Use Redis for frequently accessed data.

```javascript
const cached = await redis.get("products");

if (cached) {
  return JSON.parse(cached);
}

const products = await productRepository.findAll();

await redis.set(
  "products",
  JSON.stringify(products),
  "EX",
  300
);
```

### **3. Optimize database queries**

- Add appropriate indexes.
- Avoid N+1 queries.
- Use pagination.
- Retrieve only required fields.
- Use connection pooling.
- Analyze query execution plans.

### **4. Use Worker Threads for CPU-intensive tasks**

Move heavy calculations away from the main Event Loop.

### **5. Use compression**

Use gzip or Brotli compression where appropriate.

```javascript
const compression = require("compression");

app.use(compression());
```

### **6. Use clustering and horizontal scaling**

Run multiple Node.js instances behind a load balancer.

### **7. Monitor performance**

Use:

- Clinic.js.
- Node.js Inspector.
- Prometheus.
- Grafana.
- OpenTelemetry.
- APM platforms.

Monitor:

- CPU and memory.
- Event-loop delay.
- API p95/p99 latency.
- Database response time.
- Error rate.
- Throughput.

### **Performance optimization checklist**

| Area       | Optimization                             |
| ---------- | ---------------------------------------- |
| Event Loop | Avoid blocking synchronous operations.   |
| CPU        | Worker Threads and efficient algorithms. |
| Database   | Indexes and optimized queries.           |
| Cache      | Redis and appropriate TTLs.              |
| Memory     | Streams and bounded caches.              |
| Network    | Compression and connection reuse.        |
| Scaling    | Clustering and horizontal scaling.       |
| Monitoring | Metrics, profiling and tracing.          |

**Important:** Do not optimize based on assumptions. Measure first, identify the bottleneck, make one meaningful change and measure again.

### **Interview answer**

I optimize Node.js performance by first measuring the application using metrics such as CPU, memory, event-loop delay, throughput and p95/p99 API latency.

I avoid blocking synchronous operations, optimize database queries, use Redis caching for frequently accessed data and streams for large files. For CPU-intensive tasks, I use Worker Threads or background workers.

I also use clustering or horizontal scaling when required and continuously monitor performance through tools such as Clinic.js, Prometheus, Grafana and Node.js Inspector. My approach is always to measure the bottleneck before applying an optimization.

