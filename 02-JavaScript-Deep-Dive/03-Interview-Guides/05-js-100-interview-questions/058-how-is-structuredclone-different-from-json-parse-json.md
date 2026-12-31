# Question 58: How is structuredClone() different from JSON.parse(JSON.stringify(...)) for d

### Question 58: How is `structuredClone()` different from `JSON.parse(JSON.stringify(...))` for deep copying?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `structuredClone()` uses the HTML structured clone algorithm to preserve circular references and built-in types like `Date`, `Map`, `Set`, `RegExp`, and `ArrayBuffer` that JSON corrupts or drops, though it still cannot clone functions, DOM nodes, or class prototypes.
- **Detailed Explanation:**
- **Supported by `structuredClone`:** Recursive objects/arrays, cyclic graphs, `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, `TypedArray`, `Blob`, and `Error`.
- **Throws `DataCloneError`:** Functions, Symbols, DOM nodes, and property descriptors/getters.
- Also accepts a `transfer` option (`structuredClone(buf, { transfer: [buf] })`) to move ownership of transferable objects in $O(1)$ time.

- **Example:**

```javascript
const original = { date: new Date(), set: new Set([1, 2]) };
original.self = original; // Circular reference

const cloned = structuredClone(original);
console.log(cloned.date instanceof Date); // true
console.log(cloned.self === cloned); // true
```

- **Interview Upgrade:** In immutable state management (like Redux/React), structural sharing (copying only changed paths) is often faster and more idiomatic than deep-cloning entire trees.

---

