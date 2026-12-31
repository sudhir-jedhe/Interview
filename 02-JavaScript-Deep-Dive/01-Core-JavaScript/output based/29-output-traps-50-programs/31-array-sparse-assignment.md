# Array Sparse Assignment (4.24.07 AM.png)

### 2. Array Sparse Assignment (`4.24.07 AM.png`)

```javascript
const numbers = [1, 2, 3];
numbers[10] = 11;

console.log(numbers);

```

* **Explanation:** Assigning to index `10` extends the array length to 11 and leaves indices 3 through 9 as empty slots (holes).
* **Output:** `[ 1, 2, 3, <7 empty items>, 11 ]`

---

