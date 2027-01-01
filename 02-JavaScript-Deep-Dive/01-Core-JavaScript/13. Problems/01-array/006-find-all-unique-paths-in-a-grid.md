# **Find All Unique Paths in a Grid**

This is a classic **Dynamic Programming (DP), Recursion, and Combinatorics** problem.

Given a grid with `m` rows and `n` columns, find the total number of unique paths from the top-left cell to the bottom-right cell.

You can move only:

- **Right:** Move one column to the right.
- **Down:** Move one row down.

You cannot move diagonally or move backward.

## **1. Problem Statement**

Given:

```javascript
m = 7;
n = 3;
```

Find the number of unique paths from the top-left corner to the bottom-right corner.

### **Input**

```plaintext
m = 7
n = 3
```

### **Output**

```plaintext
28
```

### **Explanation**

A grid with 7 rows and 3 columns:

7 rows × 3 columns

Start

End

Start (0, 0)

Destination (6, 2)

To reach the destination, every valid path must make:

- 6 downward moves.
- 2 rightward moves.

Therefore, each path contains 8 moves in total.

The question is: How many different arrangements of these 8 moves are possible?

The answer is **28**.

## **2. Approach 1 – Recursion (Brute Force)**

At every cell, we have two possible choices:

1. Move right.
2. Move down.

We recursively explore both possibilities.

```javascript
function uniquePaths(m, n) {
  function solve(row, col) {
    // Destination reached.
    if (row === m - 1 && col === n - 1) {
      return 1;
    }

    // Outside grid.
    if (row >= m || col >= n) {
      return 0;
    }

    // Explore right and down.
    const right = solve(row, col + 1);
    const down = solve(row + 1, col);

    return right + down;
  }

  return solve(0, 0);
}

console.log(uniquePaths(7, 3)); // 28
```

### **How recursion works**

At each position:

```javascript
return solve(row, col + 1) + solve(row + 1, col);
```

We add the number of paths from the right cell and the bottom cell.

Base cases:

```javascript
if (row === m - 1 && col === n - 1) {
  return 1;
}
```

One valid path has been completed.

```javascript
if (row >= m || col >= n) {
  return 0;
}
```

We have moved outside the grid, so this route is invalid.

**Complexity:**

- Time: Exponential, approximately O(2^(m+n)).
- Space: O(m+n) recursion stack.

The problem is that recursion repeatedly calculates the same cells.

## **3. Approach 2 – Dynamic Programming (Memoization)**

We can optimize recursion by storing previously calculated results.

If we reach the same cell multiple times, we reuse its stored answer instead of recalculating it.

```javascript
function uniquePaths(m, n) {
  const memo = Array.from({ length: m }, () => Array(n).fill(-1));

  function solve(row, col) {
    if (row === m - 1 && col === n - 1) {
      return 1;
    }

    if (row >= m || col >= n) {
      return 0;
    }

    // Return previously calculated result.
    if (memo[row][col] !== -1) {
      return memo[row][col];
    }

    const right = solve(row, col + 1);
    const down = solve(row + 1, col);

    memo[row][col] = right + down;

    return memo[row][col];
  }

  return solve(0, 0);
}

console.log(uniquePaths(7, 3)); // 28
```

### **Why memoization works**

Suppose we calculate the number of paths from cell `(2, 1)`.

We store the answer:

```javascript
memo[2][1] = result;
```

If another recursive call reaches `(2, 1)`, we simply return:

```javascript
if (memo[row][col] !== -1) {
  return memo[row][col];
}
```

We avoid repeating the same calculations.

**Complexity:**

- Time: O(m × n)
- Space: O(m × n) for memoization, plus O(m+n) recursion stack.

## **4. Approach 3 – Dynamic Programming (Tabulation)**

Instead of recursion, we can build the solution from the starting cell towards the destination.

### **Key observation**

For any cell `(row, col)`, we can reach it from:

- The cell above: `(row - 1, col)`
- The cell on the left: `(row, col - 1)`

Therefore:

\\[ dp[row][col] = dp[row-1][col] + dp[row][col-1] \\]

### **Implementation**

```javascript
function uniquePaths(m, n) {
  const dp = Array.from({ length: m }, () => Array(n).fill(0));

  // First row: only one way to reach each cell.
  for (let col = 0; col < n; col++) {
    dp[0][col] = 1;
  }

  // First column: only one way to reach each cell.
  for (let row = 0; row < m; row++) {
    dp[row][0] = 1;
  }

  // Fill remaining cells.
  for (let row = 1; row < m; row++) {
    for (let col = 1; col < n; col++) {
      dp[row][col] = dp[row - 1][col] + dp[row][col - 1];
    }
  }

  return dp[m - 1][n - 1];
}

console.log(uniquePaths(7, 3)); // 28
```

### **Step-by-step DP table**

For `m = 7` and `n = 3`:

## **DP table**

Each cell contains the number of ways to reach that cell.

