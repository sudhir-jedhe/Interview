# print-matrix-elements-diagonally-in-spiral-form

```js
// Input : N=5, M=6, K=15, matrix[][]={{1, 2, 3, 4, 5, 6},
//                                       {7, 8, 9, 10, 11, 12},
//                                       {13, 14, 15, 16, 17, 18},
//                                       {19, 20, 21, 22, 23, 24},
//                                       {25, 26, 27, 28, 29, 30}}
// Output: 1, 2, 7, 13, 8, 3, 4, 9, 14, 19, 25, 20, 15
// Explanation:

// 1 2 3 4 5 6
// 7 8 9 10 11 12
// 13 14 15 16 17 18
// 19 20 21 22 23 24
// 25 26 27 28 29 30
// 1st diagonal printed: {1}
// 2nd diagonal printed: {2, 7}
// 3rd diagonal printed: {13, 8, 3}
// ……
// 5th diagonal printed {25, 20, 15}.
// Since 15 is encountered, no further matrix element is printed.

// Input: N = 4, M = 3, K = 69, matrix[][]={{4, 87, 24},
//                                          {17, 1, 18},
//                                          {25, 69, 97},
//                                          {19, 27, 85}}
// Output: 4, 87, 17, 25, 1, 24, 18, 69

// JavaScript implementation for the above approach

// Function to check if the
// indices are valid or not
function isValidCell(rowIndex, colIndex, totalRows, totalCols) {
  return (
    rowIndex >= 0 &&
    rowIndex < totalRows &&
    colIndex >= 0 &&
    colIndex < totalCols
  );
}

// Function to evaluate the next
// index while moving diagonally up
function moveDiagonallyUp(rowIndex, colIndex, totalRows, totalCols) {
  if (isValidCell(rowIndex - 1, colIndex + 1, totalRows, totalCols))
    return [rowIndex - 1, colIndex + 1];
  else return [-1, -1];
}

// Function to evaluate the next
// index while moving diagonally down
function moveDiagonallyDown(rowIndex, colIndex, totalRows, totalCols) {
  if (isValidCell(rowIndex + 1, colIndex - 1, totalRows, totalCols))
    return [rowIndex + 1, colIndex - 1];
  else return [-1, -1];
}

// Function to print matrix elements
// diagonally in Spiral Form
function printMatrixDiagonallyInSpiral(
  totalRows,
  totalCols,
  targetValue,
  matrix
) {
  var rowIndex = 0,
    colIndex = 0;

  // Total Number of Diagonals
  // = totalRows + totalCols - 1
  for (
    var diagonalIndex = 0;
    diagonalIndex < totalRows + totalCols - 1;
    diagonalIndex++
  ) {
    while (1) {
      // Stop when targetValue is
      // encountered
      if (matrix[rowIndex][colIndex] == targetValue) {
        document.write(targetValue);
        return;
      }

      // Print the integer
      document.write(matrix[rowIndex][colIndex], ", ");

      // Store the next index
      var nextCell = new Array(2);
      if (diagonalIndex & 1) {
        nextCell = moveDiagonallyDown(
          rowIndex,
          colIndex,
          totalRows,
          totalCols
        );
      } else {
        nextCell = moveDiagonallyUp(rowIndex, colIndex, totalRows, totalCols);
      }

      // If current index is invalid
      if (nextCell[0] == nextCell[1] && nextCell[0] == -1) {
        // Move to the next diagonal
        if (diagonalIndex & 1) {
          rowIndex + 1 < totalRows ? ++rowIndex : ++colIndex;
        } else {
          colIndex + 1 < totalCols ? ++colIndex : ++rowIndex;
        }
        break;
      }

      // Otherwise move to the
      // next valid index
      else {
        rowIndex = nextCell[0];
        colIndex = nextCell[1];
      }
    }
  }
}

// Driver Code
var totalRows = 5,
  totalCols = 6,
  targetValue = 15;
var sampleMatrix = [
  [1, 2, 3, 4, 5, 6],
  [7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18],
  [19, 20, 21, 22, 23, 24],
  [25, 26, 27, 28, 29, 30],
];

// Function Call
printMatrixDiagonallyInSpiral(totalRows, totalCols, targetValue, sampleMatrix);
```
