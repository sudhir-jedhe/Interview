# Question 60: What is the difference between Object.freeze(), Object.seal(), and Object.pre

### Question 60: What is the difference between `Object.freeze()`, `Object.seal()`, and `Object.preventExtensions()`?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `preventExtensions()` blocks adding new properties; `seal()` also prevents deleting or reconfiguring existing properties; `freeze()` additionally makes existing data properties read-only—and all three operate **shallowly**.
- **Detailed Explanation:**
- **`Object.preventExtensions(obj)`:** Cannot add properties; can still edit or delete existing ones.
- **`Object.seal(obj)`:** Cannot add or delete properties (`configurable: false`); can still mutate existing writable values.
- **`Object.freeze(obj)`:** Cannot add, delete, or mutate own data properties (`writable: false`, `configurable: false`). Attempting mutations throws a `TypeError` in strict mode.

- **Example:**

```javascript
"use strict";
const cfg = Object.freeze({ port: 8080, nested: { debug: true } });
// cfg.port = 3000;      // TypeError (shallowly frozen)
cfg.nested.debug = false; // Succeeds! Nested object is NOT frozen
```

- **Interview Trap:** `const` prevents rebinding a variable identifier; `Object.freeze()` restricts mutations to an object's own top-level properties.

---

