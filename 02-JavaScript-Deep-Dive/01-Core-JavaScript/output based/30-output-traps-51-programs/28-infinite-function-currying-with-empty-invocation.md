# Infinite Function Currying with Empty Invocation (10.47.36 PM.png)

### 9. Infinite Function Currying with Empty Invocation (`10.47.36 PM.png`)

```javascript
function sum(num1) {
  return function (num2) {
    if (num2 !== undefined) {
      return sum(num1 + num2);
    }
    return num1;
  };
}

const res = sum(1)(2)(3)(4)();
console.log(res); // 10

```

* **How it works:** Each chained call returning a function accumulates the arguments until an empty call `()` (where `num2 === undefined`) triggers the final accumulated value return.

---

