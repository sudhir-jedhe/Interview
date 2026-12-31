# .push() Return Value (Screenshot 2026-08-24 at 5.44.12 AM)

### 7. `.push()` Return Value (`Screenshot 2026-08-24 at 5.44.12 AM`)

**Snippet:**

```javascript
let newList = [1].push(2);
console.log(newList.push(3));

```

* **Output:** `TypeError: newList.push is not a function`
* **Explanation:**
* `Array.prototype.push()` returns the **length** of the modified array (`2`), not the array itself.
* Therefore, `newList` holds the number primitive `2`.
* Attempting to call `.push()` on a number throws a `TypeError`.

---

