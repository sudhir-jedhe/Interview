# What is this in JavaScript?

### 10. What is `this` in JavaScript?

`this` is a keyword representing the execution context of a function. Its value is determined **by how a function is called**, not where it is defined (with the exception of arrow functions):

* **Default Binding**: In non-strict mode, a plain function call points `this` to the global object (`window` or `global`). In strict mode (`'use strict'`), it is `undefined`.
* **Implicit Binding**: When invoked as a method of an object (`obj.method()`), `this` refers to `obj`.
* **Explicit Binding**: Set directly via `.call()`, `.apply()`, or `.bind()`.
* **`new` Binding**: When called with `new MyConstructor()`, `this` binds to the newly created instance.
* **Lexical Binding (Arrow Functions)**: Arrow functions do not bind their own `this`. They inherit `this` from their enclosing lexical scope at creation time.

---

