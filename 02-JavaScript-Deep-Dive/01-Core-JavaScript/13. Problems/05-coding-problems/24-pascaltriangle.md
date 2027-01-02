# generatePascalsTriangle function

You've provided several variations of generating Pascal's Triangle and getting a specific row from Pascal's Triangle, all of which are excellent implementations. Let me go over each implementation in detail and make sure everything is clear.

### 1. **`generatePascalsTriangle` function**

This function generates the entire Pascal's Triangle up to the specified number of rows (`totalRows`). It's a typical approach that builds each row based on the previous one.

#### Code Explanation

```javascript
export function generatePascalsTriangle(totalRows) {
  const triangle = [];

  // Base case: first row containing 1
  triangle.push([1]);

  for (let rowIndex = 1; rowIndex < totalRows; rowIndex++) {
    const currentRow = [];
    const previousRow = triangle[rowIndex - 1];

    // The first and last element of each row is always 1
    currentRow.push(1);

    // Calculate the values based on the previous row
    for (let columnIndex = 1; columnIndex < rowIndex; columnIndex++) {
      currentRow.push(previousRow[columnIndex - 1] + previousRow[columnIndex]);
    }

    currentRow.push(1); // Last element of the row is always 1
    triangle.push(currentRow);
  }

  return triangle;
}
```

#### Explanation

- We start with the first row `[1]`.
- For each subsequent row:
  - We add `1` at the beginning and end (the edges of Pascal’s Triangle).
  - For each middle element, we sum the two adjacent elements from the previous row.

This function returns a 2D array where each inner array is a row of Pascal's Triangle.

#### Example Usage

```javascript
import { generatePascalsTriangle } from "./generatePascalsTriangle.js";

const totalRows = 5;

console.log(generatePascalsTriangle(totalRows));
```

#### Output for `totalRows = 5`

```javascript
[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
```

---

### 2. **`getRow` function**

This function generates only a specific row of Pascal's Triangle given the `rowIndex`.

#### Code Explanation

```javascript
function getRow(rowIndex) {
  let currentRow = [1]; // Initialize the first row
  for (let currentRowIndex = 1; currentRowIndex <= rowIndex; currentRowIndex++) {
    const nextRow = [];
    nextRow.push(1); // First element of each row is always 1
    for (let columnIndex = 1; columnIndex < currentRow.length; columnIndex++) {
      nextRow.push(currentRow[columnIndex - 1] + currentRow[columnIndex]); // Calculate each element based on the previous row
    }
    nextRow.push(1); // Last element of each row is always 1
    currentRow = nextRow; // Update the current row
  }
  return currentRow;
}
```

#### Explanation

- We start with the first row `[1]`.
- We then build the next rows by adding the edge elements (`1` at the beginning and end) and summing the adjacent elements from the previous row.
- This function returns a single row (array) for the given `rowIndex`.

#### Example Usage

```javascript
console.log(getRow(3)); // Output: [1, 3, 3, 1] (4th row of Pascal's Triangle)
console.log(getRow(5)); // Output: [1, 5, 10, 10, 5, 1] (6th row of Pascal's Triangle)
```

> **Output:**

```javascript
[1, 3, 3, 1][(1, 5, 10, 10, 5, 1)];
```

---

### 3. **Optimized `generateTriangle` function**

This implementation uses a more compact approach for generating Pascal's Triangle, utilizing an array and updating it in place.

#### Code Explanation

```javascript
var generateTriangle = function (totalRows) {
  const triangle = [[1]]; // Initialize the triangle with the first row

  for (let rowIndex = 0; rowIndex < totalRows - 1; ++rowIndex) {
    const nextRow = [1]; // New row starts with 1
    for (let columnIndex = 0; columnIndex < triangle[rowIndex].length - 1; ++columnIndex) {
      nextRow.push(triangle[rowIndex][columnIndex] + triangle[rowIndex][columnIndex + 1]); // Calculate the intermediate values
    }
    nextRow.push(1); // Add 1 at the end of the row
    triangle.push(nextRow); // Add the new row to the triangle
  }

  return triangle; // Return the complete triangle
};
```

#### Explanation

- We initialize the triangle with just the first row `[1]`.
- For each subsequent row:
  - We create a new row starting with `1`.
  - The inner loop computes each intermediate value by summing adjacent values from the previous row.
  - Finally, `1` is added to the end of the row.
- The function returns the entire triangle.

#### Example Usage

```javascript
console.log(generateTriangle(5)); // Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]
console.log(generateTriangle(1)); // Output: [[1]]
```

> **Output:**

```javascript
[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]][[1]];
```

---

### 4. **`getRow` optimized in TypeScript**

This function is a more space-efficient way of getting a single row of Pascal's Triangle. It uses a dynamic array and builds the row in-place.

#### Code Explanation

```typescript
function getRow(rowIndex: number): number[] {
  const rowValues: number[] = Array(rowIndex + 1).fill(1); // Initialize the row with 1s
  for (let currentRowIndex = 2; currentRowIndex < rowIndex + 1; ++currentRowIndex) {
    for (let columnIndex = currentRowIndex - 1; columnIndex; --columnIndex) {
      rowValues[columnIndex] += rowValues[columnIndex - 1]; // Update each element based on the previous row
    }
  }
  return rowValues; // Return the final row
}
```

#### Explanation

