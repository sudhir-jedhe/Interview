# typeof Rest Parameters (4.25.01 AM.png)

### 6. `typeof` Rest Parameters (`4.25.01 AM.png`)

```javascript
function getType(...args) {
  console.log(typeof args);
}

getType(108);

```

* **Explanation:** A rest parameter (`...args`) collects arguments into a standard JavaScript `Array` instance. In JavaScript, arrays have a `typeof` value of `"object"`.
* **Output:** `"object"`

---

