***canMakeSquare.md***

function canMakeSquare(grid: string[][]): boolean {
    const dirs: number[] = [0, 0, 1, 1, 0];
    for (let i = 0; i < 2; ++i) {
        for (let j = 0; j < 2; ++j) {
            let [cnt1, cnt2] = [0, 0];
            for (let k = 0; k < 4; ++k) {
                const [x, y] = [i + dirs[k], j + dirs[k + 1]];
                if (grid[x][y] === 'W') {
                    ++cnt1;
                } else {
                    ++cnt2;
                }
            }
            if (cnt1 !== cnt2) {
                return true;
            }
        }
    }
    return false;
}

// You are given a 2D matrix grid of size 3 x 3 consisting only of characters 'B' and 'W'. Character 'W' represents the white color, and character 'B' represents the black color.

// Your task is to change the color of at most one cell so that the matrix has a 2 x 2 square where all cells are of the same color.

// Return true if it is possible to create a 2 x 2 square of the same color, otherwise, return false.

The task at hand is to determine whether it's possible to make a 2x2 square of the same color (either all 'B' or all 'W') in a 3x3 grid by changing at most one cell.

### Problem Analysis

Given the constraints, you need to check all possible 2x2 squares within the 3x3 grid. If you can change one cell in any of these 2x2 squares to make all cells the same color, return `true`. If no such modification is possible, return `false`.

### Approach

1. **Grid Layout**: Since the grid is 3x3, you can have exactly four possible 2x2 squares:
   - (0,0), (0,1), (1,0), (1,1)
   - (0,1), (0,2), (1,1), (1,2)
   - (1,0), (1,1), (2,0), (2,1)
   - (1,1), (1,2), (2,1), (2,2)

   These squares are determined by their top-left corners, which can range from (0,0) to (1,1).

2. **Check if a Square can Become Uniform**: For each of these 2x2 squares, check how many 'B' and 'W' cells there are. If there are at least 3 cells of the same color, you can change one of the other cells to match the majority color.

### Steps

1. Loop over the top-left corners of all possible 2x2 squares.
2. Count how many 'B' and 'W' cells are in each 2x2 square.
3. If for any square you can make all cells the same color by changing at most one, return `true`.
4. If no such square exists, return `false`.

### Solution Code

```typescript
function canMakeSquare(grid: string[][]): boolean {
    // Iterate over all possible 2x2 square top-left corners
    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            // Count occurrences of 'B' and 'W' in the 2x2 square
            let cntB = 0, cntW = 0;
            for (let x = 0; x < 2; x++) {
                for (let y = 0; y < 2; y++) {
                    if (grid[i + x][j + y] === 'B') {
                        cntB++;
                    } else {
                        cntW++;
                    }
                }
            }
            
            // If we can make all cells the same color by changing at most one cell
            if (cntB >= 3 || cntW >= 3) {
                return true;
            }
        }
    }
    return false;
}
```

### Explanation

1. **Outer Loop**: We loop over the top-left corner of each 2x2 square, which can have indices `(i, j)` where `i` and `j` can be either 0 or 1. This ensures that all 2x2 subgrids are covered.

2. **Inner Loop**: For each 2x2 square, we count the number of 'B' and 'W' cells.

3. **Condition**: If a square has 3 or 4 cells of the same color, it's possible to make the square uniform by changing one of the remaining cells (if any).

4. **Return**: If any of the squares satisfies the condition, we return `true`. If none of them do, we return `false`.

### Time Complexity

- **Time Complexity**: The time complexity of this solution is O(1), as the grid is always of size 3x3 and there are only a fixed number of 2x2 subgrids to check.
- **Space Complexity**: The space complexity is O(1), as we're only using a fixed amount of extra space for counting 'B' and 'W' cells.

### Example Walkthrough

#### Example 1

```typescript
const grid = [["B", "W", "B"], ["B", "W", "W"], ["B", "W", "B"]];
console.log(canMakeSquare(grid)); // Output: true
```

