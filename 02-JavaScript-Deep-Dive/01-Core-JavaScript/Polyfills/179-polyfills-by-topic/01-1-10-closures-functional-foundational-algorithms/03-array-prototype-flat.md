# Array Prototype Flat

**3. `Array.prototype.flat()**`

```javascript
function flat(arr, depth = 1) {
  if (depth < 1) return arr.slice();
  return arr.reduce((acc, item) => {
    if (Array.isArray(item)) acc.push(...flat(item, depth - 1));
    else acc.push(item);
    return acc;
  }, []);
}
```

