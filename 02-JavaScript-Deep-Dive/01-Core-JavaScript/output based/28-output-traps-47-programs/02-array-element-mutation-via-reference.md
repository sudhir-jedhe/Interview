# Array Element Mutation via Reference (Screenshot 2026-08-24 at 5.45.39 AM)

### 2. Array Element Mutation via Reference (`Screenshot 2026-08-24 at 5.45.39 AM`)

**Code:**

```javascript
var arrA = [0];
var arrB = arrA;
arrB[0] = 42;
console.log(arrA);

```

* **Output:** `[42]`
* **Explanation:**
* `arrB` holds a reference to the same array in memory as `arrA`.
* Modifying index 0 via `arrB[0] = 42` directly mutates the shared underlying array.
* `console.log(arrA)` logs `[42]`.

---

