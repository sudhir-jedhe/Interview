# Question 90: When should you use for await...of instead of Promise.all()?

### Question 90: When should you use `for await...of` instead of `Promise.all()`?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** Use `Promise.all()` for a known, finite collection of independent Promises that should run concurrently; use `for await...of` to consume **async iterables** (streams, paginated cursors, event streams) incrementally with natural backpressure.
- **Detailed Explanation:**
- `Promise.all()` buffers every result in memory and waits until the slowest item finishes before returning anything.
- `for await...of` processes each chunk as soon as it yields, keeping memory footprint $O(1)$ and pausing upstream pulls until the loop body finishes handling the current item.

- **Example:**

```javascript
async function consumeStream(readableStream) {
  for await (const chunk of readableStream) {
    await processChunk(chunk); // Sequential, backpressure-aware consumption
  }
}
```

- **Design Question:** Match the tool to the data shape—a `Promise` models a single future value, while an `AsyncIterable` models a sequence of future values over time.

---

