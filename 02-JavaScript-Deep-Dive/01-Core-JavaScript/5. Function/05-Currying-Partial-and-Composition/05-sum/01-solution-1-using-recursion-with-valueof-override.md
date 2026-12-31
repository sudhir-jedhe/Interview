# Solution 1: Using Recursion with valueOf Override

### **Solution 1: Using Recursion with `valueOf` Override**

```javascript
function sum(num) {
  const func = function(num2) {
    // If a second number is passed, recursively call sum with the new total.
    return num2 !== undefined ? sum(num + num2) : num;
  };

  func.valueOf = () => num; // Override the valueOf method to return the current sum.
  return func;
}

// Usage:
console.log(sum(1)(2)(3) == 6); // true
console.log(sum(5)(-1)(2) == 6); // true
console.log(sum(1)(2) == 3); // true
```

- **Explanation**:
  - The `sum` function returns a function `func` that keeps adding numbers until `undefined` is passed (via the absence of an argument).
  - **Recursion** is used to continue the summing process: each time a number is passed, it adds to the accumulated sum and calls itself recursively.
  - The `valueOf` method is overridden to return the current sum when the function is coerced into a primitive value (i.e., when compared with a number). This makes it possible to use the sum function in expressions like `sum(1)(2)(3) == 6`.
  - This solution provides a way to repeatedly call `sum`, and the recursion stops once no arguments are passed.

