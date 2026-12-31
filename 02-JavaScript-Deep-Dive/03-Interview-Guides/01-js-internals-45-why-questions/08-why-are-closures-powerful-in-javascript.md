# Why are closures powerful in JavaScript?

## **8. Why are closures powerful in JavaScript?**

A closure allows a function to retain access to variables from its lexical environment even after the outer function finishes.

```javascript
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

Why useful?

- Private state.
- Data encapsulation.
- Memoization.
- Debouncing.
- Event handlers.
- Custom hooks.

