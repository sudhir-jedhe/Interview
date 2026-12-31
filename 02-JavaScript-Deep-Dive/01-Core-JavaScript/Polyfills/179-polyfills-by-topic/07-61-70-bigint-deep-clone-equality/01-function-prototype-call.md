# Function Prototype Call

**61. `Function.prototype.call**`

```javascript
Function.prototype.myCall = function (thisArg, ...args) {
  const ctx = thisArg != null ? Object(thisArg) : window;
  const sym = Symbol();
  ctx[sym] = this;
  const res = ctx[sym](...args);
  delete ctx[sym];
  return res;
};
```