| Row | Col 0 | Col 1 | Col 2  |
| --- | ----- | ----- | ------ |
| 0   | 1     | 1     | 1      |
| 1   | 1     | 2     | 3      |
| 2   | 1     | 3     | 6      |
| 3   | 1     | 4     | 10     |
| 4   | 1     | 5     | 15     |
| 5   | 1     | 6     | 21     |
| 6   | 1     | 7     | **28** |

Starting cell: 1

Final answer: 28

Let's understand a few calculations:

**Cell&#x20;**`(1, 1)`

```javascript
dp[1][1] = dp[0][1] + dp[1][0];

           = 1 + 1;

           = 2;
```

**Cell&#x20;**`(2, 2)`

```javascript
dp[2][2] = dp[1][2] + dp[2][1];

           = 3 + 3;

           = 6;
```

**Destination&#x20;**`(6, 2)`

```javascript
dp[6][2] = dp[5][2] + dp[6][1];

           = 21 + 7;

           = 28;
```

**Complexity:**

- Time: O(m × n)
- Space: O(m × n)

## **5. Approach 4 – Space-optimized Dynamic Programming**

We don't actually need the complete 2D DP table.

To calculate the current row, we only need:

- The value from the previous row at the same column.
- The value from the current row at the previous column.

We can maintain a single array.

```javascript
function uniquePaths(m, n) {
  const dp = Array(n).fill(1);

  for (let row = 1; row < m; row++) {
    for (let col = 1; col < n; col++) {
      dp[col] = dp[col] + dp[col - 1];
    }
  }

  return dp[n - 1];
}

console.log(uniquePaths(7, 3)); // 28
```

### **How does the 1D DP work?**

Initially:

```javascript
dp = [1, 1, 1];
```

After processing row 1:

```javascript
dp = [1, 2, 3];
```

After processing row 2:

```javascript
dp = [1, 3, 6];
```

After processing row 3:

```javascript
dp = [1, 4, 10];
```

After processing row 4:

```javascript
dp = [1, 5, 15];
```

After processing row 5:

```javascript
dp = [1, 6, 21];
```

After processing row 6:

```javascript
dp = [1, 7, 28];
```

Final result:

```javascript
return dp[2]; // 28
```

Why does this work?

```javascript
dp[col] = dp[col] + dp[col - 1];
```

- `dp[col]` still contains the value from the previous row.
- `dp[col - 1]` already contains the updated value from the current row.

Therefore, we are adding the paths from above and left.

**Complexity:**

- Time: O(m × n)
- Space: O(n)

This is generally the best DP implementation for this problem.

## **6. Approach 5 – Mathematical / Combinatorics**

This problem can also be solved without recursion or DP.

For a grid with:

```javascript
m = 7;
n = 3;
```

We must make:

- `m - 1 = 6` downward moves.
- `n - 1 = 2` rightward moves.

Total moves:

\\[ 6+2=8 \\]

We need to choose which 2 of the 8 positions will contain rightward moves.

Using combinations:

\\[ C(8,2)=\frac{8!}{2!\times6!} \\]

\\[ =\frac{8\times7}{2\times1} \\]

\\[ =\boxed{28} \\]

### **JavaScript implementation**

```javascript
function uniquePaths(m, n) {
  if (m <= 0 || n <= 0) return 0;

  const total = m + n - 2;
  const k = Math.min(m - 1, n - 1);

  let result = 1;

  for (let i = 1; i <= k; i++) {
    result = (result * (total - k + i)) / i;
  }

  return Math.round(result);
}

console.log(uniquePaths(7, 3)); // 28
```

**Complexity:**

- Time: O(min(m, n))
- Auxiliary space: O(1)

Note: JavaScript `Number` has precision limits. For very large grids, use `BigInt` for exact combinatorial calculations.

## **7. Compare all approaches**

| Approach      | Time        | Auxiliary space |
| ------------- | ----------- | --------------- |
| Recursion     | Exponential | O(m+n)          |
| Memoization   | O(m×n)      | O(m×n)          |
| 2D Tabulation | O(m×n)      | O(m×n)          |
| 1D Tabulation | O(m×n)      | O(n)            |
| Combinatorics | O(min(m,n)) | O(1)            |

**Recommendation for interviews:**

1. Start with recursion to explain the choices.
2. Explain overlapping subproblems and introduce memoization.
3. Show tabulation.
4. Optimize to 1D DP.
5. Discuss the mathematical solution as an additional optimization.

## **8. Important edge cases**

| m   | n   | Expected output |
| --- | --- | --------------- |
| 1   | 1   | 1               |
| 1   | 5   | 1               |
| 5   | 1   | 1               |
| 2   | 2   | 2               |
| 3   | 3   | 6               |
| 3   | 7   | 28              |
| 7   | 3   | 28              |
| 0   | 3   | 0               |
| 3   | 0   | 0               |

For a single row or column, there is only one possible path.

## **9. Interview follow-up questions**

1. How would you modify this problem if diagonal movement were also allowed?
2. How would you calculate paths if some cells contained obstacles?
3. How would you find the number of paths when movement is allowed in all four directions?
4. Why does recursion have exponential complexity?
5. What are overlapping subproblems and optimal substructure?
6. Why can 2D DP be optimized to 1D DP?
7. Can you solve the problem using a mathematical combination formula?
8. How would you handle grids with very large dimensions using `BigInt`?

