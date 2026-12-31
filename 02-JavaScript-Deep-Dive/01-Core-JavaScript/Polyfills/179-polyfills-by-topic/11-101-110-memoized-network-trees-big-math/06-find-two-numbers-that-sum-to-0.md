# Find Two Numbers that Sum to 0

**106. Find Two Numbers that Sum to 0**

```javascript
function findTwo(arr) {
  const set = new Set();
  for (const n of arr) {
    if (set.has(-n)) return [-n, n];
    set.add(n);
  }
  return null;
}
```

