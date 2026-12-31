# x.substring(5, 1) (Screenshot 2026-08-24 at 5.42.56 AM)

### 1. `x.substring(5, 1)` (`Screenshot 2026-08-24 at 5.42.56 AM`)

**Snippet:**

```javascript
let x = "Learn";
console.log(x.substring(5, 1));

```

* **Output:** `"earn"`
* **Explanation:**
* `String.prototype.substring(start, end)` automatically swaps arguments if `start > end`.
* `x.substring(5, 1)` becomes `x.substring(1, 5)`.
* Characters from index `1` to `4` (`"e"`, `"a"`, `"r"`, `"n"`) are extracted, returning `"earn"`.

---

