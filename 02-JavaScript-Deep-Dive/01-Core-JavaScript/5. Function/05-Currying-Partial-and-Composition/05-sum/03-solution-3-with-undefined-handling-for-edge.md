# Solution 3: With undefined Handling for Edge Cases

### **Solution 3: With `undefined` Handling for Edge Cases**

```javascript
function sum(num) {
  const func = function(num2) {
    return num2 !== undefined ? sum(num + num2) : num; // Handle the case when no number is passed.
  };

  func.valueOf = () => num;
  return func;
}

// Usage:
console.log(sum(1)(2)(3) == 6); // true
console.log(sum(1)(0)(3) == 4); // true (now handles zero correctly)
```

- **Explanation**:
  - This is a slightly modified version of the first solution, where we explicitly check if `num2` is `undefined`. This prevents issues when `sum(1)(0)(3)` is called, as it would ensure that `0` is treated as a valid number rather than stopping the recursion prematurely.
  - This fix ensures that calling `sum(1)(0)(3)` returns `4`, not `1`.

