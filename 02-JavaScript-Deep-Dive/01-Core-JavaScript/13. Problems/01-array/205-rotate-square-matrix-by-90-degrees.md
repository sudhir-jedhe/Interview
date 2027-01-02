# rotate square matrix by 90 degrees

```js
// Input:
// Matrix:    1  2  3
//                4  5  6
//                7  8  9

// Output:  3  6  9
//                2  5  8
//                1  4  7

// Input:
// Matrix:    1  2  3  4
//                5  6  7  8
//                9 10 11 12
//               13 14 15 16

// Output:  4  8 12 16
//                3  7 11 15
//                2  6 10 14
//                1  5  9 13

// Javascript program to rotate a
// matrix by 90 degrees

// An Inplace function to
// rotate a matrixSize x matrixSize matrix
// by 90 degrees in
// anti-clockwise direction
function rotateSquareMatrix90(matrixSize, matrix) {
  // Consider all squares one by one
  for (let layerIndex = 0; layerIndex < matrixSize / 2; layerIndex++) {
    // Consider elements in group
    // of 4 in current square
    for (let elementIndex = layerIndex; elementIndex < matrixSize - layerIndex - 1; elementIndex++) {
      // Store current cell in
      // temporary variable
      let topLeftValue = matrix[layerIndex][elementIndex];

      // Move values from right to top
      matrix[layerIndex][elementIndex] = matrix[elementIndex][matrixSize - 1 - layerIndex];

      // Move values from bottom to right
      matrix[elementIndex][matrixSize - 1 - layerIndex] = matrix[matrixSize - 1 - layerIndex][matrixSize - 1 - elementIndex];

      // Move values from left to bottom
      matrix[matrixSize - 1 - layerIndex][matrixSize - 1 - elementIndex] = matrix[matrixSize - 1 - elementIndex][layerIndex];

      // Assign topLeftValue to left
      matrix[matrixSize - 1 - elementIndex][layerIndex] = topLeftValue;
    }
  }
}

// Function to print the matrix
function displayMatrix(matrixSize, matrix) {
  for (let rowIndex = 0; rowIndex < matrixSize; rowIndex++) {
    for (let colIndex = 0; colIndex < matrixSize; colIndex++) document.write(" " + matrix[rowIndex][colIndex]);

    document.write("<br>");
  }
  document.write("<br>");
}

/* Driver program to test above functions */
let matrixSize = 4;
let matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

// displayMatrix(matrixSize, matrix);
rotateSquareMatrix90(matrixSize, matrix);

// Print rotated matrix
displayMatrix(matrixSize, matrix);

// This code is contributed by rag2127.

/********************************************************* */

// JavaScript program to rotate
// a matrix by 90 degrees
function rotateSquareMatrix90(matrix) {
  // reversing the matrix
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    matrix[rowIndex].reverse();
  }

  // make transpose of the matrix
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = rowIndex; colIndex < matrix.length; colIndex++) {
      // swapping matrix[rowIndex][colIndex] and matrix[colIndex][rowIndex]
      let swappedValue = matrix[rowIndex][colIndex];
      matrix[rowIndex][colIndex] = matrix[colIndex][rowIndex];
      matrix[colIndex][rowIndex] = swappedValue;
    }
  }
}

// Function to print the matrix
function displayMatrix(matrix) {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = 0; colIndex < matrix.length; colIndex++) {
      document.write(matrix[rowIndex][colIndex], " ");
    }
    document.write("</br>");
  }
}

let matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

rotateSquareMatrix90(matrix);

// Print rotated matrix
displayMatrix(matrix);

// This code is contributed by shinjanpatra

/************************************************ */

// JavaScript program for the above approach
function rotateSquareMatrix90(matrix) {
  let matrixSize = matrix.length;

  // transpose the matrix
  for (let rowIndex = 0; rowIndex < matrixSize; rowIndex++) {
    for (let colIndex = rowIndex; colIndex < matrixSize; colIndex++) {
      let swappedValue = matrix[rowIndex][colIndex];
      matrix[rowIndex][colIndex] = matrix[colIndex][rowIndex];
      matrix[colIndex][rowIndex] = swappedValue;
    }
  }

  // reverse each column
  for (let colIndex = 0; colIndex < matrixSize; colIndex++) {
    for (let rowIndex = 0; rowIndex < matrixSize / 2; rowIndex++) {
      let swappedValue = matrix[matrixSize - rowIndex - 1][colIndex];
      matrix[matrixSize - rowIndex - 1][colIndex] = matrix[rowIndex][colIndex];
      matrix[rowIndex][colIndex] = swappedValue;
    }
  }
}

// driver program
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
rotateSquareMatrix90(matrix);
for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
  for (let colIndex = 0; colIndex < matrix[0].length; colIndex++) {
    console.log(matrix[rowIndex][colIndex] + " ");
  }
  console.log("<br>");
}

// THIS CODE IS CONTRIBUTED BY YASH AGARWAL(YASHAGAWRAL2852002)
```
