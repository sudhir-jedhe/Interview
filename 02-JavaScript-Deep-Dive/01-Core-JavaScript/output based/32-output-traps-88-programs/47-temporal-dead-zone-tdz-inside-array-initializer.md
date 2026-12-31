# Temporal Dead Zone (TDZ) inside Array Initializer (4.13.44 AM.png)

### 8. Temporal Dead Zone (TDZ) inside Array Initializer (`4.13.44 AM.png`)

```javascript
let x = [typeof x, typeof y];
console.log(x);

```

* **Explanation:** `let x` is in the **Temporal Dead Zone (TDZ)** until its declaration line finishes evaluating.
* Evaluating `typeof x` on the right-hand side *before* `x` is initialized throws a `ReferenceError`.
* **Output:** `ReferenceError: Cannot access 'x' before initialization`
* *(Unlike `var`, `typeof` is not safe for TDZ `let`/`const` variables)*.

---

