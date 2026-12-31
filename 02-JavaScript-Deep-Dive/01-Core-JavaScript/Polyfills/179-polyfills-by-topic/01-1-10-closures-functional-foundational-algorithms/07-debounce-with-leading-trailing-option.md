# debounce() with Leading & Trailing Option

**7. `debounce()` with Leading & Trailing Option**

```javascript
function debounce(func, wait, option = { leading: false, trailing: true }) {
  let timer = null,
    lastArgs = null,
    lastContext = null;
  return function (...args) {
    const { leading = false, trailing = true } = option;
    const invoke = () => {
      if (trailing && lastArgs) func.apply(lastContext, lastArgs);
      timer = null;
      lastArgs = null;
      lastContext = null;
    };
    const callNow = leading && !timer;
    if (timer) clearTimeout(timer);
    lastArgs = args;
    lastContext = this;
    if (callNow) func.apply(this, args);
    timer = setTimeout(invoke, wait);
  };
}
```

