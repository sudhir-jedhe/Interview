# Implement Function.prototype.apply()

### 207. Implement `Function.prototype.apply()`

Calls a function with a given `this` value and arguments provided as an array (or an array-like object).

```javascript
Function.prototype.myApply = function (thisArg, argsArray) {
  const fn = this;
  if (typeof fn !== 'function') {
    throw new TypeError('Function.prototype.apply called on non-function');
  }

  const context = thisArg !== null && thisArg !== undefined ? Object(thisArg) : window;
  const fnSymbol = Symbol('fn');
  context[fnSymbol] = fn;

  let result;
  if (argsArray === null || argsArray === undefined) {
    result = context[fnSymbol]();
  } else if (typeof argsArray !== 'object' && typeof argsArray !== 'function') {
    throw new TypeError('CreateListFromArrayLike called on non-object');
  } else {
    result = context[fnSymbol](...Array.from(argsArray));
  }

  delete context[fnSymbol];
  return result;
};

```

---

