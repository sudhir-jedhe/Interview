# Using Math.max to find max value in an array

### 9. Using `Math.max` to find max value in an array

```javascript
const numbers = [12, 5, 8, 130, 44];

// Modern ES6 spread syntax:
const max1 = Math.max(...numbers);

// Legacy ES5 Function.prototype.apply:
const max2 = Math.max.apply(null, numbers);

// For very large arrays (>65,000 items) where arguments blow the stack:
const max3 = numbers.reduce((acc, curr) => Math.max(acc, curr), -Infinity);

```

---

