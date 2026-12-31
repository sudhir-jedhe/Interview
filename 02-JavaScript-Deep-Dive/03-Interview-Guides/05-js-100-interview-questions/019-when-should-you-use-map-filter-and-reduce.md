# Question 19: When should you use map(), filter(), and reduce() in JavaScript?

### Question 19: When should you use `map()`, `filter()`, and `reduce()` in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** Use `map()` to transform each element 1-to-1, `filter()` to select a subset of elements matching a condition, and `reduce()` to fold an array into a single accumulated value.
- **Detailed Explanation:**
- **`map(fn)`:** 1-to-1 projection; output length matches input length.
- **`filter(predicate)`:** Keeps elements where the callback returns a truthy value; output length is $\le$ input length.
- **`reduce(reducer, initialValue)`:** Carries an accumulator across elements to build a number, string, object, grouped map, or custom structure.

- **Example:**

```javascript
const nums = [1, 2, 3, 4];

const squares = nums.map((n) => n ** 2); // [1, 4, 9, 16]
const evens = nums.filter((n) => n % 2 === 0); // [2, 4]
const total = nums.reduce((acc, n) => acc + n, 0); // 10
```

- **Interview Signal:** Choose based on readability and intent—do not use `reduce()` to replace simple `map()`/`filter()` chains just because it technically can.

---

