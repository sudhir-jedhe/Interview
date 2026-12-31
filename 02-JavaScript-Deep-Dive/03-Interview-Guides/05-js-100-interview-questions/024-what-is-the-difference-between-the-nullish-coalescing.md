# Question 24: What is the difference between the nullish coalescing operator (??) and logic

### Question 24: What is the difference between the nullish coalescing operator (`??`) and logical OR (`||`)?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** `??` falls back to the right-hand operand **only** when the left side is `null` or `undefined`, whereas `||` falls back for **any falsy** value (`0`, `""`, `false`, `NaN`, `null`, `undefined`).
- **Detailed Explanation:**
- When `0`, `false`, or `""` are legitimate configuration values (e.g., `timeout: 0` or `count: 0`), `||` mistakenly overwrites them with the default.
- `??` pairs naturally with optional chaining (`user?.settings?.volume ?? 50`).

- **Example:**

```javascript
const count = 0;
console.log(count || 10); // 10 (bug: 0 is treated as missing)
console.log(count ?? 10); // 0  (preserved because 0 is not nullish)
```

- **Interview Rule:** Use `??` when `0`, `false`, or `""` are valid values; use `||` only when every falsy value should trigger the fallback.

---

