# Variable Scope & Undeclared Assignment (Screenshot 2026-08-24 at 5.42.34 AM)

### 9. Variable Scope & Undeclared Assignment (`Screenshot 2026-08-24 at 5.42.34 AM`)

**Snippet:**

```javascript
function data() {
  let a = b = 5;
}
data();

console.log(b);

```

* **Output:** `5` (in non-strict mode) / `ReferenceError: b is not defined` (in strict mode)
* **Explanation:**
* Evaluated as `b = 5; let a = b;`.
* `b` is assigned without a declaration keyword, creating an undeclared global variable accessible in the outer scope.

---

