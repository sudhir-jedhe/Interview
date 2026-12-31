# Solution 1: Using partial.placeholder

### **Solution 1: Using `partial.placeholder`**

```javascript
const partial = function(func, ...presetArgs) {
  return function (...laterArgs) {
    const args = [];
    let i = 0;

    // Iterate over the preset arguments and later arguments
    presetArgs.forEach(arg => {
      if (arg === partial.placeholder) {
        args.push(laterArgs[i++]);
      } else {
        args.push(arg);
      }
    });

    // Append the remaining arguments after the preset arguments
    return func(...args, ...laterArgs.slice(i));
  };
};

partial.placeholder = Symbol();

// Example function that takes multiple arguments
const func = (...args) => args;

const func123 = partial(func, 1, 2, 3);
console.log(func123(4));  // Output: [1, 2, 3, 4]
```

- **Explanation:**
  - This implementation uses a `placeholder` symbol to mark positions where arguments should be provided later.
  - The function `partial()` returns a new function where arguments are applied, and placeholders are replaced with the provided arguments when the function is called.

---

