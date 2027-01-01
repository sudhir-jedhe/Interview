# **Sudoku Solver — Code Review and Optimized JavaScript Solution**

Your implementation uses **Backtracking (DFS)**, which is the standard approach for solving Sudoku.

The overall algorithm is correct for a valid 9×9 Sudoku puzzle. However, there are several improvements worth discussing in a senior JavaScript interview, especially around input validation, performance, and backtracking efficiency.

## **1. Problem statement**

Given a partially filled 9×9 Sudoku board, fill all empty cells (`0`) so that:

1. Every row contains digits 1–9 without repetition.
2. Every column contains digits 1–9 without repetition.
3. Every 3×3 subgrid contains digits 1–9 without repetition.

Return a solved board if a solution exists.

**Input:**

```javascript
[
  [3, 0, 6, 5, 0, 8, 4, 0, 0],
  [5, 2, 0, 0, 0, 0, 0, 0, 0],
  [0, 8, 7, 0, 0, 0, 0, 3, 1],
  [0, 0, 3, 0, 1, 0, 0, 8, 0],
  [9, 0, 0, 8, 6, 3, 0, 0, 5],
  [0, 5, 0, 0, 9, 0, 6, 0, 0],
  [1, 3, 0, 0, 0, 0, 2, 5, 0],
  [0, 0, 0, 0, 0, 0, 0, 7, 4],
  [0, 0, 5, 2, 0, 6, 3, 0, 0],
];
```

**Output:**

```javascript
[
  [3, 1, 6, 5, 7, 8, 4, 9, 2],
  [5, 2, 9, 1, 3, 4, 7, 6, 8],
  [4, 8, 7, 6, 2, 9, 5, 3, 1],
  [2, 6, 3, 4, 1, 5, 9, 8, 7],
  [9, 7, 4, 8, 6, 3, 1, 2, 5],
  [8, 5, 1, 7, 9, 2, 6, 4, 3],
  [1, 3, 8, 9, 4, 7, 2, 5, 6],
  [6, 9, 2, 3, 5, 1, 8, 7, 4],
  [7, 4, 5, 2, 8, 6, 3, 1, 9],
];
```

## **2. Review of your implementation**

Core algorithm correct

| Code section               | Review                                  |
| -------------------------- | --------------------------------------- |
| `row == N - 1 && col == N` | Correct terminal condition              |
| `if (col == N)`            | Correctly moves to next row             |
| `grid[row][col] != 0`      | Correctly skips filled cells            |
| `isSafe()`                 | Correct row, column, and box validation |
| `grid[row][col] = num`     | Makes a tentative choice                |
| Recursive call             | Explores the next cell                  |
| `grid[row][col] = 0`       | Backtracks when a choice fails          |

### **Improvements**

1. Use `===` instead of `==`.
2. Use `N` instead of hardcoded `8` and `9` where appropriate.
3. Validate the board dimensions and initial clues.
4. Avoid checking the row, column, and box repeatedly using nested loops.
5. Choose the empty cell with the fewest possible candidates (MRV heuristic).
6. Consider restoring the original board if no solution exists.

One subtle point: your code assumes the initial Sudoku clues are valid. If the initial board contains duplicate digits, it may incorrectly accept or process it.

## **3. Optimized approach — Backtracking + Bitmasks + MRV**

We can improve your solution using two techniques.

**Technique 1: Bitmasks**

Instead of scanning nine cells in a row, column, and box every time, maintain three arrays:

- `rowMask[row]`: digits already used in that row.
- `colMask[col]`: digits already used in that column.
- `boxMask[box]`: digits already used in that 3×3 box.

A bit represents whether a digit is already used.

**Technique 2: Minimum Remaining Values (MRV)**

Instead of always solving the next empty cell from left to right, choose the empty cell with the fewest valid candidates.

For example:

- Cell A has candidates `{1, 2, 3, 4}`.
- Cell B has candidates `{2}`.
- Cell C has candidates `{3, 5}`.

Choose Cell B first.

This detects impossible choices earlier and reduces unnecessary backtracking.

## **4. Optimized JavaScript implementation**

