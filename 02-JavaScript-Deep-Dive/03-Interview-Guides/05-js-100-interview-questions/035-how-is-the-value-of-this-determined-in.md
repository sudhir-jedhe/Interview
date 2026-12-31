# Question 35: How is the value of this determined in a regular JavaScript function?

### Question 35: How is the value of `this` determined in a regular JavaScript function?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** For a regular function, `this` is determined dynamically by its **call site**—whether invoked as a method, via `call`/`apply`/`bind`, with `new`, or as a standalone function.
- **Detailed Explanation:**

1. **Method Invocation (`obj.fn()`):** `this` is `obj` (the receiver before the dot).
2. **Explicit Binding (`fn.call(ctx)`, `fn.apply(ctx)`, `fn.bind(ctx)`):** `this` is set to `ctx`.
3. **Constructor Invocation (`new Fn()`):** `this` is the newly constructed instance.
4. **Plain Invocation (`fn()`):** `this` is `undefined` in strict mode (or the global object `window`/`globalThis` in non-strict scripts).

- **Example:**

```javascript
"use strict";
function showThis() {
  return this;
}
const obj = { name: "Ada", showThis };

console.log(obj.showThis()); // obj
console.log(showThis.call("ctx")); // "ctx"
console.log(showThis()); // undefined
```

- **Interview Shortcut:** Never guess `this` from where a regular function is defined—always inspect **how** it is invoked.

---