**Final takeaway:** The most important recurrence is:

\\[ \boxed{dp[i][j]=dp[i-1][j]+dp[i][j-1]} \\]

Every cell's number of paths is the sum of the paths coming from above and from the left.

For the standard problem, the 1D DP approach is an excellent balance of simplicity and memory efficiency. `<MemoryCite />`

# **Unique Paths in a Grid – 8 Advanced Interview Follow-ups**

These questions extend the original grid problem into Dynamic Programming, graph traversal, combinatorics, and BigInt.

We'll use this grid as the starting point:

```javascript
m = 7;
n = 3;
```

Allowed movements initially:

- Right `(row, col + 1)`
- Down `(row + 1, col)`

## **1. How would you modify this problem if diagonal movement were also allowed?**

Now we have three possible movements:

1. Right
2. Down
3. Diagonal down-right

### **Problem Statement**

Find the number of unique paths from the top-left to the bottom-right of an `m × n` grid when diagonal movement is allowed.

### **Recurrence relation**

To reach cell `(row, col)`, we can come from:

- Above: `(row - 1, col)`
- Left: `(row, col - 1)`
- Diagonal: `(row - 1, col - 1)`

Therefore:

\\[ dp[i][j] = dp[i-1][j] + dp[i][j-1] + dp[i-1][j-1] \\]

### **JavaScript implementation**

```javascript
function uniquePathsWithDiagonal(m, n) {
  if (m <= 0 || n <= 0) return 0;

  const dp = Array.from({ length: m }, () => Array(n).fill(0));

  dp[0][0] = 1;

  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      if (row === 0 && col === 0) continue;

      const up = row > 0 ? dp[row - 1][col] : 0;
      const left = col > 0 ? dp[row][col - 1] : 0;
      const diagonal = row > 0 && col > 0 ? dp[row - 1][col - 1] : 0;

      dp[row][col] = up + left + diagonal;
    }
  }

  return dp[m - 1][n - 1];
}

console.log(uniquePathsWithDiagonal(3, 3)); // 13
```

For a 3 × 3 grid, the answer is 13.

**Complexity:**

- Time: O(m × n)
- Space: O(m × n)

Note: This diagonal movement is specifically down-right. Allowing up-right or other directions would change the problem.

## **2. How would you calculate paths if some cells contained obstacles?**

Now imagine certain cells cannot be visited.

For example:

```javascript
const grid = [
  [0, 0, 0],
  [0, 1, 0],
  [0, 0, 0],
];
```

Here:

- `0` means an open cell.
- `1` means an obstacle.

We cannot move through an obstacle.

### **Problem Statement**

Find the number of unique paths from the top-left to the bottom-right, moving only right or down, without visiting blocked cells.

### **Visual representation**

## **S**

## **0**

## **0**

## **0**

Blocked

## **0**

## **0**

## **0**

## **E**

### **Recurrence relation**

If the current cell is blocked:

\\[ dp[i][j]=0 \\]

Otherwise:

\\[ dp[i][j]=dp[i-1][j]+dp[i][j-1] \\]

### **JavaScript implementation**

```javascript
function uniquePathsWithObstacles(grid) {
  const m = grid.length;
  const n = grid[0]?.length ?? 0;

  if (m === 0 || n === 0) return 0;

  const dp = Array(n).fill(0);

  dp[0] = grid[0][0] === 1 ? 0 : 1;

  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      if (grid[row][col] === 1) {
        dp[col] = 0;
      } else if (col > 0) {
        dp[col] += dp[col - 1];
      }
    }
  }

  return dp[n - 1];
}

const grid = [
  [0, 0, 0],
  [0, 1, 0],
  [0, 0, 0],
];

console.log(uniquePathsWithObstacles(grid)); // 2
```

### **Why does this return 2?**

There are two valid paths around the blocked middle cell:

- Move right first, then down around the obstacle.
- Move down first, then right around the obstacle.

**Complexity:**

- Time: O(m × n)
- Space: O(n)

This is the space-optimized DP solution.

## **3. How would you find the number of paths when movement is allowed in all four directions?**

Now the allowed movements are:

1. Up
2. Down
3. Left
4. Right

There is an important difference from the original problem.

### **Problem Statement**

Find the number of paths from the top-left cell to the bottom-right cell when movement is allowed in all four directions.

**Important:** We must define what counts as a unique path. If revisiting cells is allowed, there can be infinitely many walks because we can move back and forth.

For example:

```plaintext
A → B → A → B → ...
```

If we prohibit revisiting cells, we count simple paths instead.

### **Approach: DFS with backtracking**

Use a `visited` matrix to prevent revisiting a cell within the current path.

