# Approach 4: Using Array.from()

### **Approach 4: Using **`Array.from()`

```javascript
function transpose(matrix) {
  if (!matrix.length) return [];

  const rows = matrix.length;
  const cols = matrix[0].length;

  return Array.from({ length: cols }, (_, col) =>
    Array.from({ length: rows }, (_, row) =>
      matrix[row][col]
    )
  );
}
```

**Advantages:**

- Explicitly creates the required output dimensions.
- Useful when output dimensions are known.
- Doesn't mutate the original matrix.

