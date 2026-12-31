# Custom Interval With Settimeout

**83. Custom Interval with `setTimeout**`

```javascript
function mySetInterval(fn, delay, period) {
  let count = 0,
    timer;
  const loop = () => {
    timer = setTimeout(
      () => {
        fn();
        count++;
        loop();
      },
      delay + period * count,
    );
  };
  loop();
  return { clear: () => clearTimeout(timer) };
}
```

