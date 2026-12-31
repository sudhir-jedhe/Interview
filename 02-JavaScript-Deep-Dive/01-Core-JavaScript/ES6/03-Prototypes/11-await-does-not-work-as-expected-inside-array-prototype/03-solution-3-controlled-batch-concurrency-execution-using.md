# Solution 3: Controlled Batch/Concurrency Execution (Using p-limit pattern)

#### Solution 3: Controlled Batch/Concurrency Execution (Using `p-limit` pattern)

If you have thousands of items and running them all in parallel via `Promise.all()` would overwhelm your server or API rate limits:

```javascript
async function processItemsInBatches(items, batchSize = 2) {
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    
    // Process current batch in parallel
    await Promise.all(chunk.map(async (item) => {
      await fetchItemData(item);
    }));
  }
}

```

---

### Summary Checklist

| Method                        | Behavior with `async/await`                         | Use Case                                                |
| ----------------------------- | --------------------------------------------------- | ------------------------------------------------------- |
| **`forEach()`**               | ❌ **Broken** (Fires & forgets, ignores Promises)    | **Never** use for async operations.                     |
| **`for...of`**                | ✅ **Sequential** (Processes items 1-by-1 in series) | Order matters, or rate limits require sequential calls. |
| **`map()` + `Promise.all()**` | ✅ **Parallel** (Processes all items simultaneously) | Maximum performance when items are independent.         |
