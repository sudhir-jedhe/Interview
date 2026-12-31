# Approach 3: reduce()

### **Approach 3: **`reduce()`

```javascript
function transpose(matrix) {
  if (!matrix.length) return [];

  return matrix[0].reduce((result, _, col) => {
    result.push(matrix.map(row => row[col]));
    return result;
  }, []);
}
```

**Advantages:**

- Functional approach.
- Uses an accumulator to construct the result.

**Limitation:** Less readable than `map()` for this problem.

