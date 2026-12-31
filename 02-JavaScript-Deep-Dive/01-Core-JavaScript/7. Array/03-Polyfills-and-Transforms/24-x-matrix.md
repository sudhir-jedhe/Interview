# implementing a function to check if a given square matrix is an X-Matrix

### implementing a function to check if a given square matrix is an X-Matrix

// An X-Matrix has the following conditions:

// All the elements in the diagonals of the matrix are non-zero.
// All other elements are 0. javascript

```js
function isXMatrix(matrix) {
    const n = matrix.length;

    // Check diagonals
    for (let i = 0; i < n; i++) {
        if (matrix[i][i] === 0) {
            return false; // Diagonal element is zero
        }
    }

    // Check non-diagonal elements
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i !== j && matrix[i][j] !== 0) {
                return false; // Non-diagonal element is non-zero
            }
        }
    }

    return true; // All conditions satisfied
}

// Test cases
const matrix1 = [
    [1, 0, 0],
    [0, 2, 0],
    [0, 0, 3]
];
console.log(isXMatrix(matrix1)); // Output: true

const matrix2 = [
    [1, 0, 0],
    [0, 0, 0],
    [0, 0, 3]
];
console.log(isXMatrix(matrix2)); // Output: false



# **X-Matrix – JavaScript Interview Explanation**

Your implementation is partially correct, but there is **one important missing condition**: an X-Matrix has **two diagonals**, not just the primary diagonal.

The two diagonals are:

1. Primary diagonal: `i === j`
2. Secondary diagonal: `i + j === n - 1`

All elements belonging to either diagonal must be non-zero. Every other element must be zero.

## **1. Correct implementation – Nested loops**

```javascript
function isXMatrix(matrix) {
    const n = matrix.length;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {

            const isDiagonal =
                i === j || i + j === n - 1;

            if (isDiagonal && matrix[i][j] === 0) {
                return false;
            }

            if (!isDiagonal && matrix[i][j] !== 0) {
                return false;
            }
        }
    }

    return true;
}
```

## **2. Dry run**

Consider this matrix:

```javascript
const matrix = [
    [2, 0, 3],
    [0, 5, 0],
    [7, 0, 9]
];
```

**Matrix diagonal positions**

# **2**

Diagonal

# **0**

Other

# **3**

Diagonal

# **0**

Other

# **5**

Diagonal

# **0**

Other

# **7**

Diagonal

# **0**

Other

# **9**

Diagonal

Green

Primary or secondary diagonal

| Position        | Value | Condition          | Result |
| --------------- | ----- | ------------------ | ------ |
| (0,0)           | 2     | Primary diagonal   | Valid  |
| (0,2)           | 3     | Secondary diagonal | Valid  |
| (1,1)           | 5     | Both diagonals     | Valid  |
| (2,0)           | 7     | Secondary diagonal | Valid  |
| (2,2)           | 9     | Primary diagonal   | Valid  |
| Other positions | 0     | Must be zero       | Valid  |

Output:

```javascript
true
```

## **3. Alternative approach – Check both diagonals separately**

This approach is easier to understand because it separates diagonal and non-diagonal validation.

```javascript
function isXMatrix(matrix) {
    const n = matrix.length;

    // Check both diagonals
    for (let i = 0; i < n; i++) {
        if (matrix[i][i] === 0 ||
            matrix[i][n - 1 - i] === 0) {
            return false;
        }
    }

    // Check remaining elements
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i !== j && i + j !== n - 1) {
                if (matrix[i][j] !== 0) {
                    return false;
                }
            }
        }
    }

    return true;
}
```

## **4. Alternative approach – Single loop**

We can also use one loop over all matrix positions using a flattened index.

```javascript
function isXMatrix(matrix) {
    const n = matrix.length;

    for (let index = 0; index < n * n; index++) {
        const i = Math.floor(index / n);
        const j = index % n;

        const isDiagonal =
            i === j || i + j === n - 1;

        if (isDiagonal !== (matrix[i][j] !== 0)) {
            return false;
        }
    }

    return true;
}
```

This is useful for understanding how a 2D matrix can be traversed using a single index.

## **5. Important interview questions**

**Q1. Why do we use&#x20;**`i + j === n - 1`**?**

Because the secondary diagonal starts at the top-right corner and ends at the bottom-left corner.

For a 4 × 4 matrix:

| Position | i + j |
| -------- | ----- |
| (0,3)    | 3     |
| (1,2)    | 3     |
| (2,1)    | 3     |
| (3,0)    | 3     |

Since `n - 1 = 3`, all these positions belong to the secondary diagonal.

**Q2. What happens at the center of an odd-sized matrix?**

The center element belongs to both diagonals.

For a 3 × 3 matrix:

```javascript
matrix[1][1]
```

It is checked only once in the nested-loop approach, which is perfectly fine.

**Q3. What is the time and space complexity?**

| Complexity      | Value |
| --------------- | ----- |
| Time            | O(n²) |
| Auxiliary space | O(1)  |

We examine at most all `n × n` elements and use only a fixed number of variables.

**Q4. Can we solve this without nested loops?**

Yes. We can check the two diagonals in O(n) and then check the remaining elements in O(n²). However, every matrix element still needs to be validated, so O(n²) is optimal for a general matrix.

**Q5. Does the function work for rectangular matrices?**

No. An X-Matrix is defined as a square matrix. A production-ready implementation should validate that every row has exactly `n` elements.

## **6. Edge cases to test**

```javascript
// 1. Valid 1x1 matrix
console.log(isXMatrix([[5]])); // true

// 2. Invalid 1x1 matrix
console.log(isXMatrix([[0]])); // false

// 3. Valid 2x2 matrix
console.log(isXMatrix([
    [1, 2],
    [3, 4]
])); // true

// 4. Invalid non-diagonal element
console.log(isXMatrix([
    [1, 5, 2],
    [0, 3, 0],
    [4, 0, 6]
])); // false

// 5. Invalid secondary diagonal
console.log(isXMatrix([
    [1, 0, 0],
    [0, 2, 0],
    [3, 0, 4]
])); // false
```

**Best approach for interviews:** Use the nested-loop solution from Section 1. It checks both diagonal conditions in one pass, is easy to explain, and has optimal O(n²) time and O(1) auxiliary space.
