# Question 42: How are JavaScript classes related to constructor functions and prototypes?

### Question 42: How are JavaScript classes related to constructor functions and prototypes?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** ES6 classes provide structured syntax and stricter semantics over JavaScript's prototype-based object model; instance methods still live on `Class.prototype` and `extends` still links prototype chains.
- **Detailed Explanation:**
- Calling classes _"just syntax sugar"_ omits important runtime rules enforced by `class`:
- Class constructors throw a `TypeError` if invoked without `new`.
- All code inside a `class` body executes in **strict mode** automatically.
- Methods defined in the class body are **non-enumerable** by default.
- Private fields (`#field`) provide true engine-enforced encapsulation, not prototype properties.

- **Example:**

```javascript
class Animal {
  #secret = "hidden";
  speak() {
    return this.#secret;
  }
}
console.log(typeof Animal); // "function"
console.log(typeof Animal.prototype.speak); // "function"
```

- **Good Follow-up:** JavaScript did not switch to classical inheritance—under the hood, the runtime remains 100% prototype-based.

---

