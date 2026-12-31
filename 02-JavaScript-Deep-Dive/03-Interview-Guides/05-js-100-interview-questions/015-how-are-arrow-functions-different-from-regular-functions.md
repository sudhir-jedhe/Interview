# Question 15: How are arrow functions different from regular functions in JavaScript?

### Question 15: How are arrow functions different from regular functions in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** Arrow functions offer concise syntax and bind `this` lexically from their surrounding scope; unlike regular functions, they lack their own `this`, `arguments` object, `prototype`, and constructor capability (`new`).
- **Detailed Explanation:**
- **Lexical `this`:** Arrow functions do not create their own `this` binding; they inherit `this` from the enclosing lexical scope.
- **No `arguments`:** They do not have an `arguments` object (use rest parameters `...args` instead).
- **Not Constructable:** Calling an arrow function with `new` throws a `TypeError`.

- **Example:**

```javascript
const counter = {
  count: 0,
  // Regular method gets `this === counter`
  start() {
    // Arrow callback inherits `this` from `start()`
    setTimeout(() => {
      this.count++;
      console.log(this.count); // 1
    }, 10);
  },
  // Trap: arrow method captures outer/global `this`, NOT `counter`
  broken: () => console.log(this.count),
};
```

- **Interview Trap:** Never use an arrow function as an object method solely for shorter syntax if the method relies on `this` pointing to that object.

---

