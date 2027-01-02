# print-matrix-in-l-pattern

```js
Input:
1 2 3 4
5 6 7 8
9 10 11 12
13 14 15 16
17 18 19 20

Output:
1
5
9
13
17
18
19
20
2
6
10
14
15
16
3
7
11
12
4
8

/* How it works
First
1 
5 
9 
13 
17 18 19 20

Second
2 
6 
10 
14 15 16

Third
3 
7 
11 12

Fourth
4
8
*/





let printMatrixInLShape = (
  matrix,
  remainingRows = matrix.length,
  remainingCols = matrix[0].length
) => {
  // Initialize the current row and column to zero
  let startRow = 0;
  let startCol = 0;

  // Loop while remaining rows and columns exist
  while (startRow < remainingRows && startCol < remainingCols) {
    // print the cols
    for (let rowIndex = startRow; rowIndex < remainingRows; rowIndex++) {
      console.log(matrix[rowIndex][startCol]);
    }
    startCol++; // increment the col

    // print the rows
    for (let colIndex = startCol; colIndex < remainingCols; colIndex++) {
      console.log(matrix[remainingRows - 1][colIndex]);
    }
    remainingRows--; // reduce the row
  }
};         


  Input:
printMatrixInLShape([[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]]);

Output:
1
5
9
13
17
18
19
20
2
6
10
14
15
16
3
7
11
12
4
8


/************************* */
```