```javascript
function solveSudoku(board) {
  const N = 9;
  const FULL = 0b1111111110;

  const rowMask = Array(N).fill(0);
  const colMask = Array(N).fill(0);
  const boxMask = Array(N).fill(0);

  const emptyCells = [];

  function getBoxIndex(row, col) {
    return Math.floor(row / 3) * 3 + Math.floor(col / 3);
  }

  // Initialize masks and validate existing clues
  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      const num = board[row][col];

      if (num === 0) {
        emptyCells.push([row, col]);
        continue;
      }

      if (!Number.isInteger(num) || num < 1 || num > 9) {
        return false;
      }

      const bit = 1 << num;
      const box = getBoxIndex(row, col);

      if (rowMask[row] & bit || colMask[col] & bit || boxMask[box] & bit) {
        return false;
      }

      rowMask[row] |= bit;
      colMask[col] |= bit;
      boxMask[box] |= bit;
    }
  }

  function getCandidates(row, col) {
    const box = getBoxIndex(row, col);

    const used = rowMask[row] | colMask[col] | boxMask[box];

    return FULL & ~used;
  }

  function backtrack(index) {
    if (index === emptyCells.length) {
      return true;
    }

    // Find the remaining cell with the fewest candidates
    let bestIndex = index;
    let minCount = 10;

    for (let i = index; i < emptyCells.length; i++) {
      const [row, col] = emptyCells[i];
      const candidates = getCandidates(row, col);

      const count = countBits(candidates);

      if (count < minCount) {
        minCount = count;
        bestIndex = i;
      }

      // No candidates: this branch is impossible
      if (count === 0) {
        return false;
      }

      // Cannot find fewer than one candidate
      if (count === 1) {
        break;
      }
    }

    // Move the best cell into the current position
    [emptyCells[index], emptyCells[bestIndex]] = [
      emptyCells[bestIndex],
      emptyCells[index],
    ];

    const [row, col] = emptyCells[index];
    const box = getBoxIndex(row, col);

    let candidates = getCandidates(row, col);

    while (candidates !== 0) {
      // Extract the lowest set bit
      const bit = candidates & -candidates;

      // Remove this candidate from the local mask
      candidates ^= bit;

      const num = 31 - Math.clz32(bit);

      // Place the candidate
      board[row][col] = num;

      rowMask[row] |= bit;
      colMask[col] |= bit;
      boxMask[box] |= bit;

      if (backtrack(index + 1)) {
        return true;
      }

      // Undo the placement
      board[row][col] = 0;

      rowMask[row] ^= bit;
      colMask[col] ^= bit;
      boxMask[box] ^= bit;
    }

    // Restore empty-cell ordering before returning
    [emptyCells[index], emptyCells[bestIndex]] = [
      emptyCells[bestIndex],
      emptyCells[index],
    ];

    return false;
  }

  function countBits(mask) {
    let count = 0;

    while (mask !== 0) {
      mask &= mask - 1;
      count++;
    }

    return count;
  }

  return backtrack(0);
}
```

## **5. Run the solution**

```javascript
const grid = [
  [3, 0, 6, 5, 0, 8, 4, 0, 0],
  [5, 2, 0, 0, 0, 0, 0, 0, 0],
  [0, 8, 7, 0, 0, 0, 0, 3, 1],
  [0, 0, 3, 0, 1, 0, 0, 8, 0],
  [9, 0, 0, 8, 6, 3, 0, 0, 5],
  [0, 5, 0, 0, 9, 0, 6, 0, 0],
  [1, 3, 0, 0, 0, 0, 2, 5, 0],
  [0, 0, 0, 0, 0, 0, 0, 7, 4],
  [0, 0, 5, 2, 0, 6, 3, 0, 0],
];

if (solveSudoku(grid)) {
  console.log(grid);
} else {
  console.log("No solution exists");
}
```

The function mutates the input board when it finds a solution. If no solution exists, the original empty cells are restored.

## **6. Important implementation details**

### **How does the bitmask work?**

Suppose digit `3` is already present in a row.

```javascript
const bit = 1 << 3;
```

Binary representation:

```plaintext
0000001000
```

Mark it as used:

