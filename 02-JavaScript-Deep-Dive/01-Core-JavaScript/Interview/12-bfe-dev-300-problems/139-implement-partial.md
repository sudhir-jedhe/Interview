# Implement _.partial()

### 139. Implement `_.partial()`

Partially applies arguments to a function, supporting `_` (placeholder) replacements.

```javascript
function partial(func, ...args) {
  return function (...nextArgs) {
    const fullArgs = args.map((arg) =>
      arg === partial.placeholder && nextArgs.length ? nextArgs.shift() : arg
    ).concat(nextArgs);

    return func.apply(this, fullArgs);
  };
}

partial.placeholder = Symbol();

```

---

