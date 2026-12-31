# Chunk

**131. `\_.chunk()**`

```javascript
function chunk(arr, size = 1) {
  if (!Array.isArray(arr) || size < 1) return [];
  const res = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}
```

