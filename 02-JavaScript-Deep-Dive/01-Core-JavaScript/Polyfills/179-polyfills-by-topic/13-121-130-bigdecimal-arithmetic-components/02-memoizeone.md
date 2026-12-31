# Memoizeone

**122. `memoizeOne()**`

```javascript
function memoizeOne(fn, isEqual = (a, b) => a === b) {
  let lastThis,
    lastArgs,
    lastRes,
    called = false;
  return function (...args) {
    if (
      called &&
      lastThis === this &&
      args.length === lastArgs.length &&
      args.every((a, i) => isEqual(a, lastArgs[i]))
    ) {
      return lastRes;
    }
    lastRes = fn.apply(this, args);
    lastThis = this;
    lastArgs = args;
    called = true;
    return lastRes;
  };
}
```

