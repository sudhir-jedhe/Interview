# Implement the compose() and pipe() Polyfill

### 1. **Implement the `compose()` and `pipe()` Polyfill**

- **`compose()`**: Composes functions from right to left.
- **`pipe()`**: Composes functions from left to right.

#### Implementation

```javascript
// compose function: right-to-left
const compose = (...fns) => {
  return (x) => fns.reverse().reduce((acc, fn) => fn(acc), x);
};

// pipe function: left-to-right
const pipe = (...fns) => {
  return (x) => fns.reduce((acc, fn) => fn(acc), x);
};

// Example:
const add2 = x => x + 2;
const multiplyBy3 = x => x * 3;

const resultCompose = compose(add2, multiplyBy3);
const resultPipe = pipe(add2, multiplyBy3);

console.log(resultCompose(3)); // (3 * 3) + 2 = 11
console.log(resultPipe(3));   // (3 + 2) * 3 = 15
```

---

