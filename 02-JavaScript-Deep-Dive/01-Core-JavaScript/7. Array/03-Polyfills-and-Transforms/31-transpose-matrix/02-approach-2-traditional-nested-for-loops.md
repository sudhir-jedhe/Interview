# Approach 2: Traditional nested for loops

### **Approach 2: Traditional nested **`for`** loops**

```javascript
function transpose(matrix) {
  if (!matrix.length) return [];

  const rows = matrix.length;
  const cols = matrix[0].length;

  const result = [];

  for (let col = 0; col < cols; col++) {
    const newRow = [];

    for (let row = 0; row < rows; row++) {
      newRow.push(matrix[row][col]);
    }

    result.push(newRow);
  }

  return result;
}
```

**Advantages:**

- Easy to debug.
- Explicit control over iteration.
- Easy to extend with custom conditions.

**Limitation:** More verbose.

