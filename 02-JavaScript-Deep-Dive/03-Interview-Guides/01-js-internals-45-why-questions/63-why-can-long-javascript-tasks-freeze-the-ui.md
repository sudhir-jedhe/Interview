## **18. Why can long JavaScript tasks freeze the UI?**

Because the browser main thread cannot process input and rendering while executing a long synchronous task.

```javascript
for (let i = 0; i < 1_000_000_000; i++) {
  // Expensive work
}
```

Solutions:

- Chunk processing.
- Web Workers.
- Better algorithms.
- Virtualization.
- Avoid expensive synchronous computations during rendering.

# **5. SSR, Hydration and Code Splitting**