```javascript
function countAllPaths(grid) {
  const m = grid.length;
  const n = grid[0]?.length ?? 0;

  if (m === 0 || n === 0) return 0;

  const visited = Array.from({ length: m }, () => Array(n).fill(false));

  const directions = [
    [0, 1], // Right
    [1, 0], // Down
    [0, -1], // Left
    [-1, 0], // Up
  ];

  function dfs(row, col) {
    if (
      row < 0 ||
      row >= m ||
      col < 0 ||
      col >= n ||
      grid[row][col] === 1 ||
      visited[row][col]
    ) {
      return 0;
    }

    if (row === m - 1 && col === n - 1) {
      return 1;
    }

    visited[row][col] = true;

    let total = 0;

    for (const [dr, dc] of directions) {
      total += dfs(row + dr, col + dc);
    }

    // Backtrack: allow this cell in another path.
    visited[row][col] = false;

    return total;
  }

  return dfs(0, 0);
}

const grid = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

console.log(countAllPaths(grid)); // 12
```

For a 3 × 3 open grid, there are 12 simple paths when all four directions are allowed.

### **Why do we use backtracking?**

```javascript
visited[row][col] = true;
```

Marks the current cell as visited for the current route.

```javascript
visited[row][col] = false;
```

Allows another route to use that cell later.

Without resetting the visited value, we could incorrectly prevent other valid paths from using the same cell.

**Complexity:**

- Time: Exponential in the number of cells in the worst case.
- Space: O(m × n) for the visited matrix, plus recursion stack.

**Senior interview insight:** Unlike the original right/down problem, this four-direction simple-path counting problem does not have the same straightforward DP recurrence. The visited set affects which future moves are possible, so the state must account for the path's history. Counting simple paths in general graphs is computationally hard.

## **4. Why does recursion have exponential complexity?**

Consider the original problem:

```javascript
uniquePaths(7, 3);
```

At every cell, recursion can make two calls:

```javascript
const right = solve(row, col + 1);
const down = solve(row + 1, col);
```

This creates a recursion tree.

**Simplified recursion tree**

`solve(0, 0)`

Right

More calls

Down

More calls

Each branch continues exploring possible routes.

Each recursive call can generate two additional calls, so the number of calls can grow exponentially with recursion depth.

A simple upper-bound description is:

\\[ O(2^{m+n}) \\]

This is an upper bound, not the tight count for every grid.

### **Why does it repeat work?**

Suppose we want to calculate the paths from cell `(2, 2)`.

That cell might be reached through:

- Right, then down, then down, then right.
- Down, then right, then right, then down.

Both routes eventually ask for the same remaining subproblem.

Without memoization, that subproblem is calculated repeatedly.

**Optimization:** Store the answer for each `(row, col)` and reuse it.

That reduces the time complexity to:

\\[ O(m \times n) \\]

## **5. What are overlapping subproblems and optimal substructure?**

These are two important properties of Dynamic Programming.

### **A. Overlapping subproblems**

A problem has overlapping subproblems when the same smaller problems are solved multiple times.

Example:

```javascript
solve(0, 0)
  ├── solve(0, 1)
  │     ├── solve(0, 2)
  │     └── solve(1, 1)
  └── solve(1, 0)
        ├── solve(1, 1)
        └── solve(2, 0)
```

Notice:

```javascript
solve(1, 1);
```

is calculated more than once.

This is an overlapping subproblem.

Memoization solves this by storing previously computed results.

### **B. Optimal substructure**

A problem has optimal substructure when its solution can be constructed from solutions to smaller subproblems.

For unique paths:

```javascript
paths(row, col) =
  paths(row - 1, col) +
  paths(row, col - 1);
```

The total number of paths to the current cell is the sum of the paths to the two preceding cells.

There is no need to enumerate every complete route to calculate the answer.

### **Difference**

| Concept                 | Meaning                                           | Grid example                   |
| ----------------------- | ------------------------------------------------- | ------------------------------ |
| Overlapping subproblems | Same smaller problem appears repeatedly           | Multiple routes reach `(1, 1)` |
| Optimal substructure    | Combine smaller answers to solve a larger problem | Add paths from above and left  |

**Interview takeaway:** DP is especially useful when a problem has overlapping subproblems and an appropriate recurrence that combines smaller solutions.

## **6. Why can 2D DP be optimized to 1D DP?**

In the original 2D solution, we calculate:

```javascript
dp[row][col] = dp[row - 1][col] + dp[row][col - 1];
```

Notice that we only need:

- The previous row's value at the current column.
- The current row's value at the previous column.

We don't need every previous row after the current row has been processed.

### **2D implementation**

```javascript
const dp = Array.from({ length: m }, () => Array(n).fill(1));

for (let row = 1; row < m; row++) {
  for (let col = 1; col < n; col++) {
    dp[row][col] = dp[row - 1][col] + dp[row][col - 1];
  }
}
```

### **1D optimized implementation**

```javascript
function uniquePaths(m, n) {
  if (m <= 0 || n <= 0) return 0;

  const dp = Array(n).fill(1);

  for (let row = 1; row < m; row++) {
    for (let col = 1; col < n; col++) {
      dp[col] += dp[col - 1];
    }
  }

  return dp[n - 1];
}
```

### **Understanding the update**

Suppose:

```javascript
dp = [1, 2, 3];
```

We are processing the next row.

At column `1`:

```javascript
dp[1] = dp[1] + dp[0];

       = 2 + 1;

       = 3;
```

