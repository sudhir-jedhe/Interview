# What is Debounce and how to implement it?

### 5. What is Debounce and how to implement it?

**Debounce** limits the execution frequency of an expensive function by delaying its execution until a specified idle duration has elapsed since the **last** time it was triggered. If the event fires again before the timer expires, the timer resets.

* **Common Use Cases:** Auto-complete search inputs, window resize listeners, auto-saving text inputs.

```javascript
function debounce(fn, delay = 300) {
  let timerId = null;

  return function(...args) {
    const context = this;

    if (timerId) {
      clearTimeout(timerId);
    }

    timerId = setTimeout(() => {
      fn.apply(context, args);
      timerId = null;
    }, delay);
  };
}

// Usage:
const handleSearch = debounce((query) => {
  fetch(`/api/search?q=${query}`);
}, 400);

```

---

