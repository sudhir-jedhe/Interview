# Question 17: What is a higher-order function in JavaScript?

### Question 17: What is a higher-order function in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** A higher-order function (HOF) is a function that accepts one or more functions as arguments, returns a new function as its result, or both.
- **Detailed Explanation:**
- Taking functions as inputs enables customizable behavior (such as `Array.prototype.filter` or `addEventListener`).
- Returning functions enables function factories, closures, currying, and middleware wrappers.

- **Example:**

```javascript
// Returns a specialized function (Function Factory)
const multiplyBy = (factor) => (number) => number * factor;

const triple = multiplyBy(3);
console.log(triple(4)); // 12
```

- **Why Interviewers Ask It:** Higher-order functions connect directly to callbacks, closures, currying, decorators, and functional composition.

---

