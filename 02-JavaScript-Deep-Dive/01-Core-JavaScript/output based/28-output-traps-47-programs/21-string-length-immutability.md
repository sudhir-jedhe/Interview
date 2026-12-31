# String .length Immutability (Screenshot 2026-08-24 at 5.45.14 AM)

### 1. String `.length` Immutability (`Screenshot 2026-08-24 at 5.45.14 AM`)

**Snippet:**

```javascript
let str = "sai";
str.length = 0;
console.log(str.length);

```

* **Output:** `3`
* **Explanation:**
* The `length` property of a primitive string is read-only.
* Attempting to assign `str.length = 0` fails silently in non-strict mode (or throws a `TypeError` in strict mode), leaving `str.length` as `3`.

---

