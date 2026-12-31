# Create a stopwatch using closures

## **37. Create a stopwatch using closures**

```javascript
function createStopwatch() {
  let startTime = 0;
  let elapsed = 0;
  let running = false;

  return {
    start() {
      if (running) return;

      startTime = performance.now();
      running = true;
    },

    stop() {
      if (!running) return;

      elapsed += performance.now() - startTime;
      running = false;
    },

    reset() {
      elapsed = 0;

      if (running) {
        startTime = performance.now();
      }
    },

    getTime() {
      return elapsed + (running ? performance.now() - startTime : 0);
    },
  };
}

const stopwatch = createStopwatch();

stopwatch.start();

setTimeout(() => {
  stopwatch.stop();

  console.log(stopwatch.getTime());
}, 2000);
```

**Interview concept:** Closures allow private state without exposing internal variables.

