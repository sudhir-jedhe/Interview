***transpose-matrix.md***

The code you provided correctly demonstrates how to transpose a two-dimensional matrix (array of arrays) in JavaScript using `Array.prototype.map()`. Let's break it down:

### **Explanation:**

- **Input matrix (`arr`)**: A two-dimensional array where each inner array represents a row of the matrix.
  
- **Transpose**: In the transposed matrix, the rows become columns and the columns become rows. For example, element at position `[i][j]` in the original matrix will be placed at `[j][i]` in the transposed matrix.

- **Method**:
  - The `map()` function is used twice:
    - The outer `map()` is used to iterate over each element in the first row (`arr[0]`), which represents the column indices.
    - The inner `map()` goes through each row of the matrix and extracts the elements at the same index `i` (the current column in the outer map), effectively forming the transposed matrix.

### **Code:**

```javascript
const transpose = arr => arr[0].map((col, i) => arr.map(row => row[i]));

// Example Usage:
console.log(transpose([[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]]));
// Output: [[1, 4, 7, 10], [2, 5, 8, 11], [3, 6, 9, 12]]
```

### **Explanation of `map()`**

1. **`arr[0].map((col, i) => ...)`**:
   - `arr[0]` is the first row of the matrix, and we are using its length (i.e., the number of columns) to determine how many new rows the transposed matrix will have.
   - For each column in the original matrix (i.e., for each element in the first row), we map it to a new row in the transposed matrix.

2. **`arr.map(row => row[i])`**:
   - This inner `map()` iterates over each row and picks the element at index `i` from each row. This creates a new row in the transposed matrix.

### **Example Walkthrough:**

Given the input matrix:

```
[
  [1, 2, 3],  // Row 0
  [4, 5, 6],  // Row 1
  [7, 8, 9],  // Row 2
  [10, 11, 12] // Row 3
]
```

- For the first column of the transposed matrix, we pick the first element from each row (i.e., `1`, `4`, `7`, `10`) and form the first transposed row: `[1, 4, 7, 10]`.
- Similarly, for the second column, we pick `2`, `5`, `8`, and `11` to form the second transposed row: `[2, 5, 8, 11]`.
- For the third column, we pick `3`, `6`, `9`, and `12` to form the third transposed row: `[3, 6, 9, 12]`.

### **Output**

```
[
  [1, 4, 7, 10], 
  [2, 5, 8, 11], 
  [3, 6, 9, 12]
]
```

### **Edge Cases:**

1. **Empty matrix**:
   - If the input matrix is empty, the function will return an empty array since `arr[0].map()` will throw an error on an empty array.

```javascript
console.log(transpose([]));  // Output: []
```

1. **Non-square matrices**:
   - The function works for non-square matrices as well (i.e., matrices with more rows than columns or vice versa).

### **Alternative Solution Using a For Loop**

If you prefer a more traditional approach, you could use `for` loops:

```javascript
const transpose = arr => {
  const numRows = arr.length;
  const numCols = arr[0].length;
  const result = [];

  for (let col = 0; col < numCols; col++) {
    const newRow = [];
    for (let row = 0; row < numRows; row++) {
      newRow.push(arr[row][col]);
    }
    result.push(newRow);
  }

  return result;
};

// Example usage:
console.log(transpose([[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]]));
// Output: [[1, 4, 7, 10], [2, 5, 8, 11], [3, 6, 9, 12]]
```

This method achieves the same result but explicitly loops through the rows and columns to build the transposed matrix.

### Conclusion

The solution you've provided using `map()` is concise and works well for transposing a matrix. The `map()` method is a great tool for transforming data structures like arrays, making it a perfect fit for this task.

# **transpose-matrix.md – Solutions, alternatives and interview preparation**

Your `map()` implementation is correct for a **non-empty rectangular matrix**. It converts rows into columns without modifying the original matrix.

However, there are some edge cases and alternative implementations worth understanding for a senior JavaScript interview.

## **1. Recommended implementation**

