# Relational Operator Chaining (Screenshot 2026-08-24 at 5.44.51 AM)

### 4. Relational Operator Chaining (`Screenshot 2026-08-24 at 5.44.51 AM`)

**Snippet:**

```javascript
let x = 10 > 9 > 8;
console.log(x === true);

```

* **Output:** `false`
* **Explanation:**
* Relational operators evaluate left-to-right:

1. `10 > 9` evaluates to `true`.
2. `true > 8` coerces `true` to the number `1` $\to 1 > 8$ evaluates to `false`.

* `x` is `false`, so `false === true` evaluates to `false`.

---

