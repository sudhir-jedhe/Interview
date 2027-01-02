# rotate-a-matrix-by-90-degree-in-clockwise-direction-without-using-any-extra-space

```js
// Input:
// 1 2 3
// 4 5 6
// 7 8 9
// Output:
// 7 4 1
// 8 5 2
// 9 6 3

// Input:
// 1 2
// 3 4
// Output:
// 3 1
// 4 2

// Javascript implementation of above approach

var matrixSize = 4;

// Function to rotate the matrix 90 degree clockwise
function rotate90Clockwise(matrix) {
  // Traverse each cycle
  for (let layerIndex = 0; layerIndex < parseInt(matrixSize / 2); layerIndex++) {
    for (
      let elementIndex = layerIndex;
      elementIndex < matrixSize - layerIndex - 1;
      elementIndex++
    ) {
      // Swap elements of each cycle
      // in clockwise direction
      let savedElement = matrix[layerIndex][elementIndex];
      matrix[layerIndex][elementIndex] =
        matrix[matrixSize - 1 - elementIndex][layerIndex];
      matrix[matrixSize - 1 - elementIndex][layerIndex] =
        matrix[matrixSize - 1 - layerIndex][matrixSize - 1 - elementIndex];
      matrix[matrixSize - 1 - layerIndex][matrixSize - 1 - elementIndex] =
        matrix[elementIndex][matrixSize - 1 - layerIndex];
      matrix[elementIndex][matrixSize - 1 - layerIndex] = savedElement;
    }
  }
}

// Function for print matrix
function printMatrix(matrix) {
  for (let rowIndex = 0; rowIndex < matrixSize; rowIndex++) {
    for (let colIndex = 0; colIndex < matrixSize; colIndex++)
      document.write(matrix[rowIndex][colIndex] + " ");
    document.write("<br/>");
  }
}

// Driver code

var firstMatrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
rotate90Clockwise(firstMatrix);
printMatrix(firstMatrix);

// This code contributed by Rajput-Ji

/**************************************** */

// javascript implementation of above approach
var displayMatrixSize = 4;

// Function to rotate the matrix 90 degree clockwise
function printRotated90Clockwise(matrix) {
  // printing the matrix on the basis of
  // observations made on indices.
  for (let colIndex = 0; colIndex < displayMatrixSize; colIndex++) {
    for (let rowIndex = displayMatrixSize - 1; rowIndex >= 0; rowIndex--)
      document.write(matrix[rowIndex][colIndex] + " ");
    document.write("<br/>");
  }
}

var secondMatrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
printRotated90Clockwise(secondMatrix);

/********************************** */

// Rotate matrix elements by one place
const totalRows = 3;
const totalCols = 3;

// A function to rotate a matrix[][] of size totalRows x totalCols.
// Initially, rowEnd = totalRows and colEnd = totalCols
function rotateMatrixRingByOne(rowEnd, colEnd, matrix) {
  let startRow = 0,
    startCol = 0;
  let previousValue, currentValue;

  // Store the first element of next row, this
  // element will replace first element of current
  // row
  while (startRow < rowEnd && startCol < colEnd) {
    if (startRow + 1 === rowEnd || startCol + 1 === colEnd) break;

    previousValue = matrix[startRow + 1][startCol];

    // Move elements of first row
    // from the remaining rows
    for (let colIndex = startCol; colIndex < colEnd; colIndex++) {
      currentValue = matrix[startRow][colIndex];
      matrix[startRow][colIndex] = previousValue;
      previousValue = currentValue;
    }
    startRow++;

    // Move elements of last column
    // from the remaining columns
    for (let rowIndex = startRow; rowIndex < rowEnd; rowIndex++) {
      currentValue = matrix[rowIndex][colEnd - 1];
      matrix[rowIndex][colEnd - 1] = previousValue;
      previousValue = currentValue;
    }
    colEnd--;

    // Move elements of last row
    // from the remaining rows
    if (startRow < rowEnd) {
      for (let colIndex = colEnd - 1; colIndex >= startCol; colIndex--) {
        currentValue = matrix[rowEnd - 1][colIndex];
        matrix[rowEnd - 1][colIndex] = previousValue;
        previousValue = currentValue;
      }
    }
    rowEnd--;

    // Move elements of first column
    // from the remaining rows
    if (startCol < colEnd) {
      for (let rowIndex = rowEnd - 1; rowIndex >= startRow; rowIndex--) {
        currentValue = matrix[rowIndex][startCol];
        matrix[rowIndex][startCol] = previousValue;
        previousValue = currentValue;
      }
    }
    startCol++;
  }
}

// Drive code
const ringMatrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

rotateMatrixRingByOne(totalRows, totalCols, ringMatrix);
console.log(ringMatrix);

//Rotations in Matrix by row or column ( Transpose of the matrix ):

// Function to transpose a square matrix
function transposeSquareMatrix(originalMatrix) {
  // Get the size of the square matrix
  const size = originalMatrix.length;
  // Create an empty array to store the transposed matrix
  const transposedMatrix = [];

  // Loop through the rows of the original matrix
  for (let rowIndex = 0; rowIndex < size; rowIndex++) {
    // Create a new row in the transposed matrix
    transposedMatrix[rowIndex] = [];
    // Loop through the columns of the original matrix
    for (let colIndex = 0; colIndex < size; colIndex++) {
      // Swap the elements of the original matrix to create the transposed matrix
      // Rows become columns and columns become rows
      transposedMatrix[rowIndex][colIndex] = originalMatrix[colIndex][rowIndex];
    }
  }

  // Return the transposed matrix
  return transposedMatrix;
}

// Driver code

// Define a 3x3 matrix 'sourceMatrix'
const sourceMatrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// Call the 'transposeSquareMatrix' function to get the transposed matrix 'transposedResult'
const transposedResult = transposeSquareMatrix(sourceMatrix);

// Display the transposed matrix 'transposedResult'
console.log("Modified matrix is:");
for (let rowIndex = 0; rowIndex < transposedResult.length; rowIndex++) {
  let rowOutput = "";
  for (let colIndex = 0; colIndex < transposedResult[rowIndex].length; colIndex++) {
    // Create a string representation of the matrix elements for printing
    rowOutput += " " + transposedResult[rowIndex][colIndex];
  }
  // Log the row of the transposed matrix
  console.log(rowOutput);
}

// Modified matrix is
//  1 4 7
//  2 5 8
//  3 6 9
```
