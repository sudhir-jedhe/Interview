# Search Last Index with Binary Search (Duplicates)

**49. Search Last Index with Binary Search (Duplicates)**

```javascript
function lastIndex(arr, target) {
  let l = 0,
    r = arr.length - 1,
    res = -1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] === target) {
      res = m;
      l = m + 1;
    } else if (arr[m] < target) l = m + 1;
    else r = m - 1;
  }
  return res;
}
```

