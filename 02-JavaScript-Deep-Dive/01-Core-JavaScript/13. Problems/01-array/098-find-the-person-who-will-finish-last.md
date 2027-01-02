# find-the-person-who-will-finish-last

```js
// Input: mat[][] = {{1, 0, 0}, {0, 0, 0}, {0, 0, 1}}
// Output: P1
// Explanation:
// P1 chooses mat[1][1], then the matrix becomes {{1, 0, 0}, {0, 1, 0}, {0, 0,1}}.
// P2 has no 0 left to choose from. So, P1 finishes last.

// Input: mat[][] = {{0, 0}, {0, 0}}
// Output: P2
// Explanation:
// No matter P1 chooses which 0 P2 will always have a 0 to choose and
// after P2 picks a 0 there will not be any other 0 to choose from.

// Javascript program for the above approach

// Function to find the person
// who will finish last
function findLastFinishingPlayer(grid) {
  let rowCount = grid.length;
  let columnCount = grid[0].length;

  // To keep track of rows
  // and columns having 1
  let occupiedRows = new Set();
  let occupiedColumns = new Set();

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
      if (grid[rowIndex][columnIndex]) {
        occupiedRows.add(rowIndex);
        occupiedColumns.add(columnIndex);
      }
    }
  }

  // Available rows and columns
  let availableRowCount = rowCount - occupiedRows.size;
  let availableColumnCount = columnCount - occupiedColumns.size;

  // Minimum number of choices we have
  let remainingMoves = Math.min(availableRowCount, availableColumnCount);

  // If number of choices are odd
  if (remainingMoves & 1)
    // P1 will finish last
    document.write("P1");
  // Otherwise, P2 will finish last
  else document.write("P2");
}

// Given matrix

let gameBoard = [
  [1, 0, 0],
  [0, 0, 0],
  [0, 0, 1],
];

findLastFinishingPlayer(gameBoard);

// This code is contributed by Hritik
```
