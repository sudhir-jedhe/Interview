# Implement Basic throttle()

### 4. Implement Basic `throttle()`

```javascript
function throttle(fn, wait) {
  let isThrottled = false;
  let lastArgs = null;
  let lastContext = null;

  return function (...args) {
    if (!isThrottled) {
      fn.apply(this, args);
      isThrottled = true;

      setTimeout(() => {
        isThrottled = false;
        if (lastArgs) {
          fn.apply(lastContext, lastArgs);
          lastArgs = null;
          lastContext = null;
        }
      }, wait);
    } else {
      lastArgs = args;
      lastContext = this;
    }
  };
}

```

---