```javascript
rowMask[row] |= bit;
```

Check whether digit 3 is already used:

```javascript
if (rowMask[row] & bit) {
  // Digit already exists
}
```

Remove the digit during backtracking:

```javascript
rowMask[row] ^= bit;
```

XOR is safe here because the algorithm only removes a bit that it previously added and that was not already present.

### **Why use&#x20;**`candidates & -candidates`**?**

```javascript
const bit = candidates & -candidates;
```

This extracts the lowest set bit, allowing us to try one candidate at a time.

For example:

```plaintext
Candidates:  0000011010
Lowest bit:  0000000010
```

This is a common bit-manipulation technique.

## **7. Complexity analysis**

Let E represent the number of initially empty cells.

| Approach              | Candidate validation       | Cell selection              |
| --------------------- | -------------------------- | --------------------------- |
| Original backtracking | O(9 + 9 + 9) per candidate | Fixed row-major order       |
| Bitmask backtracking  | O(1) per candidate         | Fixed row-major order       |
| Bitmask + MRV         | O(1) per candidate         | Scans remaining empty cells |

- **Worst-case time:** Exponential, conventionally bounded by O(9^E) candidate assignments, with additional MRV selection overhead.
- **Auxiliary space:** O(E + 27), including recursion and empty-cell storage.

The MRV heuristic usually reduces the search space substantially, but it does not change the exponential worst-case nature of the problem.

## **8. Additional input validation**

The optimized implementation assumes a 9×9 array. Add this check at the beginning if the function is exposed to arbitrary input:

```javascript
if (
  !Array.isArray(board) ||
  board.length !== 9 ||
  !board.every((row) => Array.isArray(row) && row.length === 9)
) {
  return false;
}
```

Also clarify whether the caller expects:

- Any valid solution.
- The unique solution.
- A count of all possible solutions.

The current implementation returns the first solution it finds. It does not check uniqueness.

## **9. Senior interview follow-up questions**

1. Why is backtracking better than brute-force enumeration?
2. What is the difference between DFS and backtracking?
3. Why does MRV improve Sudoku solving?
4. What is the difference between bitmask validation and Set-based validation?
5. How would you detect whether a Sudoku has multiple solutions?
6. How would you return the solved board without mutating the original?
7. How would you optimize candidate selection further using forward checking?
8. How would you generalize the solver to an N×N Sudoku with square subgrids?

**My interview recommendation:** First explain your original backtracking solution clearly. Then introduce bitmasks to optimize candidate validation, followed by MRV to reduce the search tree. This demonstrates both algorithmic understanding and optimization skills.

# **Sudoku Solver — 8 Senior-Level Interview Questions**

These questions explore how to improve your recursive Sudoku solver using backtracking, constraint propagation, bitmasks, and heuristics.

First, one important observation about your original implementation:

- It uses **DFS with backtracking**.
- It processes empty cells in row-major order.
- It checks candidates using three loops (row, column, and 3×3 box).
- It mutates the original grid.
- It stops at the first solution.
- It assumes the input is a valid 9×9 Sudoku board.

Let's examine each improvement.

## **1. Why is backtracking better than brute-force enumeration?**

### **Problem statement**

A Sudoku board has empty cells. Each empty cell can potentially contain a digit from 1 to 9.

If there are `E` empty cells, naive brute-force enumeration could examine:

\\[ 9^E \\]

possible assignments.

For example, with 40 empty cells:

\\[ 9^{40} \\]

This is an enormous search space.

### **Brute-force enumeration**

A naive approach would:

1. Generate every possible digit assignment.
2. Construct a complete board.
3. Validate all Sudoku constraints.
4. Keep a valid solution.

It wastes time generating combinations that already violate Sudoku rules.

### **Backtracking**

Backtracking validates each choice immediately.

```javascript
function solve(grid, row, col) {
  if (row === 9) return true;

  if (col === 9) {
    return solve(grid, row + 1, 0);
  }

  if (grid[row][col] !== 0) {
    return solve(grid, row, col + 1);
  }

  for (let num = 1; num <= 9; num++) {
    if (isSafe(grid, row, col, num)) {
      grid[row][col] = num;

      if (solve(grid, row, col + 1)) {
        return true;
      }

      grid[row][col] = 0;
    }
  }

  return false;
}
```

