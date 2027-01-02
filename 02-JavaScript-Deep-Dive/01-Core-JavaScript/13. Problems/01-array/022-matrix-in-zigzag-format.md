# **Matrix in Zigzag Format**

Your code traverses a 2D matrix row by row, but changes the direction for every alternate row.

- **Even-indexed rows:** Traverse from left to right.
- **Odd-indexed rows:** Traverse from right to left.

This pattern is called **row-wise zigzag traversal**.

## **1. Problem Statement**

Given a 2D matrix, print its elements in zigzag order. Traverse even rows normally and odd rows in reverse order.

## **2. Input**

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 0, 1, 2],
];
```

## **3. Output**

```plaintext
1
2
3
4
8
7
6
5
9
0
1
2
```

## **4. Explanation**

| Row index | Direction    | Traversal  |
| --------- | ------------ | ---------- |
| 0 (even)  | Left → Right | 1, 2, 3, 4 |
| 1 (odd)   | Right → Left | 8, 7, 6, 5 |
| 2 (even)  | Left → Right | 9, 0, 1, 2 |

The condition `rowIndex % 2 !== 0` identifies odd-indexed rows.

## **5. Your Code Explained**

```javascript
function printZigzagMatrix(matrix) {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    if (rowIndex % 2 !== 0) {
      // Odd row: traverse right to left
      for (let columnIndex = matrix[rowIndex].length - 1; columnIndex >= 0; columnIndex--) {
        console.log(matrix[rowIndex][columnIndex]);
      }
    } else {
      // Even row: traverse left to right
      for (let columnIndex = 0; columnIndex < matrix[rowIndex].length; columnIndex++) {
        console.log(matrix[rowIndex][columnIndex]);
      }
    }
  }
}
```

Your implementation is correct for a normal matrix.

Small improvement: use `!==` instead of `!=` to follow JavaScript strict comparison conventions.

## **6. Alternative Approach: Using a Direction Variable**

Instead of checking the row index directly, maintain a direction flag.

```javascript
function printZigzagMatrix(matrix) {
  let isLeftToRight = true;

  for (const row of matrix) {
    if (isLeftToRight) {
      for (const cellValue of row) {
        console.log(cellValue);
      }
    } else {
      for (let columnIndex = row.length - 1; columnIndex >= 0; columnIndex--) {
        console.log(row[columnIndex]);
      }
    }

    isLeftToRight = !isLeftToRight;
  }
}
```

This approach is useful when you want to control the traversal direction independently of the row index.

## **7. Return an Array Instead of Printing**

In interviews, returning the result is often more reusable than printing each element.

```javascript
function getZigzagMatrix(matrix) {
  const zigzagElements = [];

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const currentRow = matrix[rowIndex];

    if (rowIndex % 2 === 0) {
      zigzagElements.push(...currentRow);
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        zigzagElements.push(currentRow[columnIndex]);
      }
    }
  }

  return zigzagElements;
}

console.log(
  getZigzagMatrix([
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 0, 1, 2],
  ]),
);
```

Output:

```javascript
[1, 2, 3, 4, 8, 7, 6, 5, 9, 0, 1, 2];
```

## **8. Complexity Analysis**

Let:

- `R` = number of rows.
- `C` = number of columns per row.
- `N` = total number of matrix elements.

| Complexity                 | Value | Reason                               |
| -------------------------- | ----- | ------------------------------------ |
| Time                       | O(N)  | Every element is visited once.       |
| Auxiliary space (printing) | O(1)  | No additional collection is created. |
| Output space (returning)   | O(N)  | Result array stores all elements.    |

## **9. Important Edge Cases**

| Input                         | Expected behavior                                 |
| ----------------------------- | ------------------------------------------------- |
| Empty matrix `[]`             | Empty output                                      |
| Single row `[[1,2,3]]`        | `1, 2, 3`                                         |
| Single column `[[1],[2],[3]]` | `1, 2, 3`                                         |
| Empty rows `[[], [1,2]]`      | `1, 2`                                            |
| Unequal row lengths           | Each row is traversed according to its own length |

## **10. Senior JavaScript Interview Follow-up Questions**

1. How would you perform zigzag traversal column-wise instead of row-wise?
2. How would you print the matrix in diagonal zigzag order?
3. How would you traverse the matrix in spiral order?
4. How would you perform zigzag traversal without modifying the original matrix?
5. How would you handle a matrix with different row lengths?
6. How would you return a 2D array instead of a flattened array?
7. How would you implement zigzag traversal using recursion?
8. How would you implement zigzag traversal using `reduce()`?
9. How would you traverse a matrix in reverse zigzag order?
10. How would you implement zigzag traversal for a very large matrix using a generator?

**Interview takeaway:** Your solution is already optimal at O(N) time. The main improvement is returning the traversal result when the caller needs to reuse it rather than printing directly.

# **Matrix Zigzag Traversal – 10 Interview Follow-up Questions**

We'll use this matrix for the examples:

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
```

## **1. How would you perform zigzag traversal column-wise instead of row-wise?**

**Approach:**

- Even-indexed columns: Top to bottom.
- Odd-indexed columns: Bottom to top.

**Code:**

```javascript
function getColumnZigzag(matrix) {
  if (!matrix.length) return [];

  const rowCount = matrix.length;
  const columnCount = matrix[0].length;
  const zigzagElements = [];

  for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
    if (columnIndex % 2 === 0) {
      for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
        zigzagElements.push(matrix[rowIndex][columnIndex]);
      }
    } else {
      for (let rowIndex = rowCount - 1; rowIndex >= 0; rowIndex--) {
        zigzagElements.push(matrix[rowIndex][columnIndex]);
      }
    }
  }

  return zigzagElements;
}

console.log(getColumnZigzag(matrix));
```

**Output:**

```javascript
[1, 5, 9, 13, 14, 10, 6, 2, 3, 7, 11, 15, 16, 12, 8, 4];
```

**Complexity:** O(R × C) time, O(R × C) output space.

This version assumes a rectangular matrix.

## **2. How would you print the matrix in diagonal zigzag order?**

**Approach:**

Traverse diagonals using the sum of row and column indexes.

For every diagonal:

- Even diagonal: Traverse upward-right.
- Odd diagonal: Traverse downward-left.

**Code:**

```javascript
function getDiagonalZigzag(matrix) {
  const rowCount = matrix.length;
  if (!rowCount) return [];

  const columnCount = matrix[0].length;
  const zigzagElements = [];

  for (let diagonalIndex = 0; diagonalIndex < rowCount + columnCount - 1; diagonalIndex++) {
    const diagonalElements = [];

    let rowIndex = Math.max(0, diagonalIndex - columnCount + 1);
    let columnIndex = diagonalIndex - rowIndex;

    while (rowIndex < rowCount && columnIndex >= 0) {
      diagonalElements.push(matrix[rowIndex][columnIndex]);
      rowIndex++;
      columnIndex--;
    }

    if (diagonalIndex % 2 === 0) {
      diagonalElements.reverse();
    }

    zigzagElements.push(...diagonalElements);
  }

  return zigzagElements;
}

console.log(getDiagonalZigzag(matrix));
```

**Output:**

```javascript
[1, 2, 5, 9, 6, 3, 4, 7, 10, 13, 14, 11, 8, 12, 15, 16];
```

**Key concept:** Elements belong to the same diagonal when `rowIndex + columnIndex` is equal.

**Complexity:** O(R × C) time and O(R × C) output space.

## **3. How would you traverse a matrix in spiral order?**

**Approach:**

Maintain four boundaries:

- `topRow`
- `bottomRow`
- `leftColumn`
- `rightColumn`

Traverse in four directions:

1. Left to right.
2. Top to bottom.
3. Right to left.
4. Bottom to top.

After each traversal, update the corresponding boundary.

**Code:**

```javascript
function getSpiralTraversal(matrix) {
  if (!matrix.length || !matrix[0].length) return [];

  let topRow = 0;
  let bottomRow = matrix.length - 1;
  let leftColumn = 0;
  let rightColumn = matrix[0].length - 1;

  const spiralElements = [];

  while (topRow <= bottomRow && leftColumn <= rightColumn) {
    // Left to right
    for (let columnIndex = leftColumn; columnIndex <= rightColumn; columnIndex++) {
      spiralElements.push(matrix[topRow][columnIndex]);
    }
    topRow++;

    // Top to bottom
    for (let rowIndex = topRow; rowIndex <= bottomRow; rowIndex++) {
      spiralElements.push(matrix[rowIndex][rightColumn]);
    }
    rightColumn--;

    // Right to left
    if (topRow <= bottomRow) {
      for (let columnIndex = rightColumn; columnIndex >= leftColumn; columnIndex--) {
        spiralElements.push(matrix[bottomRow][columnIndex]);
      }
      bottomRow--;
    }

    // Bottom to top
    if (leftColumn <= rightColumn) {
      for (let rowIndex = bottomRow; rowIndex >= topRow; rowIndex--) {
        spiralElements.push(matrix[rowIndex][leftColumn]);
      }
      leftColumn++;
    }
  }

  return spiralElements;
}

console.log(getSpiralTraversal(matrix));
```

**Output:**

```javascript
[1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10];
```

**Complexity:** O(R × C) time, O(R × C) output space.

## **4. How would you perform zigzag traversal without modifying the original matrix?**

The original implementation already doesn't modify the matrix because it only reads elements.

For an explicit non-mutating implementation:

```javascript
function getZigzagTraversal(matrix) {
  const zigzagElements = [];

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const currentRow = matrix[rowIndex];

    if (rowIndex % 2 === 0) {
      for (const cellValue of currentRow) {
        zigzagElements.push(cellValue);
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        zigzagElements.push(currentRow[columnIndex]);
      }
    }
  }

  return zigzagElements;
}
```

