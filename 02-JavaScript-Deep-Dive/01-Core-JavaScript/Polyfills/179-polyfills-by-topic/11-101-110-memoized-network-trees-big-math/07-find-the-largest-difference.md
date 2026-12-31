# Find the Largest Difference

**107. Find the Largest Difference**

```javascript
function largestDiff(arr) {
  if (arr.length < 2) return 0;
  return Math.max(...arr) - Math.min(...arr);
}
```

