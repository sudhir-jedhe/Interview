# 18. Implement your own `call()`

```javascript
Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;

  const key = Symbol();

  context[key] = this;

  const result = context[key](...args);

  delete context[key];

  return result;
};
```

---

