# Method 2: Sliding-Window Pool with Promise.race

### Method 2: Sliding-Window Pool with `Promise.race`

Run an active batch up to the concurrency limit. Once the batch fills, use `Promise.race` to wait for any single operation to finish before enqueuing the next.

```javascript
async function pLimitAll(taskFns, limit) {
  const results = [];
  const executing = new Set();

  for (const [index, taskFn] of taskFns.entries()) {
    // Wrap task to capture index and clean itself up when finished
    const p = Promise.resolve().then(() => taskFn()).then((val) => {
      results[index] = val;
      executing.delete(p);
    });

    executing.add(p);

    if (executing.size >= limit) {
      await Promise.race(executing);
    }
  }

  // Drain the remaining tasks
  await Promise.all(executing);
  return results;
}

```

---

