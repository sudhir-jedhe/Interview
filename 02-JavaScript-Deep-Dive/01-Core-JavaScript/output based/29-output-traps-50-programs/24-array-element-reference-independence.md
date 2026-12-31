# Array Element Reference Independence (4.26.40 AM.png)

### 5. Array Element Reference Independence (`4.26.40 AM.png`)

```javascript
let user = { name: 'Virat Kohli' };
const userList = [user];
user = null;

console.log(userList);

```

* **Explanation:** `userList[0]` holds a direct reference pointer to the `{ name: 'Virat Kohli' }` object in memory. Setting the variable `user = null` only clears that specific variable binding, leaving the object reference inside the array intact.
* **Output:** `[ { name: 'Virat Kohli' } ]`

---

