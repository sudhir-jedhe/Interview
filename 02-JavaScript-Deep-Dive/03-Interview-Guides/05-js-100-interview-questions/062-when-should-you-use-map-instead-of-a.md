# Question 62: When should you use Map instead of a plain Object in JavaScript?

### Question 62: When should you use `Map` instead of a plain `Object` in JavaScript?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Use `Map` for dynamic key-value collections—especially when keys are objects/numbers, entries are frequently added/deleted, or `.size` and guaranteed insertion-order iteration matter; use plain objects for static-schema records and JSON serialization.
- **Detailed Explanation:**
- **Any Key Type:** `Map` keys can be objects, functions, or primitives without being coerced into strings (`obj[1]` and `obj["1"]` collide in plain objects).
- **No Prototype Collisions:** Plain objects inherit keys like `toString` or `constructor` unless created with `Object.create(null)`.
- **Ergonomics:** `Map` provides `map.size`, `map.has()`, `map.delete()`, `map.clear()`, and direct `for...of` iteration.

- **Example:**

```javascript
const nodeMeta = new WeakMap(); // Or Map when iteration is needed
const cache = new Map();
const keyObj = { id: 1 };

cache.set(keyObj, "cachedData");
console.log(cache.size); // 1
console.log(cache.get(keyObj)); // "cachedData"
```

- **Interview Heuristic:** Fixed structured record $\rightarrow$ `Object`. Dynamic lookup collection $\rightarrow$ `Map`.

---

