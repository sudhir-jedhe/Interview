# Method 2: Deadline-Driven Chunking with requestIdleCallback

### Method 2: Deadline-Driven Chunking with `requestIdleCallback`

`requestIdleCallback` gives you a `deadline.timeRemaining()` counter. You can process as many tasks as fit within the current idle frame (usually up to 50ms) and use the `timeout` option to prevent starvation:

```javascript
function chunkWithIdleCallback(tasks, timeoutMs = 2000) {
  let taskIndex = 0;

  function runIdleWork(deadline) {
    // Process items while there is remaining frame time or if timeout expired
    while ((deadline.timeRemaining() > 0 || deadline.didTimeout) && taskIndex < tasks.length) {
      tasks[taskIndex]();
      taskIndex++;
    }

    // If remaining tasks exist, schedule the next idle window
    if (taskIndex < tasks.length) {
      requestIdleCallback(runIdleWork, { timeout: timeoutMs });
    }
  }

  requestIdleCallback(runIdleWork, { timeout: timeoutMs });
}

```

---

