# Implement memoizeOne()

### 122. Implement `memoizeOne()`

Memoizes only the most recent function call based on custom or default shallow equality checks.

```javascript
function defaultEquality(a, b) {
  if (a.length !== b.length) return false;
  return a.every((item, i) => Object.is(item, b[i]));
}

function memoizeOne(fn, isEqual = defaultEquality) {
  let lastThis = null;
  let lastArgs = null;
  let lastResult = null;
  let hasCalled = false;

  return function (...args) {
    if (hasCalled && this === lastThis && lastArgs && isEqual(args, lastArgs)) {
      return lastResult;
    }

    lastThis = this;
    lastArgs = args;
    lastResult = fn.apply(this, args);
    hasCalled = true;

    return lastResult;
  };
}

```

---

