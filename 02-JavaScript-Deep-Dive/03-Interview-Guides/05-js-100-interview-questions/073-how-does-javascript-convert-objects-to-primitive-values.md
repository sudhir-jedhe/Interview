# Question 73: How does JavaScript convert objects to primitive values, and what role does S

### Question 73: How does JavaScript convert objects to primitive values, and what role does `Symbol.toPrimitive` play?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** During object-to-primitive coercion (`ToPrimitive`), JavaScript first checks for a `[Symbol.toPrimitive](hint)` method; if absent, it falls back to calling `valueOf()` and `toString()` in an order determined by the hint (`"number"`, `"string"`, or `"default"`).
- **Detailed Explanation:**
- **`"string"` hint** (e.g., `${obj}`): tries `toString()` first, then `valueOf()`.
- **`"number"` or `"default"` hint** (e.g., `+obj`, `obj == 1`): tries `valueOf()` first, then `toString()`.
- If `[Symbol.toPrimitive]` is defined, it overrides both and receives the exact hint string; returning a non-primitive from it throws a `TypeError`.

- **Example:**

```javascript
const box = {
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? "Box(42)" : 42;
  },
};

console.log(`${box}`); // "Box(42)"
console.log(box + 8); // 50
```

- **Why Interviewers Ask This:** Explaining `ToPrimitive` systematically solves nearly every "weird JS coercion" puzzle without rote memorization.

---

