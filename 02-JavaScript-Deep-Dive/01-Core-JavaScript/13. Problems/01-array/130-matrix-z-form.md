# matrix-z-form

```js
// are matrix of order n*n, we need to print elements of the matrix in Z form

//     Input: [[4, 5, 6, 8],
//             [1, 2, 3, 1],
//             [7, 8, 9, 4],
//             [1, 8, 7, 5]]

//     Output: 4 5 6 8
//                 3
//               8
//             1 8 7 5

//     Input: [[4, 5, 6, 8, 5],
//             [1, 2, 3, 1, 4],
//             [7, 8, 9, 4, 7],
//             [1, 8, 7, 5, 2],
//             [7, 9, 5, 6, 9],
//             [9, 4, 5, 6, 6]]

//     Output: 4 5 6 8 5
//                   1
//                 9
//               8
//             7
//            9 4 5 6 6

// JavaScript program to print a square
// matrix in Z form

function printMatrixInZForm(squareMatrix, matrixSize) {
  var rowIndex, colIndex;

  // print first row
  for (colIndex = 0; colIndex < matrixSize; colIndex++) {
    document.write(squareMatrix[0][colIndex] + " ");
  }
  // Print diagonal
  rowIndex = 1;
  colIndex = matrixSize - 2;

  while (rowIndex < matrixSize && colIndex >= 0) {
    // print diagonal
    document.write(squareMatrix[rowIndex][colIndex] + " ");
    rowIndex++;
    colIndex--;
  }

  // Print last row
  for (colIndex = 1; colIndex < matrixSize; colIndex++)
    document.write(squareMatrix[matrixSize - 1][colIndex] + " ");
}
// Driver code
var squareMatrix = [
  [4, 5, 6, 8],
  [1, 2, 3, 1],
  [7, 8, 9, 4],
  [1, 8, 7, 5],
];
printMatrixInZForm(squareMatrix, 4);

/****************************** */
// JavaScript program to print a square
// matrix in Z form

function printMatrixInZForm(squareMatrix, matrixSize) {
  var rowIndex = 0,
    colIndex;

  // print first row except last element
  for (colIndex = 0; colIndex < matrixSize - 1; colIndex++) {
    document.write(squareMatrix[0][colIndex] + " ");
  }

  // Print second diagonal except last element
  for (rowIndex = 0; rowIndex < matrixSize - 1; rowIndex++) {
    document.write(squareMatrix[rowIndex][matrixSize - rowIndex - 1] + " ");
  }

  // Print last row
  for (colIndex = 0; colIndex < matrixSize; colIndex++) {
    document.write(squareMatrix[matrixSize - 1][colIndex] + " ");
  }
}

// Driver code
var squareMatrix = [
  [4, 5, 6, 8],
  [1, 2, 3, 1],
  [7, 8, 9, 4],
  [1, 8, 7, 5],
];
printMatrixInZForm(squareMatrix, 4);

// This code is contributed by Aarti_Rathi
```
