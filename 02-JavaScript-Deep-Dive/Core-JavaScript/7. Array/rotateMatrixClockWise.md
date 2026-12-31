***rotateMatrixClockWise.md***

Your implementation for rotating matrices both clockwise and anticlockwise is correct. Let's break down each of the functions for clarity and consider optimizations if needed.

### **Clockwise Rotation (`rotateMatrixClockWise`)**

The clockwise rotation is achieved by moving the elements in a specific pattern:

1. The **top-left** elements are rotated to the **top-right**.
2. The **top-right** elements are moved to the **bottom-right**.
3. The **bottom-right** elements are moved to the **bottom-left**.
4. The **bottom-left** elements are moved to the **top-left**.

Each of these moves happens in a nested loop to handle all the layers of the matrix.

Here is the code:

```javascript
const rotateMatrixClockWise = (arr, N = arr.length) => {
    for (let x = 0; x < N / 2; x++) {
        for (let y = x; y < N - x - 1; y++) {
            // Store the left value
            let temp = arr[x][y];
            
            // Move values from left to top 
            arr[x][y] = arr[N - 1 - y][x];
            
            // Move values from top to right 
            arr[N - 1 - y][x] = arr[N - 1 - x][N - 1 - y];
            
            // Move values from right to bottom 
            arr[N - 1 - x][N - 1 - y] = arr[y][N - 1 - x];
            
            // Move values from bottom to left 
            arr[y][N - 1 - x] = temp;
        }
    }

    return arr;
};

// Example input
const arr = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

console.log(rotateMatrixClockWise(arr));
```

### **Explanation of Steps**

1. The outer loop (`for (let x = 0; x < N / 2; x++)`) loops over the layers of the matrix. For a 4x4 matrix, there are 2 layers to rotate (the outer and the inner layer).
2. The inner loop (`for (let y = x; y < N - x - 1; y++)`) iterates over the elements in each layer.
3. The `temp` variable stores the original value of the top-left element, and the other steps rotate the matrix elements in the four directions, clockwise.

### **Input and Output**

Input:

```javascript
[
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16]
]
```

Output:

```javascript
[
  [13, 9, 5, 1],
  [14, 10, 6, 2],
  [15, 11, 7, 3],
  [16, 12, 8, 4]
]
```

### **Anti-Clockwise Rotation (`rotateMatrixAntiClockWise`)**

The anti-clockwise rotation works in a similar manner but with different directional swaps:

1. The **top-left** elements are moved to the **bottom-left**.
2. The **bottom-left** elements are moved to the **bottom-right**.
3. The **bottom-right** elements are moved to the **top-right**.
4. The **top-right** elements are moved to the **top-left**.

Here's the code for anti-clockwise rotation:

```javascript
const rotateMatrixAntiClockWise = (arr, N = arr.length) => {
    for (let x = 0; x < N / 2; x++) {
        for (let y = x; y < N - x - 1; y++) {
            // Store the right value
            let temp = arr[x][y];

            // Move values from right to top 
            arr[x][y] = arr[y][N - 1 - x];
            
            // Move values from bottom to right 
            arr[y][N - 1 - x] = arr[N - 1 - x][N - 1 - y];
  
            // Move values from left to bottom 
            arr[N - 1 - x][N - 1 - y] = arr[N - 1 - y][x];
 
            // Assign temp to left 
            arr[N - 1 - y][x] = temp;
        }
    }

    return arr;
};

// Example input
const arrAntiClockwise = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

console.log(rotateMatrixAntiClockWise(arrAntiClockwise));
```

### **Explanation of Steps**

1. The outer loop (`for (let x = 0; x < N / 2; x++)`) loops over the layers, similar to the clockwise rotation.
2. The inner loop (`for (let y = x; y < N - x - 1; y++)`) iterates over the elements in each layer.
3. The `temp` variable stores the original value of the top-left element, and the other steps rotate the matrix elements in the four directions, anti-clockwise.