- For the 2x2 square starting at `(0,0)`:
  - The cells are: `['B', 'W', 'B', 'W']` → You can change one 'W' to 'B' to make it all 'B'.
  
Thus, the output is `true`.

#### Example 2

```typescript
const grid = [["B", "W", "B"], ["W", "B", "W"], ["B", "W", "B"]];
console.log(canMakeSquare(grid)); // Output: false
```

- For all 2x2 squares, none of them can be converted to all 'B' or all 'W' by changing just one cell.

Thus, the output is `false`.

#### Example 3

```typescript
const grid = [["B", "W", "B"], ["B", "W", "W"], ["B", "W", "W"]];
console.log(canMakeSquare(grid)); // Output: true
```

- The 2x2 square starting at `(1,1)` already contains all 'W' cells, so no change is needed.

Thus, the output is `true`.

---

This approach ensures that we can check for the possibility of creating a uniform 2x2 square efficiently, even when given different grid configurations.

# **canMakeSquare – JavaScript / TypeScript Interview Explanation**

Your solution is correct. The key observation is that **a 2×2 square contains four cells, and changing at most one cell is possible if at least three cells already have the same color.**

There are exactly four possible 2×2 squares in a 3×3 grid.

## **1. Optimal approach – Count colors**

Your original solution:

```typescript
function canMakeSquare(grid: string[][]): boolean {
    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            let cntB = 0;
            let cntW = 0;

            for (let x = 0; x < 2; x++) {
                for (let y = 0; y < 2; y++) {
                    if (grid[i + x][j + y] === 'B') {
                        cntB++;
                    } else {
                        cntW++;
                    }
                }
            }

            if (cntB >= 3 || cntW >= 3) {
                return true;
            }
        }
    }

    return false;
}
```

### **Why does&#x20;**`cntB >= 3 || cntW >= 3`**&#x20;work?**

| B count | W count | Can make uniform?         |
| ------- | ------- | ------------------------- |
| 4       | 0       | Yes – already uniform     |
| 3       | 1       | Yes – change one W        |
| 2       | 2       | No – requires two changes |
| 1       | 3       | Yes – change one B        |
| 0       | 4       | Yes – already uniform     |

Therefore, the condition is:

```javascript
if (cntB >= 3 || cntW >= 3) {
    return true;
}
```

## **2. Alternative approach – Count only one color**

Because there are exactly four cells, we don't need two counters.

```typescript
function canMakeSquare(grid: string[][]): boolean {
    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            let blackCount = 0;

            for (let x = i; x < i + 2; x++) {
                for (let y = j; y < j + 2; y++) {
                    if (grid[x][y] === 'B') {
                        blackCount++;
                    }
                }
            }

            if (blackCount !== 2) {
                return true;
            }
        }
    }

    return false;
}
```

**Why does&#x20;**`blackCount !== 2`**&#x20;work?**

- 0 black → all white.
- 1 black → change one black to white.
- 2 black → requires two changes.
- 3 black → change one white to black.
- 4 black → all black.

This is a simpler condition.

## **3. Alternative approach – Using directions**

Your original solution uses a directions array:

```typescript
function canMakeSquare(grid: string[][]): boolean {
    const dirs = [0, 0, 1, 1, 0];

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            let blackCount = 0;

            for (let k = 0; k < 4; k++) {
                const x = i + dirs[k];
                const y = j + dirs[k + 1];

                if (grid[x][y] === 'B') {
                    blackCount++;
                }
            }

            if (blackCount !== 2) {
                return true;
            }
        }
    }

    return false;
}
```

The direction pairs are:

```javascript
[0, 0] // Top-left
[0, 1] // Top-right
[1, 1] // Bottom-right
[1, 0] // Bottom-left
```

This is a valid way to iterate over the four cells.

## **4. Dry run**

Input:

```javascript
const grid = [
    ['B', 'W', 'B'],
    ['B', 'W', 'W'],
    ['B', 'W', 'B']
];
```

The four squares:

**Square 1 – Top-left**

B

W

B

W

2 B + 2 W → False

**Square 2 – Top-right**