**Why is it better?**

Suppose we place `5` in a cell, but another cell in the same row already contains `5`.

Backtracking rejects that choice immediately instead of generating assignments for all remaining cells.

| Brute force                        | Backtracking                    |
| ---------------------------------- | ------------------------------- |
| Generates complete candidates      | Builds candidates incrementally |
| Validates after generation         | Validates during generation     |
| Explores many invalid combinations | Prunes invalid branches early   |
| Usually much more work             | Usually much more efficient     |

**Complexity:** Both can have exponential worst-case complexity. Backtracking reduces the practical search space through pruning; it does not eliminate the exponential worst case.

## **2. What is the difference between DFS and backtracking?**

Important distinction

DFS and backtracking are related, but they are not identical.

**DFS (Depth-First Search)** is a traversal strategy that explores one branch deeply before exploring another.

**Backtracking** is a search technique that explores choices, checks constraints, and reverses a choice when it cannot lead to a valid solution.

### **DFS example**

```javascript
function dfs(node, visited) {
  if (!node || visited.has(node)) return;

  visited.add(node);

  for (const neighbor of node.neighbors) {
    dfs(neighbor, visited);
  }
}
```

This traverses a graph.

### **Backtracking example**

```javascript
function backtrack(path, choices) {
  if (isComplete(path)) {
    return true;
  }

  for (const choice of choices) {
    if (!isValid(choice, path)) continue;

    path.push(choice);

    if (backtrack(path, choices)) {
      return true;
    }

    path.pop();
  }

  return false;
}
```

The important operation is:

```javascript
path.pop();
```

It undoes the previous decision.

### **Comparison**

| DFS                       | Backtracking                           |
| ------------------------- | -------------------------------------- |
| Traversal strategy        | Constraint-based search technique      |
| Explores nodes or paths   | Explores candidate decisions           |
| May not undo state        | Usually undoes choices                 |
| Used in graph traversal   | Used in Sudoku, N-Queens, permutations |
| Can be used independently | Commonly implemented using DFS         |

**Interview takeaway:** Sudoku backtracking is generally implemented using DFS, but not every DFS algorithm is backtracking.

## **3. Why does MRV improve Sudoku solving?**

MRV stands for **Minimum Remaining Values**.

It is a heuristic used in constraint satisfaction problems.

### **Problem**

Your original algorithm selects the next empty cell in row-major order.

```javascript
if (grid[row][col] !== 0) {
  return solveSudoku(grid, row, col + 1);
}
```

This does not consider how constrained the empty cell is.

For example:

**Two empty cells**

**Cell A**

# **4**

4 possible candidates

1, 3, 6, 9

**Cell B**

# **1**

1 possible candidate

7

**MRV chooses Cell B first.**

Why?

- Cell B has only one possible value.
- If that value creates a contradiction, we discover it immediately.
- We avoid exploring unnecessary possibilities for other cells.

### **Implementation**

```javascript
function findBestCell(grid) {
  let bestCell = null;
  let minCandidates = 10;

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] !== 0) continue;

      const candidates = [];

      for (let num = 1; num <= 9; num++) {
        if (isSafe(grid, row, col, num)) {
          candidates.push(num);
        }
      }

      if (candidates.length < minCandidates) {
        minCandidates = candidates.length;
        bestCell = { row, col, candidates };
      }

      // No candidates means this branch is impossible.
      if (minCandidates === 0) {
        return bestCell;
      }
    }
  }

  return bestCell;
}
```

Use it inside backtracking:

```javascript
function solveMRV(grid) {
  const cell = findBestCell(grid);

  if (!cell) return true;

  const { row, col, candidates } = cell;

  if (candidates.length === 0) return false;

  for (const num of candidates) {
    grid[row][col] = num;

    if (solveMRV(grid)) return true;

    grid[row][col] = 0;
  }

  return false;
}
```

**Complexity considerations:**

