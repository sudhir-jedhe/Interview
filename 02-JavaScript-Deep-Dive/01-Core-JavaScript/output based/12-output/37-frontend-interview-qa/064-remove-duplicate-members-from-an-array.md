# Remove Duplicate Members from an Array

### 5. Remove Duplicate Members from an Array

* **Using `Set` (ES6):**

```javascript
const removeDuplicates = arr => [...new Set(arr)];

```

* **In-place on an already sorted array ($O(1)$ extra space):**

```javascript
function removeDuplicatesSorted(arr) {
  if (arr.length === 0) return 0;
  let writeIndex = 1;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1]) {
      arr[writeIndex++] = arr[i];
    }
  }
  arr.length = writeIndex;
  return arr;
}

```

---