W

B

W

W

3 W + 1 B → True

The function returns `true` immediately when it finds the second square.

## **5. Time and space complexity**

| Complexity | Value | Explanation                                 |
| ---------- | ----- | ------------------------------------------- |
| Time       | O(1)  | Exactly four squares, four cells per square |
| Space      | O(1)  | Only counters and loop variables            |

For a generalized grid of R rows and C columns, the same algorithm takes O(R × C) time and O(1) auxiliary space.

## **6. Important interview follow-up questions**

1. What if the grid is 4×4 instead of 3×3?
2. What if we can change at most two cells?
3. What if the square size is K×K?
4. How would you find every 2×2 square that can become uniform?
5. Can you solve this using `every()` or `some()`?
6. Why is checking only the four corners of the entire grid insufficient?
7. What happens when all four cells have the same color?
8. How would you generalize this solution to more than two colors?

**Interview takeaway:** The important part is identifying the mathematical condition: a 2×2 square is achievable with at most one change if its majority color appears at least three times. This turns a grid problem into a simple counting problem.

# **canMakeSquare – 8 Advanced Interview Follow-ups**

Let's generalize the original problem using one important observation:

For a square containing `N` cells, if we want to make every cell the same color by changing at most `M` cells, then:

\\[ \text{minimum changes} = N - \text{maximum frequency of any color} \\]

Therefore:

\\[ \boxed{\text{Possible if maximum frequency} \geq N-M} \\]

This formula works for 2×2 squares, K×K squares, and grids containing more than two colors.

## **1. What if the grid is 4×4 instead of 3×3?**

A 4×4 grid contains:

\\[ (4-1)\times(4-1)=9 \\]

possible 2×2 squares.

We simply change the loop boundaries so that every possible top-left corner is checked.

### **JavaScript solution**

```javascript
function canMakeSquare(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    for (let i = 0; i <= rows - 2; i++) {
        for (let j = 0; j <= cols - 2; j++) {
            let blackCount = 0;

            for (let x = i; x < i + 2; x++) {
                for (let y = j; y < j + 2; y++) {
                    if (grid[x][y] === 'B') {
                        blackCount++;
                    }
                }
            }

            if (blackCount !== 2) {
                return true;
            }
        }
    }

    return false;
}
```

Example:

```javascript
const grid = [
    ['B', 'W', 'B', 'W'],
    ['B', 'W', 'W', 'W'],
    ['W', 'B', 'B', 'B'],
    ['W', 'B', 'B', 'B']
];

console.log(canMakeSquare(grid));
```

**Complexity:**

- Time: O(R × C), because each 2×2 square requires four checks.
- Space: O(1).

For a 4×4 grid, there are nine candidate squares.

## **2. What if we can change at most two cells?**

For a 2×2 square, there are four cells.

If we can change at most two cells, at least two cells must already have the same color.

For a binary grid:

\\[ \max(B,W)\geq 4-2 \\]

### **JavaScript solution**

```javascript
function canMakeSquare(grid, maxChanges = 2) {
    for (let i = 0; i < grid.length - 1; i++) {
        for (let j = 0; j < grid[0].length - 1; j++) {
            let blackCount = 0;

            for (let x = i; x < i + 2; x++) {
                for (let y = j; y < j + 2; y++) {
                    if (grid[x][y] === 'B') {
                        blackCount++;
                    }
                }
            }

            const whiteCount = 4 - blackCount;
            const maxFrequency = Math.max(
                blackCount,
                whiteCount
            );

            if (4 - maxFrequency <= maxChanges) {
                return true;
            }
        }
    }

    return false;
}
```

### **Dry run**

Consider:

```javascript
const grid = [
    ['B', 'B'],
    ['W', 'W']
];
```

Counts:

```plaintext
B = 2
W = 2
```

Minimum changes:

```plaintext
4 - Math.max(2, 2)
= 4 - 2
= 2
```

- At most one change: `false`.
- At most two changes: `true`.

**Interview takeaway:** Don't hardcode `cntB >= 3`. Calculate the maximum frequency and compare the number of required changes with the allowed limit.

