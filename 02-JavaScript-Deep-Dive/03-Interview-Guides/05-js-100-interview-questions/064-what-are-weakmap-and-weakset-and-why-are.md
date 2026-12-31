# Question 64: What are WeakMap and WeakSet, and why are they useful for object-associated m

### Question 64: What are `WeakMap` and `WeakSet`, and why are they useful for object-associated metadata?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `WeakMap` and `WeakSet` hold weak references to their keys/items, allowing garbage collection to reclaim those objects when no strong references remain elsewhere—preventing memory leaks when attaching metadata to DOM nodes or external objects.
- **Detailed Explanation:**
- Keys must be garbage-collectable values (objects or non-registered Symbols).
- Because garbage collection runs non-deterministically, weak collections deliberately **do not** expose `.size`, `.keys()`, or iteration methods.
- Ideal for caching computed results per object instance or tracking processed objects without mutating them.

- **Example:**

```javascript
const clickCounts = new WeakMap();

function trackElement(el) {
  clickCounts.set(el, (clickCounts.get(el) || 0) + 1);
}
// Once `el` is removed from the DOM and dereferenced, its entry is auto-reclaimed
```

- **Memory Nuance:** `WeakMap` only prevents the map itself from retaining the key—if another global variable still holds a strong reference to the key, it will not be collected.

---

