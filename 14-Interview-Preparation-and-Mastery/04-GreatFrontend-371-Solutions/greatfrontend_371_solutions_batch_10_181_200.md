# GreatFrontEnd 371 Solutions — Batch 10 (Questions 181–200)

This file covers questions **181 to 200** with their title, question description, input/output examples, and JavaScript / React implementations.

## 181. Minimum Meeting Rooms Needed

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array of meeting time intervals `[start, end]`, find the minimum number of conference rooms required.

### Input / Output

- **Input:** `minMeetingRooms([[0, 30], [5, 10], [15, 20]])`

- **Output:** `2`

### Solution (JS)

```javascript
export function minMeetingRooms(intervals) {
  const starts = intervals.map((i) => i[0]).sort((a, b) => a - b);
  const ends = intervals.map((i) => i[1]).sort((a, b) => a - b);

  let s = 0;
  let e = 0;
  let rooms = 0;
  let maxRooms = 0;

  while (s < intervals.length) {
    if (starts[s] < ends[e]) {
      rooms++;
      s++;
    } else {
      rooms--;
      e++;
    }
    maxRooms = Math.max(maxRooms, rooms);
  }

  return maxRooms;
}
```

## 182. Graph Count Connected Components

**Meta:** Free · Algo coding · Medium

### Question Description

Given `n` nodes labeled `0` to `n - 1` and a list of undirected `edges`, return the number of connected components in the graph.

### Input / Output

- **Input:** `countComponents(5, [[0, 1], [1, 2], [3, 4]])`

- **Output:** `2`

### Solution (JS)

```javascript
export function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }

  let components = n;
  for (const [u, v] of edges) {
    const pu = find(u);
    const pv = find(v);
    if (pu !== pv) {
      parent[pu] = pv;
      components--;
    }
  }

  return components;
}
```

## 183. Is the Graph a Tree

**Meta:** Free · Algo coding · Medium

### Question Description

Given `n` nodes and a list of undirected `edges`, determine whether these edges form a valid tree (connected and acyclic).

### Input / Output

- **Input:** `validTree(5, [[0, 1], [0, 2], [0, 3], [1, 4]])`

- **Output:** `true`

### Solution (JS)

```javascript
export function validTree(n, edges) {
  if (edges.length !== n - 1) return false;

  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Set();

  function dfs(node, parent) {
    if (visited.has(node)) return false;
    visited.add(node);
    for (const nei of adj[node]) {
      if (nei === parent) continue;
      if (!dfs(nei, node)) return false;
    }
    return true;
  }

  return dfs(0, -1) && visited.size === n;
}
```

## 184. Meeting Calendar

**Meta:** Free · Algo coding · Easy

### Question Description

Given an array of meeting time intervals `[start, end]`, determine if a person could attend all meetings without any overlaps.

### Input / Output

- **Input:** `canAttendMeetings([[0, 30], [5, 10], [15, 20]])`

- **Output:** `false`

### Solution (JS)

```javascript
export function canAttendMeetings(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i][0] < sorted[i - 1][1]) return false;
  }
  return true;
}
```

## 185. Longest Consecutive Number Sequence

**Meta:** Free · Algo coding · Medium

### Question Description

Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence in $O(n)$ time.

### Input / Output

- **Input:** `longestConsecutive([100, 4, 200, 1, 3, 2])`

- **Output:** `4` (`[1, 2, 3, 4]`)

### Solution (JS)

```javascript
export function longestConsecutive(nums) {
  const set = new Set(nums);
  let longest = 0;

  for (const num of set) {
    if (!set.has(num - 1)) {
      let length = 1;
      while (set.has(num + length)) {
        length++;
      }
      longest = Math.max(longest, length);
    }
  }

  return longest;
}
```

## 186. Course Dependency

**Meta:** Free · Algo coding · Medium

### Question Description

Given `numCourses` and a list of prerequisite pairs `[course, prereq]`, determine if it is possible to finish all courses (cycle detection in a directed graph).

### Input / Output

- **Input:** `canFinish(2, [[1, 0]])`

- **Output:** `true`

### Solution (JS)

