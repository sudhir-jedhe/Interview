# Solution 3: Limit concurrent API requests

### **Solution 3: Limit concurrent API requests**

When you genuinely need many independent requests, don't start all 100 simultaneously.

A simple concurrency limiter:

```javascript
async function runWithConcurrency(tasks, limit = 5) {
  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (true) {
      const index = nextIndex++;

      if (index >= tasks.length) return;

      results[index] = await tasks[index]();
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, tasks.length) },
    () => worker()
  );

  await Promise.all(workers);

  return results;
}
```

Usage:

```javascript
const tasks = endpoints.map((endpoint) => {
  return () => fetch(`/api/${endpoint}`).then((res) => {
    if (!res.ok) throw new Error("API failed");
    return res.json();
  });
});

const results = await runWithConcurrency(tasks, 5);
```

This executes at most five tasks concurrently.

