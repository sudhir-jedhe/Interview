# Empty Array vs Boolean Loose Equality (Screenshot 2026-08-24 at 5.42.59 AM)

### 5. Empty Array vs Boolean Loose Equality (`Screenshot 2026-08-24 at 5.42.59 AM`)

**Snippet:**

```javascript
let a = [];
let b = false;
console.log(a == b);

```

* **Output:** `true`
* **Explanation:**
* Loose equality `==` coerces both sides to numbers:

1. `b` (`false`) coerces to `0`.
2. `a` (`[]`) coerces to primitive string `""` via `[].toString()`.
3. `""` coerces to number `0`.

* Comparing `0 == 0` evaluates to `true`.

---

