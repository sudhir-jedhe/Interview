# Search Element Right Before Target

**50. Search Element Right Before Target**

```javascript
function elementBefore(arr, target) {
  let l = 0,
    r = arr.length - 1,
    first = -1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] === target) {
      first = m;
      r = m - 1;
    } else if (arr[m] < target) l = m + 1;
    else r = m - 1;
  }
  return first > 0 ? arr[first - 1] : undefined;
}
```

---

