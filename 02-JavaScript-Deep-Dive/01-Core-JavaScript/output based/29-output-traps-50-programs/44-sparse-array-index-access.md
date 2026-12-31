# Sparse Array Index Access (4.30.58 AM.png)

### 3. Sparse Array Index Access (`4.30.58 AM.png`)

```javascript
const nums = [1, 2, 4];
nums[8] = 7;

console.log(nums[4]);

```

* **Explanation:** Assigning to index `8` extends `nums` to length 9. Indices 3 through 7 are empty slots, which return `undefined` on access.
* **Output:** `undefined`

---

