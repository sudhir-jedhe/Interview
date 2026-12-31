# Named Function Expression (NFE) in if Condition (4.12.41 AM.png)

### 8. Named Function Expression (NFE) in `if` Condition (`4.12.41 AM.png`)

```javascript
if (function fn() {}) {
  console.log(fn);
}

```

* **Step-by-step:**

1. `(function fn() {})` inside parentheses is parsed as a **Function Expression** (which is truthy, so the `if` block executes).
2. The identifier `fn` is scoped **only inside its own function body**, not in the surrounding block scope.
3. Accessing `fn` outside throws a ReferenceError.

* **Output:** `ReferenceError: fn is not defined`

---

