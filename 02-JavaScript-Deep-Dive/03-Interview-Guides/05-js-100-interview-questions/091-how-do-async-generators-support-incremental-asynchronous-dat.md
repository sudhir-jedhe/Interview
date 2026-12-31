# Question 91: How do async generators support incremental asynchronous data production, and

### Question 91: How do async generators support incremental asynchronous data production, and how should cleanup be handled?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** Async generators (`async function*`) combine `await` and `yield` to produce an async iterator on demand; wrap producer logic in `try / finally` so early consumer exit (`break` or `return` inside `for await...of`) automatically invokes `.return()` and releases resources.
- **Detailed Explanation:**
- Ideal for cursor-based API pagination, database row streaming, and polling loops where fetching everything upfront wastes memory and latency.
- When a consumer breaks out of `for await...of` early, the loop calls `iterator.return()`, jumping execution into the generator's `finally` block.

- **Example:**

```javascript
async function* fetchPages(baseUrl) {
  let page = 1;
  try {
    while (page) {
      const res = await fetch(`${baseUrl}?page=${page}`);
      const data = await res.json();
      yield data.items;
      page = data.nextPage;
    }
  } finally {
    console.log("Stream closed or consumer broke early — cleanup complete");
  }
}
```

- **Senior Signal:** Always highlight `try / finally` inside async generators to prove you account for early consumer termination and resource leaks.

---