**Important interview point:**

- `reverse()` modifies the original array.
- `slice().reverse()` creates a copy before reversing.
- Index-based traversal avoids both copying and mutation.

**Complexity:** O(N) time, O(N) output space.

## **5. How would you handle a matrix with different row lengths?**

A jagged matrix has rows of different lengths.

Example:

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9],
];
```

We should use each row's own length rather than assuming every row has the same number of columns.

**Code:**

```javascript
function getJaggedZigzag(matrix) {
  const zigzagElements = [];

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const currentRow = matrix[rowIndex] ?? [];

    if (rowIndex % 2 === 0) {
      for (let columnIndex = 0; columnIndex < currentRow.length; columnIndex++) {
        zigzagElements.push(currentRow[columnIndex]);
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        zigzagElements.push(currentRow[columnIndex]);
      }
    }
  }

  return zigzagElements;
}

console.log(getJaggedZigzag(matrix));
```

**Output:**

```javascript
[1, 2, 3, 5, 4, 6, 7, 8, 9];
```

**Complexity:** O(N) time, O(N) output space.

This approach also works with empty rows.

## **6. How would you return a 2D array instead of a flattened array?**

Instead of pushing individual elements into one result array, push each traversed row as a separate array.

**Code:**

```javascript
function getZigzagRows(matrix) {
  return matrix.map((currentRow, rowIndex) => {
    return rowIndex % 2 === 0 ? [...currentRow] : [...currentRow].reverse();
  });
}

console.log(getZigzagRows(matrix));
```

**Output:**

```javascript
[
  [1, 2, 3, 4],
  [8, 7, 6, 5],
  [9, 10, 11, 12],
  [16, 15, 14, 13],
];
```

**Why use&#x20;**`[...row].reverse()`**?**

`reverse()` mutates its array. Spreading first creates a shallow copy, so the original matrix remains unchanged.

**Complexity:** O(N) time, O(N) output space.

## **7. How would you implement zigzag traversal using recursion?**

**Approach:**

Use recursion to process one row at a time.

A helper function traverses the current row in the appropriate direction.

**Code:**

```javascript
function getZigzagRecursive(matrix) {
  const zigzagElements = [];

  function traverseRow(currentRow, columnIndex, columnStep) {
    if (columnIndex < 0 || columnIndex >= currentRow.length) return;

    zigzagElements.push(currentRow[columnIndex]);

    traverseRow(currentRow, columnIndex + columnStep, columnStep);
  }

  function traverseMatrix(rowIndex) {
    if (rowIndex >= matrix.length) return;

    const currentRow = matrix[rowIndex];

    if (rowIndex % 2 === 0) {
      traverseRow(currentRow, 0, 1);
    } else {
      traverseRow(currentRow, currentRow.length - 1, -1);
    }

    traverseMatrix(rowIndex + 1);
  }

  traverseMatrix(0);

  return zigzagElements;
}

console.log(getZigzagRecursive(matrix));
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(R + C) recursion stack in the worst case.
- Output space: O(N).

**Interview consideration:** Recursion is elegant, but iterative traversal is safer for very large matrices because JavaScript has a finite call stack.

## **8. How would you implement zigzag traversal using&#x20;**`reduce()`**?**

**Approach:**

Use `reduce()` to accumulate the traversal result.

**Code:**

```javascript
function getZigzagWithReduce(matrix) {
  return matrix.reduce((accumulatedElements, currentRow, rowIndex) => {
    const rowElements = rowIndex % 2 === 0 ? currentRow : [...currentRow].reverse();

    return accumulatedElements.concat(rowElements);
  }, []);
}

console.log(getZigzagWithReduce(matrix));
```

**Output:**

```javascript
[1, 2, 3, 4, 8, 7, 6, 5, 9, 10, 11, 12, 16, 15, 14, 13];
```

**Important performance consideration:**

Repeated `concat()` creates intermediate arrays. For large matrices, `push()` into an accumulator is preferable.

```javascript
function getZigzagWithReduceOptimized(matrix) {
  return matrix.reduce((accumulatedElements, currentRow, rowIndex) => {
    if (rowIndex % 2 === 0) {
      accumulatedElements.push(...currentRow);
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        accumulatedElements.push(currentRow[columnIndex]);
      }
    }

    return accumulatedElements;
  }, []);
}
```

**Complexity:** O(N) time and O(N) output space.

## **9. How would you traverse a matrix in reverse zigzag order?**

There are two possible interpretations. Here, reverse zigzag means starting from the last row and reversing the normal row order.

**Code:**

```javascript
function getReverseZigzag(matrix) {
  const zigzagElements = [];

  for (let rowIndex = matrix.length - 1; rowIndex >= 0; rowIndex--) {
    const currentRow = matrix[rowIndex];

    if (rowIndex % 2 === 0) {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        zigzagElements.push(currentRow[columnIndex]);
      }
    } else {
      for (let columnIndex = 0; columnIndex < currentRow.length; columnIndex++) {
        zigzagElements.push(currentRow[columnIndex]);
      }
    }
  }

  return zigzagElements;
}

console.log(getReverseZigzag(matrix));
```

**Output:**

```javascript
[13, 14, 15, 16, 12, 11, 10, 9, 5, 6, 7, 8, 4, 3, 2, 1];
```

**Complexity:** O(N) time, O(N) output space.

Notice that the traversal starts at the bottom-right and alternates direction.

## **10. How would you implement zigzag traversal for a very large matrix using a generator?**

**Problem:** If a matrix contains millions of elements, creating another large array for the traversal can consume significant memory.

**Solution:** Use a generator function with `yield` to return one element at a time.

**Code:**

```javascript
function* generateZigzagElements(matrix) {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const currentRow = matrix[rowIndex] ?? [];

    if (rowIndex % 2 === 0) {
      for (const cellValue of currentRow) {
        yield cellValue;
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        yield currentRow[columnIndex];
      }
    }
  }
}

const zigzagIterator = generateZigzagElements(matrix);

for (const cellValue of zigzagIterator) {
  console.log(cellValue);
}
```

**Alternative: Consume only the first few values**

```javascript
const zigzagGenerator = generateZigzagElements(matrix);

for (let stepIndex = 0; stepIndex < 5; stepIndex++) {
  const { value, done } = zigzagGenerator.next();

  if (done) break;

  console.log(value);
}
```

**Complexity:**

| Metric               | Complexity                                 |
| -------------------- | ------------------------------------------ |
| Total traversal time | O(N)                                       |
| Auxiliary space      | O(1), excluding generator/runtime overhead |
| Output storage       | O(1) if consumed one element at a time     |

**Why generators are useful:**

- Lazy evaluation.
- No need to build a complete result array.
- Can stop traversal early.
- Useful for processing large datasets incrementally.

## **Final comparison**

| Question           | Technique           | Time  | Extra space\* |
| ------------------ | ------------------- | ----- | ------------- |
| 1. Column zigzag   | Nested loops        | O(RC) | O(RC)         |
| 2. Diagonal zigzag | Diagonal indexes    | O(RC) | O(RC)         |
| 3. Spiral          | Four boundaries     | O(RC) | O(RC)         |
| 4. Non-mutating    | Index traversal     | O(N)  | O(N)          |
| 5. Jagged matrix   | Row-specific length | O(N)  | O(N)          |
| 6. Return 2D array | `map()`             | O(N)  | O(N)          |
| 7. Recursion       | Recursive helper    | O(N)  | O(R+C)        |
| 8. Reduce          | `reduce()`          | O(N)  | O(N)          |
| 9. Reverse zigzag  | Reverse row order   | O(N)  | O(N)          |
| 10. Generator      | `yield`             | O(N)  | O(1)          |

_Extra space excludes the returned output array, except for the generator, which does not create a complete output array._

## **Important senior interview follow-ups**

1. How would you perform zigzag traversal on a matrix stored in a flat one-dimensional array?
2. How would you traverse a matrix when elements are loaded asynchronously?
3. How would you implement zigzag traversal for a sparse matrix?
4. How would you support early cancellation of a generator?
5. How would you process a matrix larger than available memory using chunked input?
6. How would you write unit tests for all traversal patterns?

**Key interview takeaway:** Understand the traversal pattern first, then choose the right data structure. For ordinary matrices, iterative traversal is usually the simplest and most efficient. For large datasets, generators help avoid storing the entire output in memory.

# **Matrix Zigzag Traversal – 6 Advanced Interview Questions**

These questions cover memory optimization, asynchronous processing, sparse matrices, generators, streaming, and testing.

We'll use this matrix for examples:

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
];
```

## **1. How would you perform zigzag traversal on a matrix stored in a flat one-dimensional array?**

### **Problem Statement**

Suppose a 3 × 4 matrix is stored as a one-dimensional array.

```javascript
const flatMatrix = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const rowCount = 3;
const columnCount = 4;
```

We need to traverse it in zigzag order without converting it into a 2D matrix.

### **Key concept**

For a row-major flat array:

\\[ flatIndex = rowIndex \times columnCount + columnIndex \\]

- Even rows: columns move from left to right.
- Odd rows: columns move from right to left.

### **Solution**

```javascript
function getFlatMatrixZigzag(flatMatrix, rowCount, columnCount) {
  const zigzagElements = [];

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    if (rowIndex % 2 === 0) {
      for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
        const flatIndex = rowIndex * columnCount + columnIndex;
        zigzagElements.push(flatMatrix[flatIndex]);
      }
    } else {
      for (let columnIndex = columnCount - 1; columnIndex >= 0; columnIndex--) {
        const flatIndex = rowIndex * columnCount + columnIndex;
        zigzagElements.push(flatMatrix[flatIndex]);
      }
    }
  }

  return zigzagElements;
}

