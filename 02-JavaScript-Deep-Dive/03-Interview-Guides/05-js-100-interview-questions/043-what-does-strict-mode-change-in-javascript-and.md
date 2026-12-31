# Question 43: What does strict mode change in JavaScript, and when is it enabled automatica

### Question 43: What does strict mode change in JavaScript, and when is it enabled automatically?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** Strict mode (`"use strict"`) opts code into safer semantics that turn silent mistakes into explicit errors; it is enabled automatically inside **ES modules** and **class bodies**.
- **Detailed Explanation:**
- Assigning to an undeclared variable throws a `ReferenceError` instead of creating an accidental global variable.
- Standalone function calls receive `this === undefined` rather than defaulting to `window`/`globalThis`.
- Writing to non-writable or getter-only properties throws a `TypeError` instead of failing silently.
- Duplicate parameter names and the `with` statement are syntax errors.

- **Example:**

```javascript
"use strict";
function test() {
  console.log(this); // undefined (would be globalThis in sloppy mode)
  // undeclaredVar = 10; // ReferenceError
}
test();
```

- **Interview Nuance:** Strict mode is a safety and correctness mechanism, not a performance optimization flag.

---

