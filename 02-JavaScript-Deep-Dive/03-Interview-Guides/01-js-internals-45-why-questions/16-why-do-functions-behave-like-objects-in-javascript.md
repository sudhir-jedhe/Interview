## **16. Why do functions behave like objects in JavaScript?**

Functions are first-class objects.

They can:

- Be assigned to variables.
- Be passed as arguments.
- Be returned from other functions.
- Have properties.
- Be stored in arrays and objects.

```javascript
function greet() {
  return "Hello";
}

greet.message = "Welcome";

console.log(greet.message);
```

This makes higher-order functions, callbacks, closures, and functional programming possible.

# **3. Prototypes and Data Structures**

