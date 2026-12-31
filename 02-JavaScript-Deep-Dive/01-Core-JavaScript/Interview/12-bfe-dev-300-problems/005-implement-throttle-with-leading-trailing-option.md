# Implement throttle() with Leading & Trailing Option

### 5. Implement `throttle()` with Leading & Trailing Option

```javascript
function throttle(fn, wait, { leading = true, trailing = true } = {}) {
  let timer = null;
  let lastArgs = null;
  let lastContext = null;

  return function (...args) {
    if (!timer) {
      if (leading) {
        fn.apply(this, args);
      } else {
        lastArgs = args;
        lastContext = this;
      }

      const startTimer = () => {
        timer = setTimeout(() => {
          if (trailing && lastArgs) {
            fn.apply(lastContext, lastArgs);
            lastArgs = null;
            lastContext = null;
            startTimer();
          } else {
            timer = null;
          }
        }, wait);
      };

      startTimer();
    } else {
      lastArgs = args;
      lastContext = this;
    }
  };
}

```

---

