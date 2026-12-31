# var vs let Block Scoping (Screenshot 2026-08-24 at 5.43.18 AM)

### 10. `var` vs `let` Block Scoping (`Screenshot 2026-08-24 at 5.43.18 AM`)

**Code:**

```javascript
var x = 1;
let y = 1;
{
  var x = 2;
  let y = 2;
}
console.log(x, y);

```

* **Output:** `2 1`
* **Explanation:**
* `var` is function/globally scoped. `var x = 2` inside `{ ... }` overwrites the outer `x = 1`.
* `let` is block-scoped. `let y = 2` exists only inside `{ ... }` and disappears when leaving the block, leaving outer `let y = 1` intact.

Here are the exact inputs, outputs, and explanations for each screenshot:

---

