# Approach 1: The Sliding Window Pool (Recommended)

### Approach 1: The Sliding Window Pool (Recommended)

This pattern spawns a fixed number of "worker" loops. Each worker continuously pulls and executes tasks from a shared iterator until all items are processed.

```javascript
/**
 * Processes items with a maximum concurrency limit.
 *
 * @param {Array<T>} items - Input items to process.
 * @param {number} limit - Maximum concurrent executions.
 * @param {Function} asyncFn - Task runner: (item: T, index: number) => Promise<R>
 * @returns {Promise<Array<R>>} - Results preserving input order.
 */
async function mapConcurrent(items, limit, asyncFn) {
  const results = new Array(items.length);
  const iterator = items.entries(); // yields [index, item] pairs

  async function worker() {
    for (const [index, item] of iterator) {
      results[index] = await asyncFn(item, index);
    }
  }

  // Launch only `limit` workers
  const workerPool = Array.from(
    { length: Math.min(limit, items.length) },
    () => worker()
  );

  await Promise.all(workerPool);
  return results;
}

// Example usage:
const taskIds = [1, 2, 3, 4, 5, 6, 7, 8];
const mockFetch = (id) =>
  new Promise((resolve) => {
    const duration = Math.random() * 500 + 200;
    setTimeout(() => {
      console.log(`Finished task ${id}`);
      resolve(`Result for ${id}`);
    }, duration);
  });

mapConcurrent(taskIds, 3, mockFetch).then((data) => {
  console.log("All tasks completed:", data);
});

```

* **Why it's better:** If item 1 takes 2000ms and items 2 and 3 take 100ms, slots 2 and 3 immediately pick up items 4, 5, 6, etc., without waiting for item 1.
* **Order Preserved:** Writing to `results[index]` guarantees the output array order matches the input array regardless of execution timing.

---

