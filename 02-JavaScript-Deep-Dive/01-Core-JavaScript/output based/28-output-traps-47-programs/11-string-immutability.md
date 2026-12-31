# String Immutability (Screenshot 2026-08-24 at 5.42.48 AM)

### 1. String Immutability (`Screenshot 2026-08-24 at 5.42.48 AM`)

**Snippet:**

```javascript
let str = "jscafe";
str[0] = "c";

console.log(str);

```

* **Output:** `"jscafe"`
* **Explanation:**
* Strings in JavaScript are primitive and **immutable**.
* Modifying individual characters via indexing (`str[0] = "c"`) fails silently in non-strict mode (or throws a `TypeError` in strict mode). The string remains unchanged.

---

