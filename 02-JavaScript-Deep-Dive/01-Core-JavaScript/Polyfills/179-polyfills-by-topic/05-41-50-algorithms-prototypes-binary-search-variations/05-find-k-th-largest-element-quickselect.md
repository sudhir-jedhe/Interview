# Find K-th Largest Element (QuickSelect)

**45. Find K-th Largest Element (QuickSelect)**

```javascript
function findKThLargest(arr, k) {
  const target = arr.length - k;
  let l = 0,
    r = arr.length - 1;
  while (l <= r) {
    const pivot = arr[r];
    let p = l;
    for (let i = l; i < r; i++) {
      if (arr[i] <= pivot) {
        [arr[i], arr[p]] = [arr[p], arr[i]];
        p++;
      }
    }
    [arr[p], arr[r]] = [arr[r], arr[p]];
    if (p === target) return arr[p];
    if (p < target) l = p + 1;
    else r = p - 1;
  }
}
```

