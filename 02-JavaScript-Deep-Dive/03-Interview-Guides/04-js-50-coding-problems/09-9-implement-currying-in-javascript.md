# Implement currying in JavaScript

## **9. Implement currying in JavaScript**

**Problem:** Convert a function taking multiple arguments into a sequence of single-argument calls.

```javascript
function add(a, b, c) {
  return a + b + c;
}

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3));
// 6
```

It also supports grouped arguments:

```javascript
console.log(curriedAdd(1, 2)(3));
// 6
```

**Real-world use:**

```javascript
const multiply = (a, b) => a * b;

const multiplyByTwo = curry(multiply)(2);

console.log(multiplyByTwo(5)); // 10
```

**Complexity:** O(n) argument accumulation for n arguments.

