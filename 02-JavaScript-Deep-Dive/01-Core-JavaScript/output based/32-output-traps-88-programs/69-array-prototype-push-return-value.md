# Array.prototype.push Return Value (4.20.54 AM.png)

### 10. `Array.prototype.push` Return Value (`4.20.54 AM.png`)

```javascript
function addItem(item, list) {
  return list.push(item);
}

const result = addItem('🐯', ['🐈']);
console.log(result);

```

* **Explanation:** `Array.prototype.push()` mutates the array and returns the **new length of the array**, not the array itself.
* The array `['🐈']` becomes `['🐈', '🐯']` (length = 2).
* **Output:** `2`

Here are the explanations and answers for this set of questions:

---

