# Solution 2: Simplified with arguments

### **Solution 2: Simplified with `arguments`**

```javascript
function partial(func, ...presetArgs) {
  return function () {
    let mergedArguments = [];
    let i = 0;

    // Merge preset arguments with later arguments
    presetArgs.forEach(el => {
      mergedArguments.push(el === partial.placeholder ? arguments[i++] : el);
    });

    // Append remaining arguments from the later arguments
    mergedArguments = [
      ...mergedArguments,
      ...Array.from(arguments).slice(i),
    ];

    // Call the original function with the merged arguments
    return func.apply(this, mergedArguments);
  };
}

partial.placeholder = Symbol();

// Example usage
const func = (...args) => args;
const partialFunc = partial(func, 1, partial.placeholder, 3);

console.log(partialFunc(2)); // Output: [1, 2, 3]
```

- **Explanation:**
  - This version uses the `arguments` object inside the returned function to capture the remaining arguments.
  - It merges `presetArgs` and the `arguments` object, filling in placeholders with the later provided arguments.

---

