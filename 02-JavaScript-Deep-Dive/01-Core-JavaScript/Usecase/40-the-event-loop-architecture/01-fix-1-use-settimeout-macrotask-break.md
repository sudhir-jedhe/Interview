# Fix 1: Use setTimeout (Macrotask Break)

#### Fix 1: Use `setTimeout` (Macrotask Break)

`setTimeout` pushes execution to the Macrotask Queue, allowing the event loop to perform a render step in between iterations.

```javascript
async function responsiveTask(items) {
  for (let i = 0; i < items.length; i++) {
    doHeavyComputation(items[i]);

    // Yield control to the browser every 50 iterations
    if (i % 50 === 0) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }
}
```

