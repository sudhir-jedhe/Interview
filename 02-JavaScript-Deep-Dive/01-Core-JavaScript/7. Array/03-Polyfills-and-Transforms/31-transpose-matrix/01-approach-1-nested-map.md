# Approach 1: Nested map()

### **Approach 1: Nested **`map()`

Your original approach.

```javascript
const transpose = matrix =>
  matrix[0].map((_, col) =>
    matrix.map(row => row[col])
  );
```

Example:

```javascript
transpose([
  [1, 2, 3],
  [4, 5, 6]
]);

// [[1, 4], [2, 5], [3, 6]]
```

**Advantages:**

- Concise.
- Functional programming style.
- No mutation.

**Limitation:** Requires a non-empty rectangular matrix.

