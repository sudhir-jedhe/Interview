# Question 40: What is the difference between a function's prototype property and an object'

### Question 40: What is the difference between a function's `prototype` property and an object's prototype link?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `Constructor.prototype` is a regular object property on constructable functions used as the blueprint for instances created with `new`, whereas `[[Prototype]]` (inspected via `Object.getPrototypeOf(obj)`) is an object's actual internal inheritance link.
- **Detailed Explanation:**
- When you run `const u = new User()`, the engine sets `Object.getPrototypeOf(u) === User.prototype`.
- Plain object instances (`const u = {}`) do **not** have a `.prototype` property—they have an internal `[[Prototype]]` link pointing to `Object.prototype`.
- Arrow functions are not constructable and have no `.prototype` property.

- **Example:**

```javascript
function User() {}
const u = new User();

console.log(Object.getPrototypeOf(u) === User.prototype); // true
console.log(u.prototype); // undefined
```

- **Interview Trap:** Saying _"every object has a `.prototype` property"_ is false; every ordinary object has an internal `[[Prototype]]` link, while `.prototype` exists on constructable functions/classes.

---

