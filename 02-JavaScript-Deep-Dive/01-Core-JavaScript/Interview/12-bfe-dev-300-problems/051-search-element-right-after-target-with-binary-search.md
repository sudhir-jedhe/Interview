# Search Element Right After Target with Binary Search

### 51. Search Element Right After Target with Binary Search

Finds the element immediately following the *last* occurrence of the target in a sorted array. Returns `undefined` if the target is not found or is the last element.

```javascript
function elementAfter(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let lastOccurrence = -1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (arr[mid] === target) {
      lastOccurrence = mid;
      left = mid + 1; // Hone in on the last occurrence
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  if (lastOccurrence !== -1 && lastOccurrence < arr.length - 1) {
    return arr[lastOccurrence + 1];
  }

  return undefined;
}

```

---

