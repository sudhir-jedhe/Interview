# throttle() with Leading & Trailing Option

**5. `throttle()` with Leading & Trailing Option**

```javascript
function throttle(func, wait, option = { leading: true, trailing: true }) {
  let timer = null,
    lastContext = null,
    lastArgs = null;
  return function (...args) {
    const { leading = true, trailing = true } = option;
    if (!timer) {
      if (leading) func.apply(this, args);
      else if (trailing) {
        lastContext = this;
        lastArgs = args;
      }
      const startCoolDown = () => {
        timer = setTimeout(() => {
          if (trailing && lastArgs) {
            func.apply(lastContext, lastArgs);
            lastContext = null;
            lastArgs = null;
            startCoolDown();
          } else {
            timer = null;
          }
        }, wait);
      };
      startCoolDown();
    } else if (trailing) {
      lastContext = this;
      lastArgs = args;
    }
  };
}
```

