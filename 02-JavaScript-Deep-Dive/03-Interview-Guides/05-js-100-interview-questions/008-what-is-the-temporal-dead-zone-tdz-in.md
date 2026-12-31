# Question 8: What is the Temporal Dead Zone (TDZ) in JavaScript?

### Question 8: What is the Temporal Dead Zone (TDZ) in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** The Temporal Dead Zone (TDZ) is the time span between entering a lexical scope and evaluating a `let`, `const`, or `class` declaration, during which accessing that binding throws a `ReferenceError`.
- **Detailed Explanation:**
- When execution enters a block, `let` and `const` bindings are registered in the scope's environment record, but they remain uninitialized until execution reaches the declaration statement.
- Unlike `var` (which defaults to `undefined`), reading or writing a variable in its TDZ fails immediately.

- **Example:**

```javascript
{
  // TDZ for `user` starts at the opening brace
  // console.log(user); // ReferenceError!
  let user = "Ada"; // TDZ ends here; `user` is initialized
  console.log(user); // "Ada"
}
```

- **Why It Matters:** The TDZ catches accidental use-before-initialization bugs early and enforces predictable, top-down variable initialization.

---