### **Input and Output**

Input:

```javascript
[
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16]
]
```

Output:

```javascript
[
  [4, 8, 12, 16],
  [3, 7, 11, 15],
  [2, 6, 10, 14],
  [1, 5, 9, 13]
]
```

### **Summary**

- Both functions rotate the matrix in different directions: clockwise and anti-clockwise.
- The approach you’ve used is efficient, as it modifies the matrix **in-place** without creating additional matrices, and it works for any `N x N` matrix (assuming a square matrix).
- The overall time complexity is **O(N²)**, as we are iterating through every element in the matrix, which is optimal for this type of operation.

### **Optimizations**

- The provided implementations are already optimal in terms of time complexity. However, if you'd like to improve readability or modularity, consider breaking down the rotation logic into smaller helper functions.

Your clockwise and anti-clockwise rotation algorithms are **correct for square matrices**, and both use an efficient in-place layer-by-layer rotation.

There are a few improvements worth making for senior JavaScript interviews:

1. Avoid accepting `N` separately unless necessary. It can become inconsistent with the actual matrix dimensions.
2. Validate that the matrix is square before rotating.
3. Understand the alternative transpose-and-reverse approach, which is easier to remember.
4. Distinguish in-place rotation from creating a new rotated matrix.

# **1. Clockwise rotation — recommended implementation**

Your four-way swap is correct. Here is a slightly cleaner version:

```javascript
function rotateMatrixClockwise(matrix) {
  const n = matrix.length;

  for (let layer = 0; layer < Math.floor(n / 2); layer++) {
    const first = layer;
    const last = n - 1 - layer;

    for (let i = first; i < last; i++) {
      const offset = i - first;

      const top = matrix[first][i];

      // Left -> Top
      matrix[first][i] = matrix[last - offset][first];

      // Bottom -> Left
      matrix[last - offset][first] =
        matrix[last][last - offset];

      // Right -> Bottom
      matrix[last][last - offset] =
        matrix[i][last];

      // Top -> Right
      matrix[i][last] = top;
    }
  }

  return matrix;
}
```

Example:

```javascript
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16]
];

console.log(rotateMatrixClockwise(matrix));
```

Output:

```javascript
[
  [13, 9, 5, 1],
  [14, 10, 6, 2],
  [15, 11, 7, 3],
  [16, 12, 8, 4]
]
```

# **2. Anti-clockwise rotation**

The same layer-based technique works in the opposite direction.

```javascript
function rotateMatrixAntiClockwise(matrix) {
  const n = matrix.length;

  for (let layer = 0; layer < Math.floor(n / 2); layer++) {
    const first = layer;
    const last = n - 1 - layer;

    for (let i = first; i < last; i++) {
      const offset = i - first;

      const top = matrix[first][i];

      // Right -> Top
      matrix[first][i] = matrix[i][last];

      // Bottom -> Right
      matrix[i][last] = matrix[last][last - offset];

      // Left -> Bottom
      matrix[last][last - offset] =
        matrix[last - offset][first];

      // Top -> Left
      matrix[last - offset][first] = top;
    }
  }

  return matrix;
}
```

Output for the same 4 × 4 input:

```javascript
[
  [4, 8, 12, 16],
  [3, 7, 11, 15],
  [2, 6, 10, 14],
  [1, 5, 9, 13]
]
```

# **3. Alternative approach: Transpose + reverse**

This is one of the most important interview alternatives.

Instead of moving four elements at a time, we perform two operations.

**Clockwise rotation**

**Step 1: Original matrix**

**1**

**2**

**3**

**4**

**5**

**6**

**7**

**8**

**9**

**Step 2: Transpose (rows become columns)**

**1**

**4**

**7**

**2**

**5**

**8**

**3**

**6**

**9**

**Step 3: Reverse each row**

**7**

**4**

**1**

**8**

**5**

**2**

