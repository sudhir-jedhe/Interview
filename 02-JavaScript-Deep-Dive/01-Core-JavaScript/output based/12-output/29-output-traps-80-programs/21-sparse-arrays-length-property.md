# Sparse Arrays & .length Property (8.58.08 PM.png)

### 2. Sparse Arrays & `.length` Property (`8.58.08 PM.png`)

```javascript
const arr = [];
arr[10] = 10;
console.log(arr.length);

arr[100] = 100;
console.log(arr.length);

```

* **Concept:** An array's `.length` is always **one greater than the highest numerical index** (`max_index + 1`), regardless of whether intermediate elements (empty slots) exist.
* **Output:**

```text
11
101

```

---

