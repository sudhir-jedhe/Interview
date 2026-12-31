# Question 7: What is hoisting in JavaScript?

### Question 7: What is hoisting in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Hoisting describes how declarations are registered in scope before code executes: function declarations are initialized early, `var` is initialized to `undefined`, and `let`, `const`, and `class` remain uninitialized until their declaration line runs.
- **Detailed Explanation:**
- Saying _"JavaScript physically moves code to the top"_ is a mental shortcut. In reality, the engine creates scope bindings during the creation/environment-setup phase before executing statements line by line.
- Function declarations are fully initialized during setup and can be invoked before their source position.
- `var` bindings are initialized to `undefined`, whereas `let`/`const`/`class` bindings exist in scope but throw a `ReferenceError` if accessed before evaluation.

- **Example:**

```javascript
sayHi(); // "Hi!" (Function declaration is initialized early)
function sayHi() {
  console.log("Hi!");
}

console.log(a); // undefined
var a = 1;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 2;
```

- **Better Interview Answer:** Explain the observable behavior of environment setup and initialization states rather than repeating only _"declarations are moved to the top."_

---

