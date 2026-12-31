# Object.freeze() (Screenshot 2026-08-24 at 5.42.16 AM)

### 6. `Object.freeze()` (`Screenshot 2026-08-24 at 5.42.16 AM`)

**Snippet:**

```javascript
const box = {
  x: 5,
  y: 10
};
Object.freeze(box);
box.x = 100;

console.log(box);

```

* **Output:** `{ x: 5, y: 10 }`
* **Explanation:**
* `Object.freeze()` makes the object's properties immutable and prevents adding, modifying, or deleting properties.
* `box.x = 100` fails silently in non-strict mode (or throws in strict mode), leaving `box.x` as `5`.

---