```javascript
export function canFinish(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  for (const [course, pre] of prerequisites) {
    adj[course].push(pre);
  }

  const state = new Array(numCourses).fill(0); // 0=unvisited, 1=visiting, 2=done

  function dfs(course) {
    if (state[course] === 1) return false;
    if (state[course] === 2) return true;

    state[course] = 1;
    for (const pre of adj[course]) {
      if (!dfs(pre)) return false;
    }
    state[course] = 2;
    return true;
  }

  for (let i = 0; i < numCourses; i++) {
    if (!dfs(i)) return false;
  }
  return true;
}
```

## 187. Graph Clone

**Meta:** Free · Algo coding · Medium

### Question Description

Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph.

### Input / Output

- **Input:** `node: { val: number, neighbors: Node[] }`

- **Output:** Deeply cloned `Node`

### Solution (JS)

```javascript
class Node {
  constructor(val = 0, neighbors = []) {
    this.val = val;
    this.neighbors = neighbors;
  }
}

export function cloneGraph(node) {
  if (!node) return null;
  const clones = new Map();

  function dfs(curr) {
    if (clones.has(curr)) return clones.get(curr);
    const copy = new Node(curr.val);
    clones.set(curr, copy);
    for (const neighbor of curr.neighbors) {
      copy.neighbors.push(dfs(neighbor));
    }
    return copy;
  }

  return dfs(node);
}
```

## 188. Ocean Flow

**Meta:** Free · Algo coding · Medium

### Question Description

Given an `m x n` height matrix where the Pacific ocean borders the top/left and the Atlantic ocean borders the bottom/right, return all coordinates from which rainwater can flow to both oceans.

### Input / Output

- **Input:** `heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]`

- **Output:** `[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]`

### Solution (JS)

```javascript
export function pacificAtlantic(heights) {
  const rows = heights.length;
  const cols = heights[0].length;
  const pac = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const atl = Array.from({ length: rows }, () => new Array(cols).fill(false));

  function dfs(r, c, visited, prevHeight) {
    if (
      r < 0 ||
      c < 0 ||
      r >= rows ||
      c >= cols ||
      visited[r][c] ||
      heights[r][c] < prevHeight
    ) {
      return;
    }
    visited[r][c] = true;
    const h = heights[r][c];
    dfs(r + 1, c, visited, h);
    dfs(r - 1, c, visited, h);
    dfs(r, c + 1, visited, h);
    dfs(r, c - 1, visited, h);
  }

  for (let c = 0; c < cols; c++) {
    dfs(0, c, pac, heights[0][c]);
    dfs(rows - 1, c, atl, heights[rows - 1][c]);
  }
  for (let r = 0; r < rows; r++) {
    dfs(r, 0, pac, heights[r][0]);
    dfs(r, cols - 1, atl, heights[r][cols - 1]);
  }

  const result = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (pac[r][c] && atl[r][c]) result.push([r, c]);
    }
  }
  return result;
}
```

## 189. Count Islands in a Grid

**Meta:** Free · Algo coding · Medium

### Question Description

Given an `m x n` 2D binary grid representing `'1'`s (land) and `'0'`s (water), return the number of distinct islands.

### Input / Output

- **Input:** `numIslands([['1','1','0'],['0','1','0'],['0','0','1']])`

- **Output:** `2`

### Solution (JS)

```javascript
export function numIslands(grid) {
  if (!grid || grid.length === 0) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] === "0") {
      return;
    }
    grid[r][c] = "0";
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        count++;
        dfs(r, c);
      }
    }
  }

  return count;
}
```

## 190. End of Array Reachable

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array `nums` where each element represents the maximum jump length from that index, determine if you can reach the last index starting from index `0`.

### Input / Output

- **Input:** `canJump([2, 3, 1, 1, 4])`

- **Output:** `true`

### Solution (JS)

```javascript
export function canJump(nums) {
  let goal = nums.length - 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    if (i + nums[i] >= goal) {
      goal = i;
    }
  }
  return goal === 0;
}
```

## 191. Neighborhood Theft

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array of non-negative integers representing the amount of money in each house along a street, return the maximum amount you can rob without robbing two adjacent houses.

### Input / Output

- **Input:** `rob([2, 7, 9, 3, 1])`

- **Output:** `12` (`2 + 9 + 1`)

### Solution (JS)