Now:

```javascript
dp = [1, 3, 3];
```

At column `2`:

```javascript
dp[2] = dp[2] + dp[1];

       = 3 + 3;

       = 6;
```

Now:

```javascript
dp = [1, 3, 6];
```

The important detail is that we iterate from left to right, so `dp[col - 1]` already contains the current row's updated value.

Space optimized

| Implementation | Space complexity |
| -------------- | ---------------- |
| 2D DP          | O(m × n)         |
| 1D DP          | O(n)             |

We have reduced memory usage without changing the time complexity.

## **7. Can you solve the problem using a mathematical combination formula?**

Yes. This is one of the most interesting observations in this problem.

For an `m × n` grid:

- Downward moves required = `m - 1`.
- Rightward moves required = `n - 1`.
- Total moves = `m + n - 2`.

Every valid path is simply an arrangement of these moves.

For the original example:

```javascript
m = 7;
n = 3;
```

We need 6 down moves and 2 right moves.

We choose which 2 of the 8 positions contain right moves.

Draw 1 of 2Available1234568Group7

\\(\binom{8}{2}=\frac{8!}{2!(8-2)!}=28\\)

After all 2 draws finish, their numerical order shows one combination; changing draw order does not create a new one.

Options

Draws

Give feedback

### **JavaScript implementation**

```javascript
function uniquePathsMath(m, n) {
  if (m <= 0 || n <= 0) return 0;

  const total = m + n - 2;
  const r = Math.min(m - 1, n - 1);

  let result = 1;

  for (let i = 1; i <= r; i++) {
    result *= (total - r + i) / i;
  }

  return Math.round(result);
}

console.log(uniquePathsMath(7, 3)); // 28
```

### **Why use&#x20;**`Math.min()`**?**

We can choose either:

- Positions for downward moves, or
- Positions for rightward moves.

Both produce the same number of combinations.

Choosing the smaller number reduces the number of loop iterations.

**Complexity:**

- Time: O(min(m, n))
- Auxiliary space: O(1)

## **8. How would you handle grids with very large dimensions using&#x20;**`BigInt`**?**

JavaScript's normal `Number` type cannot represent every integer exactly.

For example:

```javascript
console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991
```

If the number of paths exceeds this safe integer limit, calculations using `Number` may lose precision.

We can use `BigInt` to maintain exact integer calculations.

### **Approach A: BigInt with 1D Dynamic Programming**

```javascript
function uniquePathsBigInt(m, n) {
  if (m <= 0 || n <= 0) return 0n;

  const dp = Array(n).fill(1n);

  for (let row = 1; row < m; row++) {
    for (let col = 1; col < n; col++) {
      dp[col] = dp[col] + dp[col - 1];
    }
  }

  return dp[n - 1];
}

console.log(uniquePathsBigInt(7, 3));
// 28n
```

Notice:

```javascript
1n;
0n;
```

These are BigInt literals.

You cannot mix `Number` and `BigInt` in arithmetic:

```javascript
console.log(10n + 20n); // 30n

// Throws TypeError:
// console.log(10n + 20);
```

**Complexity:**

- Time: O(m × n) BigInt operations.
- Space: O(n) BigInt values.

Actual runtime also depends on the size of the integers being calculated.

### **Approach B: BigInt with Combinatorics**

For large dimensions, the mathematical approach is more efficient than filling a DP table.

```javascript
function uniquePathsBigIntMath(m, n) {
  if (m <= 0n || n <= 0n) return 0n;

  const total = m + n - 2n;

  const k = m < n ? m - 1n : n - 1n;

  let result = 1n;

  for (let i = 1n; i <= k; i++) {
    result = (result * (total - k + i)) / i;
  }

  return result;
}

console.log(uniquePathsBigIntMath(7n, 3n));
// 28n
```

### **Why is this exact?**

At each iteration, the expression calculates the next part of the binomial coefficient.

The division is exact at every iteration because the accumulated result represents the previous combination value multiplied by the appropriate factor.

**Complexity:**

- Time: O(min(m, n)) BigInt arithmetic operations.
- Auxiliary space: O(1) BigInt variables.

For extremely large dimensions, even this loop can become expensive, but it avoids allocating a large DP array.

## **9. Final comparison – All eight variations**

| Problem variation            | Recommended approach  |
| ---------------------------- | --------------------- |
| Original right/down movement | 1D DP                 |
| Diagonal movement            | 2D DP                 |
| Obstacles in grid            | 1D DP                 |
| Four-direction movement      | DFS + backtracking    |
| Overlapping subproblems      | Memoization           |
| Optimal substructure         | DP recurrence         |
| Mathematical solution        | Combinations          |
| Very large path counts       | BigInt + combinations |

## **10. Practice problems for interviews**

These are useful extensions of the same concepts:

1. **LeetCode 62 – Unique Paths:** Basic grid DP.
2. **LeetCode 63 – Unique Paths II:** Grid with obstacles.
3. **LeetCode 64 – Minimum Path Sum:** Find the minimum cost path.
4. **LeetCode 120 – Triangle:** Minimum path sum in a triangle.
5. **LeetCode 931 – Minimum Falling Path Sum:** Movement between adjacent columns.
6. **LeetCode 980 – Unique Paths III:** Visit every non-obstacle cell exactly once.

