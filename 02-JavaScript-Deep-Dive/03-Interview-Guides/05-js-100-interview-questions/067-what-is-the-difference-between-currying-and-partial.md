# Question 67: What is the difference between currying and partial application in JavaScript

### Question 67: What is the difference between currying and partial application in JavaScript?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** **Currying** transforms an $n$-argument function into a chain of $n$ unary (single-argument) functions (`f(a)(b)(c)`), whereas **partial application** pre-fills some arguments upfront and returns a function accepting the remaining arguments at once.
- **Detailed Explanation:**
- Currying always breaks arity down into single-argument steps.
- Partial application fixes $k$ arguments out of $n$ and takes the remaining $n - k$ arguments in a single call (e.g., via `fn.bind(null, arg1, arg2)`).

- **Example:**

```javascript
// Currying: one argument per call
const curriedAdd = (a) => (b) => (c) => a + b + c;
console.log(curriedAdd(1)(2)(3)); // 6

// Partial application: fixes first argument, takes rest together
const add = (a, b, c) => a + b + c;
const addTen = add.bind(null, 10);
console.log(addTen(2, 3)); // 15
```

- **Interview Trap:** Simply returning a function is a closure, not necessarily currying—currying specifically restructures multi-argument application into unary steps.

---

