# kronecker-product-of-two-matrices

```js
// 1. The matrix direct(kronecker) product of the 2×2 matrix A
//    and the 2×2 matrix B is given by the 4×4 matrix :

// Input : A = 1 2    B = 0 5
//             3 4        6 7

// Output : C = 0  5  0  10
//              6  7  12 14
//              0  15 0  20
//              18 21 24 28

// 2. The matrix direct(kronecker) product of the 2×3 matrix A
//    and the 3×2 matrix B is given by the 6×6 matrix :

// Input : A = 1 2    B = 0 5 2
//             3 4        6 7 3
//             1 0

// Output : C = 0      5    2    0     10    4
//              6      7    3   12     14    6
//              0     15    6    0     20    8
//             18     21    9   24     28   12
//              0      5    2    0      0    0
//              6      7    3    0      0    0

// Javascript code to find the Kronecker Product of
// two matrices and stores it as matrix C

// firstMatrixRows and firstMatrixCols are no of rows and columns
// of firstMatrix
// secondMatrixRows and secondMatrixCols are no of rows and columns
// of secondMatrix
let firstMatrixCols = 2,
  firstMatrixRows = 3,
  secondMatrixCols = 3,
  secondMatrixRows = 2;

// Function to compute the Kronecker Product
// of two matrices
function computeKroneckerProduct(firstMatrix, secondMatrix) {
  let productMatrix = new Array(firstMatrixRows * secondMatrixRows);
  for (let rowIndex = 0; rowIndex < firstMatrixRows * secondMatrixRows; rowIndex++) {
    productMatrix[rowIndex] = new Array(firstMatrixCols * secondMatrixCols);
    for (let colIndex = 0; colIndex < firstMatrixCols * secondMatrixCols; colIndex++) {
      productMatrix[rowIndex][colIndex] = 0;
    }
  }

  // firstRowIndex loops till firstMatrixRows
  for (let firstRowIndex = 0; firstRowIndex < firstMatrixRows; firstRowIndex++) {
    // secondRowIndex loops till secondMatrixRows
    for (let secondRowIndex = 0; secondRowIndex < secondMatrixRows; secondRowIndex++) {
      // firstColIndex loops till firstMatrixCols
      for (let firstColIndex = 0; firstColIndex < firstMatrixCols; firstColIndex++) {
        // secondColIndex loops till secondMatrixCols
        for (let secondColIndex = 0; secondColIndex < secondMatrixCols; secondColIndex++) {
          // Each element of firstMatrix is
          // multiplied by whole secondMatrix
          // resp and stored as productMatrix
          productMatrix[firstRowIndex + secondColIndex + 1][firstColIndex + secondRowIndex + 1] =
            firstMatrix[firstRowIndex][firstColIndex] * secondMatrix[secondRowIndex][secondColIndex];
          document.write(
            productMatrix[firstRowIndex + secondColIndex + 1][firstColIndex + secondRowIndex + 1] + " "
          );
        }
      }
      document.write("</br>");
    }
  }
}

let firstMatrix = [
  [1, 2],
  [3, 4],
  [1, 0],
];

let secondMatrix = [
  [0, 5, 2],
  [6, 7, 3],
];

computeKroneckerProduct(firstMatrix, secondMatrix);
```
