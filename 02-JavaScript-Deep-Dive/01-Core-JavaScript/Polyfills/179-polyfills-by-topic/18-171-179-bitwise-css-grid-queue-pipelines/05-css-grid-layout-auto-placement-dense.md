# CSS Grid Layout Auto-Placement (Dense)

**175. CSS Grid Layout Auto-Placement (Dense)**

```javascript
function layoutGridDense(rows, cols, items) {
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (const item of items) {
    const { rSpan = 1, cSpan = 1 } = item;
    let placed = false;
    for (let r = 0; r < rows && !placed; r++) {
      for (let c = 0; c <= cols - cSpan; c++) {
        let canFit = true;
        for (let i = 0; i < rSpan; i++) {
          for (let j = 0; j < cSpan; j++) {
            if (grid[r + i]?.[c + j] !== 0) canFit = false;
          }
        }
        if (canFit) {
          for (let i = 0; i < rSpan; i++) {
            for (let j = 0; j < cSpan; j++) grid[r + i][c + j] = item.id;
          }
          placed = true;
          break;
        }
      }
    }
  }
  return grid;
}
```

