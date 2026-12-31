# Elided Elements (Sparse Array Commas) (4.13.52 AM.png)

### 9. Elided Elements (Sparse Array Commas) (`4.13.52 AM.png`)

```javascript
const arr = [,,,];
console.log(arr.length);

```

* **Concept:** Commas inside array literals without values create empty slots (elisions). A trailing comma after an element/comma is ignored by the parser.
* `[ , , , ]` creates **3 empty slots**.
* **Output:** `3`

---

