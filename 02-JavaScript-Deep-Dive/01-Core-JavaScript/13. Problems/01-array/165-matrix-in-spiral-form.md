# matrix-in-spiral-form

```js
// Input:  {{1,    2,   3,   4},
//           {5,    6,   7,   8},
//           {9,   10,  11,  12},
//           {13,  14,  15,  16 }}
// Output: 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10

// JavaScript program for the above approach

// Function to print in spiral order
function getSpiralOrder(matrix) {
  let spiralElements = [];

  if (matrix.length == 0) return spiralElements;

  let rowCount = matrix.length,
    columnCount = matrix[0].length;
  let visitedCells = new Array(rowCount);
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    visitedCells[rowIndex] = new Array(columnCount);
    for (let colIndex = 0; colIndex < columnCount; colIndex++) {
      visitedCells[rowIndex][colIndex] = false;
    }
  }

  let rowDirections = [0, 1, 0, -1];
  let columnDirections = [1, 0, -1, 0];
  let currentRow = 0,
    currentColumn = 0,
    directionIndex = 0;

  // Iterate from 0 to rowCount * columnCount - 1
  for (let stepIndex = 0; stepIndex < rowCount * columnCount; stepIndex++) {
    spiralElements.push(matrix[currentRow]);
    visitedCells[currentRow] = true;
    let nextRow = currentRow + rowDirections[directionIndex];
    let nextColumn = currentColumn + columnDirections[directionIndex];

    if (
      0 <= nextRow &&
      nextRow < rowCount &&
      0 <= nextColumn &&
      nextColumn < columnCount &&
      !visitedCells[nextRow][nextColumn]
    ) {
      currentRow = nextRow;
      currentColumn = nextColumn;
    } else {
      directionIndex = (directionIndex + 1) % 4;
      currentRow += rowDirections[directionIndex];
      currentColumn += columnDirections[directionIndex];
    }
  }
  return spiralElements;
}

// Driver Code
let inputMatrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
document.write(getSpiralOrder(inputMatrix));

/********************************************* */

// JavaScript Program to print a matrix spirally

function printMatrixSpirally(endingRowIndex, endingColIndex, matrix) {
  let elementIndex,
    startingRowIndex = 0,
    startingColIndex = 0;
  /*
  startingRowIndex - starting row index
  endingRowIndex - ending row index
  startingColIndex - starting column index
  endingColIndex - ending column index
  elementIndex - iterator 
 */

  while (
    startingRowIndex < endingRowIndex &&
    startingColIndex < endingColIndex
  ) {
    // print the first row from the remaining rows
    for (
      elementIndex = startingColIndex;
      elementIndex < endingColIndex;
      ++elementIndex
    ) {
      document.write(matrix[startingRowIndex][elementIndex] + " ");
    }
    startingRowIndex++;

    // print the last column from the remaining columns
    for (
      elementIndex = startingRowIndex;
      elementIndex < endingRowIndex;
      ++elementIndex
    ) {
      document.write(matrix[elementIndex][endingColIndex - 1] + " ");
    }
    endingColIndex--;

    // print the last row from the remaining rows
    if (startingRowIndex < endingRowIndex) {
      for (
        elementIndex = endingColIndex - 1;
        elementIndex >= startingColIndex;
        --elementIndex
      ) {
        document.write(matrix[endingRowIndex - 1][elementIndex] + " ");
      }
      endingRowIndex--;
    }

    // print the first column from the remaining columns
    if (startingColIndex < endingColIndex) {
      for (
        elementIndex = endingRowIndex - 1;
        elementIndex >= startingRowIndex;
        --elementIndex
      ) {
        document.write(matrix[elementIndex][startingColIndex] + " ");
      }
      startingColIndex++;
    }
  }
}

// function call
let sampleMatrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
let totalRows = sampleMatrix.length;
let totalColumns = sampleMatrix[0].length;

printMatrixSpirally(totalRows, totalColumns, sampleMatrix);

// This code is contributed by karthiksrinivasprasad
```
