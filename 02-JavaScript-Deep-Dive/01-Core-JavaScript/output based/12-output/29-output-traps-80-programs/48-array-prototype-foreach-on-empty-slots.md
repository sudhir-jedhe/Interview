# Array.prototype.forEach on Empty Slots (8.58.26 PM.png)

### 1. `Array.prototype.forEach` on Empty Slots (`8.58.26 PM.png`)

```javascript
const arr = new Array(2);
console.log(arr);

arr.forEach((elem) => {
  console.log("🤡");
});

```

* **`new Array(2)`:** Creates a sparse array of length 2 containing **empty slots** (holes), not `undefined`.
* **Array Methods & Holes:** `forEach`, `map`, `filter`, etc., skip unassigned / empty slots entirely.
* **Output:**

```text
[ <2 empty items> ]

```

*(The `forEach` loop body never executes, so `"🤡"` is never logged).*

---

