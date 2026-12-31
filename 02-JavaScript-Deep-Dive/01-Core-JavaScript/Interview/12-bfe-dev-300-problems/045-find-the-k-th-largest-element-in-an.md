# Find the K-th Largest Element in an Unsorted Array

### 45. Find the K-th Largest Element in an Unsorted Array

Uses the Quickselect algorithm to find the K-th largest element in $O(N)$ average time.

```javascript
function findKThLargest(arr, k) {
  const targetIndex = arr.length - k;

  function quickSelect(left, right) {
    const pivot = arr[right];
    let i = left;

    for (let j = left; j < right; j++) {
      if (arr[j] <= pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
      }
    }
    [arr[i], arr[right]] = [arr[right], arr[i]];

    if (i === targetIndex) return arr[i];
    if (i < targetIndex) return quickSelect(i + 1, right);
    return quickSelect(left, i - 1);
  }

  return quickSelect(0, arr.length - 1);
}

```

---

