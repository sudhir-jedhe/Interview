# Provide an example of a curry function and clarify why this syntax can be advantageous.

### 31. **Provide an example of a curry function and clarify why this syntax can be advantageous.**

Currying transforms a function that takes multiple arguments into a series of functions that each take one argument.

```javascript
function add(a) {
  return function (b) {
    return a + b;
  };
}

const add5 = add(5);
console.log(add5(3)); // 8
```

---

