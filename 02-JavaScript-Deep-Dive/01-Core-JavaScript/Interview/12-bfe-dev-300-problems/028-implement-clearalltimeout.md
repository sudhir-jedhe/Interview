# Implement clearAllTimeout()

### 28. Implement `clearAllTimeout()`

```javascript
const originalSetTimeout = window.setTimeout;
const timerIds = new Set();

window.setTimeout = function (callback, delay, ...args) {
  const timerId = originalSetTimeout((...cbArgs) => {
    timerIds.delete(timerId);
    callback(...cbArgs);
  }, delay, ...args);

  timerIds.add(timerId);
  return timerId;
};

function clearAllTimeout() {
  for (const id of timerIds) {
    clearTimeout(id);
  }
  timerIds.clear();
}

```

---

