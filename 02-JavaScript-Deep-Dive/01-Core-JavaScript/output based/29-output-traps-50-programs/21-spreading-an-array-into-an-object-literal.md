# Spreading an Array into an Object Literal (4.26.54 AM.png)

### 2. Spreading an Array into an Object Literal (`4.26.54 AM.png`)

```javascript
const animals = [10, 20, 30, 40];
const special = { ...animals };

console.log(special);

```

* **Explanation:** Spreading an array inside an object literal uses each array element's index as the object key and the element itself as the value.
* **Output:** `{ '0': 10, '1': 20, '2': 30, '3': 40 }`

---

