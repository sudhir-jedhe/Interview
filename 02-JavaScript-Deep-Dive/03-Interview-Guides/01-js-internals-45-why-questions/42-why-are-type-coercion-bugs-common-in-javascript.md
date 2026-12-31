## **42. Why are type coercion bugs common in JavaScript?**

JavaScript is dynamically typed and performs implicit conversions in several operations.

```javascript
console.log("5" + 2); // "52"
console.log("5" - 2); // 3
console.log(true + 1); // 2
```

The same values can behave differently depending on the operator.

Prevention:

- Use strict equality.
- Validate external inputs.
- Convert types explicitly.
- Use TypeScript for static checking.
- Use runtime validation libraries for API responses.

# **8. Objects, Recursion and Rendering**

