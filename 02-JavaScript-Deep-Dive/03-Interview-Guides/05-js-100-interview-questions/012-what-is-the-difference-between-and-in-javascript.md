# Question 12: What is the difference between == and === in JavaScript?

### Question 12: What is the difference between `==` and `===` in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** `==` (loose/abstract equality) performs type coercion when operand types differ, whereas `===` (strict equality) compares both type and value without coercion.
- **Detailed Explanation:**
- If operands have different types, `===` immediately returns `false`.
- `==` follows the Abstract Equality Comparison algorithm—converting strings to numbers, booleans to numbers, and treating `null == undefined` as `true`.
- For objects, both `==` and `===` compare **reference identity**, not structural content.

- **Example:**

```javascript
console.log(42 == "42"); // true (coerces "42" to 42)
console.log(42 === "42"); // false (different types)
console.log(0 == false); // true
console.log(0 === false); // false
console.log({} === {}); // false (distinct object references)
```

- **Good Nuance:** `Object.is()` is a third comparison method that behaves like `===` except it treats `NaN` as equal to `NaN` and distinguishes `+0` from `-0`.

---

