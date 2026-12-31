# Solution 1: .replaceAll() + reduce()

### Solution 1: `.replaceAll()` + `reduce()`

```javascript
const isDottedKeys = str
  .replaceAll('."', "[")
  .replaceAll('".', "[")
  .replaceAll('"', "")
  .split("[");

```

* **Pros:** Clever attempt to use `.reduce()` to chain nested references.
* **Cons (Fails on Edge Cases):**

1. `str.replaceAll('."', "[")` hardcodes specific quote-dot boundaries. It breaks on paths like `'a."b.c.d".e'` (multiple dots inside quotes) or `'a."b"c.d'`.
2. The `reduce()` accumulator logic mutates intermediate objects linearly, but fails if sibling paths already exist in nested structures.

---

