# absolute-difference-between-diagonals-of-matrix

```js
Input:
1, 2, 2
4, 25, 6
7, 8, 9

Output:
(1 + 25 + 9) - (7 + 25 + 2) = 1


let getDiagonalAbsoluteDifference = (matrix) => {
    //Store the sum of the diagonals
    let primaryDiagonalSum = 0;
    let secondaryDiagonalSum = 0;
  
    //Keep track of the diagonals
    let topRowIndex = 0;
    let bottomRowIndex = matrix.length - 1;
  
    //Loop through the length of column 
    //and sum all the elements of the diagonals
    for(let columnIndex = 0; columnIndex < matrix[0].length; columnIndex++){
      primaryDiagonalSum += matrix[topRowIndex++][columnIndex];
      secondaryDiagonalSum += matrix[bottomRowIndex--][columnIndex];
    }
    
    //Return the absolute difference
    return Math.abs(primaryDiagonalSum - secondaryDiagonalSum);
  }

  Input:
let matrix = [
  [1, 2, 2],
  [4, 25, 6],
  [7, 8, 9]
]

console.log(getDiagonalAbsoluteDifference(matrix));

Output:
1



1, 2, 2
4, 25, 6
7, 8, 9

primaryDiagonalSum = 1;
secondaryDiagonalSum = 7;

/***************/

1, 2, 2
4, 25, 6
7, 8, 9

primaryDiagonalSum = 26
secondaryDiagonalSum = 32

/**************/

1, 2, 2
4, 25, 6
7, 8, 9

primaryDiagonalSum = 35
secondaryDiagonalSum = 34
```