```javascript
function transpose(matrix) {
  if (!Array.isArray(matrix)) {
    throw new TypeError("Input must be an array");
  }

  if (matrix.length === 0) {
    return [];
  }

  if (!matrix.every(Array.isArray)) {
    throw new TypeError("Every matrix row must be an array");
  }

  const rows = matrix.length;
  const cols = matrix[0].length;

  if (!matrix.every(row => row.length === cols)) {
    throw new Error("Matrix must be rectangular");
  }

  return Array.from({ length: cols }, (_, col) =>
    matrix.map(row => row[col])
  );
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [10, 11, 12]
];

console.log(transpose(matrix));

// [
//   [1, 4, 7, 10],
//   [2, 5, 8, 11],
//   [3, 6, 9, 12]
// ]
```

**Why this implementation?**

- Handles an empty matrix.
- Validates rectangular dimensions.
- Supports square and non-square matrices.
- Doesn't mutate the original matrix.
- Works with different data types, not just numbers.

## **2. Alternative approaches**

### **Approach 1: Nested&#x20;**`map()`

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

### **Approach 2: Traditional nested&#x20;**`for`**&#x20;loops**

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

### **Approach 3:&#x20;**`reduce()`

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

### **Approach 4: Using&#x20;**`Array.from()`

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

### **Approach 5: In-place transpose for square matrices**

When the matrix is square, you can transpose it without creating another matrix.

```javascript
function transposeInPlace(matrix) {
  const n = matrix.length;

  for (let row = 0; row < n; row++) {
    for (let col = row + 1; col < n; col++) {
      [
        matrix[row][col],
        matrix[col][row]
      ] = [
        matrix[col][row],
        matrix[row][col]
      ];
    }
  }

  return matrix;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(transposeInPlace(matrix));

// [
//   [1, 4, 7],
//   [2, 5, 8],
//   [3, 6, 9]
// ]
```

**Important:** This modifies the original matrix and only works for square matrices.

## **3. Dry run**

Input:

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6]
];
```

Dimensions:

- Rows = 2
- Columns = 3

**Original matrix**

**1**

**2**

**3**

**4**

**5**

**6**

**Transposition**

| **Column** | **Values collected** | **New row** |
| ---------- | -------------------- | ----------- |
| 0          | 1, 4                 | **[1, 4]**  |
| 1          | 2, 5                 | **[2, 5]**  |
| 2          | 3, 6                 | **[3, 6]**  |

Final output

`[[1, 4], [2, 5], [3, 6]]`

The important observation is that each column of the original matrix becomes one row in the result.

## **4. Time and space complexity**

Let:

- `m` = number of rows.
- `n` = number of columns.

| Approach                  | Time     | Extra space |
| ------------------------- | -------- | ----------- |
| Nested `map()`            | O(m × n) | O(m × n)    |
| Nested `for` loops        | O(m × n) | O(m × n)    |
| `reduce()`                | O(m × n) | O(m × n)    |
| `Array.from()`            | O(m × n) | O(m × n)    |
| In-place square transpose | O(n²)    | O(1)        |

For the normal transpose, the output itself requires O(m × n) space.

## **5. Important edge cases**

| Input                 | Expected output         |
| --------------------- | ----------------------- |
| `[]`                  | `[]`                    |
| `[[]]`                | `[[]]`                  |
| `[[1]]`               | `[[1]]`                 |
| `[[1,2,3]]`           | `[[1],[2],[3]]`         |
| `[[1],[2],[3]]`       | `[[1,2,3]]`             |
| `[[1,2],[3,4]]`       | `[[1,3],[2,4]]`         |
| `[[1,2],[3]]`         | Reject as ragged matrix |
| `[[1,2],[3,4],[5,6]]` | `[[1,3,5],[2,4,6]]`     |

**Interview point:** A rectangular matrix has equal-length rows. A ragged matrix does not.

JavaScript allows ragged arrays, but a conventional matrix transpose usually assumes a rectangular structure.

## **6. Real-world scenarios**

### **Scenario 1: Transform API response**

An API returns data grouped by employee:

```javascript
const employeeData = [
  ["John", 5000, "Pune"],
  ["David", 6000, "Mumbai"],
  ["Peter", 7000, "Delhi"]
];
```

Transpose it to group values by field:

```javascript
[
  ["John", "David", "Peter"],
  [5000, 6000, 7000],
  ["Pune", "Mumbai", "Delhi"]
]
```

### **Scenario 2: Spreadsheet data**

Convert row-oriented data into column-oriented data for reporting or exporting.

### **Scenario 3: Machine learning**

Transpose feature matrices when an algorithm expects features organized by columns rather than rows.

### **Scenario 4: UI table transformation**

Transform data before rendering dynamic table headers, columns, or pivot-style reports in React.

## **7. Common follow-up coding problems**

These are useful variations to practice after matrix transpose:

1. Transpose a square matrix in place.
2. Rotate a matrix 90 degrees clockwise.
3. Rotate a matrix 90 degrees anticlockwise.
4. Reverse every row of a matrix.
5. Reverse every column of a matrix.
6. Find the diagonal elements.
7. Calculate the sum of each row and column.
8. Find the maximum element in every column.
9. Convert a matrix into a one-dimensional array.
10. Find the spiral traversal of a matrix.

### **Example: Rotate matrix 90° clockwise**

Transpose first, then reverse every row.

```javascript
function rotateClockwise(matrix) {
  const transposed = transpose(matrix);

  return transposed.map(row => row.reverse());
}

