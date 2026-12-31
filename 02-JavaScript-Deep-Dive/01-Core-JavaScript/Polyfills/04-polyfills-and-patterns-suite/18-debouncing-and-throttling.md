# Debouncing and Throttling

### 18. **Debouncing and Throttling**

- **Debouncing**: Delays the execution of a function until after a specified time has passed without the event being triggered again.
  
#### Debounce Example

```javascript
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const log = debounce(() => console.log('Debounced!'), 1000);
window.addEventListener('resize', log);
```

- **Throttling**: Ensures that a function is executed only once in a given time period, no matter how often the event occurs.

#### Throttle Example

```javascript
function throttle(fn, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

const logThrottle = throttle(() => console.log('Throttled!'), 2000);
window.addEventListener('scroll', logThrottle);
```

---

