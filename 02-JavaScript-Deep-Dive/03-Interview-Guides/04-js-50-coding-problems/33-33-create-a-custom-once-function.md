# Create a custom once() function

## **33. Create a custom once() function**

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      result = fn.apply(this, args);
      called = true;
    }

    return result;
  };
}

const initialize = once(() => {
  console.log("Initialized");
  return 100;
});

console.log(initialize()); // Initialized, 100
console.log(initialize()); // 100
console.log(initialize()); // 100
```

**Optimization:** Decide whether an exception should allow another execution. If the function must execute at most once regardless of success, set `called = true` before invoking it.

