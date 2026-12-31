# Approach 5: In-place transpose for square matrices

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
