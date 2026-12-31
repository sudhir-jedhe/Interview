# Once

**46. `\_.once()**`

```javascript
function once(fn) {
  let ran = false,
    res;
  return function (...args) {
    if (!ran) {
      ran = true;
      res = fn.apply(this, args);
    }
    return res;
  };
}
```

