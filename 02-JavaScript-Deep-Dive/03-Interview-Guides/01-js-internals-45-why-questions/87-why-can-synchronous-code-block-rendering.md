# Why can synchronous code block rendering?

## **42. Why can synchronous code block rendering?**

JavaScript executes synchronous functions to completion.

The browser cannot process another task or perform the next rendering opportunity while the main thread is occupied by long-running JavaScript.

```javascript
function calculate() {
  for (let i = 0; i < 100000000; i++) {
    // CPU-heavy work
  }
}
```

Use:

- Web Workers.
- Chunked processing.
- Efficient algorithms.
- `requestIdleCallback` for suitable background work.
- Virtualization.

