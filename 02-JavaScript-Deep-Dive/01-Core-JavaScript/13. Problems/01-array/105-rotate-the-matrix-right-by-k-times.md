# rotate-the-matrix-right-by-k-times

```js
/*
Input :  N = 3, M = 3, K = 2
         12 23 34
         45 56 67
         78 89 91 

Output : 23 34 12
         56 67 45
         89 91 78 


Input :  N = 2, M = 2, K = 2
         1 2
         3 4
         
Output : 1 2
         3 4

         */

// Javascript program to rotate a matrix
// right by k times

// size of matrix
var columnCount = 3;
var rowCount = 3;

// function to rotate matrix by rotationCount times
function rotateMatrixRight(matrix, rotationCount) {
  // temporary array of size columnCount
  var overflowElements = Array(columnCount).fill(0);

  // within the size of matrix
  rotationCount = rotationCount % columnCount;

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    // copy first columnCount - rotationCount elements
    // to temporary array
    for (
      let colIndex = 0;
      colIndex < columnCount - rotationCount;
      colIndex++
    )
      overflowElements[colIndex] = matrix[rowIndex][colIndex];

    // copy the elements from rotationCount
    // to end to starting
    for (
      let colIndex = columnCount - rotationCount;
      colIndex < columnCount;
      colIndex++
    )
      matrix[rowIndex][colIndex - columnCount + rotationCount] =
        matrix[rowIndex][colIndex];

    // copy elements from
    // temporary array to end
    for (let colIndex = rotationCount; colIndex < columnCount; colIndex++)
      matrix[rowIndex][colIndex] = overflowElements[colIndex - rotationCount];
  }
}

// function to display the matrix
function displayMatrix(matrix) {
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    for (let colIndex = 0; colIndex < columnCount; colIndex++)
      document.write(matrix[rowIndex][colIndex] + " ");
    document.write("<br/>");
  }
}

// Driver code

var inputMatrix = [
  [12, 23, 34],
  [45, 56, 67],
  [78, 89, 91],
];
var rotationCount = 2;

// rotate matrix by rotationCount
rotateMatrixRight(inputMatrix, rotationCount);

// display rotated matrix
displayMatrix(inputMatrix);

// This code contributed by umadevi9616

// 23 34 12
// 56 67 45
// 89 91 78
```
