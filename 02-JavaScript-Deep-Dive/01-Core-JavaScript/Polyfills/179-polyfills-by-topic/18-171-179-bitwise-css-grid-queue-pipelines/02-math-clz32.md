# Math Clz32

**172. `Math.clz32()**`

```javascript
function clz32(n) {
  n = n >>> 0;
  if (!n) return 32;
  let count = 0;
  for (let i = 31; i >= 0; i--) {
    if ((n >> i) & 1) break;
    count++;
  }
  return count;
}
```

