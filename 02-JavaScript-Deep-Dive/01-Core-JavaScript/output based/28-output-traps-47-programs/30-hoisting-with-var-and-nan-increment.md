# Hoisting with var and NaN Increment (Screenshot 2026-08-24 at 5.42.30 AM)

### 10. Hoisting with `var` and `NaN` Increment (`Screenshot 2026-08-24 at 5.42.30 AM`)

**Snippet:**

```javascript
x++;
console.log(x);
var x = 21;

```

* **Output:** `NaN`
* **Explanation:**

1. `var x` declaration is hoisted to the top and initialized to `undefined`.
2. `x++` evaluates `undefined + 1`, which results in `NaN`.
3. `console.log(x)` logs `NaN` before the assignment `x = 21` is reached.

Here are the exact inputs, outputs, and step-by-step explanations for each screenshot:

---

