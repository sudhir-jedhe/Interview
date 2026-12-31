# delete on Sparse Array (4.18.26 AM.png)

### 1. `delete` on Sparse Array (`4.18.26 AM.png`)

```javascript
const array = [{ key: 'J' }, '2', 'X'];
delete array[0];

console.log(array.length, array);

```

* **Explanation:** `delete` removes the element at index `0` and leaves an empty slot (`<1 empty item>`), but does **not** change the array's `.length`.
* **Output:** `3 [ <1 empty item>, '2', 'X' ]`

---

