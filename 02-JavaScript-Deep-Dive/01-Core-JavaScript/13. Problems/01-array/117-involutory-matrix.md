# Involutory Matrix

```js
// Input : mat[N][N] = {{1, 0, 0},
//                      {0, -1, 0},
//                      {0, 0, -1}}
// Output : Involutory Matrix

// Input : mat[N][N] = {{1, 0, 0},
//                      {0, 1, 0},
//                      {0, 0, 1}}
// Output : Involutory Matrix

// A matrix is said to be involutory matrix if matrix multiply by itself return the identity matrix.
//  Involutory matrix is the matrix that is its own inverse.
// The matrix A is said to be involutory matrix if A * A = I. Where I is the identity matrix.

// Javascript to implement involutory matrix.
var matrixDimension = 3;

// Function for matrix multiplication.
function multiplyMatrixWithSelf(inputMatrix, productMatrix) {
  for (var rowIndex = 0; rowIndex < matrixDimension; rowIndex++) {
    for (var colIndex = 0; colIndex < matrixDimension; colIndex++) {
      productMatrix[rowIndex][colIndex] = 0;
      for (var innerIndex = 0; innerIndex < matrixDimension; innerIndex++)
        productMatrix[rowIndex][colIndex] +=
          inputMatrix[rowIndex][innerIndex] * inputMatrix[innerIndex][colIndex];
    }
  }
}

// Function to check involutory matrix.
function isInvolutoryMatrix(inputMatrix) {
  var productMatrix = Array(matrixDimension)
    .fill(0)
    .map(() => Array(matrixDimension).fill(0));

  // Multiply function call.
  multiplyMatrixWithSelf(inputMatrix, productMatrix);

  for (var rowIndex = 0; rowIndex < matrixDimension; rowIndex++) {
    for (var colIndex = 0; colIndex < matrixDimension; colIndex++) {
      if (rowIndex == colIndex && productMatrix[rowIndex][colIndex] != 1)
        return false;
      if (rowIndex != colIndex && productMatrix[rowIndex][colIndex] != 0)
        return false;
    }
  }
  return true;
}

// Driver code
var sampleMatrix = [
  [1, 0, 0],
  [0, -1, 0],
  [0, 0, -1],
];

// Function call. If function returns
// true then if part will execute
// otherwise else part will execute.
if (isInvolutoryMatrix(sampleMatrix)) document.write("Involutory Matrix");
else document.write("Not Involutory Matrix");

// This code is contributed by 29AjayKumar
```
