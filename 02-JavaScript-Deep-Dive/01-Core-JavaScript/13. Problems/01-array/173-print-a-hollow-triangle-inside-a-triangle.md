# print-a-hollow-triangle-inside-a-triangle

```js
// Input: N = 9
// Output:
//                 *
//               *   *
//             *       *
//           *     *     *
//         *     * * *     *
//       *                   *
//     *                       *
//   *                           *
// * * * * * * * * * * * * * * * * *

// Let rowIndex be the index for rows and columnIndex be the index for columns. Then:

// For sides of outer triangle:
// If the index of column(columnIndex) is equal to (triangleHeight - rowIndex + 1) or (triangleHeight + rowIndex - 1), then '*' is printed for equal sides of outer triangle.

// if(columnIndex == (triangleHeight - rowIndex + 1)
//    || columnIndex == (triangleHeight + rowIndex - 1)) {
//   print('*')
// }

// For sides of inner triangle:
// If the (index of row(rowIndex) is less than or equal to (triangleHeight - 4) and greater than or equal to 4 and index of column(columnIndex) is equal to (triangleHeight - rowIndex + 4) or (triangleHeight + rowIndex - 4)), then '*' is printed for equal sides of inner triangle.

// if(  (rowIndex >= 4
//      && rowIndex <= triangleHeight - 4)
//   && (columnIndex == triangleHeight - rowIndex + 4
//      || columnIndex == triangleHeight + rowIndex - 4) ) {
//     print('*')
// }

// For bases of the outer triangle:
// If the index of row(rowIndex) is equal to triangleHeight, then '*' is printed for the base of outer triangle.

// if(rowIndex == triangleHeight) {
//    print('*')
// }

// For bases of the inner triangle:
// If the index of row(rowIndex) is equal to (triangleHeight - 4) and the column index(columnIndex) must be greater than or equal to (triangleHeight - (triangleHeight - 2 * 4)), and columnIndex is less than or equal to (triangleHeight + triangleHeight - 2 * 4), then '*' is printed for the base of inner triangle.

// if( (rowIndex == triangleHeight - 4)
//  && (columnIndex >= triangleHeight - (triangleHeight - 2 * 4) )
//  && (columnIndex <= triangleHeight + triangleHeight - 2 * 4) ) ) {
//    print('*')
// }

// JavaScript implementation of the above approach

// Function to print the pattern
function printHollowNestedTriangle(triangleHeight) {
  var rowIndex, columnIndex;

  // Loop for rows
  for (rowIndex = 1; rowIndex <= triangleHeight; rowIndex++) {
    // Loop for column
    for (columnIndex = 1; columnIndex < 2 * triangleHeight; columnIndex++) {
      // For printing equal sides
      // of outer triangle
      if (
        columnIndex == triangleHeight - rowIndex + 1 ||
        columnIndex == triangleHeight + rowIndex - 1
      ) {
        document.write("* ");
      }

      // For printing equal sides
      // of inner triangle
      else if (
        rowIndex >= 4 &&
        rowIndex <= triangleHeight - 4 &&
        (columnIndex == triangleHeight - rowIndex + 4 ||
          columnIndex == triangleHeight + rowIndex - 4)
      ) {
        document.write("* ");
      }

      // For printing base
      // of both triangle
      else if (
        rowIndex == triangleHeight ||
        (rowIndex == triangleHeight - 4 &&
          columnIndex >= triangleHeight - (triangleHeight - 2 * 4) &&
          columnIndex <= triangleHeight + triangleHeight - 2 * 4)
      ) {
        document.write("* ");
      }

      // For spacing between the triangle
      else {
        document.write("");
        document.write("");
      }
    }
    document.write("<br>");
  }
}

// Driver Code

var triangleHeight = 9;

printHollowNestedTriangle(triangleHeight);
```
