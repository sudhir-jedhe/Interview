# Question 11: What are truthy and falsy values in JavaScript?

### Question 11: What are truthy and falsy values in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Falsy values evaluate to `false` when coerced in a boolean context; every other value in JavaScript is truthy.
- **Detailed Explanation:**
- There are only **8 falsy values** in JavaScript: `false`, `0`, `-0`, `0n` (BigInt zero), `""` (empty string), `null`, `undefined`, and `NaN`.
- Everything else is truthy—including empty arrays `[]`, empty objects `{}`, `"0"`, `"false"`, and negative numbers like `-1`.

- **Example:**

```javascript
if ([]) {
  console.log("Empty array is truthy!"); // Runs
}
if ("0") {
  console.log("Non-empty string '0' is truthy!"); // Runs
}
if ("") {
  console.log("Never runs (empty string is falsy)");
}
```

- **Interview Trap:** Do not confuse **"empty"** with **"falsy."** Empty arrays and empty objects are objects, so they are always truthy.

---