- Finding the next cell: O(N² × N) with a straightforward candidate scan for a generalized N×N board.
- Candidate validation can be made faster using bitmasks.
- MRV reduces search in many puzzles but has overhead because it scans empty cells repeatedly.

For standard Sudoku, this trade-off is usually worthwhile for harder puzzles.

## **4. What is the difference between bitmask validation and Set-based validation?**

Both approaches help determine whether a number already exists in a row, column, or 3×3 box.

### **Approach A — Set-based validation**

Maintain three collections:

```javascript
const rows = Array.from({ length: 9 }, () => new Set());
const cols = Array.from({ length: 9 }, () => new Set());
const boxes = Array.from({ length: 9 }, () => new Set());
```

The box index is:

```javascript
const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);
```

Check whether a number is valid:

```javascript
function isValid(row, col, num) {
  const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);

  return !rows[row].has(num) && !cols[col].has(num) && !boxes[box].has(num);
}
```

When placing a number, add it to all three Sets. When backtracking, delete it from all three.

### **Approach B — Bitmask validation**

A bitmask represents used digits using individual bits.

For example:

**Used digits: 1, 3 and 5**

8

**0**

9

7

**0**

8

6

**0**

7

5

**0**

6

4

**1**

5

3

**0**

4

2

**1**

3

1

**0**

2

0

**1**

1

Bit positions correspond to Sudoku digits.

For digit `num`, its bit is:

```javascript
const bit = 1 << (num - 1);
```

Check whether it is already used:

```javascript
if (rowMask[row] & bit) {
  return false;
}
```

Place the number:

```javascript
rowMask[row] |= bit;
colMask[col] |= bit;
boxMask[box] |= bit;
```

Remove the number during backtracking:

```javascript
rowMask[row] ^= bit;
colMask[col] ^= bit;
boxMask[box] ^= bit;
```

XOR works here because the bit is known to have been set exactly once and no other duplicate is allowed.

### **Comparison**

| Feature        | Set                  | Bitmask                                   |
| -------------- | -------------------- | ----------------------------------------- |
| Representation | Collection of values | Integer bits                              |
| Membership     | `set.has()`          | Bitwise AND                               |
| Insert         | `set.add()`          | Bitwise OR                                |
| Remove         | `set.delete()`       | XOR                                       |
| Memory         | More overhead        | Compact                                   |
| Readability    | Usually easier       | Requires bitwise knowledge                |
| Performance    | Generally efficient  | Usually very fast for small fixed domains |

**Important JavaScript caveat:** Bitwise operators on ordinary Numbers use 32-bit integer operations. For a standard 9×9 Sudoku, this is fine. For generalized larger boards, use `BigInt` masks or another representation.

### **Complete optimized 9×9 validation helper**

```javascript
function createSudokuMasks(grid) {
  const rows = Array(9).fill(0);
  const cols = Array(9).fill(0);
  const boxes = Array(9).fill(0);

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const num = grid[r][c];

      if (num === 0) continue;

      if (!Number.isInteger(num) || num < 1 || num > 9) {
        return null;
      }

      const bit = 1 << (num - 1);
      const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);

      if (rows[r] & bit || cols[c] & bit || boxes[box] & bit) {
        return null;
      }

      rows[r] |= bit;
      cols[c] |= bit;
      boxes[box] |= bit;
    }
  }

  return { rows, cols, boxes };
}
```

This helper also validates the initial clues, which the original solver does not do.

## **5. How would you detect whether a Sudoku has multiple solutions?**

### **Problem statement**

Your original solver stops immediately after finding one solution:

```javascript
if (solveSudoku(grid, row, col + 1)) {
  return true;
}
```

To detect multiple solutions, continue searching after finding the first solution.

We only need to find two solutions:

- 0 solutions: unsolvable.
- 1 solution: uniquely solvable.
- 2 solutions: multiple solutions exist.

There is no need to enumerate every solution.

### **Implementation**