- We initialize an array `rowValues` of size `rowIndex + 1`, filled with `1`s.
- We then iterate through each row from `2` to `rowIndex` and update the array `rowValues` in place.
  - The inner loop updates `rowValues[columnIndex]` by adding `rowValues[columnIndex - 1]` to it (mimicking the behavior of Pascal's Triangle).
- The function returns the row as an array.

#### Example Usage

```typescript
console.log(getRow(3)); // Output: [1, 3, 3, 1]
console.log(getRow(5)); // Output: [1, 5, 10, 10, 5, 1]
```

> **Output:**

```javascript
[1, 3, 3, 1][(1, 5, 10, 10, 5, 1)];
```

---

### Summary

1. **`generatePascalsTriangle(totalRows)`**: Generates the entire Pascal's Triangle up to the specified number of rows.
2. **`getRow(rowIndex)`**: Returns a specific row of Pascal's Triangle, indexed by `rowIndex`.
3. **Optimized approaches**: The optimized solutions (`generateTriangle` and `getRow`) provide efficient ways of constructing Pascal's Triangle, both in terms of memory and computation time.

These functions provide a variety of ways to generate and retrieve rows from Pascal's Triangle, and all are implemented in a way that is simple to understand and efficient. Let me know if you need further clarifications or improvements!

Here are two ways to implement **Pascal's Triangle** in JavaScript: a **full generator** that creates $N$ rows, and a **utility function** to calculate individual values or rows efficiently.

---

## 1. Pascal's Triangle Generator (All $N$ Rows)

To build Pascal's Triangle up to $N$ rows, each number is the sum of the two numbers directly above it:

$$\text{Triangle}[i][j] = \text{Triangle}[i-1][j-1] + \text{Triangle}[i-1][j]$$

```javascript
/**
 * Generates Pascal's Triangle up to totalRows
 * @param {number} totalRows - Number of rows to generate
 * @returns {number[][]} Nested array representing Pascal's Triangle
 */
function generatePascalsTriangle(totalRows) {
  if (totalRows <= 0) return [];

  const triangle = [[1]]; // First row is always [1]

  for (let rowIndex = 1; rowIndex < totalRows; rowIndex++) {
    const previousRow = triangle[rowIndex - 1];
    const currentRow = [1]; // Row always starts with 1

    for (let columnIndex = 1; columnIndex < rowIndex; columnIndex++) {
      // Sum of the two elements above
      currentRow.push(previousRow[columnIndex - 1] + previousRow[columnIndex]);
    }

    currentRow.push(1); // Row always ends with 1
    triangle.push(currentRow);
  }

  return triangle;
}

// Example Usage:
console.log(generatePascalsTriangle(5));
/*
Output:
[
  [1],
  [1, 1],
  [1, 2, 1],
  [1, 3, 3, 1],
  [1, 4, 6, 4, 1]
]
*/
```

---

## 2. Pascal's Triangle Utility Functions

Instead of generating the whole triangle every time, here are utility functions for common use cases:

### A. Get a Specific Row by Index ($0$-indexed)

Using combination math $\binom{n}{k} = \frac{n!}{k!(n-k)!}$, we can compute a single row in $O(N)$ time and space without generating previous rows:

$$\text{Value at position } k = \text{Previous Value} \times \frac{n - k + 1}{k}$$

```javascript
/**
 * Gets a specific row of Pascal's Triangle (0-indexed)
 * @param {number} rowIndex - Row index (0 = [1], 1 = [1, 1], 2 = [1, 2, 1], etc.)
 * @returns {number[]} The array representing that row
 */
function getPascalRow(rowIndex) {
  const targetRow = [1];
  let currentValue = 1;

  for (let columnIndex = 1; columnIndex <= rowIndex; columnIndex++) {
    currentValue = (currentValue * (rowIndex - columnIndex + 1)) / columnIndex;
    targetRow.push(currentValue);
  }

  return targetRow;
}

console.log(getPascalRow(4)); // [1, 4, 6, 4, 1]
```

---

### B. Get Value at Specific Coordinates $(Row, Column)$

If you want to find a single value at position $(r, c)$ in Pascal's Triangle (1-indexed or 0-indexed):

```javascript
/**
 * Gets a single value from Pascal's Triangle at (rowIndex, columnIndex) - 0-indexed
 * @param {number} rowIndex - Row index
 * @param {number} columnIndex - Column index
 * @returns {number} Value at (rowIndex, columnIndex)
 */
function getPascalValue(rowIndex, columnIndex) {
  if (columnIndex < 0 || columnIndex > rowIndex) return 0;
  if (columnIndex === 0 || columnIndex === rowIndex) return 1;

  let cellValue = 1;
  for (let stepIndex = 0; stepIndex < columnIndex; stepIndex++) {
    cellValue = (cellValue * (rowIndex - stepIndex)) / (stepIndex + 1);
  }

  return cellValue;
}

console.log(getPascalValue(4, 2)); // Output: 6 (3rd item in 5th row)
```

---

### C. Pretty Print Utility (Formatted Output)

Print the triangle in a nice centered format in the console:

```javascript
function printPascalsTriangle(totalRows) {
  const triangle = generatePascalsTriangle(totalRows);
  const maxWidth = triangle[triangle.length - 1].join(" ").length;

  triangle.forEach((currentRow) => {
    const rowText = currentRow.join(" ");
    const padding = " ".repeat(Math.floor((maxWidth - rowText.length) / 2));
    console.log(padding + rowText);
  });
}

printPascalsTriangle(5);
/*
Output:
    1
   1 1
  1 2 1
 1 3 3 1
1 4 6 4 1
*/
```
