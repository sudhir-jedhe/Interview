# Throttle function implementation

## **5. Throttle function implementation**

**Problem:** Ensure a function executes at most once within a specified time window.

```javascript
function throttle(callback, delay) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;

      callback.apply(this, args);
    }
  };
}

const handleScroll = throttle(() => {
  console.log("Scroll event");
}, 1000);

window.addEventListener("scroll", handleScroll);
```

This is a leading-only throttle: it executes immediately when allowed and doesn't guarantee a final trailing call.

**Real-world usage:**

- Scroll events.
- Mouse movement.
- Resize handling.
- Frequent UI updates.

