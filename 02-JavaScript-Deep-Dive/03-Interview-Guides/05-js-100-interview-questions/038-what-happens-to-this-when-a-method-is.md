# Question 38: What happens to this when a method is detached from its object?

### Question 38: What happens to `this` when a method is detached from its object?

- **Category:** Code Output | **Level:** Intermediate
- **Direct Answer:** Detaching a regular method removes its object call site; invoking the detached reference as a plain function passes `undefined` as `this` in strict mode (or the global object in non-strict mode).
- **Detailed Explanation:**
- Methods do not permanently belong to the object they are defined on; `const fn = obj.method` copies only the function reference.
- This commonly causes bugs when passing object methods directly as callbacks (e.g., `setTimeout(user.getName, 100)` or `onClick={this.handleClick}`).

- **Example:**

```javascript
"use strict";
const user = {
  name: "Ada",
  getName() {
    return this.name;
  },
};

const detached = user.getName;
// detached(); // TypeError: Cannot read properties of undefined (reading 'name')

// Fixes:
const bound = user.getName.bind(user);
console.log(bound()); // "Ada"
```

- **Interview Signal:** Always explain that the invocation expression (`user.getName()` vs. `detached()`), not the function definition, determines `this`.

---

