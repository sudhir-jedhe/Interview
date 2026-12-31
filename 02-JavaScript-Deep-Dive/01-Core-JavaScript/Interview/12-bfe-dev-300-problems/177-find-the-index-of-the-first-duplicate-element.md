# Find the Index of the First Duplicate Element

### 177. Find the Index of the First Duplicate Element

Finds the index of the first element that appears more than once as the array is scanned from left to right.

```javascript
function firstDuplicateIndex(arr) {
  const seen = new Set();

  for (let i = 0; i < arr.length; i++) {
    if (seen.has(arr[i])) {
      return i;
    }
    seen.add(arr[i]);
  }

  return -1;
}

```

---

