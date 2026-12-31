# Question 39: How does the prototype chain work in JavaScript?

### Question 39: How does the prototype chain work in JavaScript?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** When a property is accessed on an object and not found as an own property, JavaScript follows the object's internal `[[Prototype]]` link upward from prototype to prototype until it finds the property or reaches `null`.
- **Detailed Explanation:**
- Inheritance in JavaScript is delegation-based: instances do not copy methods from `Array.prototype` or `Object.prototype`; they delegate property lookups along the chain.
- Assigning a property directly on an instance (`obj.prop = val`) creates an own property that **shadows** any inherited property of the same name without mutating the prototype.

- **Example:**

```javascript
const parent = {
  greet() {
    return "Hello";
  },
};
const child = Object.create(parent);
child.name = "Ada";

console.log(child.greet()); // "Hello" (found on parent via [[Prototype]])
console.log(Object.hasOwn(child, "name")); // true
console.log(Object.hasOwn(child, "greet")); // false
console.log("greet" in child); // true (checks full chain)
```

- **Avoid This Explanation:** Never say JavaScript copies prototype methods onto every instance—property lookup delegates dynamically along the chain.

---

