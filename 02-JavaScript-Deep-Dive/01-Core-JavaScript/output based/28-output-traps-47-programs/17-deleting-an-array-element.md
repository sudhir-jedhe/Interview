# Deleting an Array Element (Screenshot 2026-08-24 at 5.42.45 AM)

### 7. Deleting an Array Element (`Screenshot 2026-08-24 at 5.42.45 AM`)

**Snippet:**

```javascript
const x = [1, 2, 3];
delete x[1];
console.log(x.length);

```

* **Output:** `3`
* **Explanation:**
* The `delete` operator removes the value at index `1` and leaves an empty slot (`[1, <1 empty item>, 3]`), creating a sparse array.
* It does not re-index the array or decrease `x.length`.

---

