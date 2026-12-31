# Method 3: Frame Budgeting with requestAnimationFrame + performance.now()

### Method 3: Frame Budgeting with `requestAnimationFrame` + `performance.now()`

If you need to guarantee consistent 60 FPS (16.6ms budget per frame), process chunks until your allocated JS execution budget (e.g., 5-8ms) runs out, then yield to the next animation frame:

```javascript
function chunkByFrameBudget(tasks, frameBudgetMs = 8) {
  let index = 0;

  function runFrame() {
    const start = performance.now();

    while (index < tasks.length && performance.now() - start < frameBudgetMs) {
      tasks[index]();
      index++;
    }

    if (index < tasks.length) {
      requestAnimationFrame(runFrame);
    }
  }

  requestAnimationFrame(runFrame);
}

```

---

