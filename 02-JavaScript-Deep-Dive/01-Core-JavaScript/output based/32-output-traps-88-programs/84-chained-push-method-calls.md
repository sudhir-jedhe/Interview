# Chained .push() Method Calls (4.20.21 AM.png)

### 6. Chained `.push()` Method Calls (`4.20.21 AM.png`)

```javascript
let newList = [2, 3].push(4);
console.log(newList.push(5));

```

* **Explanation:** `[2, 3].push(4)` returns the new array length (`3`), which is a number. Numbers do not have a `.push()` method.
* **Output:** `TypeError: newList.push is not a function`

---

