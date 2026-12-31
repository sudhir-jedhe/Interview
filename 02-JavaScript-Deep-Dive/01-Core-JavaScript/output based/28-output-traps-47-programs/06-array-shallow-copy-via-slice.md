# Array Shallow Copy via slice() (Screenshot 2026-08-24 at 5.41.59 AM)

### 6. Array Shallow Copy via `slice()` (`Screenshot 2026-08-24 at 5.41.59 AM`)

**Code:**

```javascript
var arrA = [1, 2, 3];
var arrB = arrA.slice();
arrB[0] = 0;
console.log(arrA);

```

* **Output:** `[1, 2, 3]`
* **Explanation:**
* `arrA.slice()` creates a shallow copy of `arrA` at a new memory address.
* Mutating `arrB[0] = 0` only modifies `arrB` and leaves `arrA` untouched.

---

