# set-matrix-zeroes

```js
Given a matrix if there is any value which is zero then set all the values in that column and row as zeroes.

Input:
[
  [1,1,1],
  [1,0,1],
  [1,1,1]
]

Output:
[
  [1,0,1],
  [0,0,0],
  [1,0,1]
]


Using HashSet to set matrix zeroes.
We are going to use two different sets to for the columns and the rows which contain zeroes in the matrix.
Then iterate the matrix and check if the current element is zero or not, if it is then store its row and column value in the set.
Then get all the rows and columns from the set and update all the values of them to zero in matrix.

const setMatrixZeroes = (matrix) => {
    const zeroRowIndices = new Set();
    const zeroColumnIndices = new Set();
    
    //Iterate matrix
    for(let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
        
        for(let columnIndex = 0; columnIndex < matrix[0].length; columnIndex++) {
            //if zero found then store its row and column
            if(matrix[rowIndex][columnIndex] === 0) {
                zeroRowIndices.add(rowIndex);
                zeroColumnIndices.add(columnIndex);
            }
        }
    }
    
    //Update all the values of rows to 0
    for(let zeroRowIndex of zeroRowIndices) {
        for(let columnIndex = 0; columnIndex < matrix[0].length; columnIndex++) {
            matrix[zeroRowIndex][columnIndex] = 0;
        }
    }
    
    //Update all the values of columns to 0
    for(let zeroColumnIndex of zeroColumnIndices) {
        for(let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
            matrix[rowIndex][zeroColumnIndex] = 0;
        }
    }
};


/************************** */

const setMatrixZeroes = function(matrix) {
    let firstColumnFlag = 1, rowCount = matrix.length, columnCount = matrix[0].length;
    
    for(let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
        if(matrix[rowIndex][0] === 0) firstColumnFlag = 0;
        for(let columnIndex = 1; columnIndex < columnCount; columnIndex++) {
            if(matrix[rowIndex][columnIndex] === 0) {
                matrix[rowIndex][0] = matrix[0][columnIndex] = 0;
            }
        }
    }
    
    for(let rowIndex = rowCount - 1; rowIndex >= 0; rowIndex--) {
        for(let columnIndex = columnCount - 1; columnIndex > 0; columnIndex--) {
            if(matrix[rowIndex][0] === 0 || matrix[0][columnIndex] === 0) matrix[rowIndex][columnIndex] = 0;
        }
        if(firstColumnFlag === 0) matrix[rowIndex][0] = 0;
    }
};
```
