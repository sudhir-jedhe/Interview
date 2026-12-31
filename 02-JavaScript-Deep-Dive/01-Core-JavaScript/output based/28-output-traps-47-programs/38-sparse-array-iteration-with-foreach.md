# Sparse Array Iteration with .forEach() (Screenshot 2026-08-24 at 5.44.02 AM)

### 8. Sparse Array Iteration with `.forEach()` (`Screenshot 2026-08-24 at 5.44.02 AM`)

**Snippet:**

```javascript
const x = [];
x[4] = 1;
x.forEach((i) => {
  console.log("Hi");
});

```

* **Output:** `"Hi"` (logged only once)
* **Explanation:**
* Assigning `x[4] = 1` creates an array of length 5 with empty/unassigned slots at indices `0, 1, 2, 3`.
* `Array.prototype.forEach` skips unassigned/empty slots and only executes its callback for defined elements (index `4`).

---

