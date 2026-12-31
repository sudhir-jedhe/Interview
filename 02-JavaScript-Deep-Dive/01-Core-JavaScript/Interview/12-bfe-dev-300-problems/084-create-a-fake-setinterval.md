# Create a Fake setInterval()

### 84. Create a Fake `setInterval()`

Uses `setTimeout` under the hood to mock `setInterval` behavior.

```javascript
const originalSetTimeout = window.setTimeout;
const originalClearTimeout = window.clearTimeout;

let currentIntervalId = 1;
const intervalMap = new Map();

function mySetInterval(func, delay, ...args) {
  const id = currentIntervalId++;

  function run() {
    const timer = originalSetTimeout(() => {
      func(...args);
      if (intervalMap.has(id)) {
        run();
      }
    }, delay);

    intervalMap.set(id, timer);
  }

  run();
  return id;
}

function myClearInterval(id) {
  if (intervalMap.has(id)) {
    originalClearTimeout(intervalMap.get(id));
    intervalMap.delete(id);
  }
}

```

---

