# Find Top $k$ Elements

### 152. Find Top $k$ Elements

Uses a min-heap or selection partitioning to extract the top $k$ largest elements in an unsorted array.

```javascript
function topK(arr, k) {
  if (k <= 0) return [];
  if (k >= arr.length) return [...arr].sort((a, b) => b - a);

  // Quickselect to partition around the k-th largest element
  function quickSelect(left, right, targetIdx) {
    const pivot = arr[right];
    let i = left;

    for (let j = left; j < right; j++) {
      if (arr[j] >= pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
      }
    }
    [arr[i], arr[right]] = [arr[right], arr[i]];

    if (i === targetIdx) return;
    if (i < targetIdx) quickSelect(i + 1, right, targetIdx);
    else quickSelect(left, i - 1, targetIdx);
  }

  const copy = [...arr];
  quickSelect(0, copy.length - 1, k - 1);
  return copy.slice(0, k).sort((a, b) => b - a);
}

```

---

