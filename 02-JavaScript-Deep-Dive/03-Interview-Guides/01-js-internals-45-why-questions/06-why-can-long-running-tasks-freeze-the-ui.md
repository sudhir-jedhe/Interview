# Why can long-running tasks freeze the UI?

## **6. Why can long-running tasks freeze the UI?**

JavaScript and browser rendering often share the main thread.

A long-running synchronous function prevents the browser from processing input and rendering updates.

```javascript
function expensiveCalculation() {
  const start = Date.now();

  while (Date.now() - start < 5000) {
    // Blocks the main thread
  }
}
```

During execution:

- Buttons may not respond.
- Scrolling becomes unresponsive.
- Animations can freeze.
- Rendering is delayed.

Solutions:

- Break work into smaller chunks.
- Use Web Workers.
- Virtualize large lists.
- Optimize algorithms.

