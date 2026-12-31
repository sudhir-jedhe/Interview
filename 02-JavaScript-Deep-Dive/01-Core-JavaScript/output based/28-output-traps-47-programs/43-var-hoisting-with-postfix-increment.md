# var Hoisting with Postfix Increment (Screenshot 2026-08-24 at 5.44.05 AM)

### 4. `var` Hoisting with Postfix Increment (`Screenshot 2026-08-24 at 5.44.05 AM`)

**Snippet:**

```javascript
x++;
console.log(x);
var x = 21;

```

* **Output:** `NaN`
* **Explanation:**
* `var x` declaration is hoisted to the top as `undefined`.
* `x++` computes `undefined + 1`, which produces `NaN`.
* `console.log(x)` logs `NaN`.

---

