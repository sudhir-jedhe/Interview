# Problem Statement

To combine **infinite currying** (calling a function repeatedly with parentheses like `calc(2)(3)`) with **method chaining** (calling named methods like `.add()`, `.sub()`, `.mul()`), you create an object or function that exposes chainable methods and continuously returns itself or a clone of itself until an extraction trigger (like `.value()` or `valueOf`) is called.

Here are the two best ways to implement this pattern:

---

