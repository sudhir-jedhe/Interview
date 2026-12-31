# Question 61: What are JavaScript property descriptors, and what do writable, enumerable, a

### Question 61: What are JavaScript property descriptors, and what do `writable`, `enumerable`, and `configurable` control?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** Property descriptors define metadata for an object's own property: `writable` controls value reassignment, `enumerable` controls visibility in `Object.keys()` and `for...in`, and `configurable` controls property deletion and descriptor changes.
- **Detailed Explanation:**
- **Data Descriptors** have `value`, `writable`, `enumerable`, and `configurable`.
- **Accessor Descriptors** replace `value`/`writable` with `get` and `set` functions.
- Properties added via normal assignment (`obj.a = 1`) default all three flags to `true`, whereas properties created via `Object.defineProperty()` default omitted flags to `false`.

- **Example:**

```javascript
const user = {};
Object.defineProperty(user, "id", {
  value: 42,
  writable: false,
  enumerable: false,
  configurable: false,
});
console.log(Object.keys(user)); // [] (not enumerable)
```

- **Why It Matters:** Descriptors explain how `Object.freeze()`, `Object.seal()`, non-enumerable class methods, and reactive getters/setters work under the hood.

---

