# Question 36: Why do arrow functions have lexical this, and when should you avoid using an 

### Question 36: Why do arrow functions have lexical `this`, and when should you avoid using an arrow function?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Arrow functions lack their own `this` binding and resolve `this` from the enclosing lexical scope, which makes them ideal for callbacks inside methods but unsuitable as object methods, constructors, or dynamic event handlers.
- **Detailed Explanation:**
- Inside a class or object method, an arrow callback inherits the method's `this`, eliminating the need for `.bind(this)` or `const self = this`.
- `call()`, `apply()`, and `bind()` cannot override an arrow function's lexical `this`.

- **Example:**

```javascript
const team = {
  name: "Core",
  members: ["Ada", "Grace"],
  print() {
    // Good: arrow inherits `this === team` from `print()`
    this.members.forEach((m) => console.log(`${m} (${this.name})`));
  },
  // Bad: `this` is NOT `team`
  getName: () => this.name,
};
```

- **Design Rule:** Choose arrow functions when you want lexical `this` or concise callbacks—not simply to save keystrokes on object methods.

---

