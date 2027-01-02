# generate-a-matrix-having-sum-of-secondary-diagonal-equal-to-a-perfect-square

```js
// Input: N = 3
// Output:
// 1 2 3
// 2 3 1
// 3 2 1
// Explanation:
// The sum of secondary diagonal = 3 + 3 + 3 = 9(= 32).

// Input: N = 7
// Output:
// 1 2 3 4 5 6 7
// 2 3 4 5 6 7 1
// 3 4 5 6 7 1 2
// 4 5 6 7 1 2 3
// 5 6 7 1 2 3 4
// 6 7 1 2 3 4 5
// 7 1 2 3 4 5 6
// Explanation:
// The sum of secondary diagonal = 7 + 7 + 7 + 7 + 7 + 7 + 7 = 49(= 72).

// Javascript program to implement
// the above approach

// Function to print the matrix whose sum
// of element in secondary diagonal is a
// perfect square
function printSecondaryDiagonalPerfectSquareMatrix(baseRow, matrixSize) {
  // Iterate for next matrixSize - 1 rows
  for (let rowIndex = 0; rowIndex < matrixSize; rowIndex++) {
    // Print the current row after
    // the left shift
    for (let colIndex = 0; colIndex < matrixSize; colIndex++) {
      document.write(baseRow[(colIndex + rowIndex) % 7] + " ");
    }
    document.write("<br/>");
  }
}

// Driver Code

// Given matrixSize
let matrixSize = 7;

let baseRow = new Array(matrixSize).fill(0);

// Fill the array with elements
// ranging from 1 to matrixSize
for (let index = 0; index < matrixSize; index++) {
  baseRow[index] = index + 1;
}

// Function Call
printSecondaryDiagonalPerfectSquareMatrix(baseRow, matrixSize);

/********************************************************* */
```
