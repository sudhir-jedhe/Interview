# Create your own Function.prototype.call

### 61. Create your own `Function.prototype.call`

```javascript
Function.prototype.mycall = function (thisArg, ...args) {
  thisArg = thisArg !== null && thisArg !== undefined ? Object(thisArg) : window;

  const fnSymbol = Symbol('fn');
  thisArg[fnSymbol] = this;

  const result = thisArg[fnSymbol](...args);
  delete thisArg[fnSymbol];

  return result;
};

```

---

