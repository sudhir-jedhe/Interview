# CSS Grid Layout Auto-Placement (Sparse)

**174. CSS Grid Layout Auto-Placement (Sparse)**

```javascript
function layoutGridSparse(rows, cols, items) {
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  let r = 0,
    c = 0;
  for (const item of items) {
    const { rSpan = 1, cSpan = 1 } = item;
    while (true) {
      if (c + cSpan > cols) {
        r++;
        c = 0;
      }
      let canPlace = true;
      for (let i = 0; i < rSpan; i++) {
        for (let j = 0; j < cSpan; j++) {
          if (grid[r + i]?.[c + j] !== 0) canPlace = false;
        }
      }
      if (canPlace) {
        for (let i = 0; i < rSpan; i++) {
          for (let j = 0; j < cSpan; j++) grid[r + i][c + j] = item.id;
        }
        c += cSpan;
        break;
      }
      c++;
    }
  }
  return grid;
}
```

