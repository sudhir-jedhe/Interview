# Solution 2: Use an initial multi-argument function

### **Solution 2: Use an initial multi-argument function**

A good composition utility can pass multiple arguments to its first function.

```javascript
function pipe(...fns) {
  return function (...args) {
    if (fns.length === 0) return args[0];

    return fns.slice(1).reduce(
      (result, fn) => fn(result),
      fns[0].apply(this, args)
    );
  };
}
```

Usage:

```javascript
const pipeline = pipe(
  add,
  value => value * 3
);

console.log(pipeline(10, 5));
// 45
```

