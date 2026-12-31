# Question 49: How do you avoid accidentally running independent asynchronous operations seq

### Question 49: How do you avoid accidentally running independent asynchronous operations sequentially with `await`?

- **Category:** Practical | **Level:** Intermediate
- **Direct Answer:** Start independent asynchronous operations concurrently (invoking their functions before awaiting) and coordinate them with `Promise.all()` instead of awaiting each line sequentially.
- **Detailed Explanation:**
- Writing `const a = await fetchA(); const b = await fetchB();` delays starting `fetchB()` until `fetchA()` finishes, summing their latencies.
- Starting both promises first overlaps their network wait times so total duration equals the slowest operation.

- **Example:**

```javascript
// Slow (Sequential: ~200ms + ~200ms = ~400ms)
// const user = await fetchUser();
// const posts = await fetchPosts();

// Fast (Concurrent: max(~200ms, ~200ms) = ~200ms)
const [user, posts] = await Promise.all([fetchUser(), fetchPosts()]);
```

- **Interview Nuance:** Concurrency overlaps I/O waiting on a single thread; true CPU parallelism requires Web Workers or worker threads.

---

