# Logical OR || vs. Nullish Coalescing ?? (10.38.20 PM.png)

### 8. Logical OR `||` vs. Nullish Coalescing `??` (`10.38.20 PM.png`)

```javascript
function showMessage(marks) {
  const message = marks || "Absent";
  console.log(`Marks ${message}`);
}

showMessage(29);
showMessage(0);
showMessage(46);

```

* **The Trap:** Logical OR `||` checks for **any falsy value** (`0`, `""`, `null`, `undefined`, `false`).
* `showMessage(0)` treats `0` as falsy and falls back to `"Absent"`.

* **Output:**

```text
Marks 29
Marks Absent
Marks 46

```

* **Fix:** Use nullish coalescing `marks ?? "Absent"` to allow valid `0` marks.

---

