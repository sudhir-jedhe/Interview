# Question 13: What is type coercion in JavaScript? Explain implicit and explicit coercion

### Question 13: What is type coercion in JavaScript? Explain implicit and explicit coercion

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Type coercion is converting a value from one type to another; it is **explicit** when your code deliberately triggers it and **implicit** when JavaScript converts values automatically during an operation.
- **Detailed Explanation:**
- **Explicit Coercion:** Calling constructors/functions like `Number("42")`, `String(42)`, or `Boolean(val)`.
- **Implicit Coercion:** Triggered automatically by operators (`+`, `-`, `==`), conditional statements (`if`), or template literals.
- The `+` operator performs string concatenation if _either_ operand is a string, whereas `-`, `*`, and `/` always coerce operands to numbers.

- **Example:**

```javascript
// Explicit
const num = Number("42"); // 42

// Implicit
console.log(1 + "2"); // "12" (string concatenation)
console.log("6" - 1); // 5    (numeric subtraction)
console.log(true + 1); // 2    (true coerces to 1)
```

- **Interview Approach:** Always inspect the operator first when predicting coercion results—especially `+`, which is overloaded for both addition and string concatenation.

---