```javascript
function countSolutions(grid, limit = 2) {
  let count = 0;

  function backtrack() {
    if (count >= limit) return;

    let row = -1;
    let col = -1;

    // Find an empty cell.
    outer: for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (grid[r][c] === 0) {
          row = r;
          col = c;
          break outer;
        }
      }
    }

    // No empty cells: one solution found.
    if (row === -1) {
      count++;
      return;
    }

    for (let num = 1; num <= 9; num++) {
      if (!isSafe(grid, row, col, num)) continue;

      grid[row][col] = num;

      backtrack();

      // Always restore the board.
      grid[row][col] = 0;

      if (count >= limit) return;
    }
  }

  backtrack();

  return count;
}
```

Usage:

```javascript
const count = countSolutions(grid);

if (count === 0) {
  console.log("No solution");
} else if (count === 1) {
  console.log("Unique solution");
} else {
  console.log("Multiple solutions");
}
```

### **Complexity**

Let S be the number of explored search states.

- Time: O(S), with each state performing candidate checks.
- Auxiliary space: O(E) recursion depth, where E is the number of empty cells.

The search can be exponential in the worst case.

**Senior interview follow-up:** Why restore the grid even after finding a solution?

Because this version counts solutions rather than returning a solved board. It must leave the board unchanged after each explored branch. A separate saved solution can be copied when the first solution is found.

## **6. How would you return the solved board without mutating the original?**

### **Problem statement**

Your current solver modifies the input directly:

```javascript
grid[row][col] = num;
```

If the caller needs to preserve the original board, create a copy before solving.

### **Implementation**

```javascript
function solveSudokuCopy(grid) {
  const board = grid.map((row) => [...row]);

  if (!solveSudoku(board, 0, 0)) {
    return null;
  }

  return board;
}
```

Usage:

```javascript
const original = [
  [3, 0, 6, 5, 0, 8, 4, 0, 0],
  // Remaining rows...
];

const solution = solveSudokuCopy(original);

console.log(solution);
console.log(original); // Unchanged
```

This works because the board is a two-dimensional array of primitive numbers. Copying each row creates independent row arrays.

### **Why not just use spread?**

```javascript
const board = [...grid];
```

This only copies the outer array.

The inner rows remain shared, so changing `board[0][0]` also changes `grid[0][0]`.

**Complexity:**

- Copy time: O(N²).
- Copy space: O(N²).
- Solving complexity: unchanged.

**Senior interview takeaway:** This is a practical example of shallow versus deep copying. A row-by-row copy is sufficient for a matrix of primitive values.

## **7. How would you optimize candidate selection further using forward checking?**

### **Problem statement**

MRV chooses the next cell with the fewest candidates.

Forward checking goes one step further: after placing a number, immediately update the candidates of affected empty cells.

If any affected cell has no remaining candidates, reject the placement immediately.

### **Example**

Suppose an empty cell has candidates:

```javascript
[2, 5, 7];
```

We place `5` in a related cell in the same row.

Its candidates become:

```javascript
[2, 7];
```

If another placement eliminates both remaining candidates, the branch is impossible and we backtrack immediately.

### **Basic implementation idea**

Represent candidates as Sets:

```javascript
const candidates = new Map();

// Key: "row,col"
// Value: Set of possible digits
```

Initialize candidates for all empty cells:

```javascript
function getCandidates(grid, row, col) {
  const result = new Set();

  for (let num = 1; num <= 9; num++) {
    if (isSafe(grid, row, col, num)) {
      result.add(num);
    }
  }

  return result;
}
```

When placing a digit, update only affected cells:

```javascript
function getPeers(row, col) {
  const peers = new Set();

  for (let i = 0; i < 9; i++) {
    peers.add(`${row},${i}`);
    peers.add(`${i},${col}`);
  }

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      peers.add(`${r},${c}`);
    }
  }

  peers.delete(`${row},${col}`);

  return [...peers];
}
```

A forward-checking step:

```javascript
function forwardCheck(candidates, row, col, num) {
  const changes = [];

  for (const key of getPeers(row, col)) {
    const possible = candidates.get(key);

    if (!possible || !possible.has(num)) continue;

    possible.delete(num);
    changes.push(key);

    if (possible.size === 0) {
      return {
        valid: false,
        changes,
      };
    }
  }

  return {
    valid: true,
    changes,
  };
}
```

After recursion, restore the deleted candidate:

