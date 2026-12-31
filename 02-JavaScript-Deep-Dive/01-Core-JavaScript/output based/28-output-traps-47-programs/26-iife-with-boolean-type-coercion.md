# IIFE with Boolean Type Coercion (Screenshot 2026-08-24 at 5.42.52 AM)

### 6. IIFE with Boolean Type Coercion (`Screenshot 2026-08-24 at 5.42.52 AM`)

**Snippet:**

```javascript
(function(num) {
  console.log(num * num);
})(false);

```

* **Output:** `0`
* **Explanation:**
* Passing `false` to the function sets `num = false`.
* The multiplication operator `*` coerces `false` to the numeric value `0`.
* `0 * 0` evaluates to `0`.

---

