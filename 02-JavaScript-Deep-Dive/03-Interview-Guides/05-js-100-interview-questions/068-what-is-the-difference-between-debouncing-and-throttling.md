# Question 68: What is the difference between debouncing and throttling, and when would you 

### Question 68: What is the difference between debouncing and throttling, and when would you use each?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** **Debouncing** delays execution until a quiet period has elapsed after the last event (ideal for search inputs), while **throttling** enforces a maximum execution rate at regular intervals during continuous activity (ideal for scroll or resize handlers).
- **Detailed Explanation:**
- **Debounce:** Every new call resets the timer. If a user types rapidly, only the final pause triggers the API search.
- **Throttle:** Guarantees the handler runs at most once every $X$ milliseconds while events stream continuously.

- **Example:**

```javascript
function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
```

- **Interview Value:** Tie each pattern to user experience and mention production details like preserving `this`/`args`, leading vs. trailing edges, and `.cancel()` cleanup.

---