```javascript
function restoreCandidates(candidates, changes, num) {
  for (const key of changes) {
    candidates.get(key).add(num);
  }
}
```

This is a conceptual implementation of the candidate-update mechanism. A production solver must also coordinate assigned cells, candidate initialization, and restoration of every change on every branch.

### **MRV vs Forward Checking**

| MRV                                 | Forward checking                      |
| ----------------------------------- | ------------------------------------- |
| Chooses the most constrained cell   | Updates affected candidate sets       |
| Looks at the current board          | Looks ahead after a decision          |
| Reduces branching                   | Detects contradictions earlier        |
| Can scan all empty cells repeatedly | Maintains incremental candidate state |

### **Further optimization: Constraint propagation**

You can also use Sudoku-specific rules:

- Naked singles: a cell has one candidate.
- Hidden singles: a digit can occupy only one cell in a row, column, or box.
- Naked pairs: two cells share the same two candidates, eliminating those candidates from other cells in the same unit.

These techniques can reduce the search tree considerably.

**Important:** Every candidate removal must be reversible during backtracking. A common implementation mistake is forgetting to restore candidate state after exploring a failed branch.

## **8. How would you generalize the solver to an N×N Sudoku with square subgrids?**

### **Problem statement**

Your current implementation assumes:

```javascript
let N = 9;
```

And fixed 3×3 subgrids:

```javascript
row - (row % 3);
col - (col % 3);
```

To generalize it, introduce a `boxSize` parameter.

For square subgrids:

\\[ N = boxSize^2 \\]

Examples:

| Box size | Board size | Subgrid |
| -------- | ---------- | ------- |
| 2        | 4×4        | 2×2     |
| 3        | 9×9        | 3×3     |
| 4        | 16×16      | 4×4     |
| 5        | 25×25      | 5×5     |

### **Generalized box index**

Instead of hardcoding 3:

```javascript
const boxRow = Math.floor(row / boxSize);
const boxCol = Math.floor(col / boxSize);

const boxIndex = boxRow * boxSize + boxCol;
```

### **Generalized solver using BigInt bitmasks and MRV**

This implementation:

- Supports square subgrids of different sizes.
- Uses BigInt bitmasks.
- Validates initial clues.
- Uses MRV to select the next cell.
- Uses backtracking.
- Returns a new solved board without mutating the input.
- Returns `null` for invalid or unsolvable boards.

```javascript
function solveGeneralSudoku(grid, boxSize) {
  if (!Number.isInteger(boxSize) || boxSize < 1) {
    throw new Error("Invalid box size");
  }

  const N = boxSize * boxSize;

  if (
    !Array.isArray(grid) ||
    grid.length !== N ||
    grid.some((row) => !Array.isArray(row) || row.length !== N)
  ) {
    throw new Error("Invalid board dimensions");
  }

  const board = grid.map((row) => [...row]);

  const rows = Array(N).fill(0n);
  const cols = Array(N).fill(0n);
  const boxes = Array(N).fill(0n);

  const fullMask = (1n << BigInt(N)) - 1n;

  function getBoxIndex(row, col) {
    return Math.floor(row / boxSize) * boxSize + Math.floor(col / boxSize);
  }

  function getBit(num) {
    return 1n << BigInt(num - 1);
  }

  // Initialize masks and validate clues.
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const num = board[r][c];

      if (!Number.isInteger(num) || num < 0 || num > N) {
        return null;
      }

      if (num === 0) continue;

      const bit = getBit(num);
      const box = getBoxIndex(r, c);

      if (
        (rows[r] & bit) !== 0n ||
        (cols[c] & bit) !== 0n ||
        (boxes[box] & bit) !== 0n
      ) {
        return null;
      }

      rows[r] |= bit;
      cols[c] |= bit;
      boxes[box] |= bit;
    }
  }

  function getCandidates(row, col) {
    const box = getBoxIndex(row, col);

    return fullMask & ~(rows[row] | cols[col] | boxes[box]);
  }

  function backtrack() {
    let bestRow = -1;
    let bestCol = -1;
    let bestMask = 0n;
    let minCount = N + 1;

    // MRV: find the empty cell with the fewest candidates.
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (board[r][c] !== 0) continue;

        const mask = getCandidates(r, c);

        let count = 0;

        for (let n = 1; n <= N; n++) {
          if ((mask & getBit(n)) !== 0n) {
            count++;
          }
        }

        if (count < minCount) {
          minCount = count;
          bestRow = r;
          bestCol = c;
          bestMask = mask;
        }

        if (count === 0) return false;
      }
    }

    // No empty cell means the board is solved.
    if (bestRow === -1) return true;

    const box = getBoxIndex(bestRow, bestCol);

    // Try available candidates.
    for (let num = 1; num <= N; num++) {
      const bit = getBit(num);

      if ((bestMask & bit) === 0n) continue;

      board[bestRow][bestCol] = num;

      rows[bestRow] |= bit;
      cols[bestCol] |= bit;
      boxes[box] |= bit;

      if (backtrack()) return true;

      // Undo the decision.
      board[bestRow][bestCol] = 0;

      rows[bestRow] ^= bit;
      cols[bestCol] ^= bit;
      boxes[box] ^= bit;
    }

    return false;
  }

  return backtrack() ? board : null;
}
```