**My recommended study order:** 62 → 63 → 64 → 120 → 931 → 980.

The biggest conceptual distinction to remember is that ordinary grid DP works because future possibilities depend only on the current cell, whereas four-direction simple-path counting also depends on which cells have already been visited.

# **Grid Dynamic Programming – 6 LeetCode Problems**

These six problems build on the same grid-DP foundation, but each introduces a different challenge.

The recommended learning order is:

1. Unique Paths
2. Unique Paths II
3. Minimum Path Sum
4. Triangle
5. Minimum Falling Path Sum
6. Unique Paths III

Let's understand each problem with its recurrence relation, JavaScript implementation, complexity, and interview concepts.

## **1. LeetCode 62 – Unique Paths**

Foundation

2D DP

**Problem:** Given an `m × n` grid, find the number of unique paths from the top-left to the bottom-right. You can move only right or down.

Example:

```javascript
m = 3;
n = 7;

// Output: 28
```

### **DP recurrence**

\\[ dp[i][j] = dp[i-1][j] + dp[i][j-1] \\]

- `dp[i-1][j]`: paths coming from above.
- `dp[i][j-1]`: paths coming from the left.

### **JavaScript solution – Space optimized**

```javascript
function uniquePaths(m, n) {
  const dp = Array(n).fill(1);

  for (let row = 1; row < m; row++) {
    for (let col = 1; col < n; col++) {
      dp[col] += dp[col - 1];
    }
  }

  return dp[n - 1];
}

console.log(uniquePaths(3, 7)); // 28
```

**Complexity:**

- Time: O(m × n)
- Space: O(n)

**Interview concepts:** Recursion, memoization, tabulation, space optimization, combinatorics.

## **2. LeetCode 63 – Unique Paths II**

Obstacle handling

2D DP

