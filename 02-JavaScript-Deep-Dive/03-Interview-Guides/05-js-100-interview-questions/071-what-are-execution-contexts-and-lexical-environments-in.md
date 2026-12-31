# Question 71: What are execution contexts and lexical environments in JavaScript, and how d

### Question 71: What are execution contexts and lexical environments in JavaScript, and how do they relate to scope?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** An **execution context** tracks active runtime execution state (call stack frame, `this` binding, current instruction), while a **lexical environment** is the specification structure holding identifier bindings and an outer environment reference used for lexical scope resolution.
- **Detailed Explanation:**
- Each lexical environment contains an **Environment Record** (storing local variables, parameters, and function declarations) and a `[[OuterEnv]]` pointer to its enclosing lexical environment.
- Identifier lookup walks the `[[OuterEnv]]` chain outward until a matching binding is found or `null` is reached (`ReferenceError`).
- Blocks (`{ let x = 1; }`) create a new lexical environment without pushing a new function execution context onto the call stack.

- **Example:**

```javascript
const a = 1; // Global Environment Record
function outer() {
  const b = 2; // outer's Function Environment Record -> outer: Global
  return function inner() {
    // inner's Environment Record -> outer: outer's Environment Record
    return a + b;
  };
}
```

- **Interview Depth:** Distinguish execution contexts (dynamic call-stack mechanics) from lexical environments (static scope chains that outlive execution contexts via closures).

---

