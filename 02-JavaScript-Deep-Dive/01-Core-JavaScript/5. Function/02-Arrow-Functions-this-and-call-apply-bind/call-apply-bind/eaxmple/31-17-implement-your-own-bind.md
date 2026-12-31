# 17. Implement your own `bind()`

```javascript
Function.prototype.myBind = function (context, ...args) {
  const fn = this;

  return function (...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};
```

This is a common coding interview question. (A production-ready polyfill also needs to handle constructor calls with `new`.)

---

