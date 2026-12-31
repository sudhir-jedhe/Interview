# Question 5: What is the difference between var, let, and const in JavaScript?

### Question 5: What is the difference between `var`, `let`, and `const` in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** `var` is function-scoped and allows redeclaration; `let` and `const` are block-scoped, and `const` additionally prevents reassignment of the variable binding.
- **Detailed Explanation:**
- **`var`:** Function-scoped (or global in classic scripts), can be redeclared and reassigned, and is initialized to `undefined` during environment setup.
- **`let`:** Block-scoped (`{ ... }`), cannot be redeclared in the same scope, can be reassigned, and stays uninitialized in the Temporal Dead Zone (TDZ) until evaluated.
- **`const`:** Block-scoped, must be initialized upon declaration, cannot be reassigned, and also has a TDZ. Note that `const` prevents _rebinding_, not _mutation_ of an object's internal properties.

- **Example:**

```javascript
if (true) {
  var x = 1;
  let y = 2;
  const z = { name: "Ada" };
  z.name = "Grace"; // Valid: mutating property, not reassigning z
}
console.log(x); // 1 (leaked out of block)
// console.log(y); // ReferenceError: y is not defined
```

- **Practical Default:** Use `const` by default, `let` when a binding must be reassigned, and know `var` for reading legacy code and answering interview questions.

---

