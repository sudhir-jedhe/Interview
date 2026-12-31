# Solution 3: More Complex Example with Multiple Placeholders

### **Solution 3: More Complex Example with Multiple Placeholders**

```javascript
const _ = {}; // Placeholder symbol

function partial(fn, ...presetArgs) {
  return function (...laterArgs) {
    let args = [];
    let laterIndex = 0;

    // Loop through preset arguments and later arguments
    for (let i = 0; i < presetArgs.length; i++) {
      if (presetArgs[i] === _) {
        // If the argument is a placeholder, replace it with the later argument
        args.push(laterArgs[laterIndex++]);
      } else {
        // Otherwise, use the preset argument
        args.push(presetArgs[i]);
      }
    }

    // Return the function with all arguments combined
    return fn(...args, ...laterArgs.slice(laterIndex));
  };
}

// Example function that takes multiple arguments
function multiply(a, b, c) {
  return a * b * c;
}

// Partial function with placeholders
const multiplyBy10 = partial(multiply, 10, _, _);
console.log(multiplyBy10(5, 2)); // Output: 100 (10 * 5 * 2)

const add = partial((a, b, c) => a + b + c, _, 10, _);  // 2nd argument fixed to 10
console.log(add(5, 15)); // Output: 30 (5 + 10 + 15)
```

- **Explanation:**
  - This solution handles multiple placeholders (represented by `_`) in `presetArgs`.
  - When calling the partially applied function, placeholders are replaced with the provided arguments, and the remaining arguments are appended as needed.

---