## **3. What if the square size is K×K?**

Now the square can have any size K.

For example:

- K = 2 → 2×2 square.
- K = 3 → 3×3 square.
- K = 4 → 4×4 square.

We need to count the frequency of each color inside every K×K window.

### **JavaScript solution – Multiple colors supported**

```javascript
function canMakeUniformSquare(grid, k, maxChanges = 1) {
    const rows = grid.length;
    const cols = grid[0]?.length ?? 0;

    if (
        k <= 0 ||
        k > rows ||
        k > cols ||
        !Number.isInteger(k) ||
        maxChanges < 0
    ) {
        return false;
    }

    const totalCells = k * k;

    for (let i = 0; i <= rows - k; i++) {
        for (let j = 0; j <= cols - k; j++) {
            const frequency = new Map();

            let maxFrequency = 0;

            for (let x = i; x < i + k; x++) {
                for (let y = j; y < j + k; y++) {
                    const color = grid[x][y];

                    const count = (frequency.get(color) ?? 0) + 1;

                    frequency.set(color, count);

                    maxFrequency = Math.max(
                        maxFrequency,
                        count
                    );
                }
            }

            const changesRequired = totalCells - maxFrequency;

            if (changesRequired <= maxChanges) {
                return true;
            }
        }
    }

    return false;
}
```

### **Example**

```javascript
const grid = [
    ['B', 'B', 'B'],
    ['B', 'W', 'B'],
    ['B', 'B', 'B']
];

console.log(canMakeUniformSquare(grid, 3, 1));
// true
```

The 3×3 square contains:

```plaintext
B B B
B W B
B B B
```

There are eight black cells and one white cell.

Only one change is required.

### **Complexity**

Let:

- R = number of rows.
- C = number of columns.
- K = square size.

| Complexity      | Value                     |
| --------------- | ------------------------- |
| Time            | O((R-K+1) × (C-K+1) × K²) |
| Auxiliary space | O(D)                      |

Here D is the number of distinct colors in a window, at most K².

**Optimization opportunity:** For binary colors, prefix sums can calculate the number of black cells in each K×K window in O(1) after O(R × C) preprocessing. This reduces total time to O(R × C).

## **4. How would you find every 2×2 square that can become uniform?**

Previously, we returned `true` as soon as we found one valid square.

Now we need to return the coordinates of every valid square.

### **JavaScript solution**

```javascript
function findAllValidSquares(grid, maxChanges = 1) {
    const result = [];

    for (let i = 0; i < grid.length - 1; i++) {
        for (let j = 0; j < grid[0].length - 1; j++) {
            const frequency = new Map();

            for (let x = i; x < i + 2; x++) {
                for (let y = j; y < j + 2; y++) {
                    const color = grid[x][y];

                    frequency.set(
                        color,
                        (frequency.get(color) ?? 0) + 1
                    );
                }
            }

            let targetColor;
            let maxFrequency = 0;

            for (const [color, count] of frequency) {
                if (count > maxFrequency) {
                    maxFrequency = count;
                    targetColor = color;
                }
            }

            const changesRequired = 4 - maxFrequency;

            if (changesRequired <= maxChanges) {
                result.push({
                    topLeft: [i, j],
                    targetColor,
                    changesRequired
                });
            }
        }
    }

    return result;
}
```

### **Example**

```javascript
const grid = [
    ['B', 'W', 'B'],
    ['B', 'W', 'W'],
    ['B', 'W', 'B']
];

console.log(findAllValidSquares(grid));
```

Possible output:

```javascript
[
    {
        topLeft: [0, 1],
        targetColor: 'W',
        changesRequired: 1
    },
    {
        topLeft: [1, 1],
        targetColor: 'W',
        changesRequired: 1
    }
]
```

The coordinates represent the top-left corner of each valid square.

**Complexity:**

- Time: O(R × C), because each candidate square contains only four cells.
- Auxiliary space: O(D) per square, excluding the result.
- Output space: O(R × C) in the worst case.

