# Solution 1: Using Set to Track Timers

### Solution 1: Using `Set` to Track Timers

This approach overrides the native `setTimeout` to capture the timer IDs, which are then stored in a `Set`. The `clearAllTimeout` function can then clear all the timers using the IDs stored in the `Set`.

```javascript
(() => {
  const originSetTimeout = setTimeout;
  const originClearTimeout = clearTimeout;
  const timers = new Set();

  // Override window.setTimeout to store timer IDs in a Set
  window.setTimeout = (callback, time, ...args) => {
    const callbackWrapper = () => {
      callback(...args);
      timers.delete(timerId); // Remove the timer once it's executed
    };
    const timerId = originSetTimeout(callbackWrapper, time);
    timers.add(timerId); // Add the timer ID to the Set
    return timerId;
  };

  // Override window.clearTimeout to remove timer IDs from the Set
  window.clearTimeout = (id) => {
    originClearTimeout(id);
    timers.delete(id); // Remove from Set when cleared manually
  };

  // Function to clear all timeouts
  window.clearAllTimeout = () => {
    for (const timerId of timers) {
      originClearTimeout(timerId); // Clear each timer
    }
    timers.clear(); // Clear the Set
  };
})();
```

#### Explanation

- We override `setTimeout` and `clearTimeout` to capture the timer IDs and store them in a `Set`.
- When `clearAllTimeout()` is called, we loop through all the stored timer IDs in the `Set` and clear them one by one using `clearTimeout()`.
- Once all timers are cleared, we also clear the `Set` to release the references.

