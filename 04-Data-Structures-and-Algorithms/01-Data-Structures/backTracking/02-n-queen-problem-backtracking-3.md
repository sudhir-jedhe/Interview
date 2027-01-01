# **N-Queen Problem — Code Review and Optimized JavaScript Solutions**

You have provided two implementations of the N-Queen problem. Both use **DFS + Backtracking**, but the second implementation improves performance by maintaining row and diagonal lookup arrays.

Let's review both and then build an optimized version.

## **1. Problem statement**

Place N queens on an N×N chessboard such that no two queens attack each other.

A queen can attack another queen if they share:

1. The same row.
2. The same column.
3. The same diagonal.

We need to place exactly one queen in each row and column.

**Input:**

```javascript
const N = 4;
```

**Output — one valid arrangement:**

```javascript
[
  [0, 0, 1, 0],
  [1, 0, 0, 0],
  [0, 0, 0, 1],
  [0, 1, 0, 0],
];
```

`1` represents a queen, and `0` represents an empty cell.

[Queens Puzzle. Further Reading & Original Articles If… | by Jed | Medium](https://images.openai.com/static-rsc-4/vHsC275mTlWKvTkrZeYVJfie115vjTh30XHIIohSJJJpA6Z45sMQ58jGfD2wi7Gbe_YmZ_L6gRGBqdTis15FSqLrvOlY9ARYKBStxbisIb5j-lXPlnQFNAkU9qnzL1ykXqO7n74FV2qbLZNoo3LljaQ3GNewPIehDk3PYx5Tjkk?purpose=inline)

[medium.com](https://medium.com/%40bombom7108/queens-puzzle-2051c2ab8dc0?utm_source=chatgpt.com)

There are two distinct solutions for N = 4.

## **2. Review of your first implementation**

Your first implementation uses a board matrix and checks whether a queen can be placed safely.

### **Important code**

```javascript
function isSafe(board, row, col) {
  // Check left side of current row
  for (let i = 0; i < col; i++) {
    if (board[row][i] === 1) return false;
  }

  // Upper-left diagonal
  for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
    if (board[i][j] === 1) return false;
  }

  // Lower-left diagonal
  for (let i = row, j = col; j >= 0 && i < N; i++, j--) {
    if (board[i][j] === 1) return false;
  }

  return true;
}
```

### **Why check only the left side?**

Your algorithm places queens column by column, from left to right.

When placing a queen in column `col`, all previously placed queens are in columns smaller than `col`.

Therefore:

- Checking the current row on the left is sufficient.
- Checking the upper-left diagonal is sufficient.
- Checking the lower-left diagonal is sufficient.
- Right-side checks are unnecessary because those columns have no queens yet.

### **Issue in your code**

You have:

```javascript
for (i = row, j = col; ... )
```

Here `i` and `j` are undeclared variables. Use `let`:

```javascript
for (let i = row, j = col; ... )
```

Otherwise, the code can create accidental global variables in non-strict environments or throw an error in strict mode.

### **Complexity**

Let N be the board dimension.

- Safety check: O(N).
- Search: O(N!) upper-bound style estimate for the column-by-column search.
- Board space: O(N²).
- Recursion space: O(N).

The O(N!) bound comes from trying distinct rows across successive columns; safety pruning can substantially reduce the actual search.

## **3. Review of your second implementation — Optimized approach**

Your second implementation introduces three arrays:

```javascript
let ld = new Array(2 * N - 1).fill(0);
let rd = new Array(2 * N - 1).fill(0);
let cl = new Array(N).fill(0);
```

These track occupied rows and diagonals.

This avoids scanning the board every time we want to check whether a queen can be placed.

### **Understanding diagonal indexing**

**Two diagonal formulas**

**Diagonal 1**

# **row - col**

Shift by N - 1 to avoid negative indexes.

Index = row - col + N - 1

**Diagonal 2**

# **row + col**

Always non-negative.

Index = row + col

For a 4×4 board, diagonal indexes range from 0 to 6.

Example:

| Cell   | row - col + N - 1 | row + col |
| ------ | ----------------- | --------- |
| (0, 0) | 3                 | 0         |
| (0, 1) | 2                 | 1         |
| (1, 0) | 4                 | 1         |
| (2, 3) | 2                 | 5         |
| (3, 3) | 3                 | 6         |

### **Optimized safety check**

```javascript
if (ld[row - col + N - 1] !== 1 && rd[row + col] !== 1 && cl[row] !== 1) {
  // Safe to place queen
}
```

Notice that we don't need to scan the board.

**Complexity of safety validation:**

- First implementation: O(N).
- Second implementation: O(1).

## **4. Complete optimized implementation using arrays**

Here is a corrected and reusable implementation that finds one solution.

```javascript
function solveNQueens(N) {
  if (!Number.isInteger(N) || N < 1) {
    throw new Error("N must be a positive integer");
  }

  const board = Array.from({ length: N }, () => Array(N).fill(0));

  const rows = Array(N).fill(false);
  const leftDiagonal = Array(2 * N - 1).fill(false);
  const rightDiagonal = Array(2 * N - 1).fill(false);

  function backtrack(col) {
    // All queens have been placed.
    if (col === N) {
      return true;
    }

    for (let row = 0; row < N; row++) {
      const ld = row - col + N - 1;
      const rd = row + col;

      // Check row and diagonal availability.
      if (rows[row] || leftDiagonal[ld] || rightDiagonal[rd]) {
        continue;
      }

      // Place queen.
      board[row][col] = 1;

      rows[row] = true;
      leftDiagonal[ld] = true;
      rightDiagonal[rd] = true;

      // Try next column.
      if (backtrack(col + 1)) {
        return true;
      }

      // Undo placement.
      board[row][col] = 0;

      rows[row] = false;
      leftDiagonal[ld] = false;
      rightDiagonal[rd] = false;
    }

    return false;
  }

  return backtrack(0) ? board : null;
}

console.log(solveNQueens(4));
```

### **Dry run — N = 4**

The algorithm places queens column by column.

| Step | Decision                     | Result                        |
| ---- | ---------------------------- | ----------------------------- |
| 1    | Place Q at (0,0)             | Valid                         |
| 2    | Try Q at (0,1)               | Same row, reject              |
| 3    | Try Q at (1,1)               | Diagonal conflict, reject     |
| 4    | Try Q at (2,1)               | Valid                         |
| 5    | Try Q at (0,2)               | Diagonal conflict, reject     |
| 6    | Try Q at (1,2)               | Row/diagonal conflict, reject |
| 7    | Backtrack                    | Remove previous queen         |
| 8    | Continue trying alternatives | Eventually finds solution     |

The important operation is:

```javascript
rows[row] = false;
leftDiagonal[ld] = false;
rightDiagonal[rd] = false;
```

These operations restore the state when a placement fails.

## **5. Find all possible N-Queen solutions**

Your original implementations return only one solution.

For interview questions, finding all solutions is a common follow-up.

```javascript
function solveNQueensAll(N) {
  const board = Array.from({ length: N }, () => Array(N).fill(0));

  const rows = Array(N).fill(false);
  const ld = Array(2 * N - 1).fill(false);
  const rd = Array(2 * N - 1).fill(false);

  const solutions = [];

  function backtrack(col) {
    if (col === N) {
      solutions.push(board.map((row) => [...row]));
      return;
    }

    for (let row = 0; row < N; row++) {
      const d1 = row - col + N - 1;
      const d2 = row + col;

      if (rows[row] || ld[d1] || rd[d2]) {
        continue;
      }

      board[row][col] = 1;

      rows[row] = ld[d1] = rd[d2] = true;

      backtrack(col + 1);

      // Restore state.
      board[row][col] = 0;

      rows[row] = ld[d1] = rd[d2] = false;
    }
  }

  backtrack(0);

  return solutions;
}

console.log(solveNQueensAll(4));
```

**Output:** Two valid boards.

### **Complexity**

Let S be the number of solutions.

- Search: O(N!) upper-bound style estimate, with pruning.
- Copying solutions: O(S × N²).
- Working board and lookup arrays: O(N²).
- Recursion: O(N).

## **6. Further optimization — Bitmask approach**

For a more advanced interview solution, replace Boolean arrays with bitmasks.

```javascript
function solveNQueensBitmask(N) {
  const solutions = [];

  function backtrack(row, cols, diagonals1, diagonals2, positions) {
    if (row === N) {
      solutions.push([...positions]);
      return;
    }

    for (let col = 0; col < N; col++) {
      const columnBit = 1n << BigInt(col);
      const diagonal1Bit = 1n << BigInt(row - col + N - 1);
      const diagonal2Bit = 1n << BigInt(row + col);

      if (
        (cols & columnBit) !== 0n ||
        (diagonals1 & diagonal1Bit) !== 0n ||
        (diagonals2 & diagonal2Bit) !== 0n
      ) {
        continue;
      }

      positions.push(col);

      backtrack(
        row + 1,
        cols | columnBit,
        diagonals1 | diagonal1Bit,
        diagonals2 | diagonal2Bit,
        positions,
      );

      positions.pop();
    }
  }

  backtrack(0, 0n, 0n, 0n, []);

  return solutions;
}

console.log(solveNQueensBitmask(4));
```

This version represents each solution as an array of column positions, one per row.

For example:

```javascript
[1, 3, 0, 2];
```

means:

- Row 0 → Column 1.
- Row 1 → Column 3.
- Row 2 → Column 0.
- Row 3 → Column 2.

BigInt allows masks larger than the 32-bit range of ordinary JavaScript bitwise operations.

## **7. Compare the three approaches**

| Feature              | Matrix scanning       | Boolean arrays               | Bitmasks               |
| -------------------- | --------------------- | ---------------------------- | ---------------------- |
| Conflict checking    | O(N)                  | O(1)                         | O(1)                   |
| State management     | Board                 | Board + arrays               | Recursive masks        |
| Implementation       | Simple                | Moderate                     | Advanced               |
| Extra tracking space | O(1)                  | O(N)                         | O(N) bits conceptually |
| Best use             | Learning backtracking | Practical interview solution | Advanced optimization  |

## **8. Senior interview follow-up questions**

1. Why can we check only previous columns?
2. Why are there `2 * N - 1` diagonals?
3. Why is the first solution different from finding all solutions?
4. Why must we undo the Boolean arrays during backtracking?
5. Can we solve N-Queens without a 2D board?
6. Why is the N-Queens problem exponential?
7. How would you count solutions without storing all boards?
8. How would you avoid counting symmetrical solutions multiple times?

**Important distinction:** Your second implementation is already a significant optimization over your first one. The Boolean-array approach is an excellent default interview solution; bitmasks are a useful advanced follow-up.

# **N-Queens — 8 Senior-Level Interview Questions and Answers**

These questions test your understanding of backtracking, pruning, state management, complexity, and symmetry optimization.

## **1. Why can we check only previous columns?**

**Answer:** Because our algorithm places exactly one queen per column, moving from left to right.

When placing a queen at `(row, col)`:

- All columns before `col` already contain their queens.
- All columns after `col` are still empty.
- Therefore, only previous columns can contain attacking queens.

We need to check only:

1. Same row on the left.
2. Upper-left diagonal.
3. Lower-left diagonal.

We don't need to check the current column because we place only one queen per column.

**Example:**

[51. N-Queens](https://images.openai.com/static-rsc-4/ofemtPY5upk0Ovh89KB5rbDyojiaZa8vPfW9g-dUYA2shQxLIxsK3Rsrg2UgI2qNnVFIu0XOzpXmNU8oDoXIniv7TcB3V2NjEiRDiP4MvwytUAnUK1FgGpBfHQUrozVRUJm4HUnFc1EzDwBEty5BsL5L2voYYE6hPvHS93zQMfg?purpose=inline)

[junhaow.com](https://junhaow.com/lc/problems/backtracking/uncategorized/51_n-queens.html?utm_source=chatgpt.com)

```javascript
function isSafe(board, row, col, N) {
  for (let c = 0; c < col; c++) {
    if (board[row][c] === 1) return false;
  }

  for (let r = row, c = col; r >= 0 && c >= 0; r--, c--) {
    if (board[r][c] === 1) return false;
  }

  for (let r = row, c = col; r < N && c >= 0; r++, c--) {
    if (board[r][c] === 1) return false;
  }

  return true;
}
```

**Interview takeaway:** The direction of traversal determines which checks are necessary. If we placed queens in a different order, the checks would change.

## **2. Why are there&#x20;**`2 * N - 1`**&#x20;diagonals?**

**Answer:** An N×N chessboard has:

- `2N - 1` diagonals running from top-left to bottom-right.
- `2N - 1` diagonals running from top-right to bottom-left.

Consider a 4×4 board.

[DFS深度优先搜索算法原理模板与经典实例-开发者社区-阿里云](https://images.openai.com/static-rsc-4/drlyXOLcxuqTJpl0AgYiMUiGY0-B007ILPLgWrLpWvDbBpsGAiXEs0t6nS6R8aZAzykia2-za-EvC28LFAFI9yJtVY6jM-diZCDeu9KQDpxepYgNc9Ig9sHAA5GGnxCLwXjbBvId6OcpzzLgwB23Am6QDmM8LnegrU6gCov9WhQ?purpose=inline)

[developer.aliyun.com](https://developer.aliyun.com/article/1618043?utm_source=chatgpt.com)

For each cell `(row, col)`, we can identify its diagonals using two formulas.

**Diagonal 1:**

```javascript
const d1 = row - col + N - 1;
```

All cells with the same `row - col` belong to the same diagonal.

**Diagonal 2:**

```javascript
const d2 = row + col;
```

All cells with the same `row + col` belong to the other diagonal direction.

For N = 4:

| Formula             | Minimum index | Maximum index | Number of indexes |
| ------------------- | ------------- | ------------- | ----------------- |
| `row - col + N - 1` | 0             | 6             | 7                 |
| `row + col`         | 0             | 6             | 7                 |

Therefore:

```javascript
const leftDiagonal = Array(2 * N - 1).fill(false);
const rightDiagonal = Array(2 * N - 1).fill(false);
```

**Why this works:** Every cell on a particular diagonal has the same calculated index. We can check whether that diagonal is occupied in O(1).

## **3. Why is the first solution different from finding all solutions?**

**Answer:** The difference is what happens when a valid solution is found.

### **Find one solution**

```javascript
if (col === N) {
  return true;
}
```

The recursive calls return `true`, immediately stopping the search.

```javascript
if (backtrack(col + 1)) {
  return true;
}
```

### **Find all solutions**

```javascript
if (col === N) {
  solutions.push(board.map((row) => [...row]));
  return;
}
```

Here, we save the current solution and continue exploring other branches.

We must copy the board because backtracking modifies the original board after returning.

**Comparison:**

| Operation          | One solution  | All solutions   |
| ------------------ | ------------- | --------------- |
| Stop after success | Yes           | No              |
| Store solution     | Optional      | Required        |
| Continue exploring | No            | Yes             |
| Return             | Boolean/board | Array of boards |

For N = 4:

- Number of solutions: 2.
- First-solution algorithm returns one.
- All-solutions algorithm returns both.

## **4. Why must we undo the Boolean arrays during backtracking?**

**Answer:** Because every recursive branch must have an independent logical state.

Consider:

```javascript
rows[row] = true;
leftDiagonal[d1] = true;
rightDiagonal[d2] = true;

if (backtrack(col + 1)) {
  return true;
}

// Undo
rows[row] = false;
leftDiagonal[d1] = false;
rightDiagonal[d2] = false;
```

Suppose a queen is placed, but no valid arrangement can be completed.

We remove that queen and must restore all three tracking arrays.

Otherwise, the next candidate placement may incorrectly appear unsafe.

**Example:**

```plaintext
Place Q at (0, 0)
    |
    v
Try next column
    |
    v
No valid solution
    |
    v
Remove Q at (0, 0)
    |
    v
Restore row and diagonal flags
    |
    v
Try another row in column 0
```

This is the fundamental backtracking pattern:

**Choose**

Place a queen

**Explore**

Recursively solve the next column

**Undo**

Restore the previous state if the branch fails

**Try the next candidate**

**Senior-level point:** State restoration is essential whenever mutable state is shared across recursive calls.

## **5. Can we solve N-Queens without a 2D board?**

**Answer:** Yes. We only need to remember the queen's column position for each row.

Instead of:

```javascript
const board = Array.from({ length: N }, () => Array(N).fill(0));
```

Use:

```javascript
const positions = Array(N).fill(-1);
```

Here:

```javascript
positions[row] = col;
```

means a queen is placed at that row and column.

### **Complete implementation without a 2D board**

```javascript
function solveNQueens(N) {
  const positions = Array(N).fill(-1);

  const cols = new Set();
  const diagonals1 = new Set();
  const diagonals2 = new Set();

  function backtrack(row) {
    if (row === N) {
      return [...positions];
    }

    for (let col = 0; col < N; col++) {
      const d1 = row - col;
      const d2 = row + col;

      if (cols.has(col) || diagonals1.has(d1) || diagonals2.has(d2)) {
        continue;
      }

      // Choose
      positions[row] = col;

      cols.add(col);
      diagonals1.add(d1);
      diagonals2.add(d2);

      // Explore
      const result = backtrack(row + 1);

      if (result !== null) {
        return result;
      }

      // Undo
      positions[row] = -1;

      cols.delete(col);
      diagonals1.delete(d1);
      diagonals2.delete(d2);
    }

    return null;
  }

  return backtrack(0);
}

console.log(solveNQueens(4));
```

Possible output:

```javascript
[1, 3, 0, 2];
```

### **Complexity comparison**

| Representation        | Auxiliary state | Output |
| --------------------- | --------------- | ------ |
| 2D board              | O(N²)           | O(N²)  |
| Position array + Sets | O(N)            | O(N)   |

The position-array representation is more memory-efficient when we only need to return one solution.

## **6. Why is the N-Queens problem exponential?**

**Answer:** Because we explore multiple possible placements at each step.

For each column, we may initially consider N rows.

However, since each row can contain only one queen, the number of possible row arrangements before diagonal pruning is bounded by:

\\[ N \times (N-1) \times (N-2) \times \cdots \times 1 \\]

\\[ = N! \\]

Diagonal checks prune many branches, but the search can still grow exponentially as N increases.

### **Search tree example**

For N = 4:

```plaintext

Column 0
├── Row 0
│   ├── Row 1 (conflict)
│   ├── Row 2
│   │   └── Further placements
│   └── Row 3
├── Row 1
│   └── Further placements
├── Row 2
│   └── Further placements
└── Row 3
    └── Further placements

```

Each branch represents a possible queen placement.

**Complexity distinction:**

- Search upper bound: O(N!).
- Safety check with Boolean arrays: O(1).
- Recursion depth: O(N).
- Storing all solutions: O(S × N), with position arrays, where S is the number of solutions.

The O(N!) search bound is a useful interview estimate, not a tight count of the actual nodes visited for every N.

## **7. How would you count solutions without storing all boards?**

**Answer:** Maintain a counter instead of saving every solution.

```javascript
function countNQueens(N) {
  const cols = Array(N).fill(false);
  const ld = Array(2 * N - 1).fill(false);
  const rd = Array(2 * N - 1).fill(false);

  let count = 0;

  function backtrack(row) {
    if (row === N) {
      count++;
      return;
    }

    for (let col = 0; col < N; col++) {
      const d1 = row - col + N - 1;
      const d2 = row + col;

      if (cols[col] || ld[d1] || rd[d2]) {
        continue;
      }

      cols[col] = ld[d1] = rd[d2] = true;

      backtrack(row + 1);

      cols[col] = ld[d1] = rd[d2] = false;
    }
  }

  backtrack(0);

  return count;
}

console.log(countNQueens(4)); // 2
console.log(countNQueens(5)); // 10
console.log(countNQueens(6)); // 4
console.log(countNQueens(8)); // 92
```

### **Why is this better?**

If we store every board, we need:

\\[ O(S \times N^2) \\]

output storage.

If we only count, we need:

- O(N) for rows/diagonals tracking.
- O(N) recursion stack.
- O(1) counter.

**Important:** This avoids storing solutions, but it does not avoid exploring the search tree. Time complexity remains exponential.

## **8. How would you avoid counting symmetrical solutions multiple times?**

**Answer:** Use symmetry.

A chessboard can be transformed through:

- Horizontal reflection.
- Vertical reflection.
- Rotation by 90°.
- Rotation by 180°.
- Rotation by 270°.
- Diagonal reflections.

These transformations can produce equivalent solutions.

For example, a vertical reflection maps:

\\[ (row, col) \rightarrow (row, N-1-col) \\]

A 90-degree clockwise rotation maps:

\\[ (row, col) \rightarrow (col, N-1-row) \\]

[PPT - Introduction to Symmetry PowerPoint Presentation, free download - ID:2434859](https://images.openai.com/static-rsc-4/LtozTZ-9aZxbu50px0HIVIMDFhm6mCK9y1Sasei29c_rgQHNz4hKYBT2BEh0KDXw0AnQPO2Huir5GemaJ-O_OTfP8hRtY9Qcy4u1cOXtYoEpAiNuutn7XX41lYEr_eksy-GMeQddjiqeOjMNEwFlDz5gQjEHFE4GFTxi2a_lHrw?purpose=inline)

[slideserve.com](https://www.slideserve.com/jariah/introduction-to-symmetry?utm_source=chatgpt.com)

### **Practical optimization: First-row symmetry**

For counting solutions, we can explore only half of the first row's columns, then multiply the result by two.

For odd N, the middle column must be handled separately.

```javascript
function countNQueensSymmetry(N) {
  if (!Number.isInteger(N) || N < 1) {
    throw new Error("N must be a positive integer");
  }

  const cols = Array(N).fill(false);
  const ld = Array(2 * N - 1).fill(false);
  const rd = Array(2 * N - 1).fill(false);

  function backtrack(row) {
    if (row === N) return 1;

    let count = 0;

    for (let col = 0; col < N; col++) {
      const d1 = row - col + N - 1;
      const d2 = row + col;

      if (cols[col] || ld[d1] || rd[d2]) {
        continue;
      }

      cols[col] = ld[d1] = rd[d2] = true;

      count += backtrack(row + 1);

      cols[col] = ld[d1] = rd[d2] = false;
    }

    return count;
  }

  let total = 0;

  // Explore left half of the first row.
  for (let col = 0; col < Math.floor(N / 2); col++) {
    cols[col] = ld[N - 1 - col] = rd[col] = true;

    total += backtrack(1);

    cols[col] = ld[N - 1 - col] = rd[col] = false;
  }

  // Mirror the left-half solutions.
  total *= 2;

  // For odd N, handle the middle column separately.
  if (N % 2 === 1) {
    const col = Math.floor(N / 2);

    cols[col] = ld[N - 1 - col] = rd[col] = true;

    total += backtrack(1);
  }

  return total;
}

console.log(countNQueensSymmetry(4)); // 2
console.log(countNQueensSymmetry(5)); // 10
console.log(countNQueensSymmetry(8)); // 92
```

This counts all solutions while reducing duplicated search between mirrored first-row branches.

**Important distinction:** This technique reduces search work but does not necessarily count unique solutions under all eight symmetry transformations. Counting fundamentally different solutions requires canonicalizing each solution against its rotations and reflections.

## **Final interview revision sheet**

| Question                | Key concept                       |
| ----------------------- | --------------------------------- |
| Previous columns only?  | Left-to-right traversal           |
| Why `2N - 1` diagonals? | Diagonal indexing                 |
| One vs all solutions?   | Early return vs exhaustive search |
| Why undo state?         | Backtracking state restoration    |
| Without 2D board?       | Position array                    |
| Why exponential?        | Combinatorial search              |
| Count without storing?  | Counter                           |
| Avoid symmetric search? | Symmetry pruning                  |

## **Test your understanding**

**Quick knowledge check**

0/4 answered

**1. If we place queens row by row instead of column by column, which checks are necessary?**

Only previous rows and their diagonals

All rows and columns

Only the current row

Only the right diagonals

**2. What is the purpose of \`positions[row] = col\`?**

Track occupied diagonals

Store the queen's column for a row

Count solutions

Copy the board

**3. What happens if we forget to remove a diagonal flag after a failed branch?**

The algorithm becomes faster

A later valid placement may be rejected incorrectly

The recursion stops automatically

Nothing

**4. Does counting solutions instead of storing boards change the search complexity?**

It makes it O(N)

It makes it O(N log N)

No, the search remains exponential

It makes it O(1)

Check answers
