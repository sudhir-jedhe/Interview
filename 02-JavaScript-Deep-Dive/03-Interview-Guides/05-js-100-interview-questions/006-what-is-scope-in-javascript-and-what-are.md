# Question 6: What is scope in JavaScript, and what are global, function, and block scope?

### Question 6: What is scope in JavaScript, and what are global, function, and block scope?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Scope determines where variables and functions are accessible in code; JavaScript uses lexical scoping divided into global, function, and block scopes.
- **Detailed Explanation:**
- Inner scopes can look outward to access identifiers in enclosing lexical scopes, while outer scopes cannot reach into inner scopes.
- **Global Scope:** Identifiers declared at the top level, accessible throughout the script or module environment.
- **Function Scope:** Variables declared with `var` and local parameters/declarations accessible anywhere inside that function.
- **Block Scope:** Variables declared with `let`, `const`, and `class` restricted to `{ ... }` blocks such as `if`, `for`, and `while`.

- **Example:**

```javascript
const globalVar = "global";

function outer() {
  var functionVar = "function";
  if (true) {
    let blockVar = "block";
    console.log(globalVar, functionVar, blockVar); // All accessible
  }
  // console.log(blockVar); // ReferenceError
}
```

- **Interview Connection:** Scope forms the foundation for understanding closures, variable shadowing, the Temporal Dead Zone, and why `var` differs from `let`/`const`.

---

