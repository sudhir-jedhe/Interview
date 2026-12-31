# Question 10: How does the typeof operator work in JavaScript, and what are its common quir

### Question 10: How does the `typeof` operator work in JavaScript, and what are its common quirks?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** `typeof` returns a lowercase string identifying the operand's type, with notable quirks including `typeof null === "object"`, `typeof [] === "object"`, and `typeof function(){} === "function"`.
- **Detailed Explanation:**
- Standard return values are `"string"`, `"number"`, `"boolean"`, `"undefined"`, `"bigint"`, `"symbol"`, `"function"`, and `"object"`.
- Because arrays, dates, regexes, and `null` all yield `"object"`, `typeof` alone cannot distinguish specific object subtypes.

- **Example:**

```javascript
console.log(typeof "abc"); // "string"
console.log(typeof NaN); // "number" (quirk: NaN is numeric type)
console.log(typeof null); // "object" (historical bug)
console.log(typeof [1, 2]); // "object"
console.log(Array.isArray([])); // true (proper array check)
console.log(typeof (() => {})); // "function"
```

- **Interview Habit:** Treat `typeof` as a coarse primitive/function check, not a complete runtime type-inspection system.

---

