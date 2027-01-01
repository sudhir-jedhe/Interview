# async/await Execution Semantics & Concurrency Control

### 60. `async`/`await` Execution Semantics & Concurrency Control

**Deep Dive:**
Every `await` expression suspends execution of the surrounding `async` function and schedules its continuation as a **Promise microtask**.

* **Unbounded `Promise.all` Hazard:** Running `await Promise.all(urls.map(fetch))` over 10,000 items opens 10,000 concurrent sockets simultaneously, exhausting file descriptors (`EMFILE`) or database connection pools. Production systems bound concurrency using a semaphore or worker pool pattern.

```javascript
// bounded-concurrency.mjs
export async function mapWithConcurrency(items, concurrency, workerFn) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const currentIndex = nextIndex++;
      results[currentIndex] = await workerFn(items[currentIndex], currentIndex);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

const output = await mapWithConcurrency([1, 2, 3, 4, 5, 6], 2, async (n) => {
  await new Promise((r) => setTimeout(r, 20));
  return n * 10;
});
console.log(output); // [10, 20, 30, 40, 50, 60]

```

---

