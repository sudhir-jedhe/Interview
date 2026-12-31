# Solution 2: Using Symbol.toPrimitive (Alternative to valueOf)

### **Solution 2: Using Symbol.toPrimitive (Alternative to `valueOf`)**

```javascript
function sum(num) {
  const fn = (b) => sum(num + b);
  fn[Symbol.toPrimitive] = () => num;
  return fn;
}

// Usage:
console.log(sum(1)(2)(3) == 6); // true
console.log(sum(5)(-1)(2) == 6); // true
console.log(sum(1)(2) == 3); // true
```

- **Explanation**:
  - This version uses `Symbol.toPrimitive` to control how the object (in this case, the function) is converted to a primitive value.
  - Instead of overriding `valueOf`, we override the `Symbol.toPrimitive` method. This method is called whenever JavaScript needs to convert the object to a primitive type, for example, when it needs to compare the value or use it in a numerical expression.
  - The logic inside `Symbol.toPrimitive` is similar to `valueOf`, but it allows more control over different types of coercions (e.g., string vs number).

