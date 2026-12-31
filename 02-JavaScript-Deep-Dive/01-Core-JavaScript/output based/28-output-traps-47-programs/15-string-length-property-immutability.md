# String .length Property Immutability (Screenshot 2026-08-24 at 5.42.27 AM)

### 5. String `.length` Property Immutability (`Screenshot 2026-08-24 at 5.42.27 AM`)

**Snippet:**

```javascript
let str = "sai";
str.length = 0;
console.log(str.length);

```

* **Output:** `3`
* **Explanation:**
* The `length` property of a primitive string is **read-only**.
* Attempting to assign `str.length = 0` is ignored in non-strict mode.

---