console.log(getFlatMatrixZigzag(flatMatrix, 3, 4));
```

**Output:**

```javascript
[1, 2, 3, 4, 8, 7, 6, 5, 9, 10, 11, 12];
```

### **Complexity**

- Time: O(rowCount × columnCount).
- Auxiliary space: O(1).
- Output space: O(rowCount × columnCount).

**Interview follow-up:** How do you convert a flat index back into row and column?

```javascript
const rowIndex = Math.floor(flatIndex / columnCount);
const columnIndex = flatIndex % columnCount;
```

## **2. How would you traverse a matrix when elements are loaded asynchronously?**

### **Problem Statement**

Imagine matrix rows are fetched from an API. We need to process each row in zigzag order.

For this example, the API is simulated using an asynchronous function.

### **Solution: Async generator**

```javascript
async function fetchRow(rowIndex) {
  const matrixRows = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
  ];

  return matrixRows[rowIndex];
}

async function* generateAsyncZigzag(rowCount) {
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    const currentRow = await fetchRow(rowIndex);

    if (rowIndex % 2 === 0) {
      for (const cellValue of currentRow) {
        yield cellValue;
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        yield currentRow[columnIndex];
      }
    }
  }
}
```

### **Consume the generator**

```javascript
async function runAsyncZigzag() {
  for await (const cellValue of generateAsyncZigzag(3)) {
    console.log(cellValue);
  }
}

runAsyncZigzag();
```

**Output:**

```plaintext
1
2
3
4
8
7
6
5
9
10
11
12
```

### **Why use an async generator?**

- `await` handles asynchronous row loading.
- `yield` produces one value at a time.
- `for await...of` consumes asynchronous values.
- Only one row needs to be loaded at a time.

**Complexity:** O(N) traversal time, excluding API latency. Auxiliary space is O(C) for the current row.

**Senior interview consideration:**

What if API requests fail?

You should consider:

- Error handling and retry policies.
- Request cancellation using `AbortController`.
- Whether to skip failed rows or stop traversal.
- Whether rows must be processed sequentially or can be prefetched.

## **3. How would you implement zigzag traversal for a sparse matrix?**

### **Problem Statement**

A sparse matrix contains mostly zero values.

Instead of storing every cell, store only non-zero values.

For example:

```javascript
const sparseMatrix = {
  rows: 3,
  cols: 4,
  values: new Map([
    [0, 1],
    [3, 4],
    [4, 5],
    [7, 8],
    [9, 10],
  ]),
};
```

Here, the Map keys are flat indexes.

### **Solution**

```javascript
function getSparseMatrixZigzag(sparseMatrix) {
  const { rows: rowCount, cols: columnCount, values: nonZeroValues } = sparseMatrix;
  const zigzagElements = [];

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    if (rowIndex % 2 === 0) {
      for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
        const flatIndex = rowIndex * columnCount + columnIndex;
        zigzagElements.push(nonZeroValues.get(flatIndex) ?? 0);
      }
    } else {
      for (let columnIndex = columnCount - 1; columnIndex >= 0; columnIndex--) {
        const flatIndex = rowIndex * columnCount + columnIndex;
        zigzagElements.push(nonZeroValues.get(flatIndex) ?? 0);
      }
    }
  }

  return zigzagElements;
}

console.log(getSparseMatrixZigzag(sparseMatrix));
```

**Output:**

```javascript
[1, 0, 0, 4, 8, 0, 5, 0, 0, 10, 0, 0];
```

### **Alternative: Return only non-zero values**

If the requirement is to visit only stored entries, rather than produce a dense traversal:

```javascript
function getSparseNonZeroZigzag(sparseMatrix) {
  const { rows: rowCount, cols: columnCount, values: nonZeroValues } = sparseMatrix;
  const nonZeroElements = [];

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    const rowStartIndex = rowIndex * columnCount;
    const rowEndIndex = rowStartIndex + columnCount;

    const rowEntries = [...nonZeroValues.entries()]
      .filter(([flatIndex]) => flatIndex >= rowStartIndex && flatIndex < rowEndIndex)
      .sort(([firstIndex], [secondIndex]) => firstIndex - secondIndex);

    if (rowIndex % 2 !== 0) {
      rowEntries.reverse();
    }

    for (const [, cellValue] of rowEntries) {
      nonZeroElements.push(cellValue);
    }
  }

  return nonZeroElements;
}
```

The alternative is easier to understand but repeatedly scans and sorts the Map.

### **Complexity comparison**

| Approach                                 | Time               | Space           |
| ---------------------------------------- | ------------------ | --------------- |
| Dense output using Map lookups           | O(R × C)           | O(R × C) output |
| Non-zero entries with repeated filtering | O(R × K + K log K) | O(K) per row    |

Here, `K` is the number of stored non-zero entries.

**Interview takeaway:** Sparse storage saves memory, but the output requirement matters. Returning all cells necessarily requires visiting every matrix position.

## **4. How would you support early cancellation of a generator?**

### **Problem Statement**

Suppose a matrix contains millions of elements. We want to stop traversal when the consumer no longer needs values.

JavaScript generators already support early termination through `return()`.

### **Solution**

```javascript
function* generateZigzagElements(matrix) {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const currentRow = matrix[rowIndex];

    if (rowIndex % 2 === 0) {
      for (const cellValue of currentRow) {
        yield cellValue;
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        yield currentRow[columnIndex];
      }
    }
  }
}
```

### **Cancel after five values**

```javascript
const zigzagIterator = generateZigzagElements(matrix);

for (let stepIndex = 0; stepIndex < 5; stepIndex++) {
  const stepResult = zigzagIterator.next();

  if (stepResult.done) break;

  console.log(stepResult.value);
}

zigzagIterator.return();
```

**Output:**

```plaintext
1
2
3
4
8
```

Calling `return()` tells the generator to finish.

### **Using try/finally for cleanup**

```javascript
function* generateZigzagElements(matrix) {
  try {
    for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
      const currentRow = matrix[rowIndex];

      if (rowIndex % 2 === 0) {
        for (const cellValue of currentRow) {
          yield cellValue;
        }
      } else {
        for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
          yield currentRow[columnIndex];
        }
      }
    }
  } finally {
    console.log("Traversal completed or cancelled");
  }
}
```

The `finally` block runs when the generator is closed, including through `return()`.

**Important distinction:** Generator cancellation stops iteration. It does not automatically cancel an external API request. For that, use `AbortController`.

## **5. How would you process a matrix larger than available memory using chunked input?**

### **Problem Statement**

Imagine a matrix is too large to load completely into memory.

Instead of loading everything:

1. Fetch one row at a time.
2. Process that row.
3. Release the row reference.
4. Fetch the next row.

### **Solution: Async generator with chunked input**

```javascript
async function fetchRow(rowIndex) {
  // Simulated chunked data source
  const matrixRows = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
  ];

  return matrixRows[rowIndex];
}

async function* generateChunkedZigzag(totalRows) {
  for (let rowIndex = 0; rowIndex < totalRows; rowIndex++) {
    const currentRow = await fetchRow(rowIndex);

    if (rowIndex % 2 === 0) {
      for (const cellValue of currentRow) {
        yield cellValue;
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        yield currentRow[columnIndex];
      }
    }
  }
}
```

### **Process incrementally**

```javascript
async function processChunkedMatrix() {
  for await (const cellValue of generateChunkedZigzag(3)) {
    // Process one element at a time.
    console.log(cellValue);
  }
}

processChunkedMatrix();
```

### **Production considerations**

For a genuinely large dataset:

- Use pagination or streaming APIs.
- Avoid accumulating all results in an array.
- Apply backpressure so the producer does not overwhelm the consumer.
- Use bounded prefetching if network latency is significant.
- Handle failed chunks and retries.
- Use checkpoints if processing must resume after failure.

**Complexity:**

| Metric                    | Complexity                     |
| ------------------------- | ------------------------------ |
| Total processing time     | O(N), excluding I/O            |
| Current row memory        | O(C)                           |
| Accumulated output memory | O(1), if processed immediately |

**Important:** This approach assumes the data source provides rows in the required order. If rows arrive out of order, buffer them until the next required row is available.

## **6. How would you write unit tests for all traversal patterns?**

For JavaScript interview projects, Jest or Vitest can be used.

Here is a Vitest example.

### **Install**

```bash
npm install -D vitest
```

### **Implementation**

```javascript
export function getZigzagTraversal(matrix) {
  const zigzagElements = [];

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const currentRow = matrix[rowIndex] ?? [];

    if (rowIndex % 2 === 0) {
      zigzagElements.push(...currentRow);
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        zigzagElements.push(currentRow[columnIndex]);
      }
    }
  }

  return zigzagElements;
}

export function getSpiralTraversal(matrix) {
  if (!matrix.length || !matrix[0].length) return [];

  let topRow = 0;
  let bottomRow = matrix.length - 1;
  let leftColumn = 0;
  let rightColumn = matrix[0].length - 1;

  const spiralElements = [];

  while (topRow <= bottomRow && leftColumn <= rightColumn) {
    for (let columnIndex = leftColumn; columnIndex <= rightColumn; columnIndex++) {
      spiralElements.push(matrix[topRow][columnIndex]);
    }
    topRow++;

    for (let rowIndex = topRow; rowIndex <= bottomRow; rowIndex++) {
      spiralElements.push(matrix[rowIndex][rightColumn]);
    }
    rightColumn--;

    if (topRow <= bottomRow) {
      for (let columnIndex = rightColumn; columnIndex >= leftColumn; columnIndex--) {
        spiralElements.push(matrix[bottomRow][columnIndex]);
      }
      bottomRow--;
    }

    if (leftColumn <= rightColumn) {
      for (let rowIndex = bottomRow; rowIndex >= topRow; rowIndex--) {
        spiralElements.push(matrix[rowIndex][leftColumn]);
      }
      leftColumn++;
    }
  }

  return spiralElements;
}
```

### **Test cases**

Create `matrix.test.js`:

```javascript
import { describe, it, expect } from "vitest";
import { getZigzagTraversal, getSpiralTraversal } from "./matrix.js";

