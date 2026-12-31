# Question 89: How would you limit concurrency when processing thousands of asynchronous ope

### Question 89: How would you limit concurrency when processing thousands of asynchronous operations instead of calling `Promise.all()` on all of them?

- **Category:** Practical | **Level:** Advanced
- **Direct Answer:** Use a **bounded worker pool** (fixed number of async worker loops pulling from a shared index cursor) or a **semaphore** so at most $K$ operations run concurrently while preserving result order.
- **Detailed Explanation:**
- Firing 10,000 `fetch()` calls at once exhausts browser connection pools, triggers HTTP 429 rate limits, and spikes memory.
- Launching `limit` parallel worker loops pulling `items[cursor++]` maintains steady throughput without flooding downstream services.

- **Example:**

```javascript
async function mapWithConcurrency(items, limit, asyncFn) {
  const results = new Array(items.length);
  let index = 0;

  async function worker() {
    while (index < items.length) {
      const currentIndex = index++;
      results[currentIndex] = await asyncFn(items[currentIndex], currentIndex);
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, worker);
  await Promise.all(workers);
  return results;
}
```

- **Why `Promise.all` Is Not the Problem:** `Promise.all` merely awaits an array; the spike happens when `.map(asyncFn)` invokes all 10,000 tasks eagerly before `Promise.all` is even called.

---