**9**

**6**

**3**

Clockwise result

Implementation:

```javascript
function rotateClockwiseTranspose(matrix) {
  const n = matrix.length;

  // Step 1: Transpose
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] =
        [matrix[j][i], matrix[i][j]];
    }
  }

  // Step 2: Reverse each row
  for (const row of matrix) {
    row.reverse();
  }

  return matrix;
}
```

For anti-clockwise rotation, reverse each row first and then transpose:

```javascript
function rotateAntiClockwiseTranspose(matrix) {
  const n = matrix.length;

  // Step 1: Reverse each row
  for (const row of matrix) {
    row.reverse();
  }

  // Step 2: Transpose
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] =
        [matrix[j][i], matrix[i][j]];
    }
  }

  return matrix;
}
```

Both methods have O(n²) time and O(1) auxiliary space, excluding temporary implementation details of the JavaScript runtime.

# **4. Alternative: Create a new rotated matrix**

Sometimes you should not mutate the original matrix, especially when working with React state or immutable data.

For clockwise rotation:

```javascript
function rotateClockwiseNew(matrix) {
  const n = matrix.length;
  const result = Array.from(
    { length: n },
    () => Array(n)
  );

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      result[col][n - 1 - row] = matrix[row][col];
    }
  }

  return result;
}
```

For anti-clockwise rotation:

```javascript
function rotateAntiClockwiseNew(matrix) {
  const n = matrix.length;
  const result = Array.from(
    { length: n },
    () => Array(n)
  );

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      result[n - 1 - col][row] = matrix[row][col];
    }
  }

  return result;
}
```

The coordinate transformations are worth remembering:

| Rotation       | Original position `(row, col)` becomes |
| -------------- | -------------------------------------- |
| Clockwise      | `(col, n - 1 - row)`                   |
| Anti-clockwise | `(n - 1 - col, row)`                   |
| 180 degrees    | `(n - 1 - row, n - 1 - col)`           |

**Complexity:** O(n²) time and O(n²) additional space.

# **5. Another alternative: Rotate 180 degrees**

A 180-degree rotation is equivalent to reversing the order of all elements.

```javascript
function rotate180(matrix) {
  const n = matrix.length;

  for (let row = 0; row < Math.floor(n / 2); row++) {
    for (let col = 0; col < n; col++) {
      const oppositeRow = n - 1 - row;
      const oppositeCol = n - 1 - col;

      const temp = matrix[row][col];

      matrix[row][col] = matrix[oppositeRow][oppositeCol];
      matrix[oppositeRow][oppositeCol] = temp;
    }
  }

  // Reverse the middle row for odd-sized matrices
  if (n % 2 === 1) {
    const middle = Math.floor(n / 2);

    matrix[middle].reverse();
  }

  return matrix;
}
```

Example:

```javascript
rotate180([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]);
```

Output:

```javascript
[
  [9, 8, 7],
  [6, 5, 4],
  [3, 2, 1]
]
```

# **6. Matrix validation and important edge cases**

Your original code assumes a square matrix. That assumption matters because a rectangular matrix cannot be rotated 90 degrees in-place while retaining its original dimensions.

A reusable validation helper:

```javascript
function validateSquareMatrix(matrix) {
  if (!Array.isArray(matrix)) {
    throw new TypeError("Matrix must be an array");
  }

  const n = matrix.length;

  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== n) {
      throw new Error("Matrix must be square");
    }
  }

  return n;
}
```

Call it at the beginning of your rotation functions.

| Matrix                      | Expected behavior                              |
| --------------------------- | ---------------------------------------------- |
| `[]`                        | Return empty matrix                            |
| `[[1]]`                     | Remains unchanged                              |
| `[[1,2],[3,4]]`             | Rotate normally                                |
| 3 × 3 matrix                | Rotate normally                                |
| 4 × 4 matrix                | Rotate normally                                |
| 2 × 3 matrix                | Reject for square-only in-place implementation |
| Rows with different lengths | Reject                                         |

