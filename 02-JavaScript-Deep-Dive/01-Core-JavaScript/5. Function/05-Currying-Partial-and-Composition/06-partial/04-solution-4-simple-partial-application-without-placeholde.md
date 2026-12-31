# Solution 4: Simple Partial Application without Placeholder

### **Solution 4: Simple Partial Application without Placeholder**

```javascript
function partial(fn, ...presetArgs) {
  return function (...laterArgs) {
    return fn(...presetArgs, ...laterArgs);
  };
}

// Example function
function greet(greeting, name) {
  return `${greeting}, ${name}!`;
}

// Partially apply the first argument
const greetHello = partial(greet, "Hello");

console.log(greetHello("Alice"));  // Output: Hello, Alice!
```

- **Explanation:**
  - This version simply merges the `presetArgs` with the `laterArgs`, without using placeholders.
  - It works well when you know the order of the arguments and just want to partially apply some of them.

---

### **Summary of Different Approaches:**

1. **With Placeholders:**
   - You can use placeholders (like `partial.placeholder` or `_`) to mark spots for future arguments.
   - The function will replace placeholders with the arguments passed when the function is called.

2. **Without Placeholders:**
   - You can create a partial function by simply prepending preset arguments to the arguments passed later.

3. **Flexible Solutions:**
   - These implementations work for different use cases—some are more flexible, using placeholders for specific argument positions, while others focus on simple argument appending.

### **Final Thoughts:**

- The key benefit of partial application is that it lets you create new functions by fixing some arguments and leaving others to be supplied later. This can be useful in many scenarios, such as event handling or when you have reusable functions that just need some arguments pre-filled.

Let me know if you need further clarifications or more examples!