```javascript
export function rob(nums) {
  let prev2 = 0;
  let prev1 = 0;

  for (const amount of nums) {
    const curr = Math.max(prev1, prev2 + amount);
    prev2 = prev1;
    prev1 = curr;
  }

  return prev1;
}
```

## 192. Neighborhood Theft (Circular)

**Meta:** Free · Algo coding · Medium

### Question Description

Same as Neighborhood Theft, except the houses are arranged in a circle so the first and last houses are adjacent.

### Input / Output

- **Input:** `robCircular([2, 3, 2])`

- **Output:** `3`

### Solution (JS)

```javascript
export function robCircular(nums) {
  if (nums.length === 0) return 0;
  if (nums.length === 1) return nums[0];

  function robLinear(start, end) {
    let prev2 = 0;
    let prev1 = 0;
    for (let i = start; i <= end; i++) {
      const curr = Math.max(prev1, prev2 + nums[i]);
      prev2 = prev1;
      prev1 = curr;
    }
    return prev1;
  }

  return Math.max(robLinear(0, nums.length - 2), robLinear(1, nums.length - 1));
}
```

## 193. Decode Message

**Meta:** Free · Algo coding · Medium

### Question Description

Given a numeric string `s` where `'1'`–`'26'` map to `'A'`–`'Z'`, return the total number of ways to decode it.

### Input / Output

- **Input:** `numDecodings('226')`

- **Output:** `3` (`'BZ'`, `'VF'`, `'BBF'`)

### Solution (JS)

```javascript
export function numDecodings(s) {
  if (!s || s[0] === "0") return 0;
  let prev = 1;
  let curr = 1;

  for (let i = 1; i < s.length; i++) {
    let next = 0;
    if (s[i] !== "0") next += curr;
    const twoDigit = Number(s.slice(i - 1, i + 1));
    if (twoDigit >= 10 && twoDigit <= 26) next += prev;
    prev = curr;
    curr = next;
  }

  return curr;
}
```

## 194. Distinct Paths in Grid

**Meta:** Free · Algo coding · Medium

### Question Description

Calculate the number of unique paths for a robot starting at the top-left corner of an `m x n` grid to reach the bottom-right corner, moving only right or down.

### Input / Output

- **Input:** `uniquePaths(3, 7)`

- **Output:** `28`

### Solution (JS)

```javascript
export function uniquePaths(m, n) {
  const dp = new Array(n).fill(1);

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[c] += dp[c - 1];
    }
  }

  return dp[n - 1];
}
```

## 195. Combinations for Target Sum

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array of distinct positive integers `nums` and a `target`, return the number of possible ordered combinations that add up to `target`.

### Input / Output

- **Input:** `combinationSum4([1, 2, 3], 4)`

- **Output:** `7`

### Solution (JS)

```javascript
export function combinationSum4(nums, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;

  for (let t = 1; t <= target; t++) {
    for (const num of nums) {
      if (t - num >= 0) {
        dp[t] += dp[t - num];
      }
    }
  }

  return dp[target];
}
```

## 196. Segment Words

**Meta:** Free · Algo coding · Medium

### Question Description

Given a string `s` and a dictionary of strings `wordDict`, return `true` if `s` can be segmented into a space-separated sequence of one or more dictionary words.

### Input / Output

- **Input:** `wordBreak('leetcode', ['leet', 'code'])`

- **Output:** `true`

### Solution (JS)

```javascript
export function wordBreak(s, wordDict) {
  const dict = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;

  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && dict.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }

  return dp[s.length];
}
```

## 197. Connect Four

**Meta:** Premium · UI coding · Medium

### Question Description

Build a two-player Connect Four game where players take turns dropping colored discs into a 6×7 vertical board, with automatic win detection (horizontal, vertical, diagonal) and a reset button.

### Input / Output

- **Input:** User clicks on columns `0..6`.

- **Output:** Interactive React Connect Four board with turn indicator and winner banner.

### Solution (React)

