# Move Zeroes (In-Place)

**168. Move Zeroes (In-Place)**

```javascript
function moveZeroes(arr) {
  let anchor = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[anchor], arr[i]] = [arr[i], arr[anchor]];
      anchor++;
    }
  }
  return arr;
}
```

