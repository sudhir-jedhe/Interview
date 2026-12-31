# Most Frequently Occurring Character

**145. Most Frequently Occurring Character**

```javascript
function mostFreqChar(s) {
  const map = {};
  let maxCount = 0;
  for (const c of s) {
    map[c] = (map[c] || 0) + 1;
    maxCount = Math.max(maxCount, map[c]);
  }
  return Object.keys(map).filter((k) => map[k] === maxCount);
}
```

