***2Darray.md***

Certainly! Here's the full code for each of the functions described earlier:

### 1. **`initialize2DArray(width, height, val = null)`**

```javascript
const initialize2DArray = (width, height, val = null) =>
  Array.from({ length: height }).map(() =>
    Array.from({ length: width }).fill(val)
  );

// Example usage:
console.log(initialize2DArray(2, 2, 0)); // [[0, 0], [0, 0]]
```

---

### 2. **`initializeNDArray(val, ...args)`**

```javascript
const initializeNDArray = (val, ...args) =>
  args.length === 0
    ? val
    : Array.from({ length: args[0] }).map(() =>
        initializeNDArray(val, ...args.slice(1))
      );

// Example usage:
console.log(initializeNDArray(1, 3)); // [1, 1, 1]
console.log(initializeNDArray(5, 2, 2, 2)); // [[[5, 5], [5, 5]], [[5, 5], [5, 5]]]
```

---

### 3. **`initializeMapped2DArray(width, height, mapFn = () => null)`**

```javascript
const initializeMapped2DArray = (width, height, mapFn = () => null) =>
  Array.from({ length: height }).map((_, i) =>
    Array.from({ length: width }).map((_, j) => mapFn(i, j))
  );

// Example usage:
console.log(initializeMapped2DArray(2, 2, (x, y) => `(${x}, ${y})`));
// [['(0, 0)', '(0, 1)'], ['(1, 0)', '(1, 1)']]
```

---

### 4. **`initializeSkewed2DArray(heigh, widthFn = () => h, mapFn = () => null)`**

```javascript
const initializeSkewed2DArray = (heigh, widthFn = () => h, mapFn = () => null) =>
  Array.from({ length: heigh }, (_, i) =>
    Array.from({ length: widthFn(i) }).map((_, j) => mapFn(i, j))
  );

// Example usage:
console.log(initializeSkewed2DArray(5, i => i + 1, (x, y) => x * y));
// [[0], [0, 1], [0, 2, 4], [0, 3, 6, 9], [0, 4, 8, 12, 16]]
```

---

### Explanation

1. **`initialize2DArray(2, 2, 0)`**:
   - Creates a 2x2 array where all elements are `0`.
   - Output: `[[0, 0], [0, 0]]`.

2. **`initializeNDArray(1, 3)`**:
   - Creates a 1-dimensional array with 3 elements, each initialized to `1`.
   - Output: `[1, 1, 1]`.

3. **`initializeNDArray(5, 2, 2, 2)`**:
   - Creates a 3-dimensional array with size `2x2x2`, each initialized to `5`.
   - Output: `[[[5, 5], [5, 5]], [[5, 5], [5, 5]]]`.

4. **`initializeMapped2DArray(2, 2, (x, y) => \`(${x}, ${y})\`)`**:
   - Creates a 2x2 array with each element being a string with its row and column indices.
   - Output: `[['(0, 0)', '(0, 1)'], ['(1, 0)', '(1, 1)']]`.

5. **`initializeSkewed2DArray(5, i => i + 1, (x, y) => x * y)`**:
   - Creates a skewed 2D array where the number of elements in each row increases with the row index and each element is the product of row and column indices.
   - Output: `[[0], [0, 1], [0, 2, 4], [0, 3, 6, 9], [0, 4, 8, 12, 16]]`.

These functions are flexible and can be used to generate multi-dimensional arrays with customized dimensions and initial values.

Manipulating multidimensional arrays (2D grids, 3D matrices, spatial coordinates) in JavaScript requires careful memory management, functional immutability, and index calculations.

---

## 1. Creating Multidimensional Arrays

### ❌ The Common Pitfall: `.fill()` Reference Bug

Passing an array or object into `.fill()` assigns the **same memory reference** to every row. Modifying one cell mutates the entire column across all rows.

```javascript
// ❌ BAD: All rows point to the SAME array in memory!
const grid = new Array(3).fill(new Array(3).fill(0));

grid[0][0] = 99;
console.log(grid[1][0]); // 99 (Unintended mutation!)

```

---

### ✅ Safe 2D Matrix Creation

Use `Array.from()` to execute a fresh factory callback for every row, ensuring independent memory allocations.

```javascript
// Creates a 3x4 grid initialized with zeros
function create2DArray(rows, cols, initialValue = 0) {
  return Array.from({ length: rows }, () => 
    new Array(cols).fill(initialValue)
  );
}

const grid2D = create2DArray(3, 4, 0);
grid2D[0][0] = 99;

console.log(grid2D[1][0]); // 0 (Rows are completely independent)

```

---

### ✅ Safe 3D Matrix Creation

For 3D volumes (width $\times$ height $\times$ depth), nest `Array.from()` calls or use a recursive generator.

```javascript
// Creates a 3x3x3 cube
function create3DArray(dimX, dimY, dimZ, initialValue = 0) {
  return Array.from({ length: dimX }, () =>
    Array.from({ length: dimY }, () =>
      new Array(dimZ).fill(initialValue)
    )
  );
}

const cube = create3DArray(3, 3, 3, 0);
cube[0][1][2] = 42;

console.log(cube[0][1][2]); // 42
console.log(cube[1][1][2]); // 0

```

---

## 2. Iterating & Transforming Matrices

### Traversing 2D Grids

Avoid manual nested `for` loops when transforming data. Use `.map()` to return a fresh 2D array or `.forEach()` for inspection.

```javascript
const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// Double every value immutably
const doubledGrid = grid.map(row => 
  row.map(cell => cell * 2)
);

console.log(doubledGrid[0]); // [2, 4, 6]

```

### Transposing a Matrix (Rows $\leftrightarrow$ Columns)

Flipping a matrix along its main diagonal is a common task in image processing and game development:

