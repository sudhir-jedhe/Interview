# Implement pipe() and compose() functions

## **27. Implement pipe() and compose() functions**

**Pipe:** Executes functions from left to right.

**Compose:** Executes functions from right to left.

```javascript
const add = (x) => x + 2;
const multiply = (x) => x * 3;
const subtract = (x) => x - 1;

function pipe(...functions) {
  return (initialValue) =>
    functions.reduce((value, fn) => fn(value), initialValue);
}

function compose(...functions) {
  return (initialValue) =>
    functions.reduceRight((value, fn) => fn(value), initialValue);
}

console.log(pipe(add, multiply, subtract)(5));

// (5 + 2) * 3 - 1 = 20

console.log(compose(add, multiply, subtract)(5));

// ((5 - 1) * 3) + 2 = 14
```

**Senior follow-up:** How would you support asynchronous functions?

```javascript
function pipeAsync(...functions) {
  return (initialValue) =>
    functions.reduce(
      (promise, fn) => promise.then(fn),
      Promise.resolve(initialValue),
    );
}
```

