# Fix 2: Use Modern scheduler.yield() (Recommended)

#### Fix 2: Use Modern `scheduler.yield()` (Recommended)

Modern browsers support `scheduler.yield()`, specifically designed to break up long-running tasks without unnecessary timeout delays:

```javascript
async function responsiveTask(items) {
  for (const item of items) {
    doHeavyComputation(item);

    // Yields to UI rendering, then resumes automatically
    if (scheduler.yield) {
      await scheduler.yield();
    }
  }
}
```

