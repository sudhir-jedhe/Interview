# Why is throttle useful for heavy events?

#### 31. Why is throttle useful for heavy events?

Throttling guarantees that a function is executed **at most once within a specified time window**, regardless of how many times the user fires the event.

It is essential for continuous, high-frequency events like window resizing or page scrolling (`window.onscroll`).

```javascript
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

window.addEventListener('scroll', throttle(() => {
  console.log('Scroll position calculated!');
}, 200));

```

---

### Async, Promises & Modern JS Features

