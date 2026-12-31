# **14. How do you handle high concurrency in Node.js?**

### **Definition**

Concurrency means handling multiple operations that are in progress during overlapping periods.

Node.js is particularly effective for I/O-heavy workloads because it can continue processing other requests while waiting for asynchronous operations.

However, high concurrency does not mean unlimited requests can be processed without resource constraints.

### **Real-world scenario**

Suppose a banking application receives 50,000 concurrent API requests.

Each request may:

- Validate authentication.
- Fetch account details.
- Query a database.
- Call another service.
- Return a response.

We need to handle these requests efficiently without exhausting resources.

### **1. Use non-blocking I/O**

```javascript
app.get("/accounts", async (req, res, next) => {
  try {
    const accounts = await Account.find({
      customerId: req.user.id
    });

    res.json(accounts);
  } catch (error) {
    next(error);
  }
});
```

While the database operation is pending, Node.js can process other callbacks.

### **2. Use connection pooling**

Do not establish a new database connection for every request.

Use a properly configured database connection pool.

### **3. Use Redis caching**

Reduce repeated database queries for suitable data.

### **4. Use message queues**

Move long-running tasks outside the HTTP request lifecycle.

Examples:

- PDF generation.
- Email delivery.
- Image processing.
- Report generation.

### **5. Use horizontal scaling**

**50,000 concurrent requests**

**Load Balancer**

**Node 1**

**Node 2**

**Node 3**

**Redis**

**Database Pool**

### **6. Apply backpressure and rate limiting**

If incoming traffic exceeds the system's capacity:

- Limit requests per user or IP.
- Bound the number of concurrent operations.
- Queue background work.
- Reject excess traffic with HTTP 429 or 503 as appropriate.

### **7. Monitor resource usage**

Monitor:

| Metric               | Why it matters                 |
| -------------------- | ------------------------------ |
| Concurrent requests  | Current application workload.  |
| CPU utilization      | CPU saturation.                |
| Memory usage         | Memory pressure.               |
| Event-loop delay     | Main-thread responsiveness.    |
| Database connections | Pool exhaustion.               |
| Queue depth          | Background processing backlog. |
| p95/p99 latency      | User experience under load.    |

### **Important senior-level distinction**

**Concurrency is not the same as parallelism.**

- Concurrency: Multiple operations make progress during overlapping periods.
- Parallelism: Multiple operations execute simultaneously, for example on different CPU cores.

Node.js supports concurrency through asynchronous I/O. Worker Threads and multiple processes support parallel execution.

### **Interview answer**

To handle high concurrency, I take advantage of Node.js's non-blocking I/O and event-driven architecture. I avoid CPU-intensive work on the main thread and use Worker Threads or background queues for heavy processing.

I use database connection pooling, Redis caching, rate limiting and bounded concurrency to protect downstream resources. I deploy multiple stateless Node.js instances behind a load balancer and use Kubernetes or another orchestration platform when required.

Finally, I monitor event-loop delay, CPU, memory, database connections, queue depth and p95/p99 latency to ensure the system remains stable under load.

