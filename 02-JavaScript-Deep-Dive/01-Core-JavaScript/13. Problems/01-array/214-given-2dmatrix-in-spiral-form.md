# given-2Dmatrix-in-spiral-form

```js
// Input: matrix = [[1, 2, 3],
//                  [4, 5, 6],
//                  [7, 8, 9]]
// Output: [1 2 3 6 9 8 7 4 5]

// Input: matrix = [[1, 2, 3, 4],
//                  [12, 13, 14, 5],
//                  [11, 16, 15, 6],
// [10, 9, 8, 7]]
// Output: [1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16]

// Boundary Traversal  for the above approach

// To print a given matrix in a spiral form we initialize boundaries to track the matrix’s edges.
// Then iterate through the matrix, printing elements in a clockwise spiral pattern: top row, right column, bottom row, left column. Adjust boundaries after each step and continue until all elements are printed.

// Initialize four variables to represent the boundaries of the matrix:
// topRow: The topmost row.
// bottomRow: The bottommost row.
// leftCol: The leftmost column.
// rightCol: The rightmost column.

function printSpiral(matrix) {
  let spiralElements = [];
  let topRow = 0;
  let bottomRow = matrix.length - 1;
  let leftCol = 0;
  let rightCol = matrix[0].length - 1;

  // Loop while the elements
  // are within the boundaries.
  while (topRow <= bottomRow && leftCol <= rightCol) {
    // Print top row
    for (let colIndex = leftCol; colIndex <= rightCol; colIndex++) {
      spiralElements.push(matrix[topRow][colIndex]);
    }
    // Move the top boundary down.
    topRow++;

    // Print right column
    for (let rowIndex = topRow; rowIndex <= bottomRow; rowIndex++) {
      spiralElements.push(matrix[rowIndex][rightCol]);
    }
    // Move the right boundary to the left.
    rightCol--;

    // Check if there are more rows
    if (topRow <= bottomRow) {
      // Print bottom row
      for (let colIndex = rightCol; colIndex >= leftCol; colIndex--) {
        spiralElements.push(matrix[bottomRow][colIndex]);
      }
      // Move the bottom boundary up.
      bottomRow--;
    }

    // Check if there are more columns
    if (leftCol <= rightCol) {
      // Print left column
      for (let rowIndex = bottomRow; rowIndex >= topRow; rowIndex--) {
        spiralElements.push(matrix[rowIndex][leftCol]);
      }
      // Move the left boundary to the right.
      leftCol++;
    }
  }

  // Print the result
  console.log(spiralElements.join(" "));
}

// Example
const boundaryMatrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
printSpiral(boundaryMatrix);

/******************************************************** */
// Simulation Approach
// We are given a matrix of ‘rowCount’ rows and ‘colCount’ columns.
// Use a visited array where visitedCells[currentRow][currentCol] indicates whether the cell at row ‘currentRow’ and column ‘currentCol’ has been visited.
// Our current position is denoted by (currentRow, currentCol), and we’re facing a certain direction directionIndex. We have to visit
// all the rowCount x colCount cells in the matrix.
// As we traverse through the matrix, we continuously calculate a cell’s next position, denoted as (nextRow, nextCol).
// If the cell’s position is within the bounds of the matrix and has not been visited (!visitedCells[nextRow][nextCol]),
// it becomes our next position.
// If the cell’s position is out of bounds or has already been visited, we change our next position
// to the one by performing a clockwise turn.
// JavaScript code for the above approach

function spiralOrder(matrix) {
  let spiralElements = [];

  if (matrix.length === 0) {
    return spiralElements;
  }

  let rowCount = matrix.length;
  let colCount = matrix[0].length;
  // Create a visited matrix
  let visitedCells = new Array(rowCount);
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    visitedCells[rowIndex] = new Array(colCount).fill(false);
  }

  let rowDirections = [0, 1, 0, -1];
  let colDirections = [1, 0, -1, 0];
  let currentRow = 0,
    currentCol = 0,
    directionIndex = 0;

  // Traverse through the matrix
  for (let stepCount = 0; stepCount < rowCount * colCount; stepCount++) {
    spiralElements.push(matrix[currentRow][currentCol]);
    visitedCells[currentRow][currentCol] = true;

    // Calculate the next
    // cell's position
    let nextRow = currentRow + rowDirections[directionIndex];
    let nextCol = currentCol + colDirections[directionIndex];

    // Check the valid positions
    // of the cell
    if (
      nextRow >= 0 &&
      nextRow < rowCount &&
      nextCol >= 0 &&
      nextCol < colCount &&
      !visitedCells[nextRow][nextCol]
    ) {
      currentRow = nextRow;
      currentCol = nextCol;
    } else {
      // Perform a clockwise
      // turn to change direction
      directionIndex = (directionIndex + 1) % 4;
      currentRow += rowDirections[directionIndex];
      currentCol += colDirections[directionIndex];
    }
  }

  return spiralElements.join(" ");
}

// Example
const simulationMatrix = [
  [1, 2, 3, 4],
  [12, 13, 14, 5],
  [11, 16, 15, 6],
  [10, 9, 8, 7],
];

let spiralResult = spiralOrder(simulationMatrix);
console.log(spiralResult);

/************************************************************* */
// Recursion in JavaScript
// Create a recursive function that takes a matrix and four variables: startRow (starting row index), endRow (ending row index),
// startCol (starting column index), and endCol (ending column index) as the parameters.
// As a base case, the starting index should be less than or equal to the ending index for both rows and columns.
// Now print the boundary elements in a clockwise manner as given in below steps:
// First, print the top row elements. This means print the elements of the startRow-th row from column
// index startCol to endCol. Then increment the value of startRow.
// Next, print the right column elements. Print the last column from row index startRow to endRow. Then decrease the value of endCol.
// If startRow is less than or equal to endRow, print the bottom row elements. That is, the elements of the endRow-th row from
// column endCol to startCol and decrement the value of endRow.
// If startCol is less than or equal to endCol, print the left column elements of the startCol-th column from endRow to startRow
// and increment the value of startCol.
// Recursively call the function with the updated values of starting and ending indices for rows and columns.
// JavaScript code for the above approach

function printSpiralRecursive(matrix, startRow, endRow, startCol, endCol) {
  // Base case
  if (startRow > endRow || startCol > endCol) {
    return "";
  }

  let spiralOutput = "";
  // Print the top row from left to right
  for (let colIndex = startCol; colIndex <= endCol; colIndex++) {
    spiralOutput += matrix[startRow][colIndex] + " ";
  }
  // Increment the row index from start
  startRow++;

  // Print the right column from top to bottom
  for (let rowIndex = startRow; rowIndex <= endRow; rowIndex++) {
    spiralOutput += matrix[rowIndex][endCol] + " ";
  }
  // Decrement the column index from end
  endCol--;

  // Check if there is a bottom row to print
  if (startRow <= endRow) {
    for (let colIndex = endCol; colIndex >= startCol; colIndex--) {
      spiralOutput += matrix[endRow][colIndex] + " ";
    }
    // Decrement the row index from end
    endRow--;
  }

  // Check if there is a left column to print
  if (startCol <= endCol) {
    for (let rowIndex = endRow; rowIndex >= startRow; rowIndex--) {
      spiralOutput += matrix[rowIndex][startCol] + " ";
    }
    // Increment the column index from start
    startCol++;
  }

  // Recursive Call
  return (
    spiralOutput +
    printSpiralRecursive(matrix, startRow, endRow, startCol, endCol)
  );
}

// Function to print the matrix in spiral form
function printSpiralWithRecursion(matrix) {
  const totalRows = matrix.length;
  const totalCols = matrix[0].length;
  const spiralOutput = printSpiralRecursive(
    matrix,
    0,
    totalRows - 1,
    0,
    totalCols - 1
  );
  console.log(spiralOutput);
}

// Example
const recursiveMatrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

printSpiralWithRecursion(recursiveMatrix);

/**************************************************************** */
// Depth First Search (DFS)
// Create an array of rowCount*colCount for marking the visited cells so far. Initially, all the cells will be unvisited.
// Create arrays called rowDirections (for rows) and colDirections (for columns) to represent the four possible adjacent directions
// for each cell.
// Now, in the recursive DFS function, the current row and column will be the parameters.
// As a base case, check if the current cell is within the bounds of the given matrix and if
// the cell has not been visited earlier.
// If not, then mark it as visited and record its value.
// Calculate the value of the next row and column by adding the respective values from rowDirections and colDirections
// arrays. Make a recursive call in the new indices of those directions.
// When one traversal gets complete, change the direction to the next clockwise direction to print the matrix spirally.
// Start the DFS from the top-left corner of the given matrix which will be the first cell.
// JavaScript code for the above approach

function spiralDFS(matrix) {
  const rowCount = matrix.length;
  const colCount = matrix[0].length;

  // Initialize a visited array
  let visitedCells = new Array(rowCount);
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    visitedCells[rowIndex] = new Array(colCount).fill(false);
  }

  // Row and column directions for
  // right, down, left, and up
  const rowDirections = [0, 1, 0, -1];
  const colDirections = [1, 0, -1, 0];

  let directionIndex = 0;
  let startRow = 0;
  let startCol = 0;

  const spiralElements = [];

  // DFS function
  function traverseSpiral(currentRow, currentCol) {
    // Base case: Check if the current
    // cell is within bounds and unvisited
    if (
      currentRow < 0 ||
      currentRow >= rowCount ||
      currentCol < 0 ||
      currentCol >= colCount ||
      visitedCells[currentRow][currentCol]
    ) {
      return;
    }

    // Mark the cell as visited
    // and add it to the result
    spiralElements.push(matrix[currentRow][currentCol]);
    visitedCells[currentRow][currentCol] = true;

    // Calculate the next row and column
    const nextRow = currentRow + rowDirections[directionIndex];
    const nextCol = currentCol + colDirections[directionIndex];

    // Recursively call DFS with the new indices
    traverseSpiral(nextRow, nextCol);

    // If DFS completes in the current
    // direction, change direction clockwise
    if (
      nextRow < 0 ||
      nextRow >= rowCount ||
      nextCol < 0 ||
      nextCol >= colCount ||
      visitedCells[nextRow][nextCol]
    ) {
      directionIndex = (directionIndex + 1) % 4;
      const turnedRow = currentRow + rowDirections[directionIndex];
      const turnedCol = currentCol + colDirections[directionIndex];
      traverseSpiral(turnedRow, turnedCol);
    }
  }

  // Start DFS from the top-left
  // corner of the matrix
  traverseSpiral(startRow, startCol);

  console.log(spiralElements.join(" "));
}

// Example
const dfsMatrix = [
  [1, 2, 3],
  [6, 5, 7],
  [4, 8, 11],
  [12, 0, 16],
];

spiralDFS(dfsMatrix);

/********************************** */
const spiralTraversal = (matrix) => {
  let spiralElements = [];
  let startRow = 0;
  let endRow = matrix.length - 1;
  let startCol = 0;
  let endCol = matrix[0].length - 1;

  while (startRow <= endRow && startCol <= endCol) {
    // top row
    for (let colIndex = startCol; colIndex <= endCol; colIndex++) {
      spiralElements.push(matrix[startRow][colIndex]);
    }
    startRow++;

    // right col
    for (let rowIndex = startRow; rowIndex <= endRow; rowIndex++) {
      spiralElements.push(matrix[rowIndex][endCol]);
    }
    endCol--;

    // bottom row
    for (let colIndex = endCol; colIndex >= startCol; colIndex--) {
      spiralElements.push(matrix[endRow][colIndex]);
    }
    endRow--;

    // left col
    for (let rowIndex = endRow; rowIndex >= startRow; rowIndex--) {
      spiralElements.push(matrix[rowIndex][startCol]);
    }
    startCol++;
  }

  return spiralElements;
};

const traversalMatrix = [
  [1, 2, 3, 4],
  [12, 13, 14, 5],
  [11, 16, 15, 6],
  [10, 9, 8, 7],
];

console.log(spiralTraversal(traversalMatrix));


/********************************************************** */
const spiralTraversalRecursive = (matrix) => {
  let spiralElements = [];
  let startRow = 0;
  let endRow = matrix.length - 1;
  let startCol = 0;
  let endCol = matrix[0].length - 1;

  spiralTraversalRecursiveHelper(
    matrix,
    startRow,
    endRow,
    startCol,
    endCol,
    spiralElements
  );

  return spiralElements;
};

const spiralTraversalRecursiveHelper = (
  matrix,
  startRow,
  endRow,
  startCol,
  endCol,
  spiralElements
) => {
  if (startRow > endRow || startCol > endCol) {
    return;
  }

  // top row
  for (let colIndex = startCol; colIndex <= endCol; colIndex++) {
    spiralElements.push(matrix[startRow][colIndex]);
  }
  startRow++;

  // right col
  for (let rowIndex = startRow; rowIndex <= endRow; rowIndex++) {
    spiralElements.push(matrix[rowIndex][endCol]);
  }
  endCol--;

  // bottom row
  for (let colIndex = endCol; colIndex >= startCol; colIndex--) {
    spiralElements.push(matrix[endRow][colIndex]);
  }
  endRow--;

  // left col
  for (let rowIndex = endRow; rowIndex >= startRow; rowIndex--) {
    spiralElements.push(matrix[rowIndex][startCol]);
  }
  startCol++;

  spiralTraversalRecursiveHelper(
    matrix,
    startRow,
    endRow,
    startCol,
    endCol,
    spiralElements
  );
};

const recursiveTraversalMatrix = [
  [1, 2, 3, 4],
  [12, 13, 14, 5],
  [11, 16, 15, 6],
  [10, 9, 8, 7],
];

console.log(spiralTraversalRecursive(recursiveTraversalMatrix));
```