describe("Matrix traversal", () => {
  const matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
  ];

  it("should perform zigzag traversal", () => {
    expect(getZigzagTraversal(matrix)).toEqual([1, 2, 3, 4, 8, 7, 6, 5, 9, 10, 11, 12]);
  });

  it("should perform spiral traversal", () => {
    expect(getSpiralTraversal(matrix)).toEqual([1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
  });

  it("should handle an empty matrix", () => {
    expect(getZigzagTraversal([])).toEqual([]);
    expect(getSpiralTraversal([])).toEqual([]);
  });

  it("should handle a single row", () => {
    expect(getZigzagTraversal([[1, 2, 3]])).toEqual([1, 2, 3]);
    expect(getSpiralTraversal([[1, 2, 3]])).toEqual([1, 2, 3]);
  });

  it("should handle a single column", () => {
    expect(getZigzagTraversal([[1], [2], [3]])).toEqual([1, 2, 3]);
    expect(getSpiralTraversal([[1], [2], [3]])).toEqual([1, 2, 3]);
  });

  it("should not modify the original matrix", () => {
    const originalMatrix = structuredClone(matrix);

    getZigzagTraversal(matrix);
    getSpiralTraversal(matrix);

    expect(matrix).toEqual(originalMatrix);
  });

  it("should handle empty rows in zigzag traversal", () => {
    expect(getZigzagTraversal([[], [1, 2], [], [3, 4]])).toEqual([2, 1, 4, 3]);
  });
});
```

Run:

```bash
npx vitest run
```

### **Important testing scenarios**

| Scenario           | Expected behavior                      |
| ------------------ | -------------------------------------- |
| Empty matrix       | Empty result                           |
| One row            | Normal row traversal                   |
| One column         | Sequential traversal                   |
| Rectangular matrix | Correct traversal                      |
| Empty rows         | No errors                              |
| Jagged matrix      | Each row uses its own length           |
| Duplicate values   | All occurrences preserved              |
| Negative values    | Values preserved                       |
| Original matrix    | No mutation                            |
| Large matrix       | No stack overflow in iterative version |

### **Testing async generators**

```javascript
import { it, expect } from "vitest";

it("should traverse asynchronously in zigzag order", async () => {
  async function* generateTestValues() {
    yield 1;
    yield 2;
    yield 3;
  }

  const collectedValues = [];

  for await (const cellValue of generateTestValues()) {
    collectedValues.push(cellValue);
  }

  expect(collectedValues).toEqual([1, 2, 3]);
});
```

### **Testing cancellation**

```javascript
it("should stop when the generator is cancelled", () => {
  function* generateTestValues() {
    try {
      yield 1;
      yield 2;
      yield 3;
    } finally {
      // Cleanup can happen here.
    }
  }

  const valueIterator = generateTestValues();

  expect(valueIterator.next().value).toBe(1);

  valueIterator.return();

  expect(valueIterator.next().done).toBe(true);
});
```

## **Final interview revision**

| Topic                  | Main concept to remember                         |
| ---------------------- | ------------------------------------------------ |
| Flat array             | `row * cols + col`                               |
| Async traversal        | `async function*` and `for await...of`           |
| Sparse matrix          | Map-based storage                                |
| Generator cancellation | `iterator.return()`                              |
| Large matrix           | Chunking and backpressure                        |
| Unit testing           | Normal cases, boundaries, mutation, cancellation |

## **5 additional senior-level questions**

1. How would you implement a reusable matrix traversal utility supporting zigzag, spiral, and diagonal modes?
2. How would you implement parallel row fetching while preserving zigzag output order?
3. How would you handle an API that produces duplicate or missing row chunks?
4. How would you implement retry and checkpoint recovery for a failed matrix stream?
5. How would you measure memory usage and throughput for different traversal algorithms?

**Most important senior-level concept:** Separate traversal logic from data loading and output processing. This makes the implementation reusable across normal arrays, asynchronous APIs, sparse matrices, and large streaming datasets.

# **Advanced Matrix Traversal – 5 Senior JavaScript Interview Questions**

These questions move beyond basic matrix traversal into reusable architecture, concurrent API requests, data consistency, fault recovery, and performance monitoring.

We'll use the following matrix for examples:

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
```

## **1. How would you implement a reusable matrix traversal utility supporting zigzag, spiral, and diagonal modes?**

### **Problem statement**

Create one reusable utility that supports multiple traversal strategies without duplicating the matrix-processing interface.

### **Approach**

Separate the traversal algorithms into individual generator functions and select one using a mode.

This design provides:

- Reusable traversal logic.
- Lazy iteration using generators.
- Easy addition of new traversal modes.
- No modification of the input matrix.

### **Implementation**

```javascript
function* generateZigzagTraversal(matrix) {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const currentRow = matrix[rowIndex] ?? [];

    if (rowIndex % 2 === 0) {
      for (const cellValue of currentRow) {
        yield cellValue;
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        yield currentRow[columnIndex];
      }
    }
  }
}

function* generateSpiralTraversal(matrix) {
  if (!matrix.length || !matrix[0].length) return;

  let topRow = 0;
  let bottomRow = matrix.length - 1;
  let leftColumn = 0;
  let rightColumn = matrix[0].length - 1;

  while (topRow <= bottomRow && leftColumn <= rightColumn) {
    for (let columnIndex = leftColumn; columnIndex <= rightColumn; columnIndex++) {
      yield matrix[topRow][columnIndex];
    }
    topRow++;

    for (let rowIndex = topRow; rowIndex <= bottomRow; rowIndex++) {
      yield matrix[rowIndex][rightColumn];
    }
    rightColumn--;

    if (topRow <= bottomRow) {
      for (let columnIndex = rightColumn; columnIndex >= leftColumn; columnIndex--) {
        yield matrix[bottomRow][columnIndex];
      }
      bottomRow--;
    }

    if (leftColumn <= rightColumn) {
      for (let rowIndex = bottomRow; rowIndex >= topRow; rowIndex--) {
        yield matrix[rowIndex][leftColumn];
      }
      leftColumn++;
    }
  }
}

function* generateDiagonalTraversal(matrix) {
  if (!matrix.length || !matrix[0].length) return;

  const rowCount = matrix.length;
  const columnCount = matrix[0].length;

  for (let diagonalIndex = 0; diagonalIndex < rowCount + columnCount - 1; diagonalIndex++) {
    const diagonalElements = [];

    const startRowIndex = Math.max(0, diagonalIndex - columnCount + 1);
    const endRowIndex = Math.min(rowCount - 1, diagonalIndex);

    for (let rowIndex = startRowIndex; rowIndex <= endRowIndex; rowIndex++) {
      const columnIndex = diagonalIndex - rowIndex;
      diagonalElements.push(matrix[rowIndex][columnIndex]);
    }

    if (diagonalIndex % 2 === 0) {
      diagonalElements.reverse();
    }

    yield* diagonalElements;
  }
}
```

### **Reusable utility**

```javascript
function traverseMatrix(matrix, mode = "zigzag") {
  const traversalStrategies = {
    zigzag: generateZigzagTraversal,
    spiral: generateSpiralTraversal,
    diagonal: generateDiagonalTraversal,
  };

  const traversalGenerator = traversalStrategies[mode];

  if (!traversalGenerator) {
    throw new Error(`Unsupported traversal mode: ${mode}`);
  }

  return traversalGenerator(matrix);
}
```

### **Usage**

```javascript
console.log([...traverseMatrix(matrix, "zigzag")]);

console.log([...traverseMatrix(matrix, "spiral")]);

console.log([...traverseMatrix(matrix, "diagonal")]);
```

**Complexity**

| Mode     | Time     | Auxiliary space |
| -------- | -------- | --------------- |
| Zigzag   | O(R × C) | O(1)            |
| Spiral   | O(R × C) | O(1)            |
| Diagonal | O(R × C) | O(min(R,C))     |

The output is generated lazily. The diagonal implementation temporarily stores one diagonal.

**Design consideration:** The spiral and diagonal implementations above assume a rectangular matrix. Zigzag supports rows of different lengths.

## **2. How would you implement parallel row fetching while preserving zigzag output order?**

### **Problem statement**

Suppose an API provides matrix rows independently.

We want to fetch several rows concurrently to improve performance, but the final traversal must preserve the original row order.

For example, requests might complete in this order:

```plaintext
Row 2 → Row 0 → Row 1
```

But output must still follow:

```plaintext
Row 0 → Row 1 → Row 2
```

### **Approach: Bounded concurrency + ordered processing**

Use:

1. A concurrency limit.
2. A Map to store completed rows.
3. A row index to track the next row that can be processed.
4. A generator to emit values in zigzag order.

### **Implementation**

```javascript
async function* generateParallelZigzag(totalRows, fetchRow, concurrency = 3) {
  if (!Number.isInteger(totalRows) || totalRows < 0) {
    throw new RangeError("Invalid row count");
  }

  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new RangeError("Concurrency must be positive");
  }

  const completedRows = new Map();
  let nextToFetch = 0;
  let nextToProcess = 0;

  const activeRequests = new Map();

  function startRowRequest(rowIndex) {
    const requestPromise = Promise.resolve()
      .then(() => fetchRow(rowIndex))
      .then((fetchedRow) => {
        completedRows.set(rowIndex, fetchedRow);
      });

    activeRequests.set(rowIndex, requestPromise);
  }

  while (nextToProcess < totalRows) {
    while (nextToFetch < totalRows && activeRequests.size < concurrency) {
      startRowRequest(nextToFetch++);
    }

    const nextRowPromise = activeRequests.get(nextToProcess);

    if (!nextRowPromise) {
      throw new Error("Missing row request");
    }

    await nextRowPromise;

    activeRequests.delete(nextToProcess);

    const currentRow = completedRows.get(nextToProcess);
    completedRows.delete(nextToProcess);

    if (!Array.isArray(currentRow)) {
      throw new Error(`Invalid row: ${nextToProcess}`);
    }

    if (nextToProcess % 2 === 0) {
      for (const cellValue of currentRow) {
        yield cellValue;
      }
    } else {
      for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
        yield currentRow[columnIndex];
      }
    }

    nextToProcess++;
  }
}
```

### **Usage**

```javascript
async function fetchRow(rowIndex) {
  const matrixRows = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [10, 11, 12],
  ];

  // Simulate different network response times.
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 500));

  return matrixRows[rowIndex];
}

async function runParallelZigzag() {
  for await (const cellValue of generateParallelZigzag(4, fetchRow, 2)) {
    console.log(cellValue);
  }
}

runParallelZigzag();
```

**Output:**

```plaintext
1
2
3
6
5
4
7
8
9
12
11
10
```

### **Complexity**

- Total work: O(N), excluding network latency.
- Active requests: O(concurrency).
- Buffered rows: O(concurrency × C), approximately.
- Output storage: O(1) when consumed immediately.

**Important senior-level consideration:** If row 0 takes a long time while later rows finish quickly, those completed rows must remain buffered. This is called head-of-line blocking.

For production, also add:

- Request timeout.
- AbortController.
- Retry policy.
- Maximum buffer size.
- Cancellation when the consumer stops.

The implementation above demonstrates bounded fetching and ordered output, but production cancellation and retry handling require additional lifecycle management.

## **3. How would you handle an API that produces duplicate or missing row chunks?**

### **Problem statement**

Imagine an API streams matrix rows as chunks:

```javascript
[
  { rowId: 0, data: [1, 2, 3] },
  { rowId: 2, data: [7, 8, 9] },
  { rowId: 1, data: [4, 5, 6] },
  { rowId: 2, data: [7, 8, 9] }, // Duplicate
];
```

Possible problems:

- A row arrives more than once.
- A row arrives out of order.
- A row never arrives.
- A row arrives with incomplete or invalid data.

### **Approach**

Use a `Map` keyed by row ID to deduplicate chunks and preserve their ordering.

```javascript
function processChunks(chunks, totalRows) {
  const rowsById = new Map();

  for (const chunk of chunks) {
    const { rowId, data } = chunk;

    if (
      !Number.isInteger(rowId) ||
      rowId < 0 ||
      rowId >= totalRows ||
      !Array.isArray(data)
    ) {
      throw new Error("Invalid row chunk");
    }

    // Ignore duplicate rows.
    if (!rowsById.has(rowId)) {
      rowsById.set(rowId, data);
    }
  }

  const missingRows = [];

  for (let rowIndex = 0; rowIndex < totalRows; rowIndex++) {
    if (!rowsById.has(rowIndex)) {
      missingRows.push(rowIndex);
    }
  }

  return {
    missingRows,
    complete: missingRows.length === 0,
    rows: rowsById,
  };
}
```

### **Usage**

```javascript
const chunks = [
  { rowId: 0, data: [1, 2, 3] },
  { rowId: 2, data: [7, 8, 9] },
  { rowId: 1, data: [4, 5, 6] },
  { rowId: 2, data: [7, 8, 9] },
];

const chunkAnalysis = processChunks(chunks, 4);

console.log(chunkAnalysis.missingRows);
console.log(chunkAnalysis.complete);
```

**Output:**

```javascript
[3];
false;
```

### **What if duplicate chunks contain different data?**

Do not silently accept conflicting data.

For example:

```javascript
{ rowId: 2, data: [7, 8, 9] }
{ rowId: 2, data: [7, 8, 99] }
```

A production system should use a version number or checksum to identify conflicting chunks.

```javascript
function addChunk(chunksByRowId, chunk) {
  const existingChunk = chunksByRowId.get(chunk.rowId);

  if (!existingChunk) {
    chunksByRowId.set(chunk.rowId, chunk);
    return;
  }

  if (existingChunk.version === chunk.version) {
    if (existingChunk.checksum !== chunk.checksum) {
      throw new Error("Conflicting duplicate chunk");
    }

    return; // Identical duplicate
  }

  if (chunk.version > existingChunk.version) {
    chunksByRowId.set(chunk.rowId, chunk);
  }
}
```

This assumes the API guarantees that a higher version represents a newer valid row.

### **Handling missing chunks**

A practical strategy:

1. Track received row IDs.
2. Detect missing rows after a timeout or end-of-stream signal.
3. Request missing rows again.
4. Retry a limited number of times.
5. Report or persist unresolved rows.

**Complexity:**

- Deduplication: O(K) expected.
- Missing-row detection: O(R).
- Storage: O(K), where K is the number of received chunks.

**Interview takeaway:** Use stable chunk IDs, idempotent processing, versioning, and explicit gap detection. Never assume network responses arrive exactly once or in order.

## **4. How would you implement retry and checkpoint recovery for a failed matrix stream?**

### **Problem statement**

Suppose a matrix contains 10,000 rows. Processing fails after row 5,000.

We should not need to restart from row zero.

We need:

- Retry failed row requests.
- Save progress.
- Resume from the last successfully processed row.
- Avoid processing a row twice when resuming.

### **Step 1: Implement retry with exponential backoff**

```javascript
const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function retryRequest(request, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await request();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const exponentialDelay = 500 * 2 ** attempt;
      const jitter = Math.random() * 200;

      await delay(exponentialDelay + jitter);
    }
  }
}
```

Retry delays are approximately:

| Attempt      | Delay             |
| ------------ | ----------------- |
| First retry  | 500 ms + jitter   |
| Second retry | 1,000 ms + jitter |
| Third retry  | 2,000 ms + jitter |

In production, retry only transient failures, such as temporary network errors or server errors. Do not automatically retry every client error.

### **Step 2: Implement checkpoint-based processing**

For simplicity, assume each row is processed completely before its checkpoint is advanced.

```javascript
async function processMatrixWithCheckpoints({ totalRows, fetchRow, processRow, checkpoint }) {
  let nextRowIndex = checkpoint.lastCompletedRow + 1;

  for (; nextRowIndex < totalRows; nextRowIndex++) {
    const currentRow = await retryRequest(() => fetchRow(nextRowIndex));

    await processRow(currentRow, nextRowIndex);

    // Save progress only after successful processing.
    await checkpoint.save({
      lastCompletedRow: nextRowIndex,
    });
  }
}
```

### **Step 3: Simulate checkpoint storage**

```javascript
const checkpoint = {
  lastCompletedRow: -1,

  async save(checkpointState) {
    this.lastCompletedRow = checkpointState.lastCompletedRow;
  },
};
```

### **Usage**

```javascript
async function fetchRow(rowIndex) {
  const matrixRows = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [10, 11, 12],
  ];

  return matrixRows[rowIndex];
}

async function processRow(currentRow, rowIndex) {
  console.log("Processing row:", rowIndex, currentRow);
}

await processMatrixWithCheckpoints({
  totalRows: 4,
  fetchRow,
  processRow,
  checkpoint,
});
```

### **What happens after a failure?**

Suppose processing fails at row 2:

```plaintext
Row 0 → Processed → Checkpoint 0
Row 1 → Processed → Checkpoint 1
Row 2 → Failed
```

On restart:

```javascript
nextRowIndex = checkpoint.lastCompletedRow + 1;
// nextRowIndex = 2
```

Processing resumes at row 2.

### **Important senior-level issue: Exactly-once processing**

A checkpoint alone does not guarantee exactly-once processing.

Consider this sequence:

1. Row 2 is processed successfully.
2. The application crashes before saving checkpoint 2.
3. The application restarts.
4. Row 2 is processed again.

This is called duplicate processing.

Solutions include:

- Make `processRow()` idempotent using a stable row ID.
- Save the processed result and checkpoint in one database transaction.
- Use an idempotency key for external API operations.
- Use a durable checkpoint store rather than an in-memory object.

For example:

```javascript
async function processRowIdempotently(currentRow, rowId) {
  await database.transaction(async (transaction) => {
    const alreadyProcessed = await transaction.hasProcessed(rowId);

    if (alreadyProcessed) return;

    await transaction.saveResult(rowId, currentRow);
    await transaction.markProcessed(rowId);
  });
}
```

Here, `database` represents a hypothetical transactional database interface.

**Complexity:**

- Processing: O(N), excluding retries and I/O.
- Checkpoint storage: O(1) for a single progress marker.
- Recovery: O(1) to identify the next row.

**Interview takeaway:** Save checkpoints only after successful processing. For reliable recovery, combine durable checkpoints with idempotent processing or transactional writes.

## **5. How would you measure memory usage and throughput for different traversal algorithms?**

### **Problem statement**

Suppose we have three traversal implementations:

- Zigzag traversal.
- Spiral traversal.
- Diagonal traversal.

We want to compare:

1. Execution time.
2. Elements processed per second.
3. Memory consumption.
4. Performance on large matrices.

### **Step 1: Generate a large matrix**

```javascript
function createMatrix(rowCount, columnCount) {
  return Array.from({ length: rowCount }, (_unusedRow, rowIndex) =>
    Array.from({ length: columnCount }, (_unusedColumn, columnIndex) => rowIndex * columnCount + columnIndex),
  );
}

const largeMatrix = createMatrix(1000, 1000);
```

This creates one million elements.

### **Step 2: Benchmark traversal algorithms**

Use Node.js `performance.now()` to measure execution time.

```javascript
const { performance } = require("node:perf_hooks");

function benchmarkTraversal(algorithmName, traversalGenerator, matrix) {
  const heapUsedBeforeBytes = process.memoryUsage().heapUsed;
  const startTimeMs = performance.now();

  let elementCount = 0;

  for (const cellValue of traversalGenerator(matrix)) {
    elementCount++;
  }

  const endTimeMs = performance.now();
  const heapUsedAfterBytes = process.memoryUsage().heapUsed;

  const durationMs = endTimeMs - startTimeMs;

  return {
    name: algorithmName,
    elements: elementCount,
    durationMs: durationMs.toFixed(2),
    elementsPerSecond: Math.round(elementCount / (durationMs / 1000)),
    heapDeltaMB: ((heapUsedAfterBytes - heapUsedBeforeBytes) / 1024 / 1024).toFixed(2),
  };
}
```

### **Step 3: Compare traversal algorithms**

Use the generator implementations from Question 1.

```javascript
const benchmarkResults = [
  benchmarkTraversal("Zigzag", generateZigzagTraversal, largeMatrix),
  benchmarkTraversal("Spiral", generateSpiralTraversal, largeMatrix),
  benchmarkTraversal("Diagonal", generateDiagonalTraversal, largeMatrix),
];

console.table(benchmarkResults);
```

### **Example output (illustrative only)**

Actual measurements depend on hardware, Node.js version, garbage collection, and matrix size.

| Algorithm | Elements  | Duration | Throughput |
| --------- | --------- | -------- | ---------- |
| Zigzag    | 1,000,000 | 15 ms    | 66.6M/sec  |
| Spiral    | 1,000,000 | 18 ms    | 55.5M/sec  |
| Diagonal  | 1,000,000 | 25 ms    | 40M/sec    |

These numbers are examples, not measured benchmark results.

### **Step 4: Improve benchmark reliability**

A single measurement is not sufficient because of:

- JIT compilation.
- Garbage collection.
- CPU scheduling.
- Runtime optimization.
- Background processes.

Run warm-up iterations and multiple measurements.

```javascript
function runReliableBenchmark(algorithmName, traversalGenerator, matrix) {
  // Warm-up
  for (let warmupIndex = 0; warmupIndex < 5; warmupIndex++) {
    for (const cellValue of traversalGenerator(matrix)) {
      // Consume values
    }
  }

  const measurements = [];

  for (let runIndex = 0; runIndex < 10; runIndex++) {
    const startTimeMs = performance.now();

    let elementCount = 0;

    for (const cellValue of traversalGenerator(matrix)) {
      elementCount++;
    }

    const durationMs = performance.now() - startTimeMs;

    measurements.push({
      duration: durationMs,
      count: elementCount,
    });
  }

  const sortedDurationsMs = measurements
    .map((measurement) => measurement.duration)
    .sort((firstDuration, secondDuration) => firstDuration - secondDuration);

  const medianDurationMs = sortedDurationsMs[Math.floor(sortedDurationsMs.length / 2)];

  return {
    algorithm: algorithmName,
    medianMs: medianDurationMs.toFixed(2),
    throughput: Math.round(measurements[0].count / (medianDurationMs / 1000)),
  };
}
```

### **Step 5: Measure memory more accurately**

For Node.js:

```javascript
function getMemoryUsage() {
  const memoryStats = process.memoryUsage();

  return {
    heapUsedMB: (memoryStats.heapUsed / 1024 / 1024).toFixed(2),

    heapTotalMB: (memoryStats.heapTotal / 1024 / 1024).toFixed(2),

    externalMB: (memoryStats.external / 1024 / 1024).toFixed(2),

    rssMB: (memoryStats.rss / 1024 / 1024).toFixed(2),
  };
}

console.log(getMemoryUsage());
```

| Metric      | Meaning                                           |
| ----------- | ------------------------------------------------- |
| `heapUsed`  | JavaScript heap currently used                    |
| `heapTotal` | Heap memory allocated by V8                       |
| `external`  | Memory associated with native objects and buffers |
| `rss`       | Total resident memory used by the process         |

**Important:** Measuring heap usage before and after traversal does not measure peak memory. Garbage collection can also make the difference misleading.

For more reliable memory profiling:

- Run algorithms in isolated processes.
- Measure peak memory over the entire run.
- Use Node.js heap profiling tools.
- Compare implementations with identical inputs.
- Consider `--expose-gc` for controlled experiments, while remembering that forced GC changes normal runtime behavior.

### **Browser performance monitoring**

For browser-based JavaScript, you can use:

```javascript
const startTimeMs = performance.now();

// Run traversal here.

const durationMs = performance.now() - startTimeMs;

console.log("Execution time:", durationMs);
```

Browser memory APIs vary by browser and are not universally available. Avoid relying on non-standard memory measurements for production decisions.

### **Complexity comparison**

| Algorithm | Time     | Auxiliary space |
| --------- | -------- | --------------- |
| Zigzag    | O(R × C) | O(1)            |
| Spiral    | O(R × C) | O(1)            |
| Diagonal  | O(R × C) | O(min(R,C))     |

All three visit every matrix element exactly once.

**Interview takeaway:** Big-O complexity tells us how an algorithm scales. Benchmarking tells us how it performs in a particular runtime and environment. Both are important.

## **Final senior interview revision**

| Question                      | Important concept                         |
| ----------------------------- | ----------------------------------------- |
| 1. Reusable traversal utility | Strategy pattern + generators             |
| 2. Parallel row fetching      | Concurrency + ordered buffering           |
| 3. Duplicate/missing chunks   | Idempotency + sequence IDs                |
| 4. Retry/checkpoint recovery  | Exponential backoff + durable checkpoints |
| 5. Performance measurement    | Benchmarking + memory profiling           |

## **Additional interview questions**

1. How would you implement a generic `MatrixIterator` class with `next()`, `return()`, and `Symbol.iterator`?
2. How would you implement backpressure when the matrix producer is faster than the consumer?
3. How would you prevent memory growth when parallel requests finish out of order?
4. How would you resume traversal from a particular row and column rather than a complete row?
5. How would you build a React matrix visualizer that highlights each traversal step without causing unnecessary re-renders?

**My recommendation for interview preparation:** Focus especially on Questions 2, 3, and 4. They test more than algorithms: they assess asynchronous JavaScript, concurrency control, data consistency, and fault-tolerant system design.

# **Advanced Matrix Traversal – 5 Senior JavaScript Interview Questions**

These questions cover iterator protocols, backpressure, concurrency, resumability, and React rendering performance.

We'll use this matrix:

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
```

## **1. How would you implement a generic&#x20;**`MatrixIterator`**&#x20;class with&#x20;**`next()`**,&#x20;**`return()`**, and&#x20;**`Symbol.iterator`**?**

### **Problem statement**

Create a reusable iterator that supports different traversal modes:

- Zigzag
- Spiral
- Diagonal

It should implement the JavaScript iterator protocol.

An iterator's `next()` returns:

```javascript
{ value: 10, done: false }
```

When traversal finishes:

```javascript
{ value: undefined, done: true }
```

### **Implementation**

```javascript
class MatrixIterator {
  constructor(matrix, mode = "zigzag") {
    this.matrix = matrix;
    this.mode = mode;
    this.iterator = this.createIterator();
    this.closed = false;
  }

  *createIterator() {
    const matrix = this.matrix;

    if (this.mode === "zigzag") {
      for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
        const currentRow = matrix[rowIndex];

        if (rowIndex % 2 === 0) {
          for (const cellValue of currentRow) {
            yield cellValue;
          }
        } else {
          for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
            yield currentRow[columnIndex];
          }
        }
      }
    } else if (this.mode === "spiral") {
      if (!matrix.length || !matrix[0].length) return;

      let topRow = 0;
      let bottomRow = matrix.length - 1;
      let leftColumn = 0;
      let rightColumn = matrix[0].length - 1;

      while (topRow <= bottomRow && leftColumn <= rightColumn) {
        for (let columnIndex = leftColumn; columnIndex <= rightColumn; columnIndex++) {
          yield matrix[topRow][columnIndex];
        }
        topRow++;

        for (let rowIndex = topRow; rowIndex <= bottomRow; rowIndex++) {
          yield matrix[rowIndex][rightColumn];
        }
        rightColumn--;

        if (topRow <= bottomRow) {
          for (let columnIndex = rightColumn; columnIndex >= leftColumn; columnIndex--) {
            yield matrix[bottomRow][columnIndex];
          }
          bottomRow--;
        }

        if (leftColumn <= rightColumn) {
          for (let rowIndex = bottomRow; rowIndex >= topRow; rowIndex--) {
            yield matrix[rowIndex][leftColumn];
          }
          leftColumn++;
        }
      }
    } else if (this.mode === "diagonal") {
      if (!matrix.length || !matrix[0].length) return;

      const rowCount = matrix.length;
      const columnCount = matrix[0].length;

      for (let diagonalIndex = 0; diagonalIndex < rowCount + columnCount - 1; diagonalIndex++) {
        const diagonalElements = [];

        const startRowIndex = Math.max(0, diagonalIndex - columnCount + 1);
        const endRowIndex = Math.min(rowCount - 1, diagonalIndex);

        for (let rowIndex = startRowIndex; rowIndex <= endRowIndex; rowIndex++) {
          diagonalElements.push(matrix[rowIndex][diagonalIndex - rowIndex]);
        }

        if (diagonalIndex % 2 === 0) {
          diagonalElements.reverse();
        }

        yield* diagonalElements;
      }
    } else {
      throw new Error(`Unsupported mode: ${this.mode}`);
    }
  }

  next() {
    if (this.closed) {
      return { value: undefined, done: true };
    }

    const nextStep = this.iterator.next();

    if (nextStep.done) {
      this.closed = true;
    }

    return nextStep;
  }

  return() {
    this.closed = true;

    if (this.iterator.return) {
      this.iterator.return();
    }

    return { value: undefined, done: true };
  }

  [Symbol.iterator]() {
    return this;
  }
}
```

### **Usage**

```javascript
const matrixIterator = new MatrixIterator(matrix, "zigzag");

