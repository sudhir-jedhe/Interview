# Implicit Global Assignment & Addition (Screenshot 2026-08-24 at 5.44.46 AM)

### 2. Implicit Global Assignment & Addition (`Screenshot 2026-08-24 at 5.44.46 AM`)

**Snippet:**

```javascript
y = 10;
var x = 1 + y;
console.log(x);

```

* **Output:** `11`
* **Explanation:**
* Assigning `y = 10` creates an undeclared property on the global object.
* `1 + 10` evaluates to `11`.
* `console.log(x)` logs `11`.

---

