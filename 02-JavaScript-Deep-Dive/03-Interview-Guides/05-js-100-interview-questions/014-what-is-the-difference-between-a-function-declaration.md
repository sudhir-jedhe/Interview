# Question 14: What is the difference between a function declaration and a function expressi

### Question 14: What is the difference between a function declaration and a function expression?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** A function declaration defines a named function statement that is initialized before execution begins, whereas a function expression creates a function inside an expression and follows the initialization rules of its containing variable.
- **Detailed Explanation:**
- **Function Declaration:** Begins with the `function` keyword as a standalone statement (`function greet() {}`). It is hoisted and initialized during scope creation.
- **Function Expression:** Assigns a function to a variable or passes it as a value (`const greet = function() {};` or `const greet = () => {};`). If assigned to `let` or `const`, it cannot be called before that line executes.

- **Example:**

```javascript
declared(); // "Works!"
function declared() {
  console.log("Works!");
}

// expressed(); // ReferenceError (in TDZ)
const expressed = function namedExpr() {
  console.log("Works after initialization");
};
```

- **Common Interview Follow-up:** The key difference is not whether the function has a name—function expressions can also be named (useful for recursion and stack traces).

---

