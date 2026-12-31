# Approach 2: Rigid Chunked Batching

### Approach 2: Rigid Chunked Batching

If your API or business logic strictly requires batches to finish together before the next batch begins:

```javascript
/**
 * Executes tasks in rigid, sequential chunks of size `batchSize`.
 */
async function runInRigidBatches(items, batchSize, asyncFn) {
  const results = [];

  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    
    // Fire the entire chunk concurrently and wait for all to resolve
    const chunkResults = await Promise.all(
      chunk.map((item, index) => asyncFn(item, i + index))
    );
    
    results.push(...chunkResults);
  }

  return results;
}

```

* **Trade-off:** The entire batch is gated by the slowest task in that chunk. If 9 tasks finish in 50ms and 1 takes 1000ms, the next batch waits the full 1000ms.

---