[63. Unique Paths II - HackMD](https://images.openai.com/static-rsc-4/hY6kh0-9iqkYCHMxfUCYMqBEmGElNuRKMrF4Ge0XUgpgq0XC00FYH_YZvfkt0YXmE5UkVUgmrC4eVeY7IlAYp_KgdNvcBkRcZGTdGr2Cv4LaCGuBuD-uff2WZmfuU9MYZtHm7oIOZb38S17YvnHI9yuE88nAJgmbf9ikQBm_UQQ?purpose=inline)

[hackmd.io](https://hackmd.io/NLVJwT9dSby6k_l2w-9_Xg?utm_source=chatgpt.com)

**Problem:** Given a grid containing obstacles, calculate the number of unique paths from the top-left to the bottom-right.

- `0` represents an empty cell.
- `1` represents an obstacle.
- You can move only right or down.

### **Input**

```javascript
const obstacleGrid = [
  [0, 0, 0],
  [0, 1, 0],
  [0, 0, 0],
];
```

### **Output**

```plaintext
2
```

### **Explanation**

The obstacle blocks the middle cell. There are only two valid paths around it.

### **DP recurrence**

If the current cell is an obstacle:

\\[ dp[i][j] = 0 \\]

Otherwise:

\\[ dp[i][j] = dp[i-1][j] + dp[i][j-1] \\]

### **JavaScript solution – 1D DP**

```javascript
function uniquePathsWithObstacles(grid) {
  const m = grid.length;
  const n = grid[0].length;

  const dp = Array(n).fill(0);

  dp[0] = grid[0][0] === 0 ? 1 : 0;

  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      if (grid[row][col] === 1) {
        dp[col] = 0;
      } else if (col > 0) {
        dp[col] += dp[col - 1];
      }
    }
  }

  return dp[n - 1];
}

console.log(
  uniquePathsWithObstacles([
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0],
  ]),
); // 2
```

### **Important edge case**

If the starting cell or destination contains an obstacle, return `0`.

**Complexity:**

- Time: O(m × n)
- Space: O(n)

**Interview concepts:** Conditional DP transitions, initialization, unreachable states, in-place DP optimization.

## **3. LeetCode 64 – Minimum Path Sum**

Minimum cost

2D DP

[Minimum Path Sum (DP). What other way to be an expert than to… | by Diane Khambu | Medium](https://images.openai.com/static-rsc-4/TVoZCD0ov-ADHom29TQdueeMOarMmD7O8p5jtU6TP0YVLmIpr3cO4ocKWMPqnBpgLFJ9oP6SaHzeNXHdTbed5FSu9VhOZNPBCqyn1jaVfa-QMbIFJQuRwElJh8xBxGPAcIreRMi2uGw8Ud88GyG2EUmoyFanaCf6t3z9QLC-spo?purpose=inline)

[khambud.medium.com](https://khambud.medium.com/minimum-path-sum-dp-7b4c6fb7899e?utm_source=chatgpt.com)

**Problem:** Given a grid containing non-negative numbers, find a path from the top-left to the bottom-right with the minimum sum.

You can move only right or down.

### **Input**

```javascript
const grid = [
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
];
```

### **Output**

```plaintext
7
```

### **Explanation**

One minimum-cost path is:

```plaintext
1 → 3 → 1 → 1 → 1
```

Total:

```plaintext
1 + 3 + 1 + 1 + 1 = 7
```

### **DP recurrence**

\\[ dp[i][j] = grid[i][j] + \min(dp[i-1][j], dp[i][j-1]) \\]

Instead of adding the number of paths, we choose the minimum cost from the two possible previous cells.

### **JavaScript solution – 1D DP**

```javascript
function minPathSum(grid) {
  const m = grid.length;
  const n = grid[0].length;

  const dp = Array(n).fill(Infinity);

  dp[0] = 0;

  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      if (col === 0) {
        dp[col] += grid[row][col];
      } else {
        dp[col] = grid[row][col] + Math.min(dp[col], dp[col - 1]);
      }
    }
  }

  return dp[n - 1];
}

console.log(
  minPathSum([
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1],
  ]),
); // 7
```

**Complexity:**

- Time: O(m × n)
- Space: O(n)

**Interview concepts:** Minimum-cost DP, `Math.min()`, path reconstruction, handling weighted grids.

## **4. LeetCode 120 – Triangle**

Variable row length

1D DP

[\[LeetCode\] 120. Triangle - CNoodle - 博客园](https://images.openai.com/static-rsc-4/7H_hl1A-waJdlaDj4o1_OvRqqNZGqiPEuAlsZIxGQpkWxRNZrIbdJrYMl-zK9tTrExCnNBNjomgyJVgfNZ_6RCLYAXgUTnZcj-gO_22WsFwjSmRmTihx8HNmHghyToSkek091rTaw6ZShvehNX2abx5KxFvRuBPaUyQaeT8IwIM?purpose=inline)

[cnblogs.com](https://www.cnblogs.com/cnoodle/p/13230315.html?utm_source=chatgpt.com)

**Problem:** Given a triangle array, find the minimum path sum from the top to the bottom.

At each step, you can move to the adjacent number in the next row.

### **Input**

```javascript
const triangle = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]];
```

### **Output**

```plaintext
11
```

### **Explanation**

The minimum path is:

```plaintext
2 → 3 → 5 → 1
```

Total:

```plaintext
2 + 3 + 5 + 1 = 11
```

### **DP recurrence**

For a cell `(row, col)`, the next row's possible positions are:

- `(row + 1, col)`
- `(row + 1, col + 1)`

Therefore:

\\[ dp[i][j] = triangle[i][j] + \min(dp[i+1][j],dp[i+1][j+1]) \\]

### **JavaScript solution – Bottom-up DP**

```javascript
function minimumTotal(triangle) {
  const dp = triangle[triangle.length - 1].slice();

  for (let row = triangle.length - 2; row >= 0; row--) {
    for (let col = 0; col <= row; col++) {
      dp[col] = triangle[row][col] + Math.min(dp[col], dp[col + 1]);
    }
  }

  return dp[0];
}

console.log(minimumTotal([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]])); // 11
```

**Complexity:**

- Time: O(n²), where `n` is the number of rows.
- Space: O(n).

**Interview concepts:** Bottom-up DP, variable-sized rows, choosing traversal direction, avoiding overwriting values prematurely.

## **5. LeetCode 931 – Minimum Falling Path Sum**

Three possible transitions

2D DP

[Minimum Falling Path Sum - LeetCode](https://images.openai.com/static-rsc-4/PpgwoJdVltOASTdTKTMmul99Owo_OP4YvTku6XuEXGXwV_WczMSJjMX7paAc-xgmRihZHe24FAf78EKl-2AJuq7W2PkDMv1a8ZTW47MyXhZBKwdqKoAA06Q85_g_OWx7wfMIc4ljq0lMd6govbs1fE-xoYXKqBxsqjDHBfW8e7o?purpose=inline)

[leetcode.com](https://leetcode.com/problems/minimum-falling-path-sum/?utm_source=chatgpt.com)

**Problem:** Given an `n × n` matrix, find the minimum falling path sum.

You can move from a cell to:

1. Directly below.
2. Below-left.
3. Below-right.

### **Input**

```javascript
const matrix = [
  [2, 1, 3],
  [6, 5, 4],
  [7, 8, 9],
];
```

### **Output**

```plaintext
13
```

### **Explanation**

One minimum path is:

```plaintext
1 → 5 → 7
```

Total:

```plaintext
1 + 5 + 7 = 13
```

### **DP recurrence**

\\[ dp[i][j] = matrix[i][j] + \min \begin{cases} dp[i-1][j-1]\\\ dp[i-1][j]\\\ dp[i-1][j+1] \end{cases} \\]

Ignore positions that fall outside the matrix.

### **JavaScript solution – 1D DP**

```javascript
function minFallingPathSum(matrix) {
  const n = matrix.length;

  let dp = matrix[0].slice();

  for (let row = 1; row < n; row++) {
    const current = Array(n).fill(Infinity);

    for (let col = 0; col < n; col++) {
      const up = dp[col];

      const left = col > 0 ? dp[col - 1] : Infinity;

      const right = col < n - 1 ? dp[col + 1] : Infinity;

      current[col] = matrix[row][col] + Math.min(up, left, right);
    }

    dp = current;
  }

  return Math.min(...dp);
}

console.log(
  minFallingPathSum([
    [2, 1, 3],
    [6, 5, 4],
    [7, 8, 9],
  ]),
); // 13
```

**Complexity:**

- Time: O(n²)
- Space: O(n)

**Interview concepts:** Multiple transitions, boundary handling, minimum-cost DP, previous-state versus current-state arrays.

## **6. LeetCode 980 – Unique Paths III**

Advanced

Backtracking + DFS

[Unique Paths III - LeetCode](https://images.openai.com/static-rsc-4/-pUUQFxPKogaGBbl7OJgi6V9HliUxQ8QrmDrhDOdJHzoubr53xIkw5tS6yAp_G_6LIBw80kknVxAb75G7VCNWaWf-bwxhqJu4G6mJ8Y433xitUkSPMUQrftrI2hOxdJ46uTeIeYzVuIoZy_sHCBBCANADUcn4Kt1wwYwLhlsp78?purpose=inline)

[leetcode.com](https://leetcode.com/problems/unique-paths-iii/discuss/933267/backtracking-python-solution-98-speed-and-100-memory?utm_source=chatgpt.com)

This problem is different from the previous five.

**Problem:** Given a grid:

- `-1` = obstacle.
- `0` = empty cell.
- `1` = starting position.
- `2` = ending position.

Find the number of paths that start at `1`, finish at `2`, and visit every non-obstacle cell exactly once.

You can move up, down, left, or right.

### **Input**

```javascript
const grid = [
  [1, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 2, -1],
];
```

### **Output**

```plaintext
2
```

### **Why is this different?**

In the previous problems, we could reach a cell through different paths and reuse its computed result.

Here, the visited cells matter. We cannot visit the same cell twice in a path.

Therefore, ordinary grid DP is not sufficient. We use **DFS + Backtracking**.

### **JavaScript solution**

```javascript
function uniquePathsIII(grid) {
  const m = grid.length;
  const n = grid[0].length;

  let startRow = 0;
  let startCol = 0;
  let emptyCells = 0;

  // Find starting position and count traversable cells.
  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      if (grid[row][col] === 1) {
        startRow = row;
        startCol = col;
        emptyCells++;
      } else if (grid[row][col] === 0) {
        emptyCells++;
      }
    }
  }

  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  function dfs(row, col, remaining) {
    // Outside grid or obstacle or visited.
    if (row < 0 || col < 0 || row >= m || col >= n || grid[row][col] === -1) {
      return 0;
    }

    // Destination reached.
    if (grid[row][col] === 2) {
      return remaining === 0 ? 1 : 0;
    }

    // Mark current cell visited.
    const temp = grid[row][col];
    grid[row][col] = -1;

    let paths = 0;

    for (const [dr, dc] of directions) {
      paths += dfs(row + dr, col + dc, remaining - 1);
    }

    // Backtrack: restore original cell.
    grid[row][col] = temp;

    return paths;
  }

  return dfs(startRow, startCol, emptyCells);
}

console.log(
  uniquePathsIII([
    [1, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 2, -1],
  ]),
); // 2
```

**Complexity:**

- Time: O(4^K) upper bound, where `K` is the number of traversable cells; pruning and the no-revisit constraint reduce the actual search.
- Space: O(K) recursion stack.

**Interview concepts:** DFS, backtracking, visited state, restoration of state, Hamiltonian paths.

# **Comparison of all six problems**

| Problem | Technique          | Main objective              |
| ------- | ------------------ | --------------------------- |
| LC 62   | 1D / 2D DP         | Count paths                 |
| LC 63   | 1D / 2D DP         | Count paths with obstacles  |
| LC 64   | 1D / 2D DP         | Minimum path cost           |
| LC 120  | Bottom-up DP       | Minimum triangle path       |
| LC 931  | 1D / 2D DP         | Minimum falling path        |
| LC 980  | DFS + Backtracking | Visit every valid cell once |

## **The most important pattern to recognize**

**Three common grid-DP transitions**

Count paths

\\[ dp[i][j]=dp[i-1][j]+dp[i][j-1] \\]

Add the number of ways from previous cells.

Minimum cost

\\[ dp[i][j]=grid[i][j]+\min(up,left) \\]

Choose the cheapest previous state.

Backtracking

Explore choices → mark visited → recurse → restore state.

## **Suggested practice order**

**Grid DP practice tracker**

# **0/6**

LC 62 – Unique Paths

LC 63 – Unique Paths II

LC 64 – Minimum Path Sum

LC 120 – Triangle

LC 931 – Minimum Falling Path Sum

LC 980 – Unique Paths III

**My recommendation:** Master LC 62, 63, and 64 first. They teach the three most reusable grid-DP skills: counting, handling blocked states, and minimizing cost. Then move to triangular DP, falling paths, and finally backtracking in LC 980.
