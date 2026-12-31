# Search Last Index with Binary Search (Duplicate Elements)

### 49. Search Last Index with Binary Search (Duplicate Elements)

```javascript
function lastIndex(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (arr[mid] === target) {
      result = mid;
      left = mid + 1; // Keep searching to the right for a later occurrence
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;
}

```

---

