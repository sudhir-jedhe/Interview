# check-if-matrix-is-upper-triangular

```js
// Given a square matrix and the task is to check the matrix is in upper triangular form or not.
// A square matrix is called upper triangular if all the entries below the main diagonal are zero.
/*
Input : mat[4][4] = {{1, 3, 5, 3},
                     {0, 4, 6, 2},
                     {0, 0, 2, 5},
                     {0, 0, 0, 6}};
Output : Matrix is in Upper Triangular form.

Input : mat[4][4] = {{5, 6, 3, 6},
                     {0, 4, 6, 6},
                     {1, 0, 8, 5},
                     {0, 1, 0, 6}};
Output : Matrix is not in Upper Triangular form.
*/

// JavaScript Program to check upper
// triangular matrix.
let matrixSize = 4;

// Function to check matrix is in
// upper triangular form or not.
function isUpperTriangularMatrix(matrix) {
  for (let rowIndex = 1; rowIndex < matrixSize; rowIndex++)
    for (let colIndex = 0; colIndex < rowIndex; colIndex++)
      if (matrix[rowIndex][colIndex] != 0) return false;
  return true;
}

// driver function

let matrix = [
  [1, 3, 5, 3],
  [0, 4, 6, 2],
  [0, 0, 2, 5],
  [0, 0, 0, 6],
];

if (isUpperTriangularMatrix(matrix)) document.write("Yes");
else document.write("No");
```
