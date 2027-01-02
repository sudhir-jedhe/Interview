# rotate-matrix-180-degree

```js
// Input :  1  2  3
//          4  5  6
//          7  8  9

// Output : 9 8 7
//          6 5 4
//          3 2 1

// Input :  1 2 3 4
//          5 6 7 8
//          9 0 1 2
//          3 4 5 6

// Output : 6 5 4 3
//          2 1 0 9
//          8 7 6 5
//          4 3 2 1

// Javascript program to rotate a
// matrix by 180 degrees
matrixSize = 3;

// Function to Rotate the
// matrix by 180 degree
function printRotatedMatrix180(matrix) {
  // Simply print from last
  // cell to first cell.
  for (var rowIndex = matrixSize - 1; rowIndex >= 0; rowIndex--) {
    for (var colIndex = matrixSize - 1; colIndex >= 0; colIndex--) document.write(matrix[rowIndex][colIndex] + " ");

    document.write("<br>");
  }
}

// Driver Code
var matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

printRotatedMatrix180(matrix);

// This code is contributed by kirti

/************************************************ */

// Javascript program for left
// rotation of matrix by 180

let rowCount = 4,
  columnCount = 4,
  swappedValue = 0;

// Function to rotate the
// matrix by 180 degree
function reverseColumns(matrix) {
  for (let colIndex = 0; colIndex < columnCount; colIndex++) {
    for (let topRowIndex = 0, bottomRowIndex = columnCount - 1; topRowIndex < bottomRowIndex; topRowIndex++, bottomRowIndex--) {
      swappedValue = matrix[topRowIndex][colIndex];
      matrix[topRowIndex][colIndex] = matrix[bottomRowIndex][colIndex];
      matrix[bottomRowIndex][colIndex] = swappedValue;
    }
  }
}

// Function for transpose of matrix
function transposeMatrix(matrix) {
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    for (let colIndex = rowIndex; colIndex < columnCount; colIndex++) {
      swappedValue = matrix[rowIndex][colIndex];
      matrix[rowIndex][colIndex] = matrix[colIndex][rowIndex];
      matrix[colIndex][rowIndex] = swappedValue;
    }
  }
}

// Function for display the matrix
function printMatrix(matrix) {
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    for (let colIndex = 0; colIndex < columnCount; colIndex++) document.write(matrix[rowIndex][colIndex] + " ");
    document.write("<br>");
  }
}

// Function to anticlockwise
// rotate matrix by 180 degree
function rotateMatrix180(matrix) {
  transposeMatrix(matrix);
  reverseColumns(matrix);
  transposeMatrix(matrix);
  reverseColumns(matrix);
}

// Driver Code
let matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
rotateMatrix180(matrix);
printMatrix(matrix);

//This code is contributed by avanitrachhadiya2155

/********************************************* */

// Reverse Row at specified index in the matrix
// @param matrix matrix
// @param rowIndex row index
function reverseMatrixRow(matrix, rowIndex) {
  let columnCount = matrix[rowIndex].length;
  for (let colIndex = 0; colIndex < columnCount / 2; colIndex++) {
    let swappedValue = matrix[rowIndex][colIndex];
    matrix[rowIndex][colIndex] = matrix[rowIndex][columnCount - colIndex - 1];
    matrix[rowIndex][columnCount - colIndex - 1] = swappedValue;
  }
}

/**
 * Print Matrix data
 * @param matrix matrix
 */
function printMatrix(matrix) {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = 0; colIndex < matrix[rowIndex].length; colIndex++) {
      document.write(matrix[rowIndex][colIndex] + " ");
    }
    document.write("<br>");
  }
}

/**
 * Rotate Matrix by 180 degrees
 * @param matrix matrix
 */
function rotateMatrix180(matrix) {
  let rowCount = matrix.length;
  let columnCount = matrix[0].length;

  if (rowCount % 2 != 0) {
    // If rowCount is odd reverse the middle
    // row in the matrix
    reverseMatrixRow(matrix, Math.floor(matrix.length / 2));
  }

  // Swap the value of matrix [rowIndex][colIndex]
  // with [rowCount - rowIndex - 1][columnCount - colIndex - 1]
  // for half the rowCount size.
  for (let rowIndex = 0; rowIndex <= rowCount / 2 - 1; rowIndex++) {
    for (let colIndex = 0; colIndex < columnCount; colIndex++) {
      let swappedValue = matrix[rowIndex][colIndex];
      matrix[rowIndex][colIndex] = matrix[rowCount - rowIndex - 1][columnCount - colIndex - 1];
      matrix[rowCount - rowIndex - 1][columnCount - colIndex - 1] = swappedValue;
    }
  }
}

// Driver code
let matrix = [
  [1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15],
  [16, 17, 18, 19, 20],
  [21, 22, 23, 24, 25],
];
// Rotate Matrix
rotateMatrix180(matrix);

// Print Matrix
printMatrix(matrix);

// This code is contributed by rag2127
```
