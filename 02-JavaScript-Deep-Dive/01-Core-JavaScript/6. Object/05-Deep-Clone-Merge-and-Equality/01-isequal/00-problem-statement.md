# Key Requirements

Your problem statement is to implement a deep equality check (similar to `_.isEqual` in lodash) for various data types, including primitives, objects, arrays, and handling circular references.

### **Key Requirements**

- Support for primitive values like strings, numbers, booleans, `null`, and `undefined`.
- Deep comparison of objects (including handling circular references).
- Arrays need to be compared element by element.
- Objects should be compared based on their **own properties**, not inherited ones.
- Handle circular references to avoid infinite recursion.

### **Steps for Solution**

1. **Primitive Values**: Directly compare them (e.g., `1 === 1` or `"hello" === "hello"`).
2. **Objects and Arrays**: Iterate through their keys and values, comparing them recursively.
3. **Circular References**: Use a `Map` to keep track of objects we've already compared. If an object is encountered again, we avoid further recursion (this can also be done using a `WeakMap`).
4. **Handle `null`**: `null` is an object in JavaScript, so special care is needed to differentiate between `null` and other objects.

### **Your Solutions**

Let's walk through the approaches you've outlined and finalize a complete solution.

