# Reference Retained in Array (Screenshot 2026-08-24 at 5.42.03 AM)

### 8. Reference Retained in Array (`Screenshot 2026-08-24 at 5.42.03 AM`)

**Snippet:**

```javascript
let person = { name: 'sai' };
const members = [person];
person = null;

console.log(members);

```

* **Output:** `[ { name: 'sai' } ]`
* **Explanation:**
* `members[0]` holds a direct reference to the object in heap memory.
* Setting `person = null` only clears the `person` variable's pointer; the object itself still exists in memory and remains referenced by `members[0]`.

---