## **5. Can you solve this using&#x20;**`every()`**&#x20;or&#x20;**`some()`**?**

Yes. JavaScript array methods can make the implementation concise.

### **Approach A: Using&#x20;**`some()`

`some()` returns true if at least one element satisfies the condition.

```javascript
function canMakeSquare(grid) {
    const positions = [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1]
    ];

    return positions.some(([i, j]) => {
        const cells = [
            grid[i][j],
            grid[i][j + 1],
            grid[i + 1][j],
            grid[i + 1][j + 1]
        ];

        const blackCount = cells.filter(
            color => color === 'B'
        ).length;

        return blackCount !== 2;
    });
}
```

Why `some()`?

Because we only need one valid square.

### **Approach B: Using&#x20;**`every()`

`every()` returns true only if all elements satisfy the condition.

We can use it to check whether a square already contains one uniform color:

```javascript
function isUniformSquare(grid, i, j) {
    const cells = [
        grid[i][j],
        grid[i][j + 1],
        grid[i + 1][j],
        grid[i + 1][j + 1]
    ];

    return (
        cells.every(color => color === 'B') ||
        cells.every(color => color === 'W')
    );
}
```

However, this checks only squares that are already uniform. It does not handle squares that need one change.

To support at most one change:

```javascript
function canMakeSquareUsingEvery(grid) {
    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            const cells = [
                grid[i][j],
                grid[i][j + 1],
                grid[i + 1][j],
                grid[i + 1][j + 1]
            ];

            const canMakeBlack = cells.filter(
                color => color !== 'B'
            ).length <= 1;

            const canMakeWhite = cells.filter(
                color => color !== 'W'
            ).length <= 1;

            if (canMakeBlack || canMakeWhite) {
                return true;
            }
        }
    }

    return false;
}
```

**Interview takeaway:**

| Method     | Best use                      |
| ---------- | ----------------------------- |
| `some()`   | At least one valid square     |
| `every()`  | All cells satisfy a condition |
| `filter()` | Count matching cells          |
| `reduce()` | Calculate color frequencies   |

## **6. Why is checking only the four corners of the entire grid insufficient?**

Because a valid 2×2 square can exist anywhere inside the grid, including the middle.

Consider this 4×4 grid:

```javascript
const grid = [
    ['B', 'W', 'B', 'W'],
    ['W', 'B', 'B', 'W'],
    ['B', 'B', 'B', 'W'],
    ['W', 'B', 'W', 'B']
];
```

The four outer corners are:

```plaintext
B       W


W       B
```

But checking only these four cells tells us nothing about all possible 2×2 squares.

For example, the square starting at `(1, 1)` is:

```plaintext
B B
B B
```

It is already uniform.

### **Correct approach**

Check every possible top-left position:

```javascript
for (let i = 0; i <= rows - 2; i++) {
    for (let j = 0; j <= cols - 2; j++) {
        // Check the 2x2 square
    }
}
```

For a grid with R rows and C columns, the number of 2×2 squares is:

\\[ (R-1)(C-1) \\]

**Interview takeaway:** Always distinguish between checking the boundary of a matrix and checking every possible submatrix.

## **7. What happens when all four cells have the same color?**

The square is already uniform, so we need zero changes.

Example:

```javascript
const grid = [
    ['B', 'B'],
    ['B', 'B']
];
```

Counts:

```plaintext
B = 4
W = 0
```

Required changes:

\\[ 4-\max(4,0)=0 \\]

Therefore:

```javascript
console.log(canMakeSquare(grid)); // true
```

Remember that the requirement says **at most one change**, not exactly one change.

These cases are all valid:

| Same-color cells | Changes required |
| ---------------- | ---------------- |
| 4                | 0                |
| 3                | 1                |
| 2                | 2                |
| 1                | 3                |
| 0                | 4                |

For a binary 2×2 grid with at most one change:

```javascript
if (blackCount >= 3 || whiteCount >= 3) {
    return true;
}
```

For a generalized number of changes:

