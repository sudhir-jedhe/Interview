# var Hoisting from Dead Code Block (Screenshot 2026-08-24 at 5.43.09 AM)

### 4. `var` Hoisting from Dead Code Block (`Screenshot 2026-08-24 at 5.43.09 AM`)

**Snippet:**

```javascript
if (false) {
  var a = "sai";
}

console.log(a);

```

* **Output:** `undefined`
* **Explanation:**
* `var` is function/globally scoped and hoisted to the top of its scope regardless of block conditions, initialized as `undefined`.
* Because `if (false)` never executes, the assignment `a = "sai"` is skipped.
* `console.log(a)` logs `undefined`.

---

