# Question 22: What are template literals in JavaScript, and how are they different from nor

### Question 22: What are template literals in JavaScript, and how are they different from normal strings?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Template literals use backticks (```) and support embedded expressions (`${...}`), multiline strings without escape sequences, and custom tagged template functions.
- **Detailed Explanation:**
- Any valid JavaScript expression—not just variable names—can be evaluated inside `${...}`.
- Line breaks inside backticks are preserved literally in the resulting string.
- Tagged templates (`tag`...``) pass literal string chunks and evaluated expressions to a function for sanitization, localization, or DSLs (like `styled-components`or`gql`).

- **Example:**

```javascript
const item = "Book";
const price = 15;
const qty = 2;

const receipt = `Item: ${item}
Total: $${price * qty}`;
```

- **Interview Distinction:** Template interpolation evaluates full JavaScript expressions, not mere variable substitution.

---