### **Example: 4×4 Sudoku**

```javascript
const puzzle = [
  [1, 0, 0, 4],
  [0, 4, 1, 0],
  [0, 1, 4, 0],
  [4, 0, 0, 1],
];

const solution = solveGeneralSudoku(puzzle, 2);

console.log(solution);
```

One valid solution is:

```javascript
[
  [1, 2, 3, 4],
  [3, 4, 1, 2],
  [2, 1, 4, 3],
  [4, 3, 2, 1],
];
```

**Why BigInt?**

Ordinary JavaScript bitwise operators convert Numbers to 32-bit integers. BigInt supports larger bitmasks without that limitation.

For a generalized solver, BigInt is safer, although its operations have higher overhead than ordinary integer bitwise operations.

### **Complexity**

Let N be the board width and E the number of empty cells.

| Operation                     | Complexity             |
| ----------------------------- | ---------------------- |
| Initialize masks              | O(N²)                  |
| Find MRV cell                 | O(N³)                  |
| Candidate validation per cell | O(1) mask operations   |
| Search                        | Exponential worst case |
| Board storage                 | O(N²)                  |
| Recursion depth               | O(E)                   |

The O(N³) MRV scan comes from examining up to N² cells and counting up to N candidates for each empty cell.

# **Final interview revision**

**How the optimizations work together**

1. **Backtracking**

   Rejects invalid choices early and undoes failed decisions.

2. **DFS**

   Explores each candidate branch deeply.

3. **MRV**

   Selects the most constrained empty cell.

4. **Bitmasks**

   Speed up row, column, and box validation.

5. **Solution counting**

   Determines whether a puzzle has zero, one, or multiple solutions.

6. **Copying**

   Preserves the caller's original board.

7. **Forward checking**

   Detects impossible candidate assignments before deeper recursion.

8. **Generalization**

   Removes hardcoded board and subgrid dimensions.

## **Senior interview challenge**

Try answering these without looking at the solutions:

**1. Why can MRV reduce the search tree?**

Hide answer

It chooses the cell with the fewest legal candidates, exposing contradictions early and reducing branching.

**2. Why must bitmask changes be undone during backtracking?**

Hide answer

A failed branch must not leave stale constraints that incorrectly eliminate candidates in sibling branches.

**3. Why stop counting solutions at two?**

Hide answer

Two solutions are sufficient to establish that a puzzle is not uniquely solvable.

**4. Why is a shallow outer-array copy insufficient for a Sudoku board?**

Hide answer

The inner row arrays remain shared, so changing a cell would mutate the original board.

**5. What is the difference between MRV and forward checking?**

Hide answer

MRV chooses the next variable with the fewest candidates. Forward checking removes newly invalid candidates from neighboring variables after an assignment.

**My recommended implementation order for interviews:** Start with your original DFS backtracking solution, then add validation, MRV, and bitmasks. Discuss forward checking and generalized board sizes as further optimizations rather than introducing all complexity immediately.
