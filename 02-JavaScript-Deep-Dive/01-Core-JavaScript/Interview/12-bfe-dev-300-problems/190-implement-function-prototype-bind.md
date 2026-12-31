# Implement Function.prototype.bind()

### 190. Implement `Function.prototype.bind()`

Creates a new function bound to the provided context and partially applied arguments, with full support for the `new` operator.

```javascript
Function.prototype.myBind = function (thisArg, ...boundArgs) {
  const targetFn = this;
  if (typeof targetFn !== 'function') {
    throw new TypeError('Function.prototype.bind - what is trying to be bound is not callable');
  }

  function boundFunction(...callArgs) {
    // If invoked as a constructor using 'new', use the newly created instance as this
    const isConstruct = this instanceof boundFunction;
    const context = isConstruct ? this : thisArg;

    return targetFn.apply(context, boundArgs.concat(callArgs));
  }

  // Preserve prototype chain for instances created via 'new boundFunction()'
  if (targetFn.prototype) {
    boundFunction.prototype = Object.create(targetFn.prototype);
  }

  return boundFunction;
};

```

