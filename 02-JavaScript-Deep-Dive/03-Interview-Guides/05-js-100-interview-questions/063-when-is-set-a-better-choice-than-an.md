# Question 63: When is Set a better choice than an Array, and how does Set determine uniquen

### Question 63: When is `Set` a better choice than an `Array`, and how does `Set` determine uniqueness?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Use `Set` when enforcing unique membership and performing frequent existence checks (`.has()`), which uses `SameValueZero` equality; use `Array` when order by numeric index, duplicates, or transformation pipelines (`map`/`filter`) are central.
- **Detailed Explanation:**
- `Set.prototype.has(val)` provides sublinear (typically $O(1)$ hash-table) lookup, whereas `Array.prototype.includes(val)` scans linearly in $O(n)$.
- **`SameValueZero` Equality:** Matches `===` except `NaN` equals `NaN` (only one `NaN` is stored) and `+0` equals `-0`. Objects are compared by reference identity.

- **Example:**

```javascript
const visited = new Set([NaN, NaN, -0, +0]);
console.log(visited.size); // 2 (NaN and 0)
console.log(visited.has(NaN)); // true
```

- **Interview Nuance:** `Set` communicates a clear architectural invariant—uniqueness—while avoiding $O(n^2)$ duplicate checks in loops.

---