One additional detail: your algorithms mutate the original matrix. If the matrix is stored in React state, create a new matrix instead of directly modifying the state value.

# **7. Time and space complexity comparison**

Let `n` be the number of rows and columns in an `n × n` matrix.

| Approach                           | Time          | Auxiliary space   | Mutates input? |
| ---------------------------------- | ------------- | ----------------- | -------------- |
| Four-way layer swap                | O(n²)         | O(1)              | Yes            |
| Transpose + reverse                | O(n²)         | O(1)              | Yes            |
| New matrix with coordinate mapping | O(n²)         | O(n²)             | No             |
| Four rotations of 90°              | O(n²) overall | O(1) per rotation | Yes            |

The four-way swap and transpose approaches are both optimal for in-place rotation: every matrix element must participate in the transformation, giving an O(n²) lower bound.

# **8. Senior-level interview questions**

Try answering before revealing the solutions.

**Interview practice**

16/16 revealed

1.Why do we rotate a matrix layer by layer?

A square matrix consists of concentric layers. Each layer can be rotated independently using four-way element swaps.

2.Why does the outer loop run only until Math.floor(n / 2)?

Each iteration processes one outer layer. Once half the layers have been processed, all elements have been covered. An odd-sized matrix has one center element that stays in place.

3.Why does the inner loop stop at last - 1?

The final corner of each layer is already included in another four-way swap. Stopping before last prevents rotating the same group twice.

4.What is a transpose?

A transpose swaps rows and columns. The element at matrix[i][j] moves to matrix[j][i].

5.How do you rotate clockwise using transpose?

Transpose the matrix, then reverse every row.

6.How do you rotate anti-clockwise using transpose?

Reverse every row first, then transpose the matrix.

7.What is the difference between clockwise and anti-clockwise coordinate mapping?

Clockwise maps (row, col) to (col, n - 1 - row). Anti-clockwise maps it to (n - 1 - col, row).

8.Why is the time complexity O(n²)?

An n × n matrix contains n² elements, and the rotation processes each element a constant number of times.

9.Why is the four-way swap considered O(1) auxiliary space?

It uses a fixed number of temporary variables regardless of matrix size.

10.Can a rectangular matrix be rotated 90 degrees?

Yes, but its dimensions become columns × rows. A new matrix is generally needed because the original dimensions cannot hold the rotated shape.

11.How would you rotate a matrix by 180 degrees?

Reverse the order of rows and reverse each row, or swap each element with its opposite position.

12.How would you rotate a matrix by 270 degrees clockwise?

Rotate it 90 degrees anti-clockwise, or rotate it 90 degrees clockwise three times.

13.How would you rotate a matrix by k × 90 degrees?

Normalize k using ((k % 4) + 4) % 4, then perform that many clockwise quarter-turns.

14.What happens to the center element of an odd-sized matrix?

It remains in the same position during a 90-degree rotation.

15.Why should you avoid mutating a matrix stored in React state?

React relies on state identity changes to detect updates. Mutating the existing nested arrays can prevent expected rendering behavior. Create a new matrix instead.

16.How would you test whether a rotation function is correct?

Check known examples, verify dimensions and element preservation, and test that four consecutive clockwise rotations restore the original matrix.

Hide all answers

# **9. Final recommendation**

For a senior JavaScript interview, prepare these three approaches:

1. **Four-way swap:** Best demonstration of in-place matrix manipulation.
2. **Transpose + reverse:** Easiest approach to remember and explain.
3. **Coordinate mapping:** Best when the requirement is to preserve the original matrix.

The key formulas to remember:

- Clockwise: `result[col][n - 1 - row] = matrix[row][col]`
- Anti-clockwise: `result[n - 1 - col][row] = matrix[row][col]`

These coordinate transformations are especially useful in matrix and 2D-array coding interviews.
