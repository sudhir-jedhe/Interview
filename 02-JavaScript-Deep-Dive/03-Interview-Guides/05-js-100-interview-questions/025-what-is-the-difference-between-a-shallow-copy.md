# Question 25: What is the difference between a shallow copy and a deep copy in JavaScript?

### Question 25: What is the difference between a shallow copy and a deep copy in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** A shallow copy duplicates only top-level properties while sharing nested object references; a deep copy recursively creates independent clones of nested structures.
- **Detailed Explanation:**
- **Shallow Copy:** `{ ...obj }`, `[...arr]`, `Object.assign({}, obj)`, and `arr.slice()` copy only the outer container. Mutating nested objects affects both copies.
- **Deep Copy:** `structuredClone(obj)` natively clones nested objects, arrays, `Date`, `Map`, `Set`, and circular references. `JSON.parse(JSON.stringify(obj))` works only for plain JSON-compatible data.

- **Example:**

```javascript
const original = { user: { name: "Ada" } };

// Shallow copy
const shallow = { ...original };
shallow.user.name = "Grace";
console.log(original.user.name); // "Grace" (shared nested object)

// Deep copy
const deep = structuredClone(original);
deep.user.name = "Linus";
console.log(original.user.name); // "Grace" (independent)
```

- **Interview Trap:** Spread syntax (`...`) is never a deep-copy operator.

---

