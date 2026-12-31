# Solution 2: Character-by-Character Parser (State Machine)

### Solution 2: Character-by-Character Parser (State Machine)

```javascript
let shouldEscapeDotAccessor = false;
for (let c = 0; c < input.length; c++) { ... }

```

* **Pros:** Handles quoted keys robustly using a state flag (`shouldEscapeDotAccessor`). It operates in single-pass $O(N)$ time.
* **Cons:**

1. **Off-by-one Edge Case:** The last character check `c === input.length - 1` misses edge cases where the path ends with a quote (e.g., `'a."b.c"'`).
2. **Numeric Check Flaw:** `!Number.isNaN(Number(paths[p + 1]))` will treat empty string keys `""` as `0` (`Number("") === 0`), inadvertently creating an array instead of an object.

---

