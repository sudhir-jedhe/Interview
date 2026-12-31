# Decode Message (2D Diagonal Traversal)

**9. Decode Message (2D Diagonal Traversal)**

```javascript
function decode(message) {
  if (!message || message.length === 0 || message[0].length === 0) return "";
  let row = 0,
    col = 0,
    step = 1,
    result = "";
  while (col < message[0].length) {
    result += message[row][col];
    if (row + step >= message.length || row + step < 0) step = -step;
    row += step;
    col++;
  }
  return result;
}
```