```javascript
function transpose(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  
  return Array.from({ length: cols }, (_, colIndex) =>
    Array.from({ length: rows }, (_, rowIndex) => matrix[rowIndex][colIndex])
  );
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6]
];

console.log(transpose(matrix));
// Output:
// [ [ 1, 4 ], 
//   [ 2, 5 ], 
//   [ 3, 6 ] ]

```

---

## 3. Immutable Matrix State Updates

In frameworks like React or Redux, mutating nested array cells directly disables shallow equality checks and causes rendering bugs.

```javascript
const originalGrid = [
  [0, 0],
  [0, 0]
];

// Immutably updating cell (1, 0) to value 7
function updateCell2D(grid, targetRow, targetCol, newValue) {
  return grid.map((row, rIdx) => {
    if (rIdx !== targetRow) return row; // Preserve untouched row references
    
    return row.with(targetCol, newValue); // ES2023 non-mutating element replacement
  });
}

const updatedGrid = updateCell2D(originalGrid, 1, 0, 7);

console.log(updatedGrid[1][0]);    // 7
console.log(originalGrid[1][0]);   // 0 (Original preserved)
console.log(originalGrid[0] === updatedGrid[0]); // true (Reference preserved for unchanged rows)

```

---

## 4. Performance Optimization: Flat 1D Buffers

In high-performance domains (WebGL, physics engines, game grids), nested arrays (`arr[x][y][z]`) incur heavy pointer-chasing overhead and garbage collection penalties.

### 1D Array Mapping Formula

You can store a 2D or 3D grid inside a single contiguous 1D array or `TypedArray` (e.g., `Float32Array`, `Uint8Array`) using index arithmetic:

| Dimension                | Index Formula                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------- |
| **2D Index** (`x, y`)    | $\text{index} = (y \times \text{width}) + x$                                                |
| **3D Index** (`x, y, z`) | $\text{index} = (z \times \text{width} \times \text{height}) + (y \times \text{width}) + x$ |

### High-Performance 2D Grid Implementation

```javascript
class FlatGrid2D {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    // Uses contiguous memory allocation (e.g., Float64Array or Int32Array)
    this.data = new Int32Array(width * height);
  }

  get(x, y) {
    return this.data[y * this.width + x];
  }

  set(x, y, value) {
    this.data[y * this.width + x] = value;
  }
}

const grid = new FlatGrid2D(100, 100);
grid.set(45, 82, 999);

console.log(grid.get(45, 82)); // 999

```

---

## Summary Best Practices

1. **Never use `new Array(r).fill([])**` to build nested matrices—rows will share references.
2. **Use `Array.from()**` for clean, independent multidimensional creation.
3. **Use `.map()` and `row.with(col, value)**` for immutable matrix state updates in UI frameworks.
4. **Use 1D `TypedArray` buffers** with coordinate arithmetic for performance-critical games, WebGL, or massive grid simulations.

Below is a production-ready, fully-typed generic `Matrix2D<T>` class in TypeScript. It supports clean instantiation, immutable updates, rotation, transposition, slicing, and boundary checks.

---

### Implementation

```typescript
export class Matrix2D<T> implements Iterable<[x: number, y: number, value: T]> {
  public readonly width: number;
  public readonly height: number;
  private readonly data: T[][];

  constructor(width: number, height: number, initialValue: T | ((x: number, y: number) => T)) {
    if (width <= 0 || height <= 0) {
      throw new Error("Matrix dimensions must be positive integers.");
    }

    this.width = width;
    this.height = height;

    this.data = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) =>
        typeof initialValue === "function"
          ? (initialValue as (x: number, y: number) => T)(x, y)
          : initialValue
      )
    );
  }

  /**
   * Creates a Matrix2D instance from an existing 2D array.
   */
  public static from2DArray<T>(array: T[][]): Matrix2D<T> {
    const height = array.length;
    if (height === 0) {
      throw new Error("Cannot create matrix from an empty array.");
    }
    const width = array[0].length;
    if (width === 0) {
      throw new Error("Cannot create matrix with 0 columns.");
    }

    return new Matrix2D<T>(width, height, (x, y) => {
      if (array[y].length !== width) {
        throw new Error(`Inconsistent row width at row index ${y}.`);
      }
      return array[y][x];
    });
  }

  /** Checks if the given coordinate is within bounds. */
  public inBounds(x: number, y: number): boolean {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }

  /** Gets the value at coordinate (x, y). Returns undefined if out of bounds. */
  public get(x: number, y: number): T | undefined {
    if (!this.inBounds(x, y)) return undefined;
    return this.data[y][x];
  }

  /** Sets the value at coordinate (x, y) in-place. Throws error if out of bounds. */
  public set(x: number, y: number, value: T): this {
    if (!this.inBounds(x, y)) {
      throw new RangeError(`Coordinates (${x}, ${y}) are out of bounds for matrix size ${this.width}x${this.height}.`);
    }
    this.data[y][x] = value;
    return this;
  }

  /** Returns a new Matrix2D with the value updated at (x, y) without mutating the original. */
  public with(x: number, y: number, value: T): Matrix2D<T> {
    if (!this.inBounds(x, y)) {
      throw new RangeError(`Coordinates (${x}, ${y}) are out of bounds.`);
    }

    return new Matrix2D<T>(this.width, this.height, (currX, currY) => {
      if (currX === x && currY === y) return value;
      return this.data[currY][currX];
    });
  }

  /** Retrieves an entire row at index y as a new array. */
  public getRow(y: number): T[] | undefined {
    if (y < 0 || y >= this.height) return undefined;
    return [...this.data[y]];
  }

  /** Retrieves an entire column at index x as a new array. */
  public getColumn(x: number): T[] | undefined {
    if (x < 0 || x >= this.width) return undefined;
    return this.data.map(row => row[x]);
  }

  /** Applies a mapping function to transform elements into a new Matrix2D<U>. */
  public map<U>(fn: (value: T, x: number, y: number) => U): Matrix2D<U> {
    return new Matrix2D<U>(this.width, this.height, (x, y) => fn(this.data[y][x], x, y));
  }

  /** Transposes the matrix (swaps rows and columns). */
  public transpose(): Matrix2D<T> {
    return new Matrix2D<T>(this.height, this.width, (x, y) => this.data[x][y]);
  }

  /** Rotates the matrix 90 degrees clockwise. */
  public rotateClockwise(): Matrix2D<T> {
    return new Matrix2D<T>(this.height, this.width, (x, y) => {
      const origX = y;
      const origY = this.height - 1 - x;
      return this.data[origY][origX];
    });
  }

  /** Extracts a sub-matrix from the current matrix. */
  public subMatrix(startX: number, startY: number, width: number, height: number): Matrix2D<T> {
    if (!this.inBounds(startX, startY) || !this.inBounds(startX + width - 1, startY + height - 1)) {
      throw new RangeError("Sub-matrix boundaries exceed matrix bounds.");
    }
    return new Matrix2D<T>(width, height, (x, y) => this.data[startY + y][startX + x]);
  }

  /** Returns a 2D array representation (shallow copy). */
  public to2DArray(): T[][] {
    return this.data.map(row => [...row]);
  }

  /** Iterates over each element in row-major order: [x, y, value]. */
  public *[Symbol.iterator](): Iterator<[x: number, y: number, value: T]> {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        yield [x, y, this.data[y][x]];
      }
    }
  }
}

```

