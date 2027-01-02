# matrix in spiral form using direction tracking method

```js
// Input: mat[][] = {
//     {1, 2, 3, 4},
//     {5, 6, 7, 8},
//     {9, 10, 11, 12},
//     {13, 14, 15, 16}}
//     Output: 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10
//     Input: mat[][] = {
//     {1, 2, 3, 4, 5, 6},
//     {7, 8, 9, 10, 11, 12},
//     {13, 14, 15, 16, 17, 18}}
//     Output: 1 2 3 4 5 6 12 18 17 16 15 14 13 7 8 9 10 11

// Javascript implementation of the approach

var rowCount = 5;
var colCount = 5;

// Function to set the new direction on turning
// right from the current direction
function turnRight(currentDirection) {
  switch (currentDirection) {
    case "east":
      return "south";
    case "west":
      return "north";
    case "north":
      return "east";
    case "south":
      return "west";
  }
  // returning empty value to avoid the error
  return "";
}
// Function to return the next possible cell
// indexes with current direction
function getNextCell(rowIndex, colIndex, currentDirection) {
  switch (currentDirection) {
    case "east":
      colIndex++;
      break;
    case "west":
      colIndex--;
      break;
    case "north":
      rowIndex--;
      break;
    case "south":
      rowIndex++;
      break;
  }
  var nextPosition = [rowIndex, colIndex];
  return nextPosition;
}
// Function that returns true
// if matrix[rowIndex][colIndex] is a valid index
function isValidCell(rowIndex, colIndex) {
  if (rowIndex < rowCount && rowIndex >= 0 && colIndex >= 0 && colIndex < colCount)
    return true;
  return false;
}
// Function that returns true if matrix[rowIndex][colIndex]
// has already been visited
function isAlreadyVisited(rowIndex, colIndex, minRow, minCol, maxRow, maxCol) {
  // If inside the current bounds then
  // it has not been visited earlier
  if (rowIndex >= minRow && rowIndex <= maxRow && colIndex >= minCol && colIndex <= maxCol)
    return false;
  return true;
}
// Function to update the constraints of the matrix
function updateWallConstraints(minRow, minCol, maxRow, maxCol, currentDirection) {
  // Update the constraints according
  // to the direction
  switch (currentDirection) {
    case "east":
      minRow++;
      break;
    case "west":
      maxRow--;
      break;
    case "north":
      minCol++;
      break;
    case "south":
      maxCol--;
      break;
  }
  var updatedBounds = [minRow, minCol, maxRow, maxCol];
  return updatedBounds;
}

// Function to print the given matrix in the spiral form
function printSpiral(matrix) {
  // To store the count of all the visited cells
  var visitedCount = 0;

  // Starting direction is East
  var currentDirection = "east";

  // Boundary constraints in the matrix
  var minRow = 0,
    minCol = 0,
    maxRow = rowCount - 1,
    maxCol = colCount - 1;
  var rowIndex = 0,
    colIndex = 0;
  // string to store the answer
  var spiralOutput = "";
  // While there are elements remaining
  while (visitedCount < rowCount * colCount) {
    // Print the current element
    // and increment the visited count
    spiralOutput += matrix[rowIndex][colIndex] + " ";
    visitedCount += 1;

    // Next possible cell if direction remains the same
    var nextPosition = getNextCell(rowIndex, colIndex, currentDirection);
    // If current cell is already visited or is invalid
    if (
      !isValidCell(nextPosition[0], nextPosition[1]) ||
      isAlreadyVisited(nextPosition[0], nextPosition[1], minRow, minCol, maxRow, maxCol)
    ) {
      // If not visited earlier then only change the constraint
      if (!isAlreadyVisited(rowIndex, colIndex, minRow, minCol, maxRow, maxCol)) {
        var updatedBounds = updateWallConstraints(minRow, minCol, maxRow, maxCol, currentDirection);
        minRow = updatedBounds[0];
        minCol = updatedBounds[1];
        maxRow = updatedBounds[2];
        maxCol = updatedBounds[3];
      }

      // Change the direction
      currentDirection = turnRight(currentDirection);

      // Next indexes with new direction
      nextPosition = getNextCell(rowIndex, colIndex, currentDirection);
    }

    // Next row and next column
    rowIndex = nextPosition[0];
    colIndex = nextPosition[1];
  }
  console.log(spiralOutput);
}

// Fill the matrix
var cellValue = 1;
var matrix = new Array(rowCount);
for (var rowIndex = 0; rowIndex < rowCount; rowIndex++) {
  matrix[rowIndex] = new Array(colCount);
  for (var colIndex = 0; colIndex < colCount; colIndex++) {
    matrix[rowIndex][colIndex] = cellValue;
    cellValue += 1;
  }
}
// Print the spiral form
printSpiral(matrix);
```
