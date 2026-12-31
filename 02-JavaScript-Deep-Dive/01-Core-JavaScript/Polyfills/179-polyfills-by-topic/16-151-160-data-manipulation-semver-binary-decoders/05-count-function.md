# Count Function

**155. Count Function**

```javascript
const count = (() => {
  let c = 0;
  const fn = () => ++c;
  fn.reset = () => {
    c = 0;
  };
  return fn;
})();
```

