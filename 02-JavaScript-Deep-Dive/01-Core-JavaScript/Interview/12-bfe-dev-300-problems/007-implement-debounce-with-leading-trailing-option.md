# Implement debounce() with Leading & Trailing Option

### 7. Implement `debounce()` with Leading & Trailing Option

```javascript
function debounce(fn, wait, { leading = false, trailing = true } = {}) {
  let timer = null;
  let lastArgs = null;
  let lastContext = null;

  return function (...args) {
    const isInvoked = !timer && leading;

    clearTimeout(timer);
    lastArgs = args;
    lastContext = this;

    if (isInvoked) {
      fn.apply(lastContext, lastArgs);
      lastArgs = null;
      lastContext = null;
    }

    timer = setTimeout(() => {
      if (trailing && lastArgs) {
        fn.apply(lastContext, lastArgs);
      }
      timer = null;
      lastArgs = null;
      lastContext = null;
    }, wait);
  };
}

```

---

