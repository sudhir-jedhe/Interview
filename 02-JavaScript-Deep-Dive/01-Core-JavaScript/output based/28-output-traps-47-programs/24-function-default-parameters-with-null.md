# Function Default Parameters with null (Screenshot 2026-08-24 at 5.41.55 AM)

### 4. Function Default Parameters with `null` (`Screenshot 2026-08-24 at 5.41.55 AM`)

**Snippet:**

```javascript
function sum(a = 5, b = 7) {
  console.log(a + b);
}

sum(null, 20);

```

* **Output:** `20`
* **Explanation:**
* Default parameters only trigger when an argument is `undefined` or omitted.
* Because `null` is explicitly passed for `a`, the default value `5` is not applied.
* In addition, `null` coerces to `0`: `0 + 20 = 20`.

---

