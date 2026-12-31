# Duplicate Keys in Object Literals (4.24.40 AM.png)

### 1. Duplicate Keys in Object Literals (`4.24.40 AM.png`)

```javascript
const obj = { a: "1", b: "2", a: "3" };

console.log(obj);

```

* **Explanation:** When duplicate keys appear in an object literal, the **last assignment overrides earlier ones**, while preserving the key's original position in enumeration order.
* **Output:** `{ a: '3', b: '2' }`

---

