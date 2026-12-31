# Create an Interval

### 83. Create an Interval

Creates an interval timer that runs with increasing delays (`delay + period * count`).

```javascript
function createInterval(func, delay, period = 0) {
  let count = 0;
  let timerId = null;
  let isCleared = false;

  function scheduleNext() {
    if (isCleared) return;

    const currentDelay = delay + period * count;
    timerId = setTimeout(() => {
      if (isCleared) return;
      func();
      count++;
      scheduleNext();
    }, currentDelay);
  }

  scheduleNext();

  return {
    clear: () => {
      isCleared = true;
      clearTimeout(timerId);
    }
  };
}

```

---

