# 19. Implement your own `apply()`

```javascript
Function.prototype.myApply = function (context, args = []) {
  context = context || globalThis;

  const key = Symbol();

  context[key] = this;

  const result = context[key](...args);

  delete context[key];

  return result;
};
```

---

