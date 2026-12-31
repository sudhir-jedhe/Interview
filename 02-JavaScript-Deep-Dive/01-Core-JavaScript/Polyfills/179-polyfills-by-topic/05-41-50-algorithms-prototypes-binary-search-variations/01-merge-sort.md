# Merge Sort

**41. Merge Sort**

```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const m = arr.length >> 1;
  const l = mergeSort(arr.slice(0, m)),
    r = mergeSort(arr.slice(m));
  const res = [];
  let i = 0,
    j = 0;
  while (i < l.length && j < r.length) res.push(l[i] <= r[j] ? l[i++] : r[j++]);
  return res.concat(l.slice(i)).concat(r.slice(j));
}
```

