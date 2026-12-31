# Intersection of Two Sorted Arrays

**138. Intersection of Two Sorted Arrays**

```javascript
function intersect(a, b) {
  let i = 0,
    j = 0,
    res = [];
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      res.push(a[i]);
      i++;
      j++;
    } else if (a[i] < b[j]) i++;
    else j++;
  }
  return res;
}
```