```javascript
const changesRequired =
    4 - Math.max(blackCount, whiteCount);

return changesRequired <= maxChanges;
```

## **8. How would you generalize this solution to more than two colors?**

This is where a frequency `Map` becomes particularly useful.

Suppose the grid contains:

- B = Black
- W = White
- R = Red
- G = Green

We can change cells into any one of these colors.

The strategy remains the same:

1. Count the frequency of every color.
2. Find the color with the maximum frequency.
3. Calculate how many cells need changing.
4. Compare with the allowed number of changes.

### **Example**

```javascript
const grid = [
    ['R', 'B'],
    ['R', 'G']
];
```

Frequency:

```javascript
{
    R: 2,
    B: 1,
    G: 1
}
```

Maximum frequency = 2.

Required changes:

\\[ 4-2=2 \\]

If the allowed changes are two, return `true`.

### **Complete generalized solution**

```javascript
function canMakeUniformSquare(
    grid,
    k = 2,
    maxChanges = 1
) {
    const rows = grid.length;
    const cols = grid[0]?.length ?? 0;

    if (
        !Number.isInteger(k) ||
        k <= 0 ||
        k > rows ||
        k > cols ||
        !Number.isInteger(maxChanges) ||
        maxChanges < 0
    ) {
        return false;
    }

    const totalCells = k * k;

    for (let i = 0; i <= rows - k; i++) {
        for (let j = 0; j <= cols - k; j++) {
            const frequency = new Map();

            let maxFrequency = 0;

            for (let x = i; x < i + k; x++) {
                for (let y = j; y < j + k; y++) {
                    const color = grid[x][y];

                    const count =
                        (frequency.get(color) || 0) + 1;

                    frequency.set(color, count);

                    maxFrequency = Math.max(
                        maxFrequency,
                        count
                    );
                }
            }

            const changesRequired =
                totalCells - maxFrequency;

            if (changesRequired <= maxChanges) {
                return true;
            }
        }
    }

    return false;
}
```

### **Testing**

```javascript
const grid = [
    ['R', 'B'],
    ['R', 'G']
];

console.log(
    canMakeUniformSquare(grid, 2, 2)
); // true

console.log(
    canMakeUniformSquare(grid, 2, 1)
); // false
```

### **Complexity**

Let D be the number of distinct colors in a square.

| Complexity      | Value                     |
| --------------- | ------------------------- |
| Time            | O((R-K+1) × (C-K+1) × K²) |
| Auxiliary space | O(D)                      |

# **Final interview revision**

## **Which approach should you choose?**

| Requirement                   | Recommended approach         |
| ----------------------------- | ---------------------------- |
| Fixed 3×3 grid, binary colors | Two counters                 |
| Larger grid, binary colors    | One color counter            |
| At most M changes             | Maximum frequency            |
| K×K square                    | Nested loops + frequency Map |
| Find any valid square         | `some()`                     |
| Find every valid square       | Collect results in an array  |
| Multiple colors               | Frequency Map                |
| Large grid with binary colors | 2D prefix sums               |

## **Test your understanding**

**Interview mini quiz**

0/6 answered

**1. A 2×2 square has 2 B and 2 W. How many changes are required?**

0

1

2

3

**2. A 3×3 square contains 7 red cells and 2 blue cells. Minimum changes?**

1

2

3

7

**3. How many 2×2 squares exist in a 5×5 grid?**

16

20

25

9

**4. Which method checks whether at least one candidate satisfies a condition?**

every()

some()

map()

reduce()

**5. What is the minimum number of changes for a K×K square?**

K² - minimum frequency

K² - maximum frequency

Maximum frequency

K²

**6. What data structure is useful when there are multiple colors?**

Stack

Queue

Map

Linked list

Submit answers

**One correction to the quiz explanation:** Question 2's correct answer is 2 changes (7 red and 2 blue), as the explanation itself states.

**Most important formula to remember:**

\\[ \boxed{\text{Minimum changes}=\text{Total cells}-\text{Maximum color frequency}} \\]

This single formula solves all eight follow-up variations.
