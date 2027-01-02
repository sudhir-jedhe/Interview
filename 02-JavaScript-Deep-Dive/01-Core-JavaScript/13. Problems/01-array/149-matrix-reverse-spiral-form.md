# -matrix-reverse-spiral-form

```js
// Input:
//         1    2   3   4
//         5    6   7   8
//         9   10  11  12
//         13  14  15  16
// Output:
// 10 11 7 6 5 9 13 14 15 16 12 8 4 3 2 1
// Input:
//         1   2   3   4  5   6
//         7   8   9  10  11  12
//         13  14  15 16  17  18
// Output:
// 11 10 9 8 7 13 14 15 16 17 18 12 6 5 4 3 2 1

// This is a modified code of
// https://www.geeksforgeeks.org/
// print-a-given-matrix-in-spiral-form/

let rowCount = 3;
let colCount = 6;

// Function that print matrix in
// reverse spiral form.
function printReverseSpiral(rowEnd, colEnd, matrix) {
  // Large array to initialize it
  // with elements of matrix
  let spiralElements = new Array(100);

  /* startRow - starting row index
 startCol - starting column index*/
  let startRow = 0,
    startCol = 0;

  // Counter for single dimension array
  // in which elements will be stored
  let spiralIndex = 0;

  // Total elements in matrix
  let totalElements = rowEnd * colEnd;

  while (startRow < rowEnd && startCol < colEnd) {
    // Variable to store value of matrix.
    let currentValue;

    /* Print the first row from
  the remaining rows */
    for (let colIndex = startCol; colIndex < colEnd; ++colIndex) {
      // printf("%d ", matrix[startRow][colIndex]);
      currentValue = matrix[startRow][colIndex];
      spiralElements[spiralIndex] = currentValue;
      ++spiralIndex;
    }
    startRow++;

    /* Print the last column from
  the remaining columns */
    for (let rowIndex = startRow; rowIndex < rowEnd; ++rowIndex) {
      // printf("%d ", matrix[rowIndex][colEnd-1]);
      currentValue = matrix[rowIndex][colEnd - 1];
      spiralElements[spiralIndex] = currentValue;
      ++spiralIndex;
    }
    colEnd--;

    /* Print the last row from the
  remaining rows */
    if (startRow < rowEnd) {
      for (let colIndex = colEnd - 1; colIndex >= startCol; --colIndex) {
        // printf("%d ", matrix[rowEnd-1][colIndex]);
        currentValue = matrix[rowEnd - 1][colIndex];
        spiralElements[spiralIndex] = currentValue;
        ++spiralIndex;
      }
      rowEnd--;
    }

    /* Print the first column from the
  remaining columns */
    if (startCol < colEnd) {
      for (let rowIndex = rowEnd - 1; rowIndex >= startRow; --rowIndex) {
        // printf("%d ", matrix[rowIndex][startCol]);
        currentValue = matrix[rowIndex][startCol];
        spiralElements[spiralIndex] = currentValue;
        ++spiralIndex;
      }
      startCol++;
    }
  }
  for (let index = totalElements - 1; index >= 0; --index) {
    document.write(spiralElements[index] + " ");
  }
}

/* Driver program to test above functions */
let inputMatrix = [
  [1, 2, 3, 4, 5, 6],
  [7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18],
];
printReverseSpiral(rowCount, colCount, inputMatrix);
```
