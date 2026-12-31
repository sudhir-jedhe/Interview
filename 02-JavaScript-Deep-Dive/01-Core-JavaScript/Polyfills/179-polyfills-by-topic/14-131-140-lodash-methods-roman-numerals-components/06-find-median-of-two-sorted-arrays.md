# Find Median of Two Sorted Arrays

**136. Find Median of Two Sorted Arrays**

```javascript
function findMedianSortedArrays(a, b) {
  if (a.length > b.length) [a, b] = [b, a];
  const m = a.length,
    n = b.length;
  let l = 0,
    r = m;
  while (l <= r) {
    const pA = (l + r) >> 1,
      pB = ((m + n + 1) >> 1) - pA;
    const maxLA = pA === 0 ? -Infinity : a[pA - 1];
    const minRA = pA === m ? Infinity : a[pA];
    const maxLB = pB === 0 ? -Infinity : b[pB - 1];
    const minRB = pB === n ? Infinity : b[pB];
    if (maxLA <= minRB && maxLB <= minRA) {
      if ((m + n) % 2 === 1) return Math.max(maxLA, maxLB);
      return (Math.max(maxLA, maxLB) + Math.min(minRA, minRB)) / 2;
    }
    if (maxLA > minRB) r = pA - 1;
    else l = pA + 1;
  }
}
```

