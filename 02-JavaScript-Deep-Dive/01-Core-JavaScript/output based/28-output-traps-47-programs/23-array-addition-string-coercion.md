# Array Addition String Coercion (Screenshot 2026-08-24 at 5.44.58 AM)

### 3. Array Addition String Coercion (`Screenshot 2026-08-24 at 5.44.58 AM`)

**Snippet:**

```javascript
let a = [1];
let b = [2];
console.log(a + b);

```

* **Output:** `"12"`
* **Explanation:**
* The binary `+` operator coerces both arrays to strings via `.toString()`: `[1].toString()` $\to$ `"1"`, `[2].toString()` $\to$ `"2"`.
* String concatenation `"1" + "2"` evaluates to `"12"`.

---

