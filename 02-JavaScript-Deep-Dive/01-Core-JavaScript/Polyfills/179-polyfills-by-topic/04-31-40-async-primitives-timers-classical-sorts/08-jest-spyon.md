# Jest Spyon

**38. `jest.spyOn()**`

```javascript
function spyOn(obj, method) {
  const orig = obj[method],
    calls = [];
  if (typeof orig !== "function") throw new Error();
  obj[method] = function (...args) {
    calls.push(args);
    return orig.apply(this, args);
  };
  obj[method].calls = calls;
  obj[method].restore = () => {
    obj[method] = orig;
  };
  return obj[method];
}
```

