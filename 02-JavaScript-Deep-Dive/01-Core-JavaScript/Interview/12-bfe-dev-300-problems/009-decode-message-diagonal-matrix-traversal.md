# Decode Message (Diagonal Matrix Traversal)

### 9. Decode Message (Diagonal Matrix Traversal)

```javascript
function decode(message) {
  if (!message || message.length === 0 || message[0].length === 0) return '';

  let row = 0;
  let col = 0;
  let step = 1; // 1 for down-right, -1 for up-right
  let decoded = '';

  const rows = message.length;
  const cols = message[0].length;

  while (col < cols) {
    decoded += message[row][col];

    if (row + step >= rows || row + step < 0) {
      step = -step;
    }

    row += step;
    col += 1;
  }

  return decoded;
}

```

---