console.log(
  rotateClockwise([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ])
);

// [
//   [7, 4, 1],
//   [8, 5, 2],
//   [9, 6, 3]
// ]
```

This works for rectangular matrices too, producing a matrix with swapped dimensions.

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.Why does transpose swap rows and columns?

The element at matrix[i][j] moves to result[j][i].

2.Why does the map solution use matrix[0]?

The first row determines the number of columns and therefore the number of rows in the transposed result.

3.What happens if the input is an empty array?

matrix[0] is undefined, so accessing its map method throws. Add an empty-input check.

4.Can we transpose a non-square matrix?

Yes. An m × n matrix becomes an n × m matrix.

5.What is a ragged matrix?

A two-dimensional array whose rows have different lengths.

6.Why is the in-place algorithm limited to square matrices?

It swaps matrix[i][j] with matrix[j][i]. For rectangular matrices, the destination coordinates do not fit the original dimensions.

7.Why does the in-place loop start col at row + 1?

The diagonal stays unchanged, and each off-diagonal pair is swapped exactly once.

8.Does map() modify the original matrix?

No. It creates new arrays, although nested objects stored as elements are still shared references.

9.Can we use forEach() instead of map()?

Yes. But forEach() does not return a transformed array, so you must manually build the result.

10.What is the complexity of transpose?

O(m × n) time and O(m × n) output space.

11.How do you rotate a matrix 90 degrees clockwise?

Transpose the matrix and reverse each resulting row.

12.How do you rotate a matrix 90 degrees anticlockwise?

Transpose the matrix and reverse the order of the resulting rows.

13.How do you handle a matrix containing objects?

The transpose works without modification because it moves references rather than performing arithmetic.

14.What is the difference between shallow copy and deep copy here?

The output rows are new arrays, but object elements are still shared references.

15.How would you optimize transpose for a very large matrix?

Consider memory constraints, typed arrays, block-based processing, and whether the consumer can process output incrementally.

Hide all answers

## **9. Recommended interview answer**

For a standard matrix transpose question, I would write:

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

Then explain:

- The original matrix has `m` rows and `n` columns.
- The result has `n` rows and `m` columns.
- Every element moves from `[row][col]` to `[col][row]`.
- Time complexity is O(m × n).
- Output space complexity is O(m × n).

**Senior-level takeaway:** Understand both the functional approach and the in-place square-matrix approach. Also be ready to discuss ragged arrays, mutation, shallow copying, and matrix rotation.
