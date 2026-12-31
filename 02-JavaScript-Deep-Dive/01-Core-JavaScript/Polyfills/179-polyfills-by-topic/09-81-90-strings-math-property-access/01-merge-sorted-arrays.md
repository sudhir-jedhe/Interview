# Merge Sorted Arrays

**81. Merge Sorted Arrays**

```javascript
function merge(a, b) {
  let i = 0,
    j = 0,
    res = [];
  while (i < a.length && j < b.length) res.push(a[i] <= b[j] ? a[i++] : b[j++]);
  return res.concat(a.slice(i)).concat(b.slice(j));
}
```

