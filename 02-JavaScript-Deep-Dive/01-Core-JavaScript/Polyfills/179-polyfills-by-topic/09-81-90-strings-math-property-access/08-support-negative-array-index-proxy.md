# Support Negative Array Index (Proxy)

**88. Support Negative Array Index (`Proxy`)**

```javascript
function wrap(arr) {
  return new Proxy(arr, {
    get(target, prop, r) {
      const idx = +prop < 0 ? +prop + target.length : +prop;
      return Reflect.get(target, isNaN(+prop) ? prop : idx, r);
    },
    set(target, prop, val, r) {
      const idx = +prop < 0 ? +prop + target.length : +prop;
      if (idx < 0) throw new RangeError();
      return Reflect.set(target, isNaN(+prop) ? prop : idx, val, r);
    },
  });
}
```

