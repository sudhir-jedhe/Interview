# Array and Logical NOT Coercion (Screenshot 2026-08-24 at 5.45.02 AM)

### 7. Array and Logical NOT Coercion (`Screenshot 2026-08-24 at 5.45.02 AM`)

**Snippet:**

```javascript
console.log([1, 2] + ![]);

```

* **Output:** `"1,2false"`
* **Explanation:**

1. `![]`: An array is truthy, so `![]` evaluates to `false`.
2. `[1, 2] + false`: The `+` operator coerces `[1, 2]` to `"1,2"` via `.toString()`.
3. String concatenation `"1,2" + false` produces `"1,2false"`.

---

