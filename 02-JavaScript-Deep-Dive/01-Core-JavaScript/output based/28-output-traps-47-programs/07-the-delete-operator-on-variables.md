# The delete Operator on Variables (Screenshot 2026-08-24 at 5.44.09 AM)

### 7. The `delete` Operator on Variables (`Screenshot 2026-08-24 at 5.44.09 AM`)

**Code:**

```javascript
const name = "saikrishna";
age = 21;
console.log(delete name);
console.log(delete age);

```

* **Output:**

```text
false
true

```

* **Explanation:**
* `delete` is meant to delete configurable object properties, not declared variables.
* `delete name`: Variables declared with `const`, `let`, or `var` cannot be deleted $\to$ returns `false` (or throws in strict mode).
* `delete age`: `age = 21` creates an undeclared property on the global object (`window`/`global`), which is configurable and deletable $\to$ returns `true`.

---

