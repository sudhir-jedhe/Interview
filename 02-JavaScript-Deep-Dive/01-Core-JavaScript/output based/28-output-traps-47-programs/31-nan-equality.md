# NaN Equality (Screenshot 2026-08-24 at 5.45.18 AM)

### 1. `NaN` Equality (`Screenshot 2026-08-24 at 5.45.18 AM`)

**Snippet:**

```javascript
const x = NaN;
const y = NaN;
console.log(x === y);

```

* **Output:** `false`
* **Explanation:**
* In JavaScript, `NaN` (Not-a-Number) is defined by IEEE 754 floating-point standards as not equal to any value, including itself.
* Both `NaN === NaN` and `NaN == NaN` always evaluate to `false`. *(To test for `NaN`, use `Number.isNaN()` or `Object.is(x, y)`).*

---

