# String Primitive Immutability (Screenshot 2026-08-24 at 5.43.40 AM)

### 7. String Primitive Immutability (`Screenshot 2026-08-24 at 5.43.40 AM`)

**Snippet:**

```javascript
let str = "jscafe";
str[0] = "c";

console.log(str);

```

* **Output:** `"jscafe"`
* **Explanation:**
* Primitive strings cannot be mutated via bracket indexing (`str[0] = "c"`).
* The operation is ignored, leaving the original string unchanged.

---

