# Currying

### 2. **Currying**

Currying is a functional programming technique that involves transforming a function that takes multiple arguments into a sequence of functions that each take one argument.

#### Example

```javascript
function add(a) {
  return function(b) {
    return a + b;
  };
}

const add5 = add(5);
console.log(add5(10)); // 15
console.log(add(3)(7)); // 10
```

Here, `add` returns a function that accepts the second argument and computes the sum.

---