---

### Usage Example

```typescript
// 1. Initialize a 3x3 matrix using a factory function
const matrix = new Matrix2D<number>(3, 3, (x, y) => y * 3 + x + 1);

console.log(matrix.to2DArray());
/*
[
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]
*/

// 2. Immutable transformation with .map()
const doubled = matrix.map(val => val * 2);
console.log(doubled.get(0, 0)); // 2

// 3. Rotate 90 degrees clockwise
const rotated = matrix.rotateClockwise();
console.log(rotated.to2DArray());
/*
[
  [7, 4, 1],
  [8, 5, 2],
  [9, 6, 3]
]
*/

// 4. Use with for...of loops (symbol iterator)
for (const [x, y, value] of matrix) {
  if (value === 5) {
    console.log(`Found value 5 at coordinate (${x}, ${y})`);
  }
}

```

*************************

# **2D Arrays in JavaScript – Senior Developer Interview Notes**

Your `2Darray.md` covers several important topics: multidimensional array creation, reference handling, matrix transformations, immutability, and TypeScript matrix implementation.

Here are the important corrections, explanations, and practical interview questions to add to your notes.

## **1. Important corrections in your existing code**

### **Correction 1:&#x20;**`initializeSkewed2DArray`

Your function has a typo: `heigh` and an incorrect default parameter reference to `h`.

**Correct implementation:**

```javascript
const initializeSkewed2DArray = (
  height,
  widthFn = () => 1,
  mapFn = () => null
) =>
  Array.from({ length: height }, (_, i) =>
    Array.from(
      { length: widthFn(i) },
      (_, j) => mapFn(i, j)
    )
  );
```

### **Correction 2:&#x20;**`initialize2DArray`**&#x20;and object references**

Your implementation is safe for primitive values but can create shared references when `val` is an object.

```javascript
const initialize2DArray = (width, height, val = null) =>
  Array.from({ length: height }, () =>
    Array.from({ length: width }, () =>
      typeof val === "object" && val !== null
        ? structuredClone(val)
        : val
    )
  );

const result = initialize2DArray(2, 2, { value: 0 });

result[0][0].value = 100;

console.log(result[0][1].value); // 0
```

Note: This example assumes `val` is structured-cloneable.

### **Correction 3: Matrix2D validation**

Your TypeScript class should validate integer dimensions, not just positive dimensions.

```typescript
if (
  !Number.isInteger(width) ||
  !Number.isInteger(height) ||
  width <= 0 ||
  height <= 0
) {
  throw new Error("Dimensions must be positive integers.");
}
```

Also, your `subMatrix()` method should validate positive width and height before checking boundaries.

## **2. Important 2D array operations**

Consider this matrix:

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
```

**Original matrix**

# **1**

# **2**

# **3**

# **4**

# **5**

# **6**

# **7**

# **8**

# **9**

3 rows × 3 columns

### **A. Find an element**

```javascript
function findElement(matrix, target) {
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === target) {
        return { row: i, col: j };
      }
    }
  }

  return null;
}

console.log(findElement(matrix, 5));
// { row: 1, col: 1 }
```

Time complexity: O(rows × columns).

### **B. Sum all elements**

```javascript
const sum = matrix.reduce(
  (total, row) =>
    total + row.reduce((a, b) => a + b, 0),
  0
);

console.log(sum); // 45
```

### **C. Find diagonal elements**

```javascript
function diagonalSum(matrix) {
  let sum = 0;

  for (let i = 0; i < matrix.length; i++) {
    sum += matrix[i][i];
  }

  return sum;
}

console.log(diagonalSum(matrix)); // 15
```

### **D. Rotate matrix 90 degrees clockwise**

```javascript
function rotateMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  return Array.from({ length: cols }, (_, col) =>
    Array.from(
      { length: rows },
      (_, row) => matrix[rows - 1 - row][col]
    )
  );
}

console.log(rotateMatrix(matrix));
```

Output:

```javascript
[
  [7, 4, 1],
  [8, 5, 2],
  [9, 6, 3]
]
```

## **3. Real-world React scenario: Cinema seat booking**

Suppose a cinema has a 2D seat arrangement.

- `0` means available.
- `1` means booked.
- User selects a seat.
- The UI should update without mutating the original matrix.

```javascript
import { useState } from "react";

