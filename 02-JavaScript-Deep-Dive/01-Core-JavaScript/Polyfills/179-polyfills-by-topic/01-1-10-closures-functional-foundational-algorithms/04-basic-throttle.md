# Basic Throttle

**4. Basic `throttle()**`

```javascript
function throttle(func, wait) {
  let isThrottled = false;
  return function (...args) {
    if (!isThrottled) {
      func.apply(this, args);
      isThrottled = true;
      setTimeout(() => {
        isThrottled = false;
      }, wait);
    }
  };
}
```

