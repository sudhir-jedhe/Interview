# Undeclared Variable Assignment & Hoisting (8.58.20 PM.png)

### 1. Undeclared Variable Assignment & Hoisting (`8.58.20 PM.png`)

```javascript
console.log(z);
z = 1;

```

* **Explanation:** `z` is an assignment without a keyword (`var`, `let`, `const`). It is **not hoisted**.
* Attempting to read `z` before line 2 executes causes an immediate runtime error.
* **Output:** `ReferenceError: z is not defined`

---

