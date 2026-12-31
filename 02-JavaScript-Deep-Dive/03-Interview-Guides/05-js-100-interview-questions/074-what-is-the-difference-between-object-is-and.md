# Question 74: What is the difference between ===, Object.is(), and SameValueZero equality i

### Question 74: What is the difference between `===`, `Object.is()`, and `SameValueZero` equality in JavaScript?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** `===` treats `+0 === -0` as `true` and `NaN === NaN` as `false`; `Object.is()` (`SameValue`) distinguishes `+0` from `-0` and treats `NaN` as equal to `NaN`; `SameValueZero` treats both signed zeros as equal and `NaN` as equal to `NaN`.
- **Detailed Explanation:**
- **`===` (Strict Equality):** Standard comparison; fails to match `NaN` to itself.
- **`Object.is(a, b)`:** Used internally by React state bailouts (`useState` / `Object.is`); `Object.is(NaN, NaN)` is `true`, `Object.is(+0, -0)` is `false`.
- **`SameValueZero`:** Used by `Set`, `Map` keys, and `Array.prototype.includes()`.

- **Example:**

```javascript
console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true
console.log([NaN].includes(NaN)); // true (SameValueZero)

console.log(+0 === -0); // true
console.log(Object.is(+0, -0)); // false
```

- **Classic Contrast:** `[NaN].indexOf(NaN)` returns `-1` (uses `===`), whereas `[NaN].includes(NaN)` returns `true` (uses `SameValueZero`).

---