function CinemaSeats() {
  const [seats, setSeats] = useState([
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
  ]);

  const bookSeat = (rowIndex, colIndex) => {
    setSeats(prev =>
      prev.map((row, r) =>
        r === rowIndex
          ? row.map((seat, c) =>
              c === colIndex ? 1 : seat
            )
          : row
      )
    );
  };

  return (
    <div>
      {seats.map((row, r) => (
        <div key={r}>
          {row.map((seat, c) => (
            <button
              key={c}
              disabled={seat === 1}
              onClick={() => bookSeat(r, c)}
            >
              {seat === 1 ? "Booked" : "Available"}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default CinemaSeats;
```

**Senior interview discussion:** This implementation handles local UI state. In a real booking system, the backend must also validate seat availability atomically to prevent two users from booking the same seat.

## **4. Senior JavaScript interview questions – 2D arrays**

These are useful additions to your interview preparation.

| #   | Interview question                                          |
| --- | ----------------------------------------------------------- |
| 1   | How do you create a 2D array dynamically in JavaScript?     |
| 2   | Why is `Array(3).fill([])` dangerous?                       |
| 3   | What is the difference between `Array.from()` and `fill()`? |
| 4   | How do you convert a 2D array into a 1D array?              |
| 5   | How do you transpose a matrix?                              |
| 6   | How do you rotate a matrix 90 degrees clockwise?            |
| 7   | How do you rotate a matrix 90 degrees anticlockwise?        |
| 8   | How do you find the sum of diagonal elements?               |
| 9   | How do you find the largest element in each row?            |
| 10  | How do you search an element in a sorted matrix?            |
| 11  | How do you update one cell immutably in React?              |
| 12  | How do you compare two matrices?                            |
| 13  | How do you implement matrix multiplication?                 |
| 14  | How do you traverse a matrix in spiral order?               |
| 15  | When would you use TypedArray instead of nested arrays?     |

## **5. Practice: Predict the output**

**2D Array coding quiz**

4/4 answered

**1. What is the output?**

const arr = new Array(2).fill([]);\
arr[0].push(10);\
console.log(arr);

[[10], []]

[[10], [10]]

[[], []]

**Incorrect – Both positions reference the same inner array.**

**2. What is the output?**

const matrix = [[1, 2], [3, 4]];\
const result = matrix.map(row => [...row]);\
result[0][0] = 99;\
console.log(matrix[0][0]);

99

1

undefined

**Incorrect – Each row is copied, so changing the copied row does not change the original.**

**3. What is the output?**

const matrix = [[1, 2, 3], [4, 5, 6]];\
console.log(matrix[1][2]);

5

6

3

**Incorrect – Row index 1 is [4, 5, 6], and column index 2 is 6.**

**4. What is the time complexity of traversing every element in a 2D matrix?**

for (let i = 0; i < rows; i++) {\
&#x20; for (let j = 0; j < cols; j++) {\
&#x20;   console.log(matrix[i][j]);\
&#x20; }\
}

O(rows + cols)

O(rows × cols)

O(rows²) always

**Incorrect – Every cell is visited once.**

# **0/4 correct**

Retry quiz

**My recommendation:** For senior React interviews, pay particular attention to shared references in nested arrays, immutable cell updates, matrix transformations, and time/space complexity. These topics frequently combine JavaScript fundamentals with practical React state-management problems.

# **2D Array and Matrix – 15 JavaScript Interview Answers**

These answers include practical JavaScript examples and important points to explain in a senior React developer interview.

## **1. How do you create a 2D array dynamically in JavaScript?**

Use `Array.from()` to create independent rows.

```javascript
const rows = 3;
const cols = 4;

const matrix = Array.from({ length: rows }, () =>
  Array(cols).fill(0)
);

console.log(matrix);
```

Output:

```javascript
[
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0]
]
```

For dynamically generated values:

```javascript
const matrix = Array.from({ length: 3 }, (_, row) =>
  Array.from({ length: 4 }, (_, col) => row + col)
);
```

## **2. Why is&#x20;**`Array(3).fill([])`**&#x20;dangerous?**

Because `fill()` assigns the same array reference to every position.

```javascript
const matrix = Array(3).fill([]);

matrix[0].push(10);

console.log(matrix);
// [[10], [10], [10]]
```

**Shared reference**

All three rows point to one shared array.

**Correct approach:**

```javascript
const matrix = Array.from({ length: 3 }, () => []);
```

Each row now has its own reference.

## **3. What is the difference between&#x20;**`Array.from()`**&#x20;and&#x20;**`fill()`**?**

| Feature    | `Array.from()`                 | `fill()`                      |
| ---------- | ------------------------------ | ----------------------------- |
| Purpose    | Creates an array               | Fills existing array          |
| Callback   | Supports mapping callback      | No mapping callback           |
| References | Can create independent objects | Reuses the supplied reference |
| Use case   | Dynamic initialization         | Filling with primitive values |

Example:

```javascript
const a = Array(3).fill(0);

const b = Array.from({ length: 3 }, (_, i) => i);

console.log(a); // [0, 0, 0]
console.log(b); // [0, 1, 2]
```

## **4. How do you convert a 2D array into a 1D array?**

Use `flat()`.

```javascript
const matrix = [
  [1, 2],
  [3, 4],
  [5, 6]
];

const result = matrix.flat();

console.log(result);
// [1, 2, 3, 4, 5, 6]
```

Alternative using `reduce()`:

```javascript
const result = matrix.reduce(
  (acc, row) => acc.concat(row),
  []
);
```

For nested arrays with more than two levels:

```javascript
const result = matrix.flat(Infinity);
```

## **5. How do you transpose a matrix?**

Transpose means converting rows into columns.

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6]
];

const transpose = matrix[0].map((_, col) =>
  matrix.map(row => row[col])
);

console.log(transpose);
// [
//   [1, 4],
//   [2, 5],
//   [3, 6]
// ]
```

**Transpose visualization**

Original (2 × 3)

**1**

**2**

**3**

**4**

**5**

**6**

Transposed (3 × 2)

**1**

**4**

**2**

**5**

**3**

**6**

**Complexity:** O(rows × columns).

## **6. How do you rotate a matrix 90 degrees clockwise?**

First transpose the matrix, then reverse every row.

```javascript
function rotateClockwise(matrix) {
  const transposed = matrix[0].map((_, col) =>
    matrix.map(row => row[col])
  );

  return transposed.map(row => row.reverse());
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(rotateClockwise(matrix));

// [
//   [7, 4, 1],
//   [8, 5, 2],
//   [9, 6, 3]
// ]
```

## **7. How do you rotate a matrix 90 degrees anticlockwise?**

Transpose the matrix, then reverse the order of rows.

```javascript
function rotateAnticlockwise(matrix) {
  const transposed = matrix[0].map((_, col) =>
    matrix.map(row => row[col])
  );

  return transposed.reverse();
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(rotateAnticlockwise(matrix));

// [
//   [3, 6, 9],
//   [2, 5, 8],
//   [1, 4, 7]
// ]
```

Both rotation examples return a new matrix and assume a non-empty rectangular matrix.

## **8. How do you find the sum of diagonal elements?**

For a square matrix:

- Primary diagonal: `row === col`
- Secondary diagonal: `row + col === n - 1`

```javascript
function diagonalSum(matrix) {
  const n = matrix.length;

  let primary = 0;
  let secondary = 0;

  for (let i = 0; i < n; i++) {
    primary += matrix[i][i];
    secondary += matrix[i][n - 1 - i];
  }

  return {
    primary,
    secondary,
    total: primary + secondary -
      (n % 2 === 1 ? matrix[Math.floor(n / 2)][Math.floor(n / 2)] : 0)
  };
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(diagonalSum(matrix));
// { primary: 15, secondary: 15, total: 25 }
```

The center element is subtracted once because it belongs to both diagonals.

## **9. How do you find the largest element in each row?**

Use `Math.max()` with the spread operator.

```javascript
const matrix = [
  [1, 5, 3],
  [9, 2, 6],
  [4, 8, 7]
];

const result = matrix.map(row => Math.max(...row));

console.log(result);
// [5, 9, 8]
```

For very large rows, use a loop to avoid argument limits:

```javascript
const result = matrix.map(row =>
  row.reduce((max, value) => Math.max(max, value), -Infinity)
);
```

## **10. How do you search an element in a sorted matrix?**

If every row is sorted in ascending order and every column is sorted in ascending order, start from the top-right corner.

```javascript
function searchMatrix(matrix, target) {
  if (!matrix.length || !matrix[0].length) return false;

  let row = 0;
  let col = matrix[0].length - 1;

  while (row < matrix.length && col >= 0) {
    const value = matrix[row][col];

    if (value === target) return true;

    if (value > target) {
      col--;
    } else {
      row++;
    }
  }

  return false;
}

const matrix = [
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9]
];

console.log(searchMatrix(matrix, 6)); // true
```

**Why top-right?**

- If the current value is too large, eliminate its column.
- If the current value is too small, eliminate its row.

Time: O(rows + columns)

## **11. How do you update one cell immutably in React?**

Use `map()` to create a new outer array and a new array for the updated row.

```javascript
import { useState } from "react";

function Matrix() {
  const [matrix, setMatrix] = useState([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]);

  const updateCell = (rowIndex, colIndex, value) => {
    setMatrix(prev =>
      prev.map((row, r) =>
        r === rowIndex
          ? row.map((cell, c) =>
              c === colIndex ? value : cell
            )
          : row
      )
    );
  };

  return (
    <div>
      <button onClick={() => updateCell(1, 1, 100)}>
        Update cell
      </button>

      <pre>{JSON.stringify(matrix, null, 2)}</pre>
    </div>
  );
}
```

**Important interview point:**

- Never directly mutate React state.
- Create new references for changed levels.
- Unchanged rows can retain their references through structural sharing.

## **12. How do you compare two matrices?**

Check dimensions and compare every corresponding element.

```javascript
function areMatricesEqual(a, b) {
  if (a.length !== b.length) return false;

  for (let i = 0; i < a.length; i++) {
    if (a[i].length !== b[i].length) return false;

    for (let j = 0; j < a[i].length; j++) {
      if (!Object.is(a[i][j], b[i][j])) {
        return false;
      }
    }
  }

  return true;
}

console.log(
  areMatricesEqual(
    [[1, 2], [3, 4]],
    [[1, 2], [3, 4]]
  )
); // true
```

**Complexity:** O(rows × columns).

This is a shallow element comparison. If cells contain objects, compare their contents separately.

## **13. How do you implement matrix multiplication?**

Matrix multiplication is possible when:

- Matrix A has dimensions `m × n`.
- Matrix B has dimensions `n × p`.
- The number of columns in A equals the number of rows in B.

The resulting matrix has dimensions `m × p`.

A

2

1

3

4

0

2

×

B

5

2

1

4

3

7

\=

AB

20292622

\\(\left(AB\right)\_{11}=(2\cdot 5)+(1\cdot 1)+(3\cdot 3)=20\\)

Row

12

Column

12

Give feedback

```javascript
function multiplyMatrices(A, B) {
  if (!A.length || !B.length || A[0].length !== B.length) {
    throw new Error("Invalid matrix dimensions");
  }

  const rows = A.length;
  const cols = B[0].length;
  const common = B.length;

  const result = Array.from({ length: rows }, () =>
    Array(cols).fill(0)
  );

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      for (let k = 0; k < common; k++) {
        result[i][j] += A[i][k] * B[k][j];
      }
    }
  }

  return result;
}

const A = [
  [1, 2],
  [3, 4]
];

const B = [
  [5, 6],
  [7, 8]
];

console.log(multiplyMatrices(A, B));

// [
//   [19, 22],
//   [43, 50]
// ]
```

**Complexity:** O(m × n × p).

## **14. How do you traverse a matrix in spiral order?**

Use four boundaries:

- `top`
- `bottom`
- `left`
- `right`

Move through the outer boundary, then shrink it and repeat.

```javascript
function spiralOrder(matrix) {
  if (!matrix.length || !matrix[0].length) return [];

  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  const result = [];

  while (top <= bottom && left <= right) {
    // Left to right
    for (let i = left; i <= right; i++) {
      result.push(matrix[top][i]);
    }
    top++;

    // Top to bottom
    for (let i = top; i <= bottom; i++) {
      result.push(matrix[i][right]);
    }
    right--;

    // Right to left
    if (top <= bottom) {
      for (let i = right; i >= left; i--) {
        result.push(matrix[bottom][i]);
      }
      bottom--;
    }

    // Bottom to top
    if (left <= right) {
      for (let i = bottom; i >= top; i--) {
        result.push(matrix[i][left]);
      }
      left++;
    }
  }

  return result;
}

console.log(spiralOrder([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]));

// [1, 2, 3, 6, 9, 8, 7, 4, 5]
```

Time: O(rows × columns)

## **15. When would you use TypedArray instead of nested arrays?**

Use TypedArrays when working with large amounts of numeric data and memory-efficient storage is important.

| Feature     | Nested arrays            | TypedArrays                         |
| ----------- | ------------------------ | ----------------------------------- |
| Data types  | Mixed values             | Specific numeric types              |
| Memory      | More overhead            | Compact storage                     |
| Dimensions  | Naturally nested         | Usually flat                        |
| Flexibility | High                     | Fixed element type                  |
| Use cases   | General application data | Images, audio, numerical processing |

Example using `Uint8Array`:

```javascript
const rows = 3;
const cols = 3;

const matrix = new Uint8Array(rows * cols);

// Set value at row 1, column 2
matrix[1 * cols + 2] = 100;

// Read value
console.log(matrix[1 * cols + 2]); // 100
```

Index formula:

\\[ index = row \times columns + column \\]

**Use cases:**

- Image pixel processing.
- Audio and video data.
- Large numerical grids.
- WebGL and canvas operations.

## **Important senior-level interview follow-ups**

1. How would you handle an empty or ragged 2D array?
2. How would you rotate a square matrix in place without creating another matrix?
3. How would you optimize rendering a matrix containing 10,000 cells in React?
4. How would you implement virtual scrolling for a large grid?
5. How would you prevent unnecessary re-renders when only one cell changes?
6. How would you implement undo and redo for matrix updates?
7. How would you handle concurrent updates to the same matrix cell?
8. How would you validate matrix dimensions before multiplication?

**Interview tip:** Be ready to explain the algorithm, time complexity, space complexity, edge cases, and whether your implementation mutates the original matrix. These details distinguish a senior-level answer from a basic coding answer.

I can also provide coding exercises with input/output examples for these 15 matrix problems.

# **Senior React Interview – 8 Advanced 2D Array Scenarios**

These questions test more than JavaScript syntax. A strong senior-level answer should cover correctness, performance, memory usage, edge cases, and React rendering behavior.

## **1. How would you handle an empty or ragged 2D array?**

A **ragged array** is a 2D array where rows have different lengths.

Example:

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9]
];
```

First decide whether your application supports ragged arrays or requires a rectangular matrix.

**Option A: Validate a rectangular matrix**

```javascript
function isRectangularMatrix(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0) {
    return false;
  }

  if (!Array.isArray(matrix[0])) return false;

  const cols = matrix[0].length;

  return matrix.every(
    row => Array.isArray(row) && row.length === cols
  );
}
```

**Option B: Support ragged arrays**

Use nested loops and check each row's length:

```javascript
function sumMatrix(matrix) {
  let sum = 0;

  for (const row of matrix) {
    if (!Array.isArray(row)) continue;

    for (const value of row) {
      if (typeof value === "number") {
        sum += value;
      }
    }
  }

  return sum;
}
```

**Interview point:** Do not assume `matrix[0].length` represents every row unless rectangular dimensions have been validated.

## **2. How would you rotate a square matrix in place without creating another matrix?**

For a square matrix, use two operations:

1. Transpose the matrix.
2. Reverse each row.

```javascript
function rotate90Clockwise(matrix) {
  const n = matrix.length;

  // Validate square matrix
  if (!matrix.every(row => Array.isArray(row) && row.length === n)) {
    throw new Error("Matrix must be square");
  }

  // Transpose in place
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] =
        [matrix[j][i], matrix[i][j]];
    }
  }

  // Reverse each row in place
  for (const row of matrix) {
    row.reverse();
  }

  return matrix;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

rotate90Clockwise(matrix);

console.log(matrix);

// [
//   [7, 4, 1],
//   [8, 5, 2],
//   [9, 6, 3]
// ]
```

**Rotation process**

Original

1

2

3

4

5

6

7

8

9

After rotation

7

4

1

8

5

2

9

6

3

- Time complexity: O(n²).
- Auxiliary space: O(1), excluding implementation-level temporary swap values.
- Important: This mutates the original matrix. Do not use it directly on React state.

## **3. How would you optimize rendering a matrix containing 10,000 cells in React?**

Rendering all 10,000 cells can cause unnecessary DOM work, especially when the matrix updates frequently.

I would apply these optimizations:

1. **Virtualization:** Render only visible rows and columns.
2. **React.memo:** Prevent unchanged cells from rendering again.
3. **Stable keys:** Use row and column identifiers.
4. **Stable callbacks:** Use `useCallback` where it prevents meaningful prop changes.
5. **Immutable updates:** Replace only the changed row and outer matrix.
6. **Avoid unnecessary calculations:** Use `useMemo` for expensive derived values when appropriate.

Example cell component:

```javascript
import React from "react";

const MatrixCell = React.memo(function MatrixCell({
  value,
  row,
  col,
  onUpdate
}) {
  return (
    <input
      value={value}
      onChange={e =>
        onUpdate(row, col, Number(e.target.value))
      }
    />
  );
});
```

Parent component:

```javascript
import React, { useCallback, useState } from "react";

function MatrixGrid() {
  const [matrix, setMatrix] = useState(() =>
    Array.from({ length: 100 }, () =>
      Array(100).fill(0)
    )
  );

  const updateCell = useCallback((row, col, value) => {
    setMatrix(previous =>
      previous.map((currentRow, r) =>
        r === row
          ? currentRow.map((cell, c) =>
              c === col ? value : cell
            )
          : currentRow
      )
    );
  }, []);

  return (
    <div>
      {matrix.map((row, rowIndex) => (
        <div key={rowIndex}>
          {row.map((value, colIndex) => (
            <MatrixCell
              key={`${rowIndex}-${colIndex}`}
              value={value}
              row={rowIndex}
              col={colIndex}
              onUpdate={updateCell}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
```

Because unchanged rows retain their references and `updateCell` is stable, memoized cells with unchanged props can skip rendering.

**Senior-level point:** `React.memo` does not solve excessive DOM size. For very large grids, virtualization is usually more important.

## **4. How would you implement virtual scrolling for a large grid?**

Virtual scrolling renders only the rows currently visible in the viewport, plus a small buffer.

Suppose:

- Total rows: 10,000
- Viewport height: 400px
- Row height: 40px
- Visible rows: approximately 10

Instead of rendering 10,000 rows, render only the visible rows and a few extra rows.

**Virtual scrolling concept**

Rows above viewport — not rendered

Top spacer

Visible rows

Row 101

Row 102

Row 103

Row 104

Bottom spacer

Rows below viewport — not rendered

A simple fixed-row-height implementation:

```javascript
import { useState } from "react";

const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 400;
const OVERSCAN = 3;

function VirtualGrid({ matrix }) {
  const [scrollTop, setScrollTop] = useState(0);

  const totalRows = matrix.length;

  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN
  );

  const visibleCount =
    Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) +
    OVERSCAN * 2;

  const endIndex = Math.min(
    totalRows,
    startIndex + visibleCount
  );

  const visibleRows = matrix.slice(startIndex, endIndex);

  return (
    <div
      style={{
        height: VIEWPORT_HEIGHT,
        overflowY: "auto"
      }}
      onScroll={e => setScrollTop(e.currentTarget.scrollTop)}
    >
      <div
        style={{
          height: startIndex * ROW_HEIGHT
        }}
      />

      {visibleRows.map((row, index) => (
        <div
          key={startIndex + index}
          style={{
            height: ROW_HEIGHT,
            display: "flex"
          }}
        >
          {row.map((cell, colIndex) => (
            <div key={colIndex} style={{ minWidth: 60 }}>
              {cell}
            </div>
          ))}
        </div>
      ))}

      <div
        style={{
          height: (totalRows - endIndex) * ROW_HEIGHT
        }}
      />
    </div>
  );
}
```

This example virtualizes rows, not columns. A grid with thousands of columns may also need column virtualization.

**Complexity:** Rendering work becomes approximately O(visible rows × columns), rather than O(total rows × columns).

For production applications, I would consider a mature virtualization library such as `react-window` or TanStack Virtual rather than maintaining all scrolling calculations myself.

## **5. How would you prevent unnecessary re-renders when only one cell changes?**

Use immutable updates with structural sharing and memoized cell components.

```javascript
const updateCell = (rowIndex, colIndex, value) => {
  setMatrix(previous =>
    previous.map((row, r) => {
      if (r !== rowIndex) return row;

      return row.map((cell, c) =>
        c === colIndex ? value : cell
      );
    })
  );
};
```

What happens?

**Reference changes after updating cell [1][1]**

Before

Row 0 → original reference

Row 1 → original reference

Row 2 → original reference

After

Row 0 → same reference

Row 1 → new reference

Row 2 → same reference

Only the outer matrix and the changed row receive new references.

Combine this with `React.memo`:

```javascript
const MatrixRow = React.memo(function MatrixRow({
  row,
  rowIndex,
  onUpdate
}) {
  return (
    <div>
      {row.map((value, colIndex) => (
        <MatrixCell
          key={colIndex}
          value={value}
          row={rowIndex}
          col={colIndex}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
});
```

**Important:** If a row receives a new reference, its row component will render again. Its unchanged memoized cells can still skip rendering if their props remain equal.

## **6. How would you implement undo and redo for matrix updates?**

Maintain three pieces of state:

- `past`: Previous matrix states.
- `present`: Current matrix.
- `future`: States available for redo.

```javascript
const initialState = {
  past: [],
  present: [
    [1, 2],
    [3, 4]
  ],
  future: []
};

function historyReducer(state, action) {
  switch (action.type) {
    case "UPDATE_CELL": {
      const next = state.present.map((row, r) =>
        r === action.row
          ? row.map((cell, c) =>
              c === action.col ? action.value : cell
            )
          : row
      );

      return {
        past: [...state.past, state.present],
        present: next,
        future: []
      };
    }

    case "UNDO": {
      if (!state.past.length) return state;

      const previous = state.past[state.past.length - 1];

      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future]
      };
    }

    case "REDO": {
      if (!state.future.length) return state;

      const next = state.future[0];

      return {
        past: [...state.past, state.present],
        present: next,
        future: state.future.slice(1)
      };
    }

    default:
      return state;
  }
}
```

Use it with `useReducer`:

```javascript
const [state, dispatch] = useReducer(
  historyReducer,
  initialState
);

// Update
dispatch({
  type: "UPDATE_CELL",
  row: 0,
  col: 1,
  value: 100
});

// Undo
dispatch({ type: "UNDO" });

// Redo
dispatch({ type: "REDO" });
```

**Performance consideration:** Storing a full snapshot for every update can consume significant memory for large matrices. For production, consider storing reversible patches containing the changed cell's previous and next values.

## **7. How would you handle concurrent updates to the same matrix cell?**

First identify where the concurrency occurs.

**Scenario A: Multiple updates in one React application**

Use functional state updates so each update works against the latest queued state.

```javascript
function updateCell(row, col, value) {
  setMatrix(previous =>
    previous.map((currentRow, r) =>
      r === row
        ? currentRow.map((cell, c) =>
            c === col ? value : cell
          )
        : currentRow
    )
  );
}
```

Avoid this pattern:

```javascript
// Can use a stale matrix value
setMatrix(
  matrix.map(/* update using captured matrix */)
);
```

**Scenario B: Multiple users editing the same matrix**

Example:

- User A reads cell `[1][1]` as `10`.
- User B also reads it as `10`.
- User A changes it to `20`.
- User B changes it to `30`.

If both changes are accepted without conflict detection, one update may overwrite the other.

A backend can use optimistic concurrency control:

```javascript
{
  row: 1,
  col: 1,
  value: 20,
  expectedVersion: 5
}
```

The server checks the version before applying the update:

```javascript
if (cell.version !== expectedVersion) {
  throw new Error("Conflict: cell was updated");
}

cell.value = newValue;
cell.version++;
```

In a real application, this check and update must happen atomically in the database or transaction.

Possible conflict strategies:

| Strategy                          | Behavior                         |
| --------------------------------- | -------------------------------- |
| Last-write-wins                   | Latest accepted update wins      |
| Optimistic locking                | Reject stale updates             |
| Pessimistic locking               | Lock while editing               |
| Operational transformation / CRDT | Coordinate collaborative changes |

**Senior-level point:** React state updates solve local state consistency. They do not solve distributed data consistency between users.

## **8. How would you validate matrix dimensions before multiplication?**

For matrix multiplication:

- A must be rectangular.
- B must be rectangular.
- Both matrices must contain valid numeric values.
- Number of columns in A must equal number of rows in B.

Example validation function:

```javascript
function validateMatrix(matrix, name) {
  if (!Array.isArray(matrix) || matrix.length === 0) {
    throw new Error(`${name} must not be empty`);
  }

  if (!Array.isArray(matrix[0]) || matrix[0].length === 0) {
    throw new Error(`${name} must have at least one column`);
  }

  const cols = matrix[0].length;

  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== cols) {
      throw new Error(`${name} must be rectangular`);
    }

    if (!row.every(Number.isFinite)) {
      throw new Error(`${name} must contain finite numbers`);
    }
  }

  return {
    rows: matrix.length,
    cols
  };
}

function multiplyMatrices(A, B) {
  const a = validateMatrix(A, "Matrix A");
  const b = validateMatrix(B, "Matrix B");

  if (a.cols !== b.rows) {
    throw new Error(
      "Columns of A must equal rows of B"
    );
  }

  const result = Array.from(
    { length: a.rows },
    () => Array(b.cols).fill(0)
  );

  for (let i = 0; i < a.rows; i++) {
    for (let j = 0; j < b.cols; j++) {
      for (let k = 0; k < a.cols; k++) {
        result[i][j] += A[i][k] * B[k][j];
      }
    }
  }

  return result;
}
```

Example:

```javascript
const A = [
  [1, 2, 3],
  [4, 5, 6]
];

const B = [
  [7, 8],
  [9, 10],
  [11, 12]
];

console.log(multiplyMatrices(A, B));

// [
//   [58, 64],
//   [139, 154]
// ]
```

**Complexity analysis:**

| Operation    | Complexity   |
| ------------ | ------------ |
| Validate A   | O(m × n)     |
| Validate B   | O(n × p)     |
| Multiply     | O(m × n × p) |
| Result space | O(m × p)     |

## **Final interview revision sheet**

| Question              | Key concept                        | Important complexity        |
| --------------------- | ---------------------------------- | --------------------------- |
| Empty/ragged matrix   | Dimension validation               | O(rows × columns)           |
| In-place rotation     | Transpose + reverse                | O(n²)                       |
| 10,000 cells          | Memoization + virtualization       | Depends on visible cells    |
| Virtual scrolling     | Viewport + overscan                | O(visible cells)            |
| Prevent re-renders    | Structural sharing + React.memo    | O(rows) for this update     |
| Undo/redo             | History reducer                    | Snapshot or patch dependent |
| Concurrent updates    | Functional updates + versioning    | Depends on backend strategy |
| Matrix multiplication | Dimension validation + three loops | O(m × n × p)                |

## **Test your understanding**

**Senior React mini assessment**

4/4 answered

**1. Why should you use a functional state update when multiple updates may be queued?**

It prevents all React renders

It works with the latest queued state

It automatically updates the backend

Incorrect – It works with the latest queued state

The updater receives the latest state in React's update queue, avoiding stale captured values.

**2. What is the main benefit of virtualization?**

It reduces the number of DOM elements rendered

It removes the need for React.memo

It makes matrix multiplication faster

Correct

Virtualization renders only the visible portion of a large grid.

**3. What is the auxiliary space complexity of in-place square matrix rotation?**

O(n²)

O(n)

O(1)

Incorrect – O(1)

The matrix is modified directly using swaps and row reversal, requiring constant auxiliary space.

**4. What prevents two users from silently overwriting each other's changes?**

useMemo

Optimistic concurrency control

React.memo

Incorrect – Optimistic concurrency control

The server checks versions or revisions and rejects stale writes.

**Score: 1/4**

Try again

**My recommendation:** For a senior React interview, give extra attention to questions 3–7. They test real application architecture, performance optimization, state management, and multi-user data consistency.