console.log(matrixIterator.next());
console.log(matrixIterator.next());
console.log(matrixIterator.next());
```

Output:

```javascript
{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
```

Use `for...of`:

```javascript
const spiralIterator = new MatrixIterator(matrix, "spiral");

for (const cellValue of spiralIterator) {
  console.log(cellValue);
}
```

Early termination:

```javascript
const zigzagIterator = new MatrixIterator(matrix);

console.log(zigzagIterator.next());

zigzagIterator.return();

console.log(zigzagIterator.next());
// { value: undefined, done: true }
```

### **Important interview concepts**

| Method            | Responsibility            |
| ----------------- | ------------------------- |
| `next()`          | Returns the next element  |
| `return()`        | Closes the iterator       |
| `Symbol.iterator` | Makes the object iterable |

**Complexity:** O(N) total traversal time, O(1) auxiliary space for zigzag and spiral. Diagonal traversal temporarily stores one diagonal.

The class is a single-pass iterator: once consumed, it does not automatically restart.

## **2. How would you implement backpressure when the matrix producer is faster than the consumer?**

### **Problem statement**

Imagine:

- Producer generates 1,000 matrix elements per second.
- Consumer processes only 100 elements per second.

If the producer continues without waiting, queued elements accumulate and memory grows.

### **Solution: Bounded asynchronous queue**

Backpressure means the producer must wait when the queue reaches its capacity.

Matrix ProducerBounded QueueQueue full?Add elementWait for consumerMatrix ConsumerProcess elementRelease queue capacityNoYes

### **Implementation**

```javascript
class AsyncQueue {
  constructor(capacity = 10) {
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new RangeError("Capacity must be positive");
    }

    this.capacity = capacity;
    this.bufferedValues = [];
    this.waitingReaders = [];
    this.waitingWriters = [];
    this.closed = false;
  }

  async enqueue(itemValue) {
    if (this.closed) {
      throw new Error("Queue is closed");
    }

    // Deliver directly to a waiting consumer.
    if (this.waitingReaders.length > 0) {
      this.waitingReaders.shift().resolve({
        value: itemValue,
        done: false,
      });
      return;
    }

    // Wait until space becomes available.
    while (this.bufferedValues.length >= this.capacity && !this.closed) {
      await new Promise((resolve, reject) => {
        this.waitingWriters.push({ resolve, reject });
      });
    }

    if (this.closed) {
      throw new Error("Queue is closed");
    }

    this.bufferedValues.push(itemValue);
  }

  async dequeue() {
    if (this.bufferedValues.length > 0) {
      const itemValue = this.bufferedValues.shift();

      this.waitingWriters.shift()?.resolve();

      return { value: itemValue, done: false };
    }

    if (this.closed) {
      return { value: undefined, done: true };
    }

    return new Promise((resolve) => {
      this.waitingReaders.push({ resolve });
    });
  }

  close() {
    this.closed = true;

    for (const waitingReader of this.waitingReaders) {
      waitingReader.resolve({ value: undefined, done: true });
    }

    this.waitingReaders = [];

    for (const waitingWriter of this.waitingWriters) {
      waitingWriter.reject(new Error("Queue closed"));
    }

    this.waitingWriters = [];
  }

  [Symbol.asyncIterator]() {
    return this;
  }

  async next() {
    return this.dequeue();
  }

  async return() {
    this.close();

    return { value: undefined, done: true };
  }
}
```

### **Usage**

```javascript
async function produceMatrixValues(boundedQueue, matrix) {
  try {
    for (const currentRow of matrix) {
      for (const cellValue of currentRow) {
        await boundedQueue.enqueue(cellValue);
      }
    }
  } finally {
    boundedQueue.close();
  }
}

