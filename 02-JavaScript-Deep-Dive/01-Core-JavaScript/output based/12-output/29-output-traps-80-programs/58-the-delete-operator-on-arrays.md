# The delete Operator on Arrays (10.32.44 PM.png)

### 2. The `delete` Operator on Arrays (`10.32.44 PM.png`)

```javascript
const arr = [{}, '2', 'Hello'];
delete arr[1];
console.log(arr.length);

```

* **Explanation:** `delete` removes the property/element value at index `1` and leaves an **empty slot** (creating a sparse array), but it **does not modify the array length**.
* **Output:** `3` *(Array becomes `[{}, <1 empty item>, 'Hello']`)*

---

