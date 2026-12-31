# Solution 2: Using Array to Track Timer IDs

### Solution 2: Using Array to Track Timer IDs

In this approach, we use an array to track the IDs of all active timers. This is a simpler method compared to using a `Set`.

```javascript
const originalSetTimeout = window.setTimeout;
let timeoutIds = [];

// Override window.setTimeout to store timer IDs in an array
window.setTimeout = (callback, delay) => {
  const timerId = originalSetTimeout(callback, delay);
  timeoutIds.push(timerId); // Store the timer ID in the array
  return timerId;
};

// Function to clear all timers
const clearAllTimeout = () => {
  timeoutIds.forEach((id) => window.clearTimeout(id)); // Clear each timeout
  timeoutIds = []; // Reset the array after clearing all timeouts
};
```

#### Explanation

- Every time a timeout is set using `setTimeout`, we store the timer ID in the `timeoutIds` array.
- `clearAllTimeout` iterates over the array, clearing each timer and then resets the array.