async function consumeMatrixValues(boundedQueue) {
  for await (const cellValue of boundedQueue) {
    console.log("Processing:", cellValue);

    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}

async function runBoundedQueueExample() {
  const boundedQueue = new AsyncQueue(5);

  await Promise.all([
    produceMatrixValues(boundedQueue, matrix),
    consumeMatrixValues(boundedQueue),
  ]);
}

runBoundedQueueExample();
```

### **Why does this work?**

- The queue stores at most five pending values.
- The producer waits when the queue is full.
- The consumer releases capacity after reading an item.
- The producer resumes when capacity becomes available.

**Complexity:**

- Enqueue: O(1) amortized in the usual queue model.
- Dequeue: O(1) amortized in the usual queue model.
- Queue memory: O(capacity).

For a production queue, use a linked-list or deque implementation instead of `Array.shift()`, which can require shifting remaining elements.

**Production considerations:** This example illustrates normal backpressure. A production implementation should also propagate consumer failures to the producer, support cancellation, and guarantee that pending producers are rejected when the queue closes.

## **3. How would you prevent memory growth when parallel requests finish out of order?**

### **Problem statement**

Suppose we fetch rows concurrently:

```plaintext
Row 0: takes 10 seconds
Row 1: takes 1 second
Row 2: takes 2 seconds
Row 3: takes 1 second
```

Rows 1, 2, and 3 finish before row 0.

If we keep launching more requests, completed rows accumulate in memory while waiting for row 0.

This is called **head-of-line blocking**.

### **Solution: Bounded sliding window**

Only allow a fixed number of rows ahead of the next row to process.

For example, with a window size of 3:

```plaintext
Next row to process: 0

Allowed requests: 0, 1, 2

Row 1 finishes → buffer row 1
Row 2 finishes → buffer row 2
Window is full → do not request row 3 yet

Row 0 finishes → process 0, 1, 2
Next window: 3, 4, 5
```

### **Implementation**

```javascript
async function* streamOrderedRows({ totalRows, fetchRow, concurrency = 3 }) {
  if (!Number.isInteger(totalRows) || totalRows < 0) {
    throw new RangeError("Invalid totalRows");
  }

  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new RangeError("Invalid concurrency");
  }

  let nextRowToProcess = 0;

  while (nextRowToProcess < totalRows) {
    const windowEndRow = Math.min(totalRows, nextRowToProcess + concurrency);

    // Fetch only the current bounded window.
    const rowRequests = [];

    for (let rowId = nextRowToProcess; rowId < windowEndRow; rowId++) {
      rowRequests.push(Promise.resolve().then(() => fetchRow(rowId)));
    }

    // Results retain input order, regardless of completion order.
    const fetchedRows = await Promise.all(rowRequests);

    for (let offsetIndex = 0; offsetIndex < fetchedRows.length; offsetIndex++) {
      const rowId = nextRowToProcess + offsetIndex;
      const currentRow = fetchedRows[offsetIndex];

      if (!Array.isArray(currentRow)) {
        throw new Error(`Invalid row ${rowId}`);
      }

      if (rowId % 2 === 0) {
        for (const cellValue of currentRow) {
          yield cellValue;
        }
      } else {
        for (let columnIndex = currentRow.length - 1; columnIndex >= 0; columnIndex--) {
          yield currentRow[columnIndex];
        }
      }
    }

    nextRowToProcess = windowEndRow;
  }
}
```

### **Usage**

```javascript
async function fetchRow(rowId) {
  const matrixRows = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [10, 11, 12],
  ];

  await new Promise((resolve) => setTimeout(resolve, Math.random() * 1000));

  return matrixRows[rowId];
}

