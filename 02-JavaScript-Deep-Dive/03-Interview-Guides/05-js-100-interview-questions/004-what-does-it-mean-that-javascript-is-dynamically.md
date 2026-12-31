# Question 4: What does it mean that JavaScript is dynamically typed?

### Question 4: What does it mean that JavaScript is dynamically typed?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** JavaScript is dynamically typed because variable bindings do not have a fixed declared type; types belong to values at runtime and can change upon reassignment.
- **Detailed Explanation:**
- You do not declare variables as `int` or `string`; a single variable can hold a number and later be reassigned to a string or object.
- This speeds up prototyping with minimal boilerplate, though type mismatches surface at runtime unless caught by static tooling like **TypeScript** or runtime schema validators.
- **Dynamic typing vs. coercion:** Dynamic typing governs what types a binding can hold over time; coercion is converting a value from one type to another during an operation.

- **Example:**

```javascript
let value = 10; // Currently holds a number
value = "ten"; // Valid: now holds a string
value = { n: 10 }; // Valid: now holds an object
```

- **Good Follow-up:** If asked whether JavaScript is "untyped," say **no**. JavaScript values have strict types; the language simply checks and manages them dynamically at runtime.

---

