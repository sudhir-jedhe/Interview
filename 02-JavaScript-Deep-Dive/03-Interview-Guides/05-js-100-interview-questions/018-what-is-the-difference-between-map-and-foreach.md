# Question 18: What is the difference between map() and forEach() in JavaScript?

### Question 18: What is the difference between `map()` and `forEach()` in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** `map()` transforms each element and returns a **new array** of the same length, whereas `forEach()` executes a callback for **side effects** and always returns `undefined`.
- **Detailed Explanation:**
- Use `map()` when you need a derived array of transformed items (and can chain further operations like `.filter()`).
- Use `forEach()` (or `for...of`) when performing side effects such as logging, DOM updates, or mutating external state.

- **Example:**

```javascript
const nums = [1, 2, 3];

const mapped = nums.map((n) => n * 2); // [2, 4, 6]
const iterated = nums.forEach((n) => n * 2); // undefined
```

- **Practical Rule:** Using `map()` solely for side effects while discarding its returned array miscommunicates intent; prefer `forEach()` or `for...of` instead.

---