async function runOrderedRowStream() {
  for await (const cellValue of streamOrderedRows({
    totalRows: 4,
    fetchRow,
    concurrency: 2,
  })) {
    console.log(cellValue);
  }
}

runOrderedRowStream();
```

### **Why use&#x20;**`Promise.all()`**?**

`Promise.all()` preserves the order of its input promises, not their completion order.

For example:

```javascript
const orderedRows = await Promise.all([fetchRow(0), fetchRow(1), fetchRow(2)]);
```

Even if row 2 finishes first, `orderedRows[0]` still belongs to row 0.

### **Complexity**

Let:

- `R` = number of rows.
- `C` = maximum columns.
- `W` = concurrency window.

| Metric                      | Complexity                       |
| --------------------------- | -------------------------------- |
| Total traversal             | O(R × C)                         |
| Maximum concurrent requests | W                                |
| Buffered row memory         | O(W × C)                         |
| Output storage              | O(1) when consumed incrementally |

**Senior interview takeaway:** Bounded concurrency alone is not enough. You also need bounded buffering. A sliding window controls both.

## **4. How would you resume traversal from a particular row and column rather than a complete row?**

### **Problem statement**

Suppose traversal stops after processing:

```plaintext
Row 1, Column 2
```

We want to resume from the next element without processing earlier elements again.

For zigzag traversal, the cursor must account for the direction of each row.

### **Solution: Cursor-based iterator**

Represent progress with:

```javascript
{
  row: 1,
  col: 1
}
```

This means the next element to process is at row 1, column 1.

### **Implementation**

```javascript
class ResumableZigzagIterator {
  constructor(matrix, cursor = { row: 0, col: 0 }) {
    this.matrix = matrix;

    this.row = cursor.row;
    this.col = cursor.col;

    this.validateCursor();
  }

