# Question 16: What is a callback function in JavaScript?

### Question 16: What is a callback function in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** A callback is a function passed as an argument to another function so the receiving function can invoke it later or during its execution.
- **Detailed Explanation:**
- Because functions are first-class values in JavaScript, they can be passed into higher-order functions like array methods, event listeners, and asynchronous APIs.
- Callbacks can be executed **synchronously** (e.g., `Array.prototype.map`) or **asynchronously** (e.g., `setTimeout`, DOM events).

- **Example:**

```javascript
// Synchronous callback
const doubled = [1, 2, 3].map(function (n) {
  return n * 2;
});

// Asynchronous callback
setTimeout(() => {
  console.log("Executed later");
}, 100);
```

- **Important Distinction:** A callback is **not** automatically asynchronous. Methods like `map`, `filter`, and `forEach` execute their callbacks synchronously before returning.

---

