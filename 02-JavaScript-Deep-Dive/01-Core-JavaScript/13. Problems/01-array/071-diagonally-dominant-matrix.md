# diagonally-dominant-matrix

```js
// Input : A = { { 3, -2, 1 },
//               { 1, -3, 2 },
//               { -1, 2, 4 } };
// Output : YES
// Given matrix is diagonally dominant
// because absolute value of every diagonal
// element is more than sum of absolute values
// of corresponding row.

// Input : A = { { -2, 2, 1 },
//               { 1, 3, 2 },
//               { 1, -2, 0 } };
// Output : NO

// JavaScript Program to check whether given matrix
// is Diagonally Dominant Matrix.

// check the given matrix is Diagonally
// Dominant Matrix or not.
function isDiagonallyDominantMatrix(matrix, matrixSize) {
  // for each row
  for (let rowIndex = 0; rowIndex < matrixSize; rowIndex++) {
    // for each column, finding
    // sum of each row.
    let nonDiagonalSum = 0;
    for (let colIndex = 0; colIndex < matrixSize; colIndex++)
      nonDiagonalSum += Math.abs(matrix[rowIndex][colIndex]);

    // removing the diagonal element.
    nonDiagonalSum -= Math.abs(matrix[rowIndex][rowIndex]);

    // checking if diagonal element is less
    // than sum of non-diagonal element.
    if (Math.abs(matrix[rowIndex][rowIndex]) < nonDiagonalSum) return false;
  }

  return true;
}

// Driver code

let matrixSize = 3;
let matrix = [
  [3, -2, 1],
  [1, -3, 2],
  [-1, 2, 4],
];

if (isDiagonallyDominantMatrix(matrix, matrixSize)) document.write("YES");
else document.write("NO");
```
