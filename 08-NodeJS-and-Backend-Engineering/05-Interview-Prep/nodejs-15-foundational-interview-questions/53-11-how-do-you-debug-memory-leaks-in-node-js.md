# **11. How do you debug memory leaks in Node.js?**

### **Definition**

A memory leak occurs when an application retains objects that are no longer needed, preventing garbage collection from reclaiming their memory.

Over time, memory consumption increases and may eventually cause the process to run out of memory.

### **Real-world scenario**

Suppose a Node.js application runs for several days.

Initially:

- Memory: 200 MB.
- After one day: 500 MB.
- After two days: 900 MB.
- Eventually: Process crashes.

This may indicate a memory leak, although high memory usage alone does not prove one.

### **Common causes**

| Cause            | Example                                                 |
| ---------------- | ------------------------------------------------------- |
| Global variables | Storing unnecessary objects globally.                   |
| Unbounded cache  | Keeping every API response in memory.                   |
| Event listeners  | Repeatedly registering listeners without removing them. |
| Timers           | Intervals not cleared.                                  |
| Closures         | Retaining large objects unnecessarily.                  |
| Buffers          | Retaining large binary data.                            |

### **Example of a memory leak**

```javascript
const cache = [];

app.get("/users", async (req, res) => {
  const users = await User.find();

  // Keeps every response in memory
  cache.push(users);

  res.json(users);
});
```

Every request adds more data to the array.

Because the array remains referenced, garbage collection cannot reclaim those objects.

### **Fix**

```javascript
const NodeCache = require("node-cache");

const cache = new NodeCache({
  stdTTL: 300,
  checkperiod: 60,
  maxKeys: 1000
});
```

A bounded cache with expiration is safer than an unlimited array. Choose cache limits based on actual memory requirements.

### **Step 1. Monitor memory**

```javascript
setInterval(() => {
  const memory = process.memoryUsage();

  console.log({
    rss: Math.round(memory.rss / 1024 / 1024),
    heapUsed: Math.round(
      memory.heapUsed / 1024 / 1024
    ),
    heapTotal: Math.round(
      memory.heapTotal / 1024 / 1024
    ),
    external: Math.round(
      memory.external / 1024 / 1024
    )
  });
}, 5000);
```

Understand these metrics:

| Metric     | Meaning                                                                |
| ---------- | ---------------------------------------------------------------------- |
| RSS        | Total resident memory used by the process.                             |
| Heap Used  | JavaScript heap currently used.                                        |
| Heap Total | JavaScript heap allocated.                                             |
| External   | Memory associated with native objects and buffers outside the V8 heap. |

### **Step 2. Take heap snapshots**

Use Node.js Inspector:

```bash
node --inspect server.js
```

Then:

1. Open Chrome DevTools.
2. Connect to the Node.js process.
3. Open the Memory tab.
4. Take a heap snapshot.
5. Reproduce the issue.
6. Take another snapshot.
7. Compare retained objects and references.

### **Step 3. Investigate other causes**

- Check event listener counts.
- Inspect active timers.
- Check open database connections.
- Monitor external memory and Buffer usage.
- Check whether memory drops after garbage collection.
- Compare heap snapshots under similar workload conditions.

### **Interview answer**

I debug memory leaks by first monitoring process memory metrics such as RSS, heap used, heap total and external memory.

If memory continuously increases, I take heap snapshots using Node.js Inspector and compare them to identify objects that are being retained unexpectedly.

I investigate common causes such as unbounded caches, event listeners, timers, closures and unreleased resources. After fixing the issue, I run a sustained load test to verify that memory usage stabilizes instead of continuously growing.

