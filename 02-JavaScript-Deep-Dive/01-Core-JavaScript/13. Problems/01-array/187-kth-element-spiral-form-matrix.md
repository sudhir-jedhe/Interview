# -kth-element-spiral-form-matrix

```js
// Input: matrix[][] =
//           {{1, 2, 3, 4}
//            {5, 6, 7, 8}
//            {9, 10, 11, 12}
//            {13, 14, 15, 16}}
//        k = 6
// Output: 12
// Explanation: The elements in spiral order is
// 1, 2, 3, 4, 8, 12, 16, 15...
// so the 6th element is 12

// Input: matrix[][] =
//        {{1, 2, 3, 4, 5, 6}
//         {7, 8, 9, 10, 11, 12}
//         {13, 14, 15, 16, 17, 18}}
//        k = 17
// Output: 10
// Explanation: The elements in spiral order is
// 1, 2, 3, 4, 5, 6, 12, 18, 17,
// 16, 15, 14, 13, 7, 8, 9, 10, 11
// so the 17 th element is 10.

let totalRows = 3;
let totalCols = 6;

function printKthSpiralElement(
  rowEndIndex,
  colEndIndex,
  matrix,
  targetPosition
) {
  let iteratorIndex,
    rowStartIndex = 0,
    colStartIndex = 0;
  let visitedCount = 0;

  /* rowStartIndex - starting row index
     rowEndIndex - ending row index
     colStartIndex - starting column index
     colEndIndex - ending column index
     iteratorIndex - iterator
  */

  while (rowStartIndex < rowEndIndex && colStartIndex < colEndIndex) {
    /* check the first row from
       the remaining rows */
    for (
      iteratorIndex = colStartIndex;
      iteratorIndex < colEndIndex;
      ++iteratorIndex
    ) {
      visitedCount++;

      if (visitedCount == targetPosition)
        document.write(matrix[rowStartIndex][iteratorIndex] + " ");
    }
    rowStartIndex++;

    /* check the last column
       from the remaining columns */
    for (
      iteratorIndex = rowStartIndex;
      iteratorIndex < rowEndIndex;
      ++iteratorIndex
    ) {
      visitedCount++;

      if (visitedCount == targetPosition)
        document.write(matrix[iteratorIndex][colEndIndex - 1] + " ");
    }
    colEndIndex--;

    /* check the last row from
       the remaining rows */
    if (rowStartIndex < rowEndIndex) {
      for (
        iteratorIndex = colEndIndex - 1;
        iteratorIndex >= colStartIndex;
        --iteratorIndex
      ) {
        visitedCount++;

        if (visitedCount == targetPosition)
          document.write(matrix[rowEndIndex - 1][iteratorIndex] + " ");
      }
      rowEndIndex--;
    }

    /* check the first column from
       the remaining columns */
    if (colStartIndex < colEndIndex) {
      for (
        iteratorIndex = rowEndIndex - 1;
        iteratorIndex >= rowStartIndex;
        --iteratorIndex
      ) {
        visitedCount++;

        if (visitedCount == targetPosition)
          document.write(matrix[iteratorIndex][colStartIndex] + " ");
      }
      colStartIndex++;
    }
  }
}

let spiralMatrix = [
    [1, 2, 3, 4, 5, 6],
    [7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18],
  ],
  targetSpiralPosition = 17;

printKthSpiralElement(totalRows, totalCols, spiralMatrix, targetSpiralPosition);

/**************************************************** */

// JavaScript program for Kth element in spiral
// form of matrix
let maxMatrixSize = 100;

/* function for Kth element */
function findKthSpiralElement(
  matrix,
  startRow,
  startCol,
  rowCount,
  colCount,
  targetPosition
) {
  if (rowCount < 1 || colCount < 1) return -1;

  /*.....If element is in outermost ring ....*/
  /* Element is in first row */
  if (targetPosition <= colCount)
    return matrix[startRow + 0][startCol + targetPosition - 1];

  /* Element is in last column */
  if (targetPosition <= colCount + rowCount - 1)
    return matrix[startRow + (targetPosition - colCount)][
      startCol + colCount - 1
    ];

  /* Element is in last row */
  if (targetPosition <= colCount + rowCount - 1 + colCount - 1)
    return matrix[startRow + rowCount - 1][
      startCol + colCount - 1 - (targetPosition - (colCount + rowCount - 1))
    ];

  /* Element is in first column */
  if (
    targetPosition <=
    colCount + rowCount - 1 + colCount - 1 + rowCount - 2
  )
    return matrix[
      startRow +
        rowCount -
        1 -
        (targetPosition - (colCount + rowCount - 1 + colCount - 1))
    ][startCol + 0];

  /*.....If element is NOT in outermost ring ....*/
  /* Recursion for sub-matrix. &matrix[1][1] is
     address to next inside sub matrix.*/
  return findKthSpiralElement(
    matrix,
    startRow + 1,
    startCol + 1,
    rowCount - 2,
    colCount - 2,
    targetPosition - (2 * rowCount + 2 * colCount - 4)
  );
}

/* Driver code */

let recursiveSpiralMatrix = [
  [1, 2, 3, 4, 5, 6],
  [7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18],
];
let kthSpiralPosition = 17;
document.write(
  findKthSpiralElement(recursiveSpiralMatrix, 0, 0, 3, 6, kthSpiralPosition)
);

// This code is contributed by sravan kumar
```
