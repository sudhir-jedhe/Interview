# Mutating const Object Properties (Screenshot 2026-08-24 at 5.42.41 AM)

### 4. Mutating `const` Object Properties (`Screenshot 2026-08-24 at 5.42.41 AM`)

**Code:**

```javascript
const data = {
  id: "1"
};
data.id = "2";

console.log(data.id);

```

* **Output:** `"2"`
* **Explanation:**
* `const` prevents variable reassignment (`data = ...`), but does not freeze the object itself.
* Mutating properties on a `const` object (`data.id = "2"`) is completely valid in JavaScript.

---