```js
import { useState } from "react";

const ROWS = 6;
const COLS = 7;

function createBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

function checkWin(board, r, c, player) {
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];
  for (const [dr, dc] of dirs) {
    let count = 1;
    for (const sign of [1, -1]) {
      let nr = r + dr * sign;
      let nc = c + dc * sign;
      while (
        nr >= 0 &&
        nr < ROWS &&
        nc >= 0 &&
        nc < COLS &&
        board[nr][nc] === player
      ) {
        count++;
        nr += dr * sign;
        nc += dc * sign;
      }
    }
    if (count >= 4) return true;
  }
  return false;
}

export function ConnectFour() {
  const [board, setBoard] = useState(createBoard);
  const [player, setPlayer] = useState("R");
  const [winner, setWinner] = useState(null);

  function dropDisc(col) {
    if (winner) return;
    let row = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (!board[r][col]) {
        row = r;
        break;
      }
    }
    if (row === -1) return;

    const next = board.map((r) => [...r]);
    next[row][col] = player;
    setBoard(next);

    if (checkWin(next, row, col, player)) {
      setWinner(player);
    } else {
      setPlayer(player === "R" ? "Y" : "R");
    }
  }

  function reset() {
    setBoard(createBoard());
    setPlayer("R");
    setWinner(null);
  }

  return (
    <div>
      <div>
        {winner
          ? `Winner: ${winner === "R" ? "Red" : "Yellow"}`
          : `Turn: ${player === "R" ? "Red" : "Yellow"}`}
      </div>
      <div
        style={{
          display: "inline-grid",
          gridTemplateColumns: `repeat(${COLS}, 40px)`,
          gap: 4,
          background: "#2563eb",
          padding: 8,
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => dropDisc(c)}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "none",
                background:
                  cell === "R" ? "#ef4444" : cell === "Y" ? "#eab308" : "#fff",
                cursor: "pointer",
              }}
            />
          )),
        )}
      </div>
      <div>
        <button onClick={reset}>Reset Game</button>
      </div>
    </div>
  );
}
```

## 198. Dice Roller

**Meta:** Free · UI coding · Medium

### Question Description

Build a dice roller app where the user specifies the number of 6-sided dice (1–12), clicks Roll, and sees the rolled dice displayed in a grid.

### Input / Output

- **Input:** Numeric input for number of dice + Roll button click.

- **Output:** Interactive React dice roller component.

### Solution (React)

```js
import { useState } from "react";

export function DiceRoller() {
  const [numDice, setNumDice] = useState(1);
  const [results, setResults] = useState([]);

  function handleRoll(e) {
    e.preventDefault();
    const rolls = Array.from(
      { length: numDice },
      () => Math.floor(Math.random() * 6) + 1,
    );
    setResults(rolls);
  }

  return (
    <div>
      <form onSubmit={handleRoll}>
        <label>
          Number of Dice:{" "}
          <input
            type="number"
            min={1}
            max={12}
            value={numDice}
            onChange={(e) =>
              setNumDice(Math.min(12, Math.max(1, Number(e.target.value))))
            }
          />
        </label>
        <button type="submit">Roll</button>
      </form>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 48px)",
          gap: 8,
          marginTop: 12,
        }}
      >
        {results.map((val, i) => (
          <div
            key={i}
            style={{
              width: 48,
              height: 48,
              border: "1px solid #333",
              borderRadius: 6,
              display: "grid",
              placeItems: "center",
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            {val}
          </div>
        ))}
      </div>
    </div>
  );
}
```

## 199. Longest Common Subsequence

**Meta:** Free · Algo coding · Medium

### Question Description

Given two strings `text1` and `text2`, return the length of their longest common subsequence (or `0` if none exists).

### Input / Output

- **Input:** `longestCommonSubsequence('abcde', 'ace')`

- **Output:** `3` (`'ace'`)

### Solution (JS)

```javascript
export function longestCommonSubsequence(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (text1[i] === text2[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  return dp[0][0];
}
```

## 200. Staircase Climbing Combinations

**Meta:** Free · Algo coding · Easy

### Question Description

You are climbing a staircase with `n` steps. Each time you can climb 1 or 2 steps. Return the number of distinct ways to reach the top.

### Input / Output

- **Input:** `climbStairs(5)`

- **Output:** `8`

### Solution (JS)

```javascript
export function climbStairs(n) {
  if (n <= 1) return 1;
  let prev = 1;
  let curr = 1;

  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }

  return curr;
}
```
