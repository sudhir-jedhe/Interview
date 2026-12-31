# Shallow Freezing with Object.freeze() (4.19.16 AM.png)

### 9. Shallow Freezing with `Object.freeze()` (`4.19.16 AM.png`)

```javascript
const person = {
  name: 'FrontendMaster',
  address: {
    city: 'MDNDocs'
  }
};

Object.freeze(person);

person.name = null;
person.address.city = null;

console.log(person);

```

* **Concept:** `Object.freeze()` is **shallow**. Top-level properties like `name` are frozen (mutation fails), but nested objects like `address` remain fully mutable unless deeply frozen.
* **Output:**

```javascript
{ name: 'FrontendMaster', address: { city: null } }

```

---

