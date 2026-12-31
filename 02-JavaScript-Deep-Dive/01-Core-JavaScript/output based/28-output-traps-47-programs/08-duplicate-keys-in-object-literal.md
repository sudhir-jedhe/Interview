# Duplicate Keys in Object Literal (Screenshot 2026-08-24 at 5.43.02 AM)

### 8. Duplicate Keys in Object Literal (`Screenshot 2026-08-24 at 5.43.02 AM`)

**Code:**

```javascript
const data = {
  name: "sai",
  name: "krishna"
};

console.log(data.name);

```

* **Output:** `"krishna"`
* **Explanation:**
* When duplicate keys are defined in an object literal, the last key assignment overwrites any previous ones.

---

