# Search Element Right After Target

**51. Search Element Right After Target**

```javascript
function elementAfter(arr, target) {
  let l = 0,
    r = arr.length - 1,
    last = -1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] === target) {
      last = m;
      l = m + 1;
    } else if (arr[m] < target) l = m + 1;
    else r = m - 1;
  }
  return last !== -1 && last < arr.length - 1 ? arr[last + 1] : undefined;
}
```