  validateCursor() {
    if (
      !Number.isInteger(this.row) ||
      !Number.isInteger(this.col) ||
      this.row < 0 ||
      this.row > this.matrix.length
    ) {
      throw new RangeError("Invalid cursor");
    }

    if (this.row < this.matrix.length) {
      const currentRow = this.matrix[this.row] ?? [];

      const direction = this.row % 2 === 0 ? 1 : -1;

      const isValidColumn =
        direction === 1
          ? this.col >= 0 && this.col <= currentRow.length
          : this.col < currentRow.length && this.col >= -1;

      if (!isValidColumn) {
        throw new RangeError("Invalid column cursor");
      }
    } else if (this.col !== 0) {
      throw new RangeError("Invalid completed cursor");
    }
  }

  next() {
    while (this.row < this.matrix.length) {
      const currentRow = this.matrix[this.row] ?? [];

      if (this.row % 2 === 0) {
        if (this.col < currentRow.length) {
          const cellValue = currentRow[this.col];
          this.col++;

          return {
            value: cellValue,
            done: false,
          };
        }
      } else {
        if (this.col >= 0 && this.col < currentRow.length) {
          const cellValue = currentRow[this.col];
          this.col--;

          return {
            value: cellValue,
            done: false,
          };
        }
      }

      // Move to the next row.
      this.row++;

      if (this.row < this.matrix.length) {
        const nextRow = this.matrix[this.row] ?? [];

        this.col = this.row % 2 === 0 ? 0 : nextRow.length - 1;
      }
    }

    return {
      value: undefined,
      done: true,
    };
  }

  getCheckpoint() {
    return {
      row: this.row,
      col: this.col,
    };
  }

  [Symbol.iterator]() {
    return this;
  }
}
```

### **Usage**

```javascript
const zigzagIterator = new ResumableZigzagIterator(matrix);

console.log(zigzagIterator.next()); // 1
console.log(zigzagIterator.next()); // 2
console.log(zigzagIterator.next()); // 3

const checkpoint = zigzagIterator.getCheckpoint();

console.log(checkpoint);
// { row: 0, col: 3 }
```

Resume:

```javascript
const resumedIterator = new ResumableZigzagIterator(matrix, checkpoint);

console.log([...resumedIterator]);
```

Output:

```javascript
[4, 8, 7, 6, 5, 9, 10, 11, 12, 16, 15, 14, 13];
```

### **Important checkpoint detail**

A checkpoint should represent the **next element to process**, not the last element already processed.

This avoids ambiguity when restarting.

For production, also store:

```javascript
{
  row: 1,
  col: 2,
  traversalMode: "zigzag",
  matrixVersion: "v1"
}
```

Why `matrixVersion`?

If the underlying matrix changes between stopping and resuming, the same row and column might refer to different data.

**Complexity:**

- Resume initialization: O(1).
- Each `next()`: O(1) amortized.
- Checkpoint storage: O(1).

**Interview takeaway:** A resumable iterator needs a serializable cursor that captures the exact next position and traversal state.

## **5. How would you build a React matrix visualizer that highlights each traversal step without causing unnecessary re-renders?**

### **Problem statement**

Build a React component that:

1. Displays a matrix.
2. Traverses it in zigzag order.
3. Highlights the current cell.
4. Supports Play, Pause, Next, and Reset.
5. Avoids re-rendering every cell unnecessarily.

### **Architecture**

Traversal AlgorithmCurrent PositionReact StateMatrix GridMemoized Matrix CellPlay / Pause / NextAnimation Controller

### **Step 1: Create the traversal function**

Instead of storing the complete traversal result, generate coordinates.

```javascript
function getZigzagPositions(matrix) {
  const zigzagPositions = [];

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const columnCount = matrix[rowIndex].length;

    if (rowIndex % 2 === 0) {
      for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
        zigzagPositions.push({ row: rowIndex, col: columnIndex });
      }
    } else {
      for (let columnIndex = columnCount - 1; columnIndex >= 0; columnIndex--) {
        zigzagPositions.push({ row: rowIndex, col: columnIndex });
      }
    }
  }

  return zigzagPositions;
}
```

### **Step 2: Create a memoized cell component**

```javascript
import React from "react";

const MatrixCell = React.memo(function MatrixCell({ value, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 50,
        height: 50,
        border: "1px solid #999",
        background: isActive ? "#facc15" : "#fff",
        color: "#111",
      }}
    >
      {value}
    </button>
  );
});
```

`React.memo` prevents a cell from re-rendering when its props have not changed.

### **Step 3: Build the visualizer**

```javascript
import React, { useState, useEffect, useMemo, useCallback } from "react";

const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
];

function getZigzagPositions(matrix) {
  const zigzagPositions = [];

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const columnCount = matrix[rowIndex].length;

    if (rowIndex % 2 === 0) {
      for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
        zigzagPositions.push({ row: rowIndex, col: columnIndex });
      }
    } else {
      for (let columnIndex = columnCount - 1; columnIndex >= 0; columnIndex--) {
        zigzagPositions.push({ row: rowIndex, col: columnIndex });
      }
    }
  }

  return zigzagPositions;
}

const MatrixCell = React.memo(function MatrixCell({ value, isActive }) {
  return (
    <div
      style={{
        width: 50,
        height: 50,
        display: "grid",
        placeItems: "center",
        border: "1px solid #999",
        background: isActive ? "#facc15" : "#fff",
        color: "#111",
      }}
    >
      {value}
    </div>
  );
});

export default function MatrixVisualizer() {
  const zigzagPositions = useMemo(() => getZigzagPositions(matrix), []);

  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleNextStep = useCallback(() => {
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, zigzagPositions.length - 1));
  }, [zigzagPositions.length]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex(-1);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    if (currentIndex >= zigzagPositions.length - 1) {
      setIsPlaying(false);
      return;
    }

    const stepTimerId = setTimeout(() => {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }, 500);

    return () => clearTimeout(stepTimerId);
  }, [isPlaying, currentIndex, zigzagPositions.length]);

  return (
    <div>
      <h2>Matrix Zigzag Visualizer</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 50px)",
          gap: 4,
        }}
      >
        {matrix.map((currentRow, rowIndex) =>
          currentRow.map((cellValue, columnIndex) => {
            const activePosition = zigzagPositions[currentIndex];

            const isCurrentCellActive =
              activePosition?.row === rowIndex &&
              activePosition?.col === columnIndex;

            return (
              <MatrixCell
                key={`${rowIndex}-${columnIndex}`}
                value={cellValue}
                isActive={isCurrentCellActive}
              />
            );
          }),
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={() => setIsPlaying(true)} disabled={isPlaying}>
          Play
        </button>

        <button onClick={() => setIsPlaying(false)}>Pause</button>

        <button onClick={handleNextStep} disabled={currentIndex >= zigzagPositions.length - 1}>
          Next
        </button>

        <button onClick={handleReset}>Reset</button>
      </div>

      <p>
        Current step: {currentIndex + 1} / {zigzagPositions.length}
      </p>
    </div>
  );
}
```

### **Step 4: Understand the performance optimization**

**What happens when the active cell changes?**

Suppose the current cell changes from `(0, 0)` to `(0, 1)`.

- Previous cell receives `isActive={false}`.
- New cell receives `isActive={true}`.
- Other cells receive unchanged props.
- `React.memo` can skip rendering the unchanged cells.

This reduces unnecessary cell component renders.

### **Senior-level performance improvements**

| Technique               | Benefit                                               |
| ----------------------- | ----------------------------------------------------- |
| `React.memo`            | Avoids unchanged cell renders                         |
| `useMemo`               | Avoids recalculating traversal positions              |
| `useCallback`           | Stabilizes event handler references                   |
| `requestAnimationFrame` | Synchronizes animation updates with browser rendering |
| Virtualization          | Renders only visible cells in huge matrices           |
| CSS classes             | Avoids creating complex inline styles repeatedly      |
| `useRef`                | Stores animation handles without triggering renders   |

### **Important: Very large matrices**

For a matrix with 100,000 cells, rendering every cell is expensive.

Use a virtualization library such as `react-window` or an equivalent grid virtualization solution.

Also consider:

- Keep the active coordinate in state.
- Keep animation IDs and timers in refs.
- Update React state at a controlled visual frequency.
- Use CSS for visual transitions.
- Avoid generating a new complete traversal array on every render.

**Complexity:**

- Generating positions: O(N) time and O(N) space.
- Updating the active coordinate: O(1).
- Rendering without virtualization: O(N) initial rendering.
- Rendering with virtualization: approximately O(V), where V is the number of visible cells.

## **Final interview revision**

| Question                 | Main concept                 | Important skill      |
| ------------------------ | ---------------------------- | -------------------- |
| 1. MatrixIterator        | Iterator protocol            | JavaScript internals |
| 2. Backpressure          | Bounded async queue          | Async programming    |
| 3. Out-of-order requests | Sliding window               | Concurrency          |
| 4. Resume traversal      | Serializable cursor          | Fault tolerance      |
| 5. React visualizer      | Memoization + virtualization | React performance    |

## **Important corrections and edge cases**

Two details worth remembering from these implementations:

1. The resumable iterator should normalize its cursor to `{ row: matrix.length, col: 0 }` when traversal finishes. This ensures its final checkpoint can be restored.
2. A bounded queue must propagate consumer errors and cancellation to the producer. Otherwise, a producer could remain waiting indefinitely.

**Most important senior interview takeaway:** These problems test whether you can combine algorithms with real application concerns: memory limits, asynchronous execution, recovery, and rendering performance.
