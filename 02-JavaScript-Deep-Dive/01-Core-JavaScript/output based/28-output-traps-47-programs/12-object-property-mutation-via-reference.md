# Object Property Mutation via Reference (Screenshot 2026-08-24 at 5.45.31 AM)

### 2. Object Property Mutation via Reference (`Screenshot 2026-08-24 at 5.45.31 AM`)

**Snippet:**

```javascript
var objA = { prop: 42 };
var objB = objA;
objB.prop = 90;
console.log(objA);

```

* **Output:** `{ prop: 90 }`
* **Explanation:**
* `objB` and `objA` hold a reference to the same object in memory.
* Mutating `objB.prop = 90` directly updates the underlying object, reflecting in `objA`.

---

