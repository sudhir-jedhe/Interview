# Method 1: The Worker Pool Pattern (Zero Dependencies)

### Method 1: The Worker Pool Pattern (Zero Dependencies)

Spawn a fixed number of concurrent "worker" chains that pull items from a shared iterator. Each worker processes tasks sequentially until the iterator is exhausted.

```javascript
async function mapConcurrent(items, limit, asyncFn) {
  const results = new Array(items.length);
  const iterator = items.entries(); // yields [index, item]

  async function worker() {
    for (const [index, item] of iterator) {
      results[index] = await asyncFn(item);
    }
  }

  // Launch 'limit' workers in parallel
  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    () => worker()
  );

  await Promise.all(workers);
  return results;
}

// Example usage:
const urls = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const fetchMock = (id) =>
  new Promise((res) => setTimeout(() => res(`Data ${id}`), 500));

mapConcurrent(urls, 3, fetchMock).then((data) => {
  console.log("All finished:", data);
});

```

* **Preserves Indexing:** Results match the original order because they write directly to `results[index]`.
* **No Extra Queues:** Uses native JS iterator semantics to safely distribute tasks across concurrent runners.

---

