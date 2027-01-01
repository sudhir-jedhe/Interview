# **Blind 75 – Complete JavaScript Code Review**

We'll review the complete collection in manageable sections, preserving the original problem order.

For every problem, I'll cover:

1. **Problem Statement, Input, Output, and Explanation**
2. Review of your implementation — what is correct and what needs fixing.
3. Optimized JavaScript implementation.
4. Dry run with an example.
5. Time and space complexity, distinguishing auxiliary space from output space.
6. Edge cases and production considerations.
7. Senior-level interview follow-ups and alternative approaches.

I'll also distinguish between code that is correct for standard interview constraints and code that needs additional validation for production use.

## **Part 1 — GreatFrontend questions 1–11**

Let's start with the first 11 solutions you supplied.

## **Section A — Dynamic Programming, Greedy, Trie, and Heap Problems**

### **1. Minimum Coins for Change**

**Problem Statement**

Given coin denominations and a target amount, find the minimum number of coins required to make that amount. Each denomination can be used unlimited times.

**Input**

```javascript
coins = [1, 2, 5];
amount = 11;
```

**Output**

```javascript
3;
```

**Explanation**

The optimal combination is:

```plaintext
5 + 5 + 1 = 11
```

Three coins are required.

#### **Review of your implementation**

Correct algorithm

Your bottom-up DP solution is correct.

```javascript
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (i - coin >= 0) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

The recurrence is:

\\[ dp[a] = \min\_{c \leq a}(1 + dp[a-c]) \\]

Base case:

\\[ dp[0] = 0 \\]

**Improvement:** Start the amount loop at the smallest denomination that can contribute. Also validate the input.

#### **Optimized implementation**

```javascript
function coinChange(coins, amount) {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new Error("Invalid amount");
  }

  if (coins.some((c) => !Number.isInteger(c) || c <= 0)) {
    throw new Error("Coins must be positive integers");
  }

  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (const coin of new Set(coins)) {
    for (let current = coin; current <= amount; current++) {
      dp[current] = Math.min(dp[current], dp[current - coin] + 1);
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

#### **Dry run**

For `coins = [1, 2, 5]`, `amount = 6`:

| Amount | Minimum coins | Combination |
| ------ | ------------- | ----------- |
| 0      | 0             | Empty       |
| 1      | 1             | 1           |
| 2      | 1             | 2           |
| 3      | 2             | 2 + 1       |
| 4      | 2             | 2 + 2       |
| 5      | 1             | 5           |
| 6      | 2             | 5 + 1       |

Output: `2`.

**Complexity**

- Time: O(A × C).
- Space: O(A).
- A = target amount; C = number of distinct denominations.

**Alternative approaches**

| Approach              | Time                  | Space          |
| --------------------- | --------------------- | -------------- |
| Brute-force recursion | Exponential           | O(A) stack     |
| Memoization           | O(A × C)              | O(A)           |
| Bottom-up DP          | O(A × C)              | O(A)           |
| Greedy                | Not generally optimal | O(1) auxiliary |

**Senior interview follow-ups**

1. Return the actual coin combination, not just the count.
2. Each coin can be used only once.
3. Find the number of possible combinations instead of the minimum.
4. Explain why greedy fails for `[1, 3, 4]`, amount `6`.
5. Handle very large coin counts using `BigInt` where applicable.

### **2. Longest Increasing Subsequence (LIS)**

**Problem Statement**

Find the length of the longest strictly increasing subsequence of an array.

A subsequence preserves relative order, but its elements do not need to be adjacent.

**Input**

```javascript
nums = [10, 9, 2, 5, 3, 7, 101, 18];
```

**Output**

```javascript
4;
```

**Explanation**

One longest increasing subsequence is:

```javascript
[2, 3, 7, 101];
```

#### **Review of your implementation**

Correct and optimal

Your patience-sorting approach with binary search is correct.

```javascript
function lengthOfLIS(nums) {
  const tails = [];

  for (const num of nums) {
    let left = 0;
    let right = tails.length;

    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);

      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    tails[left] = num;
  }

  return tails.length;
}
```

One important detail: `tails` does **not necessarily contain an actual subsequence**. It stores the smallest possible ending value for an increasing subsequence of each length.

#### **Dry run**

Input:

```javascript
[10, 9, 2, 5, 3, 7, 101, 18];
```

| Number | Tails after processing |
| ------ | ---------------------- |
| 10     | `[10]`                 |
| 9      | `[9]`                  |
| 2      | `[2]`                  |
| 5      | `[2, 5]`               |
| 3      | `[2, 3]`               |
| 7      | `[2, 3, 7]`            |
| 101    | `[2, 3, 7, 101]`       |
| 18     | `[2, 3, 7, 18]`        |

Final length: `4`.

#### **Alternative: Dynamic Programming**

```javascript
function lengthOfLISDP(nums) {
  const n = nums.length;
  if (n === 0) return 0;

  const dp = new Array(n).fill(1);
  let result = 1;

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }

    result = Math.max(result, dp[i]);
  }

  return result;
}
```

**Complexity**

| Approach              | Time       | Space |
| --------------------- | ---------- | ----- |
| Dynamic programming   | O(N²)      | O(N)  |
| Binary search + tails | O(N log N) | O(N)  |

**Senior interview follow-ups**

1. Return the actual longest increasing subsequence.
2. Find the longest non-decreasing subsequence.
3. Count the number of LIS sequences.
4. Find the longest decreasing subsequence.
5. Explain why binary search uses `tails[mid] < num`, rather than `<=`.

### **3. Task Coordination (Task Scheduler)**

**Problem Statement**

Given tasks represented by uppercase letters and a cooldown interval `n`, find the minimum number of CPU intervals required to execute all tasks.

The same task must have at least `n` intervals between consecutive executions. Different tasks can run during the cooldown.

**Input**

```javascript
tasks = ["A", "A", "A", "B", "B", "B"];
n = 2;
```

**Output**

```javascript
8;
```

**Explanation**

One valid schedule is:

```plaintext
A → B → idle → A → B → idle → A → B
```

#### **Review of your implementation**

One edge-case bug

Your frequency formula is correct:

\\[ \text{intervals} = \max\left( N,\\, (f\_{\max}-1)(n+1)+m \right) \\]

Where:

- \\(f\_{\max}\\) is the highest task frequency.
- \\(m\\) is the number of tasks having that frequency.
- \\(N\\) is the total number of tasks.

However, your code returns `26` for an empty task array because all 26 frequencies are zero and all 26 entries match the maximum frequency.

#### **Corrected implementation**

```javascript
function leastInterval(tasks, n) {
  if (tasks.length === 0) return 0;

  const freq = new Array(26).fill(0);

  for (const task of tasks) {
    const index = task.charCodeAt(0) - 65;

    if (index < 0 || index >= 26) {
      throw new Error("Tasks must be uppercase A-Z");
    }

    freq[index]++;
  }

  const maxFreq = Math.max(...freq);

  const maxCount = freq.filter((count) => count === maxFreq).length;

  const intervals = (maxFreq - 1) * (n + 1) + maxCount;

  return Math.max(tasks.length, intervals);
}
```

#### **Dry run**

Input:

```javascript
(["A", "A", "A", "B", "B", "B"], 2);
```

- Maximum frequency = 3.
- Number of tasks with maximum frequency = 2.
- Total tasks = 6.

\\[ (3-1)(2+1)+2 = 8 \\]

\\[ \max(6,8)=8 \\]

**Complexity**

- Time: O(N + 26) = O(N).
- Space: O(1), because the frequency array has fixed size.

**Alternative approaches**

1. Max heap: repeatedly schedule the most frequent available task.
2. Queue: track tasks waiting for cooldown expiration.
3. Greedy frequency formula: the most concise solution for the standard problem.

The heap-and-queue approach is useful when you need to construct an actual schedule, rather than only return its length.

**Senior interview follow-ups**

1. Return the actual schedule, including idle intervals.
2. Support arbitrary task names, not only A–Z.
3. Handle different cooldown periods per task.
4. Support multiple CPUs.
5. Explain why the frequency formula gives a lower bound and why it is achievable.

### **4. Find Words in Grid (Word Search II)**

**Problem Statement**

Given a character grid and a list of words, find all words that can be constructed by moving horizontally or vertically between adjacent cells.

A cell cannot be reused within the same word.

**Input**

```javascript
const board = [
  ["o", "a", "a", "n"],
  ["e", "t", "a", "e"],
  ["i", "h", "k", "r"],
  ["i", "f", "l", "v"],
];

const words = ["oath", "pea", "eat", "rain"];
```

**Output**

```javascript
["oath", "eat"];
```

**Explanation**

Your solution combines:

- Trie construction to share common prefixes.
- DFS to explore possible paths.
- Backtracking to restore visited cells.
- Trie terminal markers to prevent duplicate results.

#### **Review of your implementation**

Correct core algorithm

Your implementation is correct for the standard non-empty grid and lowercase-word constraints.

Important improvements:

1. Handle empty boards and empty rows.
2. Avoid mutating the input board if the caller expects immutability.
3. Use `Map` for Trie children to avoid object-key collisions.
4. Prune exhausted Trie branches to avoid unnecessary DFS work.
5. Consider recursion depth for unusually large boards and words.

#### **Improved implementation**

```javascript
function findWords(board, words) {
  const rows = board.length;

  if (rows === 0 || board[0].length === 0) {
    return [];
  }

  const cols = board[0].length;

  if (!board.every((row) => row.length === cols)) {
    throw new Error("Board must be rectangular");
  }

  const root = new Map();

  // Build Trie
  for (const word of words) {
    if (word.length === 0) continue;

    let node = root;

    for (const char of word) {
      if (!node.has(char)) {
        node.set(char, new Map());
      }

      node = node.get(char);
    }

    node.set("*", word);
  }

  const result = [];
  const visited = Array.from({ length: rows }, () =>
    new Array(cols).fill(false),
  );

  function dfs(r, c, node) {
    const char = board[r][c];

    if (visited[r][c] || !node.has(char)) {
      return;
    }

    const next = node.get(char);

    if (next.has("*")) {
      result.push(next.get("*"));
      next.delete("*");
    }

    visited[r][c] = true;

    if (r > 0) dfs(r - 1, c, next);
    if (r + 1 < rows) dfs(r + 1, c, next);
    if (c > 0) dfs(r, c - 1, next);
    if (c + 1 < cols) dfs(r, c + 1, next);

    visited[r][c] = false;

    // Prune exhausted Trie branches
    if (next.size === 0) {
      node.delete(char);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dfs(r, c, root);
    }
  }

  return result;
}
```

#### **Dry run**

For `"oath"`:

```plaintext
o → a → t → h
```

The DFS finds the path:

```plaintext
(0,0) → (0,1) → (1,1) → (2,1)
```

The Trie terminal node identifies `"oath"`.

The same process finds `"eat"`.

#### **Complexity**

Let:

- R = number of rows.
- C = number of columns.
- W = number of words.
- L = maximum word length.
- S = total number of characters across all words.

Trie construction:

\\[ O(S) \\]

A conservative DFS upper bound:

\\[ O(R \cdot C \cdot 4 \cdot 3^{L-1}) \\]

The first move has at most four choices; subsequent moves have at most three because the previous cell cannot be reused.

- Trie space: O(S).
- Visited matrix: O(R × C).
- DFS stack: O(L).
- Result space: proportional to total returned word lengths.

The actual runtime is usually much better because Trie prefixes prune paths that cannot match any word.

**Alternative approaches**

| Approach                | Trade-off                          |
| ----------------------- | ---------------------------------- |
| Individual DFS per word | Repeats work for common prefixes   |
| Trie + DFS              | Shares prefixes; preferred         |
| Trie + DFS + pruning    | Reduces work after words are found |

**Senior interview follow-ups**

1. Avoid modifying the board.
2. Support diagonal movement.
3. Return the coordinates for each found word.
4. Handle duplicate words in the input.
5. Handle very large dictionaries using a compressed Trie.
6. Prevent recursion stack overflow for unusually long paths.

### **5. Number Stream Median**

**Problem Statement**

Design a data structure that accepts numbers one at a time and returns the median of all numbers received so far.

**Input**

```javascript
addNum(1);
addNum(2);
findMedian();

addNum(3);
findMedian();
```

**Output**

```javascript
1.5;
2;
```

**Explanation**

For an even number of elements, the median is the average of the two middle elements.

For an odd number of elements, it is the middle element.

#### **Review of your implementation**

Correct, but inefficient insertion

Your sorted-array implementation works:

```javascript
this.nums.splice(left, 0, num);
```

Binary search finds the insertion position in O(log N), but `splice` shifts elements, making insertion O(N).

| Operation   | Your implementation |
| ----------- | ------------------- |
| Add number  | O(N)                |
| Find median | O(1)                |
| Space       | O(N)                |

For a small stream, this is perfectly reasonable. For a large stream, use two heaps.

#### **Optimized approach: Two heaps**

[LeetCode 295: Find Median from Data Stream | by Claire Lee | Medium](https://images.openai.com/static-rsc-4/cXAhG4X6ULNmYo0sThPmPYd2KM-YPEgyDs1kP_pfXq4qIkeotgOv3tKTKpJS2IaWfh2Z64DvkenvVJUd4NnkuV6FEmRA9aTfI1c79zBPOdsF37dA5lv_im_FMUm71ejqLcW9jpPKdgCj8KFqBXtbPD25KIpnAw_j_Ev458VM1Cg?purpose=inline)

[yuminlee2.medium.com](https://yuminlee2.medium.com/leetcode-295-find-median-from-data-stream-9d3b4ff5270f?utm_source=chatgpt.com)

Maintain two heaps:

- `lower`: max heap containing the smaller half.
- `upper`: min heap containing the larger half.

Invariants:

1. Every value in `lower` is less than or equal to every value in `upper`.
2. `lower` has either the same number of elements as `upper` or exactly one extra element.

JavaScript does not provide a built-in heap, so we implement one.

#### **Heap implementation**

```javascript
class Heap {
  constructor(compare) {
    this.data = [];
    this.compare = compare;
  }

  size() {
    return this.data.length;
  }

  peek() {
    return this.data[0];
  }

  push(value) {
    this.data.push(value);
    this._bubbleUp(this.data.length - 1);
  }

  pop() {
    if (this.size() === 0) return undefined;

    const root = this.data[0];
    const last = this.data.pop();

    if (this.size() > 0) {
      this.data[0] = last;
      this._bubbleDown(0);
    }

    return root;
  }

  _bubbleUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (!this.compare(this.data[index], this.data[parent])) break;

      [this.data[index], this.data[parent]] = [
        this.data[parent],
        this.data[index],
      ];

      index = parent;
    }
  }

  _bubbleDown(index) {
    const n = this.size();

    while (true) {
      let best = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < n && this.compare(this.data[left], this.data[best])) {
        best = left;
      }

      if (right < n && this.compare(this.data[right], this.data[best])) {
        best = right;
      }

      if (best === index) break;

      [this.data[index], this.data[best]] = [this.data[best], this.data[index]];

      index = best;
    }
  }
}
```

#### **Median Finder implementation**

```javascript
class MedianFinder {
  constructor() {
    this.lower = new Heap((a, b) => a > b);
    this.upper = new Heap((a, b) => a < b);
  }

  addNum(num) {
    if (!Number.isFinite(num)) {
      throw new Error("Input must be a finite number");
    }

    if (this.lower.size() === 0 || num <= this.lower.peek()) {
      this.lower.push(num);
    } else {
      this.upper.push(num);
    }

    // Balance the heaps
    if (this.lower.size() > this.upper.size() + 1) {
      this.upper.push(this.lower.pop());
    } else if (this.upper.size() > this.lower.size()) {
      this.lower.push(this.upper.pop());
    }
  }

  findMedian() {
    if (this.lower.size() === 0) {
      throw new Error("No numbers available");
    }

    if (this.lower.size() > this.upper.size()) {
      return this.lower.peek();
    }

    return this.lower.peek() / 2 + this.upper.peek() / 2;
  }
}
```

#### **Dry run**

Insert:

```javascript
(1, 2, 3);
```

| Operation | Lower max heap | Upper min heap | Median |
| --------- | -------------- | -------------- | ------ |
| Add 1     | `[1]`          | `[]`           | 1      |
| Add 2     | `[1]`          | `[2]`          | 1.5    |
| Add 3     | `[2, 1]`       | `[3]`          | 2      |

**Complexity**

| Operation   | Sorted array | Two heaps |
| ----------- | ------------ | --------- |
| Add number  | O(N)         | O(log N)  |
| Find median | O(1)         | O(1)      |
| Space       | O(N)         | O(N)      |

**Senior interview follow-ups**

1. Support removal of numbers.
2. Find the median in a sliding window.
3. Handle duplicate values.
4. Handle very large streams with limited memory.
5. Explain lazy deletion for heaps.
6. Compare two heaps with an order-statistics tree.

## **Section B — Trie, Hashing, and Binary Tree Problems**

### **6. Trie (Prefix Tree)**

**Problem Statement**

Implement a Trie supporting:

- `insert(word)`
- `search(word)`
- `startsWith(prefix)`

**Input**

```javascript
const trie = new Trie();

trie.insert("apple");

trie.search("apple");
trie.search("app");
trie.startsWith("app");
```

**Output**

```javascript
true;
false;
true;
```

**Explanation**

A Trie stores characters as nodes. Each node represents a prefix.

```plaintext
root
 └── a
     └── p
         └── p
             └── l
                 └── e (END)
```

#### **Review of your implementation**

Correct for standard inputs

Your implementation is correct for ordinary lowercase words.

One improvement: use `Map` instead of plain objects for child nodes. This avoids special object-property names and makes character handling more predictable.

#### **Improved implementation**

```javascript
class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;

    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }

      node = node.children.get(char);
    }

    node.isEnd = true;
  }

  search(word) {
    const node = this._traverse(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix) {
    return this._traverse(prefix) !== null;
  }

  _traverse(str) {
    let node = this.root;

    for (const char of str) {
      if (!node.children.has(char)) {
        return null;
      }

      node = node.children.get(char);
    }

    return node;
  }
}
```

#### **Dry run**

Insert `"apple"`:

```plaintext
a → p → p → l → e
```

- `search("apple")` checks the final node's `isEnd`.
- `search("app")` finds the prefix but its `isEnd` is false.
- `startsWith("app")` only checks whether the path exists.

**Complexity**

Let L be the length of the input word or prefix.

| Operation  | Time |
| ---------- | ---- |
| Insert     | O(L) |
| Search     | O(L) |
| StartsWith | O(L) |

Space: O(T), where T is the total number of Trie nodes.

**Alternative approaches**

- Hash Set: simple word lookup, but prefix searches require additional work.
- Sorted array: binary-search-based prefix lookup, but insertion is expensive.
- Compressed Trie: reduces memory overhead for long shared paths.

**Senior interview follow-ups**

1. Delete a word from a Trie.
2. Return all words matching a prefix.
3. Implement autocomplete.
4. Support case-insensitive search.
5. Implement a compressed Trie.
6. Support Unicode grapheme clusters.

### **7. Word Finder (Word Dictionary)**

**Problem Statement**

Design a data structure that supports adding words and searching with `.` as a wildcard representing exactly one character.

**Input**

```javascript
const wd = new WordDictionary();

wd.addWord("bad");
wd.addWord("dad");
wd.addWord("mad");

wd.search("pad");
wd.search(".ad");
wd.search("b..");
```

**Output**

```javascript
false;
true;
true;
```

**Explanation**

When searching:

- A normal character follows one matching Trie edge.
- A `.` explores every possible child.
- When all characters are consumed, the final node must represent a complete word.

#### **Review of your implementation**

Correct algorithm

Your DFS approach is correct.

One minor concern is using `for...in` on ordinary objects. It can encounter inherited properties unless the object is carefully constructed. A `Map`-based Trie avoids this issue.

#### **Improved implementation**

```javascript
class WordDictionary {
  constructor() {
    this.root = new TrieNode();
  }

  addWord(word) {
    let node = this.root;

    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }

      node = node.children.get(char);
    }

    node.isEnd = true;
  }

  search(word) {
    const dfs = (index, node) => {
      if (index === word.length) {
        return node.isEnd;
      }

      const char = word[index];

      if (char !== ".") {
        const next = node.children.get(char);

        return next ? dfs(index + 1, next) : false;
      }

      for (const child of node.children.values()) {
        if (dfs(index + 1, child)) {
          return true;
        }
      }

      return false;
    };

    return dfs(0, this.root);
  }
}
```

#### **Dry run**

Dictionary:

```javascript
["bad", "dad", "mad"];
```

Search:

```javascript
".ad";
```

1. `.` explores all root children.
2. `a` follows the matching child.
3. `d` follows the next child.
4. The terminal marker confirms a complete word.

Output: `true`.

**Complexity**

Let:

- L = search pattern length.
- B = maximum number of children per Trie node.
- T = total Trie nodes.

| Operation               | Complexity        |
| ----------------------- | ----------------- |
| Add word                | O(L)              |
| Search without wildcard | O(L)              |
| Search with wildcards   | O(B^L) worst case |
| Trie storage            | O(T)              |

For lowercase English letters, B is at most 26.

The search recursion uses O(L) stack space.

**Senior interview follow-ups**

1. Support `*` to represent zero or more characters.
2. Support wildcard matching with multiple consecutive dots.
3. Implement search without recursion.
4. Optimize wildcard searches using character-frequency information.
5. Handle very large dictionaries.

### **8. Most Common Elements (Top K Frequent Elements)**

**Problem Statement**

Given an integer array, return the `k` most frequent elements.

**Input**

```javascript
nums = [1, 1, 1, 2, 2, 3];
k = 2;
```

**Output**

```javascript
[1, 2];
```

**Explanation**

Frequencies:

```plaintext
1 → 3 times
2 → 2 times
3 → 1 time
```

The two most frequent elements are `1` and `2`.

#### **Review of your implementation**

Correct bucket-sort approach

Your approach is optimal in expected asymptotic time.

One improvement: avoid collecting all elements in a bucket before slicing the result. Stop immediately after collecting `k` elements.

Also, the ordering of elements with equal frequencies is not guaranteed by the problem unless a tie-breaking rule is specified.

#### **Improved implementation**

```javascript
function topKFrequent(nums, k) {
  if (k < 0 || k > new Set(nums).size) {
    throw new Error("Invalid k");
  }

  const freqMap = new Map();

  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  const buckets = Array.from({ length: nums.length + 1 }, () => []);

  for (const [num, freq] of freqMap) {
    buckets[freq].push(num);
  }

  const result = [];

  for (let freq = buckets.length - 1; freq >= 1 && result.length < k; freq--) {
    for (const num of buckets[freq]) {
      result.push(num);

      if (result.length === k) {
        return result;
      }
    }
  }

  return result;
}
```

#### **Dry run**

Input:

```javascript
[1, 1, 1, 2, 2, 3];
```

Frequency buckets:

```plaintext
Bucket 1: [3]
Bucket 2: [2]
Bucket 3: [1]
```

Traverse backwards:

```plaintext
3 → select 1
2 → select 2
```

Output:

```javascript
[1, 2];
```

**Complexity**

Let N be the array length and U the number of distinct values.

- Frequency counting: O(N).
- Bucket construction: O(U).
- Bucket traversal: O(N).
- Total time: O(N).
- Space: O(N).

**Alternative approaches**

| Approach             | Time           | Space |
| -------------------- | -------------- | ----- |
| Sorting by frequency | O(N + U log U) | O(U)  |
| Min heap of size K   | O(N + U log K) | O(U)  |
| Bucket sort          | O(N)           | O(N)  |

**Senior interview follow-ups**

1. Return the elements in descending frequency order.
2. Define deterministic tie-breaking for equal frequencies.
3. Find the top K frequent words.
4. Process a very large stream of numbers.
5. Implement a min heap of size K.

### **9. Binary Tree Rebuilding from Preorder and Inorder Traversals**

**Problem Statement**

Given preorder and inorder traversals of a binary tree, reconstruct the original tree.

Assume all node values are unique.

**Input**

```javascript
preorder = [3, 9, 20, 15, 7];

inorder = [9, 3, 15, 20, 7];
```

**Output**

```plaintext
       3
      / \
     9   20
        /  \
       15   7
```

**Explanation**

Preorder:

```plaintext
Root → Left → Right
```

Inorder:

```plaintext
Left → Root → Right
```

The first preorder value is always the root.

The inorder position of that root divides the remaining values into the left and right subtrees.

#### **Review of your implementation**

Correct under standard assumptions

Your implementation is correct for unique values and valid matching traversals.

Potential problems:

1. Duplicate values make the value-to-index map ambiguous.
2. Mismatched traversals can produce invalid trees.
3. An absent root value produces an undefined index.
4. Recursion can overflow on extremely deep trees.

#### **Improved implementation**

```javascript
class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function buildTree(preorder, inorder) {
  if (preorder.length !== inorder.length) {
    throw new Error("Traversal lengths do not match");
  }

  const n = preorder.length;

  const indexMap = new Map();

  for (let i = 0; i < n; i++) {
    if (indexMap.has(inorder[i])) {
      throw new Error("Duplicate values are not supported");
    }

    indexMap.set(inorder[i], i);
  }

  const seen = new Set(preorder);

  if (seen.size !== n || preorder.some((value) => !indexMap.has(value))) {
    throw new Error("Invalid traversal values");
  }

  let preIndex = 0;

  function helper(left, right) {
    if (left > right) return null;

    const rootValue = preorder[preIndex++];
    const mid = indexMap.get(rootValue);

    if (mid < left || mid > right) {
      throw new Error("Inconsistent traversals");
    }

    const root = new TreeNode(rootValue);

    root.left = helper(left, mid - 1);
    root.right = helper(mid + 1, right);

    return root;
  }

  const root = helper(0, n - 1);

  if (preIndex !== n) {
    throw new Error("Invalid traversal data");
  }

  return root;
}
```

#### **Dry run**

Input:

```javascript
preorder = [3, 9, 20, 15, 7];
inorder = [9, 3, 15, 20, 7];
```

1. Root = `3`.
2. Inorder position of `3` is index 1.
3. Left subtree = `[9]`.
4. Right subtree = `[15, 20, 7]`.
5. Continue recursively to construct both subtrees.

**Complexity**

- Time: O(N).
- Map space: O(N).
- Recursion stack: O(H).
- Total auxiliary space: O(N).

**Alternative approaches**

- Preorder + postorder can reconstruct a tree only with additional assumptions; it is generally ambiguous for nodes with one child.
- Iterative reconstruction can avoid recursion stack limitations.
- A serialized tree containing null markers can represent its exact structure.

**Senior interview follow-ups**

1. Reconstruct a tree from inorder and postorder.
2. Reconstruct a tree when values are duplicated, given additional node identity information.
3. Build a tree iteratively.
4. Validate whether two traversals can represent the same tree.
5. Handle a deeply skewed tree.

### **10. Binary Tree Serialization and Deserialization**

**Problem Statement**

Implement serialization and deserialization of a binary tree.

Serialization converts a tree into a string.

Deserialization reconstructs the original tree from that string.

**Input**

```plaintext
       1
      / \
     2   3
```

**Output**

```javascript
"1,2,N,N,3,N,N";
```

**Explanation**

Using preorder DFS:

```plaintext
Root → Left → Right
```

Null markers are essential because they preserve the exact tree structure.

Without null markers, different tree structures can produce the same traversal sequence.

#### **Review of your implementation**

Correct for numeric values

Your implementation works for ordinary numeric node values.

However:

- The string format relies on commas and the marker `N`.
- It does not validate malformed input.
- `Number()` can silently convert invalid tokens into `NaN`.
- Recursive traversal can overflow on a deeply skewed tree.

#### **Improved implementation**

This version uses JSON to avoid delimiter and marker collisions for ordinary numeric trees.

```javascript
function serialize(root) {
  const result = [];

  function dfs(node) {
    if (!node) {
      result.push(null);
      return;
    }

    result.push(node.val);

    dfs(node.left);
    dfs(node.right);
  }

  dfs(root);

  return JSON.stringify(result);
}

function deserialize(data) {
  const values = JSON.parse(data);

  if (!Array.isArray(values)) {
    throw new Error("Invalid serialized tree");
  }

  let index = 0;

  function dfs() {
    if (index >= values.length) {
      throw new Error("Incomplete serialized tree");
    }

    const value = values[index++];

    if (value === null) return null;

    if (!Number.isFinite(value)) {
      throw new Error("Invalid node value");
    }

    const node = new TreeNode(value);

    node.left = dfs();
    node.right = dfs();

    return node;
  }

  const root = dfs();

  if (index !== values.length) {
    throw new Error("Unexpected trailing values");
  }

  return root;
}
```

#### **Dry run**

Tree:

```plaintext
    1
   / \
  2   3
```

Preorder serialization:

```javascript
[1, 2, null, null, 3, null, null];
```

Deserialization reads the tokens in the same order:

1. Create root `1`.
2. Create left child `2`.
3. Read two null markers.
4. Create right child `3`.
5. Read two null markers.

The original tree is restored.

**Complexity**

- Serialization time: O(N).
- Deserialization time: O(N).
- Auxiliary recursion space: O(H).
- Serialized output: O(N).

**Alternative approaches**

| Approach            | Description                         |
| ------------------- | ----------------------------------- |
| Preorder DFS        | Simple and compact                  |
| Level-order BFS     | Uses a queue                        |
| Binary encoding     | More compact for production storage |
| JSON representation | Convenient for APIs and debugging   |

**Senior interview follow-ups**

1. Implement level-order serialization.
2. Compress the serialized output.
3. Validate malformed serialized data.
4. Support string-valued nodes.
5. Serialize very large trees without recursion.
6. Compare JSON serialization with binary protocols.

### **11. BST Kth Smallest Element**

**Problem Statement**

Find the kth smallest element in a Binary Search Tree.

**Input**

```javascript
const root = new TreeNode(
  3,
  new TreeNode(1, null, new TreeNode(2)),
  new TreeNode(4),
);

k = 1;
```

**Output**

```javascript
1;
```

**Explanation**

Inorder traversal of a BST gives sorted values:

```javascript
[1, 2, 3, 4];
```

The first smallest element is `1`.

#### **Review of your implementation**

Correct algorithm

Your iterative inorder traversal is optimal for a single query.

One concern: returning `-1` when `k` is invalid is ambiguous because `-1` might be a valid node value.

Also, validate `k` before traversal.

#### **Improved implementation**

```javascript
function kthSmallest(root, k) {
  if (!Number.isInteger(k) || k <= 0) {
    return null;
  }

  const stack = [];
  let current = root;
  let count = 0;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    count++;

    if (count === k) {
      return current.val;
    }

    current = current.right;
  }

  return null;
}
```

#### **Dry run**

Tree:

```plaintext
    3
   / \
  1   4
   \
    2
```

Inorder traversal:

```plaintext
1 → 2 → 3 → 4
```

For `k = 3`:

| Visited node | Count |
| ------------ | ----- |
| 1            | 1     |
| 2            | 2     |
| 3            | 3     |

Output:

```javascript
3;
```

**Complexity**

- Time: O(H + K).
- Auxiliary space: O(H).

For a balanced BST, H = O(log N). For a skewed BST, H = O(N).

**Alternative approaches**

1. Recursive inorder traversal with early stopping.
2. Augment every node with subtree size to support repeated kth-smallest queries in O(H).
3. Reverse inorder traversal to find the kth largest element.

**Senior interview follow-ups**

1. Find the kth largest element.
2. Find the median of a BST.
3. Support repeated kth-smallest queries efficiently.
4. Handle duplicate values and define whether ranking counts duplicates.
5. Find the kth smallest element in a BST without recursion.
6. Maintain subtree sizes during insertions and deletions.

## **Part 1 — Corrected complexity summary**

| #   | Problem                        | Time                                    | Auxiliary space  |
| --- | ------------------------------ | --------------------------------------- | ---------------- |
| 1   | Minimum Coins                  | O(A × C)                                | O(A)             |
| 2   | Longest Increasing Subsequence | O(N log N)                              | O(N)             |
| 3   | Task Coordination              | O(N)                                    | O(1)             |
| 4   | Find Words in Grid             | O(R × C × 4 × 3^(L−1)) worst-case bound | O(S + R × C + L) |
| 5   | Number Stream Median           | Add O(log N), median O(1)               | O(N)             |
| 6   | Trie                           | O(L) per operation                      | O(T)             |
| 7   | Word Finder                    | O(L) add; O(B^L) worst-case search      | O(T + L)         |
| 8   | Top K Frequent                 | O(N)                                    | O(N)             |
| 9   | Rebuild Binary Tree            | O(N)                                    | O(N)             |
| 10  | Serialize / Deserialize        | O(N) each                               | O(N)             |
| 11  | Kth Smallest                   | O(H + K)                                | O(H)             |

Definitions:

- A = amount.
- C = number of denominations.
- N = number of elements or nodes.
- R, C in the grid problem = rows and columns (the denomination variable C above is unrelated).
- L = word or pattern length.
- S = total Trie input characters.
- T = Trie node count.
- B = maximum Trie branching factor.
- H = tree height.
- K = requested number of elements.

**Part 1 review complete.** The next section is the remaining Blind 75 problems, beginning with Arrays & Hashing: Two Sum, Contains Duplicate, Valid Anagram, Group Anagrams, Product of Array Except Self, Longest Consecutive Sequence, and Encode/Decode Strings.

# **Blind 75 – Part 2: Arrays & Hashing**

We'll continue in the original Blind 75 order, reviewing your JavaScript implementations.

## **12. Two Sum**

**Problem Statement**

Given an array of integers and a target, return the indices of two numbers whose sum equals the target.

Each input has exactly one solution, and you cannot use the same element twice.

**Input**

```javascript
nums = [2, 7, 11, 15];
target = 9;
```

**Output**

```javascript
[0, 1];
```

**Explanation**

`nums[0] + nums[1] = 2 + 7 = 9`.

### **Review**

Correct

Your Hash Map approach is optimal.

```javascript
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }

  return [];
}
```

**Dry run**

| Index | Value | Complement | Map before insertion | Result         |
| ----- | ----- | ---------- | -------------------- | -------------- |
| 0     | 2     | 7          | `{}`                 | Store 2        |
| 1     | 7     | 2          | `{2 → 0}`            | Return `[0,1]` |

**Complexity**

- Time: O(N) expected.
- Space: O(N).

**Alternative approaches**

- Brute force: O(N²) time, O(1) space.
- Sort + two pointers: O(N log N) time, but preserve original indices using `{value,index}` pairs.

**Senior follow-ups**

1. Return all unique pairs.
2. Return values instead of indices.
3. Handle duplicate numbers.
4. Find pairs in a sorted array.
5. Process a large stream of numbers.
6. Explain why `map.has()` is safer than checking `map.get()` for truthiness.

## **13. Contains Duplicate**

**Problem Statement**

Determine whether an array contains any duplicate value.

**Input**

```javascript
nums = [1, 2, 3, 1];
```

**Output**

```javascript
true;
```

**Explanation**

The value `1` appears more than once.

### **Review**

Correct

Your Set-based implementation is optimal.

```javascript
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}
```

**Alternative: Early-exit implementation**

```javascript
function containsDuplicate(nums) {
  const seen = new Set();

  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }

  return false;
}
```

This version stops as soon as it finds a duplicate.

**Complexity**

- Time: O(N) expected.
- Space: O(N).

**Important JavaScript detail**

`Set` uses SameValueZero equality:

```javascript
new Set([NaN, NaN]).size; // 1
new Set([0, -0]).size; // 1
```

**Senior follow-ups**

1. Find the first duplicate.
2. Return all duplicate values.
3. Find duplicates without extra space when values are in a constrained range.
4. Detect duplicates in a continuous stream.
5. Compare `Set`, `Map`, and sorting approaches.

## **14. Valid Anagram**

**Problem Statement**

Given two strings, determine whether one is an anagram of the other.

An anagram contains exactly the same characters with the same frequencies.

**Input**

```javascript
s = "anagram";
t = "nagaram";
```

**Output**

```javascript
true;
```

**Explanation**

Both strings contain the same characters with identical frequencies.

### **Review**

Correct under lowercase English assumptions

Your frequency-array approach is efficient, but assumes all characters are lowercase English letters.

```javascript
function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const count = new Array(26).fill(0);

  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }

  return count.every((value) => value === 0);
}
```

If the input includes uppercase letters, punctuation, or Unicode, the array indexing can fail.

### **More general implementation**

```javascript
function isAnagram(s, t) {
  const a = Array.from(s);
  const b = Array.from(t);

  if (a.length !== b.length) return false;

  const frequency = new Map();

  for (const char of a) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  for (const char of b) {
    const count = frequency.get(char);

    if (!count) return false;

    if (count === 1) {
      frequency.delete(char);
    } else {
      frequency.set(char, count - 1);
    }
  }

  return frequency.size === 0;
}
```

**Dry run**

```javascript
s = "aab";
t = "aba";
```

Frequency after processing `s`:

```plaintext
a → 2
b → 1
```

After processing `t`, all frequencies become zero.

Output: `true`.

**Complexity**

- Time: O(N) expected.
- Space: O(Σ), where Σ is the number of distinct characters.

**Alternative approaches**

| Approach             | Time          | Space                   |
| -------------------- | ------------- | ----------------------- |
| Sorting both strings | O(N log N)    | O(N)                    |
| Frequency array      | O(N)          | O(1) for fixed alphabet |
| Map frequency        | O(N) expected | O(Σ)                    |

**Senior follow-ups**

1. Ignore spaces and punctuation.
2. Make comparison case-insensitive.
3. Handle Unicode normalization.
4. Group anagrams from an array of strings.
5. Check anagrams in a streaming environment.

## **15. Group Anagrams**

**Problem Statement**

Given an array of strings, group strings that are anagrams of one another.

**Input**

```javascript
strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
```

**Output**

```javascript
[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]];
```

**Explanation**

Words with the same sorted characters belong to the same group.

### **Review**

Correct

Your sorting-based key approach is correct.

```javascript
function groupAnagrams(strs) {
  const map = new Map();

  for (const word of strs) {
    const key = word.split("").sort().join("");

    if (!map.has(key)) {
      map.set(key, []);
    }

    map.get(key).push(word);
  }

  return [...map.values()];
}
```

### **Alternative: Character frequency signature**

For lowercase English letters, sorting is unnecessary.

```javascript
function groupAnagrams(strs) {
  const map = new Map();

  for (const word of strs) {
    const count = new Array(26).fill(0);

    for (const char of word) {
      count[char.charCodeAt(0) - 97]++;
    }

    const key = count.join("#");

    if (!map.has(key)) {
      map.set(key, []);
    }

    map.get(key).push(word);
  }

  return [...map.values()];
}
```

**Dry run**

```javascript
["eat", "tea", "ate"];
```

All three words produce the same frequency signature:

```plaintext
a → 1
e → 1
t → 1
```

They are stored in the same group.

**Complexity**

Let N be the number of strings and K the maximum string length.

| Approach            | Time           | Space    |
| ------------------- | -------------- | -------- |
| Sorting keys        | O(N × K log K) | O(N × K) |
| Frequency signature | O(N × K)       | O(N × K) |

The frequency signature assumes a fixed lowercase alphabet.

**Senior follow-ups**

1. Group Unicode anagrams.
2. Group case-insensitively.
3. Return the largest anagram group.
4. Find anagrams in a large distributed dataset.
5. Explain how to avoid key collisions in a frequency signature.

## **16. Product of Array Except Self**

**Problem Statement**

Given an integer array, return an array where each position contains the product of all other elements.

Do not use division.

**Input**

```javascript
nums = [1, 2, 3, 4];
```

**Output**

```javascript
[24, 12, 8, 6];
```

**Explanation**

```plaintext
Index 0: 2 × 3 × 4 = 24
Index 1: 1 × 3 × 4 = 12
Index 2: 1 × 2 × 4 = 8
Index 3: 1 × 2 × 3 = 6
```

### **Review**

Correct and optimal

Your prefix/suffix approach is the preferred solution.

```javascript
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  let prefix = 1;

  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;

  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}
```

**Dry run**

Input:

```javascript
[1, 2, 3, 4];
```

Prefix pass:

```javascript
[1, 1, 2, 6];
```

Suffix pass:

```javascript
[24, 12, 8, 6];
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1), excluding the output array.
- Output space: O(N).

**Alternative approaches**

- Brute force: O(N²) time.
- Prefix and suffix arrays: O(N) time and O(N) auxiliary space.
- Division: O(N), but fails or requires special handling for zero values and violates the standard constraint.

**Senior follow-ups**

1. Handle multiple zeroes.
2. Return products using `BigInt`.
3. Handle multiplication overflow.
4. Compute the result without mutating the input.
5. Implement the operation for a 2D matrix.

## **17. Longest Consecutive Sequence**

**Problem Statement**

Given an unsorted array, find the length of the longest consecutive sequence.

The sequence elements do not need to be adjacent in the input array.

**Input**

```javascript
nums = [100, 4, 200, 1, 3, 2];
```

**Output**

```javascript
4;
```

**Explanation**

The longest consecutive sequence is:

```javascript
[1, 2, 3, 4];
```

### **Review**

Correct and optimal

Your Set-based approach is correct.

```javascript
function longestConsecutive(nums) {
  const set = new Set(nums);
  let longest = 0;

  for (const num of set) {
    if (!set.has(num - 1)) {
      let current = num;
      let length = 1;

      while (set.has(current + 1)) {
        current++;
        length++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}
```

The key optimization is starting a sequence only when `num - 1` is absent.

This prevents repeatedly scanning the same sequence.

**Dry run**

```javascript
[100, 4, 200, 1, 3, 2];
```

- `100`: sequence length 1.
- `4`: not a starting point because `3` exists.
- `200`: sequence length 1.
- `1`: starting point; discovers `1, 2, 3, 4`.

Final result: `4`.

**Complexity**

- Time: O(N) expected.
- Space: O(N).

**Alternative approaches**

| Approach         | Time          | Space                  |
| ---------------- | ------------- | ---------------------- |
| Sorting          | O(N log N)    | O(N) or sort-dependent |
| Set              | O(N) expected | O(N)                   |
| Interval merging | O(N log N)    | O(N)                   |

**Senior follow-ups**

1. Return the actual longest sequence.
2. Return its starting and ending values.
3. Handle duplicate numbers.
4. Process a stream of numbers.
5. Find the longest consecutive sequence in a distributed dataset.

## **18. Encode and Decode Strings**

**Problem Statement**

Design an algorithm to encode a list of strings into one string and decode it back into the original list.

The encoding must support arbitrary string contents, including delimiters.

**Input**

```javascript
["hello", "world", "javascript"];
```

**Output**

```javascript
"5#hello5#world10#javascript";
```

Decoded result:

```javascript
["hello", "world", "javascript"];
```

**Explanation**

The encoding format is:

```plaintext
length#string
```

The decoder first reads the length, then consumes exactly that many characters.

### **Review**

Correct approach

Your length-prefixed format is appropriate.

Unlike a simple delimiter-based format, it can safely handle strings containing `#`, commas, or other separators.

#### **Improved implementation**

```javascript
function encode(strs) {
  return strs.map((str) => `${str.length}#${str}`).join("");
}

function decode(encoded) {
  const result = [];
  let index = 0;

  while (index < encoded.length) {
    const separator = encoded.indexOf("#", index);

    if (separator === -1) {
      throw new Error("Invalid encoding: missing separator");
    }

    const lengthText = encoded.slice(index, separator);

    if (!/^\d+$/.test(lengthText)) {
      throw new Error("Invalid string length");
    }

    const length = Number(lengthText);

    if (!Number.isSafeInteger(length)) {
      throw new Error("Invalid string length");
    }

    const start = separator + 1;
    const end = start + length;

    if (end > encoded.length) {
      throw new Error("Incomplete encoded string");
    }

    result.push(encoded.slice(start, end));
    index = end;
  }

  return result;
}
```

#### **Dry run**

Input:

```javascript
["cat", "hello"];
```

Encoded:

```plaintext
3#cat5#hello
```

Decoder:

1. Read `3`.
2. Skip `#`.
3. Read the next 3 characters: `cat`.
4. Read `5`.
5. Skip `#`.
6. Read the next 5 characters: `hello`.

Result:

```javascript
["cat", "hello"];
```

**Complexity**

Let N be the total number of characters across all strings.

- Encoding: O(N).
- Decoding: O(N).
- Output space: O(N).

**Important JavaScript detail**

JavaScript's `.length` counts UTF-16 code units, not Unicode characters or grapheme clusters.

This is still correct because both encoding and decoding use the same UTF-16 indexing convention.

**Senior interview follow-ups**

1. Support Unicode grapheme clusters.
2. Handle malformed or maliciously large lengths.
3. Encode binary data.
4. Design a streaming decoder.
5. Compare length-prefix encoding with delimiter escaping.
6. Implement a versioned serialization format.

## **Part 2 — Complexity summary**

| #   | Problem                      | Time                            | Space          |
| --- | ---------------------------- | ------------------------------- | -------------- |
| 12  | Two Sum                      | O(N) expected                   | O(N)           |
| 13  | Contains Duplicate           | O(N) expected                   | O(N)           |
| 14  | Valid Anagram                | O(N) expected                   | O(Σ)           |
| 15  | Group Anagrams               | O(N × K log K) sorting approach | O(N × K)       |
| 16  | Product Except Self          | O(N)                            | O(1) auxiliary |
| 17  | Longest Consecutive Sequence | O(N) expected                   | O(N)           |
| 18  | Encode/Decode Strings        | O(N)                            | O(N) output    |

**Important interview observations**

- `Map` and `Set` provide expected O(1) lookup, not guaranteed O(1) in every theoretical implementation.
- Distinguish output space from auxiliary space.
- State character-set assumptions explicitly.
- For large-scale applications, consider memory limits, input validation, Unicode semantics, and streaming requirements.

**Next section:** Two Pointers and Sliding Window — Valid Palindrome, 3Sum, Container With Most Water, Best Time to Buy and Sell Stock, Longest Substring Without Repeating Characters, Longest Repeating Character Replacement, and Minimum Window Substring.

# **Blind 75 – Part 3: Two Pointers & Sliding Window**

We'll continue with the next seven problems in the original order.

## **19. Valid Palindrome**

**Problem Statement**

Given a string, determine whether it is a palindrome after converting uppercase letters to lowercase and removing all non-alphanumeric characters.

**Input**

```javascript
s = "A man, a plan, a canal: Panama";
```

**Output**

```javascript
true;
```

**Explanation**

After normalization:

```plaintext
amanaplanacanalpanama
```

Reading from either direction gives the same string.

### **Review of your implementation**

Correct

Your implementation uses a regular expression to remove unwanted characters, followed by a palindrome comparison.

```javascript
function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}
```

This is correct for the standard ASCII-based problem.

**Improvement:** Use two pointers to avoid creating a reversed copy.

### **Optimized implementation**

```javascript
function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while (left < right && !/[a-z0-9]/i.test(s[left])) {
      left++;
    }

    while (left < right && !/[a-z0-9]/i.test(s[right])) {
      right--;
    }

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}
```

**Dry run**

```javascript
s = "race a car";
```

The normalized comparison is:

```plaintext
raceacar
```

The first comparison is `r` vs `r`, which matches.

Eventually, `e` and `a` differ, so the result is `false`.

**Complexity**

| Approach            | Time | Auxiliary space |
| ------------------- | ---- | --------------- |
| Normalize + reverse | O(N) | O(N)            |
| Two pointers        | O(N) | O(1)            |

**Alternative approaches**

- Regular expression + reverse: simplest.
- Two pointers: preferred for memory efficiency.
- Unicode-aware normalization: use Unicode normalization and an appropriate character classification strategy when the problem extends beyond ASCII.

**Senior interview follow-ups**

1. Ignore spaces but preserve punctuation.
2. Support Unicode characters.
3. Check whether a string can become a palindrome after removing at most one character.
4. Find the longest palindromic substring.
5. Explain why two pointers use constant auxiliary space.

## **20. 3Sum**

**Problem Statement**

Given an integer array, return all unique triplets whose sum is zero.

**Input**

```javascript
nums = [-1, 0, 1, 2, -1, -4];
```

**Output**

```javascript
[
  [-1, -1, 2],
  [-1, 0, 1],
];
```

**Explanation**

Both triplets sum to zero.

Duplicate triplets must not appear in the result.

### **Review of your implementation**

Correct algorithm

Your sorting and two-pointer solution is correct.

One important point: JavaScript's `.sort()` mutates the original array.

If the input must remain unchanged, sort a copy.

### **Optimized implementation**

```javascript
function threeSum(nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < arr.length - 2; i++) {
    if (arr[i] > 0) break;

    if (i > 0 && arr[i] === arr[i - 1]) {
      continue;
    }

    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum < 0) {
        left++;
      } else if (sum > 0) {
        right--;
      } else {
        result.push([arr[i], arr[left], arr[right]]);

        left++;
        right--;

        while (left < right && arr[left] === arr[left - 1]) {
          left++;
        }

        while (left < right && arr[right] === arr[right + 1]) {
          right--;
        }
      }
    }
  }

  return result;
}
```

### **Dry run**

Input:

```javascript
[-1, 0, 1, 2, -1, -4];
```

Sorted:

```javascript
[-4, -1, -1, 0, 1, 2];
```

Fix `-1` at index 1.

```plaintext
-1 + -1 + 2 = 0
-1 +  0 + 1 = 0
```

Result:

```javascript
[
  [-1, -1, 2],
  [-1, 0, 1],
];
```

**Complexity**

- Sorting: O(N log N).
- Two-pointer scanning: O(N²).
- Total time: O(N²).
- Auxiliary space: O(N) for the copied input, excluding output.

**Alternative approaches**

| Approach               | Time           | Space                    |
| ---------------------- | -------------- | ------------------------ |
| Three nested loops     | O(N³)          | O(1)                     |
| Hash Set for pairs     | O(N²) expected | O(N)                     |
| Sorting + two pointers | O(N²)          | O(1) extra after sorting |

**Senior interview follow-ups**

1. Solve 4Sum.
2. Solve 3Sum Closest.
3. Count unique triplets instead of returning them.
4. Find triplets for a custom target.
5. Handle very large integer values safely.
6. Explain duplicate skipping.

## **21. Container With Most Water**

**Problem Statement**

Given an array representing vertical line heights, find two lines that form a container holding the maximum amount of water.

The container's width is the distance between the selected indices.

**Input**

```javascript
height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
```

**Output**

```javascript
49;
```

**Explanation**

Choose heights `8` and `7`.

Width:

\\[ 8 - 1 = 7 \\]

Area:

\\[ 7 \times \min(8,7)=49 \\]

### **Review**

Correct and optimal

Your two-pointer solution is correct.

### **Recommended implementation**

```javascript
function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let maxWater = 0;

  while (left < right) {
    const width = right - left;

    const area = width * Math.min(height[left], height[right]);

    maxWater = Math.max(maxWater, area);

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
}
```

### **Why move the shorter line?**

The area is:

\\[ A = width \times \min(leftHeight,rightHeight) \\]

Moving the taller line reduces the width but cannot increase the limiting height.

Moving the shorter line gives the possibility of finding a taller limiting line.

### **Dry run**

```javascript
height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
```

The maximum area is obtained using:

```plaintext
left index 1  → height 8
right index 8 → height 7
width = 7
area = 49
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Alternative approaches**

- Brute force: examine all pairs, O(N²).
- Two pointers: O(N), optimal.

**Senior interview follow-ups**

1. Return the two indices.
2. Return the heights and area.
3. Find the container with the smallest positive area.
4. Explain the proof behind moving the shorter line.
5. Compare this problem with Trapping Rain Water.

## **22. Best Time to Buy and Sell Stock**

**Problem Statement**

Given daily stock prices, find the maximum profit possible by buying once and selling once.

You must buy before you sell.

**Input**

```javascript
prices = [7, 1, 5, 3, 6, 4];
```

**Output**

```javascript
5;
```

**Explanation**

Buy at price `1` and sell at price `6`.

\\[ Profit = 6 - 1 = 5 \\]

### **Review**

Correct and optimal

Your single-pass solution is correct.

### **Recommended implementation**

```javascript
function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (const price of prices) {
    minPrice = Math.min(minPrice, price);

    maxProfit = Math.max(maxProfit, price - minPrice);
  }

  return maxProfit;
}
```

### **Dry run**

| Day | Price | Minimum price so far | Maximum profit |
| --- | ----- | -------------------- | -------------- |
| 0   | 7     | 7                    | 0              |
| 1   | 1     | 1                    | 0              |
| 2   | 5     | 1                    | 4              |
| 3   | 3     | 1                    | 4              |
| 4   | 6     | 1                    | 5              |
| 5   | 4     | 1                    | 5              |

Result: `5`.

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Alternative approaches**

- Brute force: O(N²).
- Single pass: O(N), optimal.
- Kadane's algorithm on daily price differences: O(N).

**Senior interview follow-ups**

1. Return the buy and sell indices.
2. Allow unlimited transactions.
3. Allow at most two transactions.
4. Add a transaction fee.
5. Add a one-day cooldown after selling.
6. Handle streaming price updates.

## **23. Longest Substring Without Repeating Characters**

**Problem Statement**

Given a string, find the length of the longest substring containing no repeated characters.

A substring must be contiguous.

**Input**

```javascript
s = "abcabcbb";
```

**Output**

```javascript
3;
```

**Explanation**

The longest substring without repeating characters is:

```javascript
"abc";
```

Its length is `3`.

### **Review**

Correct

Your sliding-window Set approach is correct.

### **Recommended implementation**

```javascript
function lengthOfLongestSubstring(s) {
  const set = new Set();

  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }

    set.add(s[right]);

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}
```

### **Alternative: Last-seen index Map**

This can move the left pointer directly past a repeated character.

```javascript
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();

  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    if (lastSeen.has(char) && lastSeen.get(char) >= left) {
      left = lastSeen.get(char) + 1;
    }

    lastSeen.set(char, right);

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}
```

### **Dry run**

Input:

```javascript
"abcabcbb";
```

| Character | Current window | Maximum |
| --------- | -------------- | ------- |
| a         | a              | 1       |
| b         | ab             | 2       |
| c         | abc            | 3       |
| a         | bca            | 3       |
| b         | cab            | 3       |
| c         | abc            | 3       |
| b         | cb             | 3       |
| b         | b              | 3       |

Result: `3`.

**Complexity**

- Time: O(N) expected.
- Space: O(min(N, Σ)).

**Important JavaScript detail**

The implementations above use string indexing, which processes UTF-16 code units. For Unicode code points, convert using `Array.from(s)` and use the resulting array consistently. For user-perceived characters, use `Intl.Segmenter` to split grapheme clusters.

**Alternative approaches**

- Brute force: O(N²) or worse depending on duplicate checking.
- Set sliding window: O(N).
- Last-seen Map: O(N), often fewer pointer updates.

**Senior interview follow-ups**

1. Return the actual longest substring.
2. Return its starting index.
3. Support Unicode grapheme clusters.
4. Find the longest substring with at most K distinct characters.
5. Explain why the left pointer never moves backwards.

## **24. Longest Repeating Character Replacement**

**Problem Statement**

Given a string containing uppercase English letters and an integer `k`, find the longest substring that can be converted into a string containing only one repeated character by replacing at most `k` characters.

**Input**

```javascript
s = "AABABBA";
k = 1;
```

**Output**

```javascript
4;
```

**Explanation**

The substring `"AABA"` can become `"AAAA"` with one replacement.

### **Review**

Correct optimized approach

Your implementation uses a sliding window and a maximum frequency counter.

A common point of confusion: your `maxFreq` does not decrease when the window shrinks.

That is intentional in this optimized approach. It may be larger than the actual maximum frequency in the current window, but it still produces the correct maximum length.

### **Recommended implementation**

```javascript
function characterReplacement(s, k) {
  const count = new Array(26).fill(0);

  let left = 0;
  let maxFreq = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const index = s.charCodeAt(right) - 65;

    count[index]++;

    maxFreq = Math.max(maxFreq, count[index]);

    const windowLength = right - left + 1;

    if (windowLength - maxFreq > k) {
      count[s.charCodeAt(left) - 65]--;
      left++;
    }

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}
```

### **Dry run**

Input:

```javascript
s = "AABABBA";
k = 1;
```

A valid longest window is:

```plaintext
AABA
```

Frequency:

```plaintext
A → 3
B → 1
```

Required replacements:

\\[ 4 - 3 = 1 \\]

Since this is within `k`, the window is valid.

Result: `4`.

**Complexity**

- Time: O(N).
- Space: O(1), for the fixed 26-character alphabet.

**Alternative approaches**

1. Brute-force all substrings: O(N²) or worse.
2. Sliding window with recalculated maximum frequency: potentially O(26 × N), still O(N) for the fixed alphabet.
3. Sliding window with non-decreasing `maxFreq`: O(N).

**Senior interview follow-ups**

1. Support lowercase and uppercase letters.
2. Support arbitrary Unicode characters.
3. Return the actual substring.
4. Find the longest substring after at most K deletions.
5. Explain why stale `maxFreq` does not invalidate the maximum-length answer.

## **25. Minimum Window Substring**

**Problem Statement**

Given strings `s` and `t`, find the smallest substring of `s` that contains every character in `t`, including the required frequencies.

If no such substring exists, return an empty string.

**Input**

```javascript
s = "ADOBECODEBANC";
t = "ABC";
```

**Output**

```javascript
"BANC";
```

**Explanation**

`"BANC"` contains:

```plaintext
A → 1
B → 1
C → 1
```

It is the smallest substring satisfying the requirement.

### **Review of your implementation**

One important edge case

Your sliding-window algorithm is correct for normal non-empty target strings.

However, it needs an explicit empty-target check.

Without it, `t = ""` can cause the shrinking loop to continue incorrectly.

Also, using `Map` makes the character-frequency logic clearer.

### **Improved implementation**

```javascript
function minWindow(s, t) {
  if (t.length === 0 || s.length === 0) {
    return "";
  }

  const need = new Map();

  for (const char of t) {
    need.set(char, (need.get(char) || 0) + 1);
  }

  let have = 0;
  const required = need.size;

  let left = 0;
  let minLength = Infinity;
  let startIndex = 0;

  const window = new Map();

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    window.set(char, (window.get(char) || 0) + 1);

    if (need.has(char) && window.get(char) === need.get(char)) {
      have++;
    }

    while (have === required) {
      const currentLength = right - left + 1;

      if (currentLength < minLength) {
        minLength = currentLength;
        startIndex = left;
      }

      const leftChar = s[left];

      window.set(leftChar, window.get(leftChar) - 1);

      if (need.has(leftChar) && window.get(leftChar) < need.get(leftChar)) {
        have--;
      }

      left++;
    }
  }

  return minLength === Infinity
    ? ""
    : s.slice(startIndex, startIndex + minLength);
}
```

### **Dry run**

Input:

```javascript
s = "ADOBECODEBANC";
t = "ABC";
```

The algorithm expands the window until it contains all required characters, then shrinks it while it remains valid.

Eventually, it discovers:

```plaintext
BANC
```

No shorter valid window is found.

Output:

```javascript
"BANC";
```

**Complexity**

Let N be the length of `s` and M the length of `t`.

- Building the target frequency map: O(M).
- Sliding window: O(N) expected.
- Total time: O(N + M).
- Auxiliary space: O(Σ), where Σ is the number of distinct characters encountered.

**Alternative approaches**

| Approach                             | Trade-off                         |
| ------------------------------------ | --------------------------------- |
| Brute force                          | O(N²) or worse                    |
| Sliding window with frequency arrays | Efficient for fixed alphabets     |
| Sliding window with Maps             | Flexible for arbitrary characters |

**Senior interview follow-ups**

1. Return all minimum-length windows.
2. Return the start and end indices.
3. Handle Unicode grapheme clusters.
4. Support multiple target strings simultaneously.
5. Process a large input stream without storing the complete input.
6. Explain why the algorithm only increments `have` when a frequency reaches its required count.

## **Part 3 — Complexity summary**

| #   | Problem                                 | Time              | Auxiliary space       |
| --- | --------------------------------------- | ----------------- | --------------------- |
| 19  | Valid Palindrome                        | O(N)              | O(1) two pointers     |
| 20  | 3Sum                                    | O(N²)             | O(N) if copying input |
| 21  | Container With Most Water               | O(N)              | O(1)                  |
| 22  | Best Time to Buy/Sell Stock             | O(N)              | O(1)                  |
| 23  | Longest Substring Without Repeating     | O(N) expected     | O(Σ)                  |
| 24  | Longest Repeating Character Replacement | O(N)              | O(1) fixed alphabet   |
| 25  | Minimum Window Substring                | O(N + M) expected | O(Σ)                  |

## **Important senior interview concepts**

1. **Two pointers:** Understand when moving the left or right pointer can safely eliminate candidate solutions.
2. **Sliding window:** Maintain a valid window using explicit invariants.
3. **Frequency maps:** Track required and actual character counts correctly.
4. **Duplicates:** Avoid duplicate triplets and incorrect frequency updates.
5. **Input mutation:** Know whether `.sort()` modifies the original array.
6. **Unicode:** Distinguish UTF-16 code units, Unicode code points, and grapheme clusters.

**Next section:** Stack, Binary Search, and Linked Lists — Valid Parentheses, Find Minimum in Rotated Sorted Array, Search in Rotated Sorted Array, Reverse Linked List, Merge Two Sorted Lists, Linked List Cycle, Reorder List, Remove Nth Node From End, and Merge K Sorted Lists.

# **Blind 75 – Part 4: Stack, Binary Search & Linked Lists**

We'll continue with problems 26–34 in the original order.

## **26. Valid Parentheses**

**Problem Statement**

Given a string containing `()`, `{}`, and `[]`, determine whether the brackets are correctly matched and properly nested.

**Input**

```javascript
s = "()[]{}";
```

**Output**

```javascript
true;
```

**Explanation**

Every opening bracket must have a matching closing bracket in the correct order.

### **Review of your implementation**

Correct for the standard constraints

Your Stack approach is correct.

One improvement: explicitly reject characters that are not opening or closing brackets. Your original implementation treats any non-closing character as an opening bracket.

### **Improved implementation**

```javascript
function isValid(s) {
  const stack = [];

  const pairs = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  for (const char of s) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else if (pairs[char]) {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    } else {
      return false;
    }
  }

  return stack.length === 0;
}
```

**Dry run**

```javascript
s = "{[]}";
```

| Character | Stack        |
| --------- | ------------ |
| `{`       | `["{"]`      |
| `[`       | `["{", "["]` |
| `]`       | `["{"]`      |
| `}`       | `[]`         |

Output: `true`.

**Complexity**

- Time: O(N).
- Space: O(N).

**Alternative approaches**

- Repeated string replacement: simple but inefficient, potentially O(N²).
- Stack: preferred, O(N).
- Counter-based validation: insufficient for multiple bracket types and nesting.

**Senior follow-ups**

1. Support additional bracket types.
2. Return the index of the first invalid character.
3. Validate brackets in source code while ignoring strings and comments.
4. Handle extremely large input streams.
5. Explain why a simple counter cannot validate nested brackets.

## **27. Find Minimum in Rotated Sorted Array**

**Problem Statement**

Given a sorted array rotated at an unknown pivot, find the minimum element.

Assume all elements are distinct.

**Input**

```javascript
nums = [3, 4, 5, 1, 2];
```

**Output**

```javascript
1;
```

**Explanation**

The original sorted array was:

```javascript
[1, 2, 3, 4, 5];
```

After rotation, the smallest value is `1`.

### **Review**

Correct for distinct elements

Your binary search implementation is correct.

### **Recommended implementation**

```javascript
function findMin(nums) {
  if (nums.length === 0) return undefined;

  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left];
}
```

**Dry run**

```javascript
[3, 4, 5, 1, 2];
```

1. Middle value is `5`; it is greater than the right value `2`, so search right.
2. New range is `[1, 2]`.
3. Middle value is `1`; it is less than or equal to `2`, so search left.
4. Minimum is `1`.

**Complexity**

- Time: O(log N).
- Space: O(1).

**Alternative approaches**

- Linear scan: O(N), useful for unsorted or very small arrays.
- Binary search: O(log N), preferred when elements are distinct.
- Binary search with duplicates: worst-case O(N), because equal values may require shrinking the search boundary by one.

**Senior follow-ups**

1. Handle duplicate elements.
2. Return the index of the minimum.
3. Find how many times the array was rotated.
4. Handle an empty array.
5. Explain why comparing `nums[mid]` with `nums[right]` works.

## **28. Search in Rotated Sorted Array**

**Problem Statement**

Given a rotated sorted array of distinct integers and a target, return its index. Return `-1` if the target does not exist.

**Input**

```javascript
nums = [4, 5, 6, 7, 0, 1, 2];
target = 0;
```

**Output**

```javascript
4;
```

**Explanation**

The target `0` is located at index `4`.

### **Review**

Correct for distinct elements

Your binary search solution correctly identifies which half is sorted.

### **Recommended implementation**

```javascript
function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    // Left half is sorted
    if (nums[left] <= nums[mid]) {
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right half is sorted
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}
```

**Dry run**

```javascript
nums = [4, 5, 6, 7, 0, 1, 2];
target = 0;
```

- First middle = `7`; left half is sorted.
- Target is not in `[4, 7)`, so move right.
- Next search range contains `[0, 1, 2]`.
- Find `0` at index `4`.

**Complexity**

- Time: O(log N).
- Space: O(1).

**Alternative approaches**

- Linear search: O(N).
- Modified binary search: O(log N), preferred.
- Binary search with duplicates: worst-case O(N), because duplicates can make the sorted half ambiguous.

**Senior follow-ups**

1. Search with duplicates.
2. Return the first occurrence.
3. Find the rotation pivot first, then binary search.
4. Search for the insertion position.
5. Explain how to identify the sorted half.

## **29. Reverse Linked List**

**Problem Statement**

Given the head of a singly linked list, reverse the list and return its new head.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → null
```

**Output**

```plaintext
5 → 4 → 3 → 2 → 1 → null
```

**Explanation**

Reverse every `next` pointer so that each node points to its previous node.

### **Review**

Correct and optimal

Your iterative implementation is the preferred solution.

### **Recommended implementation**

```javascript
function reverseList(head) {
  let previous = null;
  let current = head;

  while (current) {
    const nextNode = current.next;

    current.next = previous;

    previous = current;
    current = nextNode;
  }

  return previous;
}
```

**Dry run**

Initial:

```plaintext
1 → 2 → 3 → null
```

After processing node `1`:

```plaintext
null ← 1    2 → 3
```

After processing node `2`:

```plaintext
null ← 1 ← 2    3
```

Final:

```plaintext
null ← 1 ← 2 ← 3
```

New head: node `3`.

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

### **Alternative: Recursive approach**

```javascript
function reverseListRecursive(head) {
  if (!head || !head.next) {
    return head;
  }

  const newHead = reverseListRecursive(head.next);

  head.next.next = head;
  head.next = null;

  return newHead;
}
```

- Time: O(N).
- Stack space: O(N).

**Senior follow-ups**

1. Reverse a linked list between positions `left` and `right`.
2. Reverse nodes in groups of K.
3. Reverse a doubly linked list.
4. Reverse without changing the original list.
5. Detect and handle cycles before reversing.
6. Explain why saving `nextNode` before changing the pointer is essential.

## **30. Merge Two Sorted Lists**

**Problem Statement**

Given two sorted linked lists, merge them into one sorted linked list.

**Input**

```plaintext
List 1: 1 → 2 → 4
List 2: 1 → 3 → 4
```

**Output**

```plaintext
1 → 1 → 2 → 3 → 4 → 4
```

**Explanation**

Compare the current nodes and repeatedly attach the smaller node to the result.

### **Review**

Correct and optimal

Your iterative implementation is correct.

It reuses existing nodes rather than allocating a new node for every element.

### **Recommended implementation**

```javascript
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0);
  let current = dummy;

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  current.next = list1 || list2;

  return dummy.next;
}
```

**Dry run**

```plaintext
List 1: 1 → 2 → 4
List 2: 1 → 3 → 4
```

Comparison sequence:

```plaintext
1, 1, 2, 3, 4, 4
```

**Complexity**

Let N and M be the lengths of the two lists.

- Time: O(N + M).
- Auxiliary space: O(1), excluding the dummy node.

**Alternative approaches**

- Recursive merge: O(N + M) time, O(N + M) stack.
- Iterative merge: O(N + M) time, O(1) auxiliary space.

**Senior follow-ups**

1. Merge K sorted lists.
2. Merge without modifying the original lists.
3. Merge lists containing duplicate values.
4. Merge in descending order.
5. Handle cyclic or malformed linked lists.

## **31. Linked List Cycle**

**Problem Statement**

Given the head of a linked list, determine whether it contains a cycle.

A cycle exists if following `next` pointers eventually returns to a previously visited node.

**Input**

```plaintext
3 → 2 → 0 → -4
    ↑       |
    └───────┘
```

**Output**

```javascript
true;
```

**Explanation**

The last node points back to an earlier node, so traversal never reaches `null`.

### **Review**

Correct and optimal

Your Floyd's Cycle Detection algorithm is correct.

### **Recommended implementation**

```javascript
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}
```

**Dry run**

- Slow moves one node at a time.
- Fast moves two nodes at a time.
- If there is a cycle, they eventually meet.
- If fast reaches `null`, there is no cycle.

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Alternative approaches**

| Approach             | Time          | Space |
| -------------------- | ------------- | ----- |
| Set of visited nodes | O(N) expected | O(N)  |
| Floyd's algorithm    | O(N)          | O(1)  |

**Senior follow-ups**

1. Return the node where the cycle begins.
2. Find the cycle length.
3. Remove the cycle.
4. Explain why slow and fast pointers eventually meet.
5. Detect cycles in a graph.

## **32. Reorder List**

**Problem Statement**

Given a linked list:

```plaintext
L0 → L1 → L2 → ... → Ln
```

Reorder it into:

```plaintext
L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → ...
```

You must modify the list in place.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
```

**Output**

```plaintext
1 → 5 → 2 → 4 → 3
```

**Explanation**

The algorithm combines three operations:

1. Find the middle.
2. Reverse the second half.
3. Merge both halves alternately.

### **Review**

Correct

Your implementation follows the standard optimal approach.

### **Recommended implementation**

```javascript
function reorderList(head) {
  if (!head || !head.next) return;

  // 1. Find the middle
  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // 2. Reverse second half
  let second = slow.next;
  slow.next = null;

  let previous = null;

  while (second) {
    const nextNode = second.next;
    second.next = previous;
    previous = second;
    second = nextNode;
  }

  second = previous;

  // 3. Merge alternately
  let first = head;

  while (second) {
    const firstNext = first.next;
    const secondNext = second.next;

    first.next = second;
    second.next = firstNext;

    first = firstNext;
    second = secondNext;
  }
}
```

**Dry run**

Input:

```plaintext
1 → 2 → 3 → 4 → 5
```

First half:

```plaintext
1 → 2 → 3
```

Reversed second half:

```plaintext
5 → 4
```

Merge:

```plaintext
1 → 5 → 2 → 4 → 3
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Alternative approaches**

- Store all node references in an array: O(N) space.
- Recursive approach: O(N) stack.
- Three-step pointer approach: O(1) auxiliary space, preferred.

**Senior follow-ups**

1. Reorder an even-length list.
2. Reorder without reversing the second half.
3. Return the reordered list rather than mutating it.
4. Explain the middle-finding loop condition.
5. Handle a list with a cycle.

## **33. Remove Nth Node From End of List**

**Problem Statement**

Given a linked list and an integer `n`, remove the nth node from the end and return the head.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
n = 2
```

**Output**

```plaintext
1 → 2 → 3 → 5
```

**Explanation**

The second node from the end is `4`.

Remove it by changing the previous node's `next` pointer.

### **Review**

Correct under standard constraints

Your two-pointer solution is correct when:

\\[ 1 \leq n \leq \text{list length} \\]

However, it should validate `n`. If `n` is greater than the list length, your original implementation may access an invalid pointer.

### **Improved implementation**

```javascript
function removeNthFromEnd(head, n) {
  if (!Number.isInteger(n) || n <= 0) {
    return head;
  }

  const dummy = new ListNode(0);
  dummy.next = head;

  let fast = dummy;
  let slow = dummy;

  // Move fast n+1 positions ahead
  for (let i = 0; i <= n; i++) {
    if (!fast) return head;
    fast = fast.next;
  }

  while (fast) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;

  return dummy.next;
}
```

**Dry run**

Input:

```plaintext
1 → 2 → 3 → 4 → 5
n = 2
```

Fast pointer starts ahead of slow by three positions.

When fast reaches `null`, slow points to node `3`.

Update:

```javascript
slow.next = slow.next.next;
```

Result:

```plaintext
1 → 2 → 3 → 5
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Alternative approaches**

1. Count list length, then remove at position `length - n`: two passes.
2. Two pointers separated by `n` nodes: one pass.
3. Recursive approach: O(N) stack.

**Senior follow-ups**

1. Remove the first node.
2. Remove the last node.
3. Return the removed node.
4. Validate an invalid `n`.
5. Remove every nth node.
6. Explain why the dummy node simplifies head deletion.

## **34. Merge K Sorted Lists**

**Problem Statement**

Given an array of K sorted linked lists, merge them into one sorted linked list.

**Input**

```plaintext
[
  1 → 4 → 5,
  1 → 3 → 4,
  2 → 6
]
```

**Output**

```plaintext
1 → 1 → 2 → 3 → 4 → 4 → 5 → 6
```

**Explanation**

All lists are sorted individually. We need to merge them into one sorted list.

### **Review**

Correct approach

Your pairwise merge implementation is correct.

It repeatedly merges pairs of lists until only one remains.

One complexity correction: if you create a new array for every merging round, auxiliary space is O(K), not O(1).

### **Improved implementation**

```javascript
function mergeKLists(lists) {
  if (lists.length === 0) return null;

  let current = lists;

  while (current.length > 1) {
    const merged = [];

    for (let i = 0; i < current.length; i += 2) {
      const first = current[i];
      const second = current[i + 1] || null;

      merged.push(mergeTwoLists(first, second));
    }

    current = merged;
  }

  return current[0];
}
```

This uses the `mergeTwoLists` implementation from Problem 30.

**Dry run**

Input:

```plaintext
L1: 1 → 4 → 5
L2: 1 → 3 → 4
L3: 2 → 6
```

First round:

```plaintext
Merge L1 and L2:
1 → 1 → 3 → 4 → 4 → 5

L3 remains unchanged:
2 → 6
```

Second round:

```plaintext
1 → 1 → 2 → 3 → 4 → 4 → 5 → 6
```

**Complexity**

Let:

- K = number of lists.
- N = total number of nodes across all lists.

| Approach                    | Time       | Auxiliary space            |
| --------------------------- | ---------- | -------------------------- |
| Sequential merging          | O(NK)      | O(1) if no new list arrays |
| Pairwise divide-and-conquer | O(N log K) | O(K) for round arrays      |
| Min heap                    | O(N log K) | O(K)                       |

### **Alternative: Min Heap**

A min heap stores the smallest available node from each list.

After extracting a node, insert its next node from the same list.

This gives O(N log K) time and O(K) heap space.

**Senior interview follow-ups**

1. Implement the min heap solution.
2. Merge K lists without allocating new nodes.
3. Handle empty lists.
4. Handle duplicate values.
5. Handle a very large number of lists.
6. Compare pairwise merging with heap-based merging.

## **Part 4 — Complexity summary**

| #   | Problem                    | Time       | Auxiliary space |
| --- | -------------------------- | ---------- | --------------- |
| 26  | Valid Parentheses          | O(N)       | O(N)            |
| 27  | Find Minimum Rotated Array | O(log N)   | O(1)            |
| 28  | Search Rotated Array       | O(log N)   | O(1)            |
| 29  | Reverse Linked List        | O(N)       | O(1) iterative  |
| 30  | Merge Two Sorted Lists     | O(N + M)   | O(1)            |
| 31  | Linked List Cycle          | O(N)       | O(1)            |
| 32  | Reorder List               | O(N)       | O(1)            |
| 33  | Remove Nth From End        | O(N)       | O(1)            |
| 34  | Merge K Sorted Lists       | O(N log K) | O(K)            |

## **Important senior interview observations**

- Use a dummy node to simplify linked-list head modifications.
- Save the next pointer before reversing or modifying links.
- Understand the difference between node identity and node value.
- For binary search, clearly define inclusive or exclusive boundaries.
- For K-way merging, understand why a heap reduces repeated scanning.
- Validate assumptions such as sorted input, distinct values, and valid positions.

**Next section:** Binary Trees, Graphs, and Matrix problems — Maximum Depth, Same Tree, Subtree, Lowest Common Ancestor, Validate BST, Maximum Path Sum, Word Search, Number of Islands, Clone Graph, Pacific Atlantic Water Flow, and Set Matrix Zeroes.

# **Blind 75 – Part 5: Binary Trees, Graphs & Matrix Problems**

We'll continue with the next problems, covering tree recursion, graph traversal, backtracking, and matrix manipulation.

For these problems, I'll provide the standard optimized JavaScript implementations. Some functions in your original material were referenced in examples but their complete implementations were not included, so those are treated as implementation walkthroughs rather than line-by-line reviews.

## **35. Maximum Depth of Binary Tree**

**Problem Statement**

Given the root of a binary tree, return its maximum depth.

Maximum depth is the number of nodes along the longest path from the root to a leaf.

**Input**

```plaintext
       3
      / \
     9   20
        /  \
       15   7
```

**Output**

```javascript
3;
```

**Explanation**

The longest path is:

```plaintext
3 → 20 → 15
```

It contains three nodes.

### **Optimized implementation — DFS**

```javascript
function maxDepth(root) {
  if (!root) return 0;

  const left = maxDepth(root.left);
  const right = maxDepth(root.right);

  return 1 + Math.max(left, right);
}
```

### **Alternative — BFS**

```javascript
function maxDepthBFS(root) {
  if (!root) return 0;

  const queue = [root];
  let head = 0;
  let depth = 0;

  while (head < queue.length) {
    const size = queue.length - head;

    for (let i = 0; i < size; i++) {
      const node = queue[head++];

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    depth++;
  }

  return depth;
}
```

**Complexity**

| Approach | Time | Space      |
| -------- | ---- | ---------- |
| DFS      | O(N) | O(H) stack |
| BFS      | O(N) | O(W) queue |

H is tree height; W is maximum tree width.

**Senior follow-ups**

1. Find minimum depth.
2. Find maximum depth iteratively.
3. Find the deepest leaf.
4. Handle extremely deep, skewed trees.
5. Return the longest root-to-leaf path, not just its length.

## **36. Same Tree**

**Problem Statement**

Given two binary trees, determine whether they are structurally identical and contain the same values at corresponding positions.

**Input**

```plaintext
Tree 1:       Tree 2:

    1             1
   / \           / \
  2   3         2   3
```

**Output**

```javascript
true;
```

**Explanation**

Both trees have identical structure and values.

### **Optimized implementation**

```javascript
function isSameTree(p, q) {
  if (!p && !q) return true;

  if (!p || !q) return false;

  if (p.val !== q.val) return false;

  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```

### **Alternative — Iterative BFS**

```javascript
function isSameTreeBFS(p, q) {
  const queue = [[p, q]];
  let head = 0;

  while (head < queue.length) {
    const [a, b] = queue[head++];

    if (!a && !b) continue;

    if (!a || !b) return false;

    if (a.val !== b.val) return false;

    queue.push([a.left, b.left]);
    queue.push([a.right, b.right]);
  }

  return true;
}
```

**Complexity**

- Time: O(N) for trees with comparable sizes.
- DFS space: O(H).
- BFS space: O(W).

**Senior follow-ups**

1. Compare trees ignoring left/right orientation.
2. Check whether one tree is a mirror of another.
3. Compare trees with duplicate values.
4. Compare serialized trees.
5. Handle shared node references and cyclic object structures.

## **37. Subtree of Another Tree**

**Problem Statement**

Given two binary trees, `root` and `subRoot`, determine whether `subRoot` is a subtree of `root`.

A subtree must match both node values and structure.

**Input**

```plaintext
Root:

       3
      / \
     4   5
    / \
   1   2

SubRoot:

     4
    / \
   1   2
```

**Output**

```javascript
true;
```

**Explanation**

The subtree rooted at node `4` matches `subRoot` exactly.

### **Optimized straightforward implementation**

```javascript
function isSubtree(root, subRoot) {
  if (!subRoot) return true;

  if (!root) return false;

  if (isSameTree(root, subRoot)) {
    return true;
  }

  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}
```

This reuses the `isSameTree` function from Problem 36.

**Complexity**

- Worst-case time: O(N × M), where N and M are tree sizes.
- Auxiliary recursion space: O(H + H₂), approximately the combined recursion depths.

### **Alternative — Serialization and string matching**

Serialize both trees with explicit null markers, then search for the serialized `subRoot` representation in the serialized root.

A delimiter-safe representation is important.

For example:

```plaintext
Tree:
1
/
2

Serialization:
1,2,#,#,#
```

A serialized representation must distinguish structures such as a left child from a right child. Plain preorder values without null markers are insufficient.

A more advanced approach uses KMP on serialized token sequences.

**Complexity**

- Serialization: O(N + M).
- KMP matching: O(N + M).
- Space: O(N + M).

**Senior follow-ups**

1. Find all matching subtree locations.
2. Support duplicate values.
3. Use Merkle hashes to compare subtrees.
4. Explain why null markers are necessary.
5. Compare direct recursion with serialization.

## **38. Lowest Common Ancestor of a Binary Search Tree**

**Problem Statement**

Given a BST and two node values, find their lowest common ancestor.

The LCA is the deepest node that is an ancestor of both nodes.

**Input**

```plaintext
          6
        /   \
       2     8
      / \   / \
     0   4 7   9
        / \
       3   5
```

```javascript
p = 2;
q = 8;
```

**Output**

```javascript
6;
```

**Explanation**

Node `6` is the first node where the paths to `2` and `8` diverge.

### **Optimized implementation**

```javascript
function lowestCommonAncestor(root, p, q) {
  let current = root;

  while (current) {
    if (p < current.val && q < current.val) {
      current = current.left;
    } else if (p > current.val && q > current.val) {
      current = current.right;
    } else {
      return current;
    }
  }

  return null;
}
```

**Dry run**

- `6`: one value is smaller and one is larger.
- Neither both-left nor both-right applies.
- Therefore, `6` is the LCA.

**Complexity**

- Time: O(H).
- Space: O(1).

### **Alternative — General binary tree**

If the input is not a BST, use recursive traversal:

```javascript
function lowestCommonAncestorBT(root, p, q) {
  if (!root || root === p || root === q) {
    return root;
  }

  const left = lowestCommonAncestorBT(root.left, p, q);
  const right = lowestCommonAncestorBT(root.right, p, q);

  if (left && right) return root;

  return left || right;
}
```

This version assumes `p` and `q` are node references and both belong to the tree.

**Complexity**

- Time: O(N).
- Space: O(H).

**Senior follow-ups**

1. Find LCA when parent pointers are available.
2. Find LCA for multiple nodes.
3. Return the distance between two nodes.
4. Handle a target node that is not present.
5. Support repeated LCA queries efficiently.

## **39. Validate Binary Search Tree**

**Problem Statement**

Given a binary tree, determine whether it satisfies BST ordering rules.

For a strict BST:

- Every value in the left subtree is smaller than the node.
- Every value in the right subtree is greater than the node.

**Input**

```plaintext
      5
     / \
    1   4
       / \
      3   6
```

**Output**

```javascript
false;
```

**Explanation**

Node `3` is in the right subtree of `5`, but `3` is smaller than `5`.

Checking only immediate parent-child relationships is not sufficient.

### **Optimized implementation — Range validation**

```javascript
function isValidBST(root) {
  function validate(node, min, max) {
    if (!node) return true;

    if (node.val <= min || node.val >= max) {
      return false;
    }

    return (
      validate(node.left, min, node.val) && validate(node.right, node.val, max)
    );
  }

  return validate(root, -Infinity, Infinity);
}
```

### **Alternative — Inorder traversal**

Inorder traversal of a strict BST must produce strictly increasing values.

```javascript
function isValidBSTInorder(root) {
  let previous = -Infinity;

  function inorder(node) {
    if (!node) return true;

    if (!inorder(node.left)) return false;

    if (node.val <= previous) return false;

    previous = node.val;

    return inorder(node.right);
  }

  return inorder(root);
}
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(H).

**Important duplicate-value detail**

The implementation above rejects duplicates. If duplicates are permitted, define a consistent policy, such as duplicates only on the right, and adjust the bounds accordingly.

**Senior follow-ups**

1. Validate a BST with duplicate values.
2. Validate without recursion.
3. Recover a BST where two nodes were swapped.
4. Find the largest valid BST subtree.
5. Explain why local parent-child checks are insufficient.

## **40. Binary Tree Maximum Path Sum**

**Problem Statement**

Given a binary tree, find the maximum path sum.

A path can start and end at any nodes, but must follow connected parent-child edges without visiting a node more than once.

**Input**

```plaintext
      -10
      / \
     9   20
        /  \
       15   7
```

**Output**

```javascript
42;
```

**Explanation**

The maximum path is:

```plaintext
15 → 20 → 7
```

Sum:

\\[ 15 + 20 + 7 = 42 \\]

### **Optimized implementation**

```javascript
function maxPathSum(root) {
  let maxSum = -Infinity;

  function dfs(node) {
    if (!node) return 0;

    const left = Math.max(0, dfs(node.left));
    const right = Math.max(0, dfs(node.right));

    const currentPath = node.val + left + right;

    maxSum = Math.max(maxSum, currentPath);

    return node.val + Math.max(left, right);
  }

  dfs(root);

  return maxSum;
}
```

### **Why do we use&#x20;**`Math.max(0, ...)`**?**

A negative child contribution reduces the total path sum.

Therefore, ignore a negative contribution.

### **Dry run**

At node `20`:

```plaintext
left = 15
right = 7

currentPath = 20 + 15 + 7 = 42
```

The global maximum becomes `42`.

At node `-10`, the best downward contribution is calculated, but it cannot improve the global result.

**Complexity**

- Time: O(N).
- Space: O(H).

### **Alternative approaches**

1. Brute force: compute maximum paths starting from each node, potentially O(N²).
2. Postorder DFS: O(N), optimal.
3. Iterative postorder: O(N) time, O(N) auxiliary stack/state.

**Senior follow-ups**

1. Return the actual maximum-sum path.
2. Handle a tree containing only negative values.
3. Find the maximum root-to-leaf sum.
4. Find the maximum path between two leaves.
5. Return both the maximum sum and its endpoints.

## **41. Word Search**

**Problem Statement**

Given a 2D character board and a word, determine whether the word exists in the grid.

Characters must be adjacent horizontally or vertically. A cell cannot be reused in the same path.

**Input**

```javascript
const board = [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];

word = "ABCCED";
```

**Output**

```javascript
true;
```

**Explanation**

A valid path is:

```plaintext
A → B → C → C → E → D
```

### **Optimized implementation**

```javascript
function exist(board, word) {
  const rows = board.length;

  if (word.length === 0) return true;
  if (rows === 0) return false;

  const cols = board[0].length;

  if (cols === 0) return false;

  function dfs(r, c, index) {
    if (index === word.length) return true;

    if (
      r < 0 ||
      c < 0 ||
      r >= rows ||
      c >= cols ||
      board[r][c] !== word[index]
    ) {
      return false;
    }

    const char = board[r][c];

    // Mark visited
    board[r][c] = "#";

    const found =
      dfs(r + 1, c, index + 1) ||
      dfs(r - 1, c, index + 1) ||
      dfs(r, c + 1, index + 1) ||
      dfs(r, c - 1, index + 1);

    // Restore original value
    board[r][c] = char;

    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }

  return false;
}
```

**Important:** This implementation temporarily modifies the board and restores it after every DFS path. If the board must remain unchanged even when the implementation is interrupted by an exception, use a separate visited matrix with suitable cleanup.

**Complexity**

Let R and C be grid dimensions and L be word length.

- Time upper bound: O(R × C × 4 × 3^(L−1)).
- Recursion space: O(L).

**Alternative approaches**

- Backtracking with an in-place marker: less auxiliary memory.
- Backtracking with a visited matrix: leaves input untouched.
- Reverse the search word when its final character is rarer than its first to reduce starting candidates.

**Senior follow-ups**

1. Support diagonal movement.
2. Return the matching coordinates.
3. Search for multiple words using a Trie.
4. Avoid mutating the input.
5. Handle a large grid without recursion.

## **42. Number of Islands**

**Problem Statement**

Given a 2D grid containing `1` for land and `0` for water, count the number of connected islands.

Connections are horizontal or vertical.

**Input**

```javascript
const grid = [
  ["1", "1", "0", "0"],
  ["1", "1", "0", "0"],
  ["0", "0", "1", "0"],
  ["0", "0", "0", "1"],
];
```

**Output**

```javascript
3;
```

**Explanation**

There are three disconnected groups of land.

### **Optimized implementation — DFS**

```javascript
function numIslands(grid) {
  if (grid.length === 0 || grid[0].length === 0) {
    return 0;
  }

  const rows = grid.length;
  const cols = grid[0].length;

  let islands = 0;

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== "1") {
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
        islands++;
        dfs(r, c);
      }
    }
  }

  return islands;
}
```

### **Alternative — BFS**

```javascript
function numIslandsBFS(grid) {
  if (!grid.length || !grid[0].length) return 0;

  const rows = grid.length;
  const cols = grid[0].length;

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  let islands = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "1") continue;

      islands++;

      const queue = [[r, c]];
      let head = 0;

      grid[r][c] = "0";

      while (head < queue.length) {
        const [x, y] = queue[head++];

        for (const [dx, dy] of directions) {
          const nx = x + dx;
          const ny = y + dy;

          if (
            nx >= 0 &&
            ny >= 0 &&
            nx < rows &&
            ny < cols &&
            grid[nx][ny] === "1"
          ) {
            grid[nx][ny] = "0";
            queue.push([nx, ny]);
          }
        }
      }
    }
  }

  return islands;
}
```

**Complexity**

- Time: O(R × C).
- DFS recursion space: O(R × C) worst case.
- BFS queue space: O(R × C) worst case.

**Production consideration**

Recursive DFS can overflow the JavaScript call stack on a large grid. Iterative BFS or iterative DFS is safer for large inputs.

**Senior follow-ups**

1. Count islands without modifying the grid.
2. Find the largest island.
3. Find the perimeter of each island.
4. Support diagonal connectivity.
5. Find the shortest path between islands.

## **43. Clone Graph**

**Problem Statement**

Given a reference to a node in a connected undirected graph, return a deep copy of the graph.

**Input**

```plaintext
1 —— 2
|    |
4 —— 3
```

**Output**

A new graph with the same node values and connections, but with entirely separate node objects.

### **Optimized implementation**

```javascript
function cloneGraph(node) {
  if (!node) return null;

  const clones = new Map();

  function dfs(original) {
    if (clones.has(original)) {
      return clones.get(original);
    }

    const copy = new Node(original.val);

    clones.set(original, copy);

    for (const neighbor of original.neighbors) {
      copy.neighbors.push(dfs(neighbor));
    }

    return copy;
  }

  return dfs(node);
}
```

### **Why use a Map?**

Graphs may contain cycles.

Without a visited map, recursive cloning could revisit the same nodes indefinitely.

The Map preserves:

```plaintext
Original node → Cloned node
```

It also preserves the graph's connection structure.

**Dry run**

Starting at node `1`:

1. Create clone `1`.
2. Store original `1` → clone `1`.
3. Visit neighbor `2`.
4. Create clone `2`.
5. When traversal reaches an already-cloned node, reuse its clone.
6. Continue until all reachable nodes are copied.

**Complexity**

- Time: O(V + E).
- Space: O(V).

**Alternative approaches**

- BFS using a queue.
- DFS using recursion.
- Iterative DFS using an explicit stack.

**Senior follow-ups**

1. Clone a directed graph.
2. Clone a graph with self-loops.
3. Clone a disconnected graph.
4. Preserve edge weights.
5. Compare graph cloning with JSON serialization.
6. Explain why node values cannot always be used as Map keys when duplicate values exist.

## **44. Pacific Atlantic Water Flow**

**Problem Statement**

Given a matrix of heights, determine which cells can flow to both the Pacific and Atlantic oceans.

Water can flow from a cell to an adjacent cell with an equal or lower height.

- Pacific touches the top and left borders.
- Atlantic touches the bottom and right borders.

**Input**

```javascript
const heights = [
  [1, 2, 2, 3],
  [3, 2, 3, 4],
  [2, 4, 5, 3],
  [6, 7, 1, 4],
];
```

**Output**

An array of coordinates that can reach both oceans.

### **Key insight**

Instead of exploring downhill from every cell, reverse the search.

Start from ocean borders and move uphill or across equal-height cells.

A cell reached from both oceans is a valid answer.

### **Optimized implementation**

```javascript
function pacificAtlantic(heights) {
  if (!heights.length || !heights[0].length) {
    return [];
  }

  const rows = heights.length;
  const cols = heights[0].length;

  const pacific = Array.from({ length: rows }, () => Array(cols).fill(false));

  const atlantic = Array.from({ length: rows }, () => Array(cols).fill(false));

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  function bfs(queue, visited) {
    let head = 0;

    while (head < queue.length) {
      const [r, c] = queue[head++];

      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;

        if (
          nr < 0 ||
          nc < 0 ||
          nr >= rows ||
          nc >= cols ||
          visited[nr][nc] ||
          heights[nr][nc] < heights[r][c]
        ) {
          continue;
        }

        visited[nr][nc] = true;
        queue.push([nr, nc]);
      }
    }
  }

  const pacificQueue = [];
  const atlanticQueue = [];

  for (let r = 0; r < rows; r++) {
    pacificQueue.push([r, 0]);
    pacific[r][0] = true;

    atlanticQueue.push([r, cols - 1]);
    atlantic[r][cols - 1] = true;
  }

  for (let c = 0; c < cols; c++) {
    pacificQueue.push([0, c]);
    pacific[0][c] = true;

    atlanticQueue.push([rows - 1, c]);
    atlantic[rows - 1][c] = true;
  }

  bfs(pacificQueue, pacific);
  bfs(atlanticQueue, atlantic);

  const result = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (pacific[r][c] && atlantic[r][c]) {
        result.push([r, c]);
      }
    }
  }

  return result;
}
```

**Complexity**

- Time: O(R × C).
- Space: O(R × C).

**Alternative approaches**

1. DFS from each cell: potentially much slower because many paths are repeated.
2. Reverse DFS from borders: same asymptotic complexity as BFS.
3. Multi-source BFS: useful when several starting points share the same destination.

**Senior follow-ups**

1. Return a flow path to each ocean.
2. Support diagonal movement.
3. Find cells that reach three or more oceans.
4. Handle very large matrices using chunked processing.
5. Explain why reverse traversal works.

## **45. Set Matrix Zeroes**

**Problem Statement**

Given an M × N matrix, if any cell contains zero, set its entire row and column to zero.

Do this in place.

**Input**

```javascript
const matrix = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];
```

**Output**

```javascript
[
  [1, 0, 1],
  [0, 0, 0],
  [1, 0, 1],
];
```

**Explanation**

The zero at position `(1, 1)` causes the second row and second column to become zero.

### **Review**

Your first-row and first-column marker strategy is the optimal approach.

The important detail is tracking whether the original first row and first column contained zeroes before overwriting them.

### **Optimized implementation**

```javascript
function setZeroes(matrix) {
  const rows = matrix.length;

  if (rows === 0) return;

  const cols = matrix[0].length;

  if (cols === 0) return;

  let firstRowZero = false;
  let firstColZero = false;

  // Check original first row
  for (let c = 0; c < cols; c++) {
    if (matrix[0][c] === 0) {
      firstRowZero = true;
      break;
    }
  }

  // Check original first column
  for (let r = 0; r < rows; r++) {
    if (matrix[r][0] === 0) {
      firstColZero = true;
      break;
    }
  }

  // Use first row and column as markers
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[r][c] === 0) {
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
    }
  }

  // Apply markers
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[r][0] === 0 || matrix[0][c] === 0) {
        matrix[r][c] = 0;
      }
    }
  }

  // Zero first row if necessary
  if (firstRowZero) {
    for (let c = 0; c < cols; c++) {
      matrix[0][c] = 0;
    }
  }

  // Zero first column if necessary
  if (firstColZero) {
    for (let r = 0; r < rows; r++) {
      matrix[r][0] = 0;
    }
  }
}
```

**Dry run**

Input:

```javascript
[
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];
```

The zero at `(1,1)` marks:

```plaintext
matrix[1][0] = 0
matrix[0][1] = 0
```

Apply the markers:

```javascript
[
  [1, 0, 1],
  [0, 0, 0],
  [1, 0, 1],
];
```

**Complexity**

- Time: O(R × C).
- Auxiliary space: O(1).

### **Alternative approaches**

| Approach                 | Time     | Space    |
| ------------------------ | -------- | -------- |
| Separate row/column Sets | O(R × C) | O(R + C) |
| Copy matrix              | O(R × C) | O(R × C) |
| First-row/column markers | O(R × C) | O(1)     |

**Senior follow-ups**

1. Return a new matrix instead of mutating the original.
2. Handle rectangular matrices.
3. Handle a matrix with one row or one column.
4. Extend the rule to a configurable marker value.
5. Explain why markers must be applied in the correct order.

## **Part 5 — Complexity summary**

| #   | Problem           | Time                   | Auxiliary space     |
| --- | ----------------- | ---------------------- | ------------------- |
| 35  | Maximum Depth     | O(N)                   | O(H) DFS            |
| 36  | Same Tree         | O(N)                   | O(H) DFS            |
| 37  | Subtree           | O(N × M)               | O(H + H₂)           |
| 38  | LCA of BST        | O(H)                   | O(1)                |
| 39  | Validate BST      | O(N)                   | O(H)                |
| 40  | Maximum Path Sum  | O(N)                   | O(H)                |
| 41  | Word Search       | O(R × C × 4 × 3^(L−1)) | O(L)                |
| 42  | Number of Islands | O(R × C)               | O(R × C) worst case |
| 43  | Clone Graph       | O(V + E)               | O(V)                |
| 44  | Pacific Atlantic  | O(R × C)               | O(R × C)            |
| 45  | Set Matrix Zeroes | O(R × C)               | O(1)                |

## **Key senior-level concepts from Part 5**

1. **Tree DP:** Return information from child nodes to parent nodes.
2. **Postorder traversal:** Useful for height, balance, and maximum path sum.
3. **BST properties:** Use value ranges, not just parent-child comparisons.
4. **Backtracking:** Always restore temporary state when necessary.
5. **Graph cloning:** Use a Map to preserve node identity and prevent infinite recursion.
6. **BFS vs DFS:** Choose based on shortest-path needs, graph shape, and stack limitations.
7. **Matrix optimization:** Reuse the input matrix as marker storage when mutation is allowed.

**Next section:** Remaining Blind 75 problems, including Combination Sum, Course Schedule, Graph Valid Tree, Number of Connected Components, Alien Dictionary, Dynamic Programming, Intervals, and Bit Manipulation.

# **Blind 75 – Part 5: Binary Trees, Graphs & Matrix Problems**

We'll continue with the next problems, covering tree recursion, graph traversal, backtracking, and matrix manipulation.

For these problems, I'll provide the standard optimized JavaScript implementations. Some functions in your original material were referenced in examples but their complete implementations were not included, so those are treated as implementation walkthroughs rather than line-by-line reviews.

## **35. Maximum Depth of Binary Tree**

**Problem Statement**

Given the root of a binary tree, return its maximum depth.

Maximum depth is the number of nodes along the longest path from the root to a leaf.

**Input**

```plaintext
       3
      / \
     9   20
        /  \
       15   7
```

**Output**

```javascript
3;
```

**Explanation**

The longest path is:

```plaintext
3 → 20 → 15
```

It contains three nodes.

### **Optimized implementation — DFS**

```javascript
function maxDepth(root) {
  if (!root) return 0;

  const left = maxDepth(root.left);
  const right = maxDepth(root.right);

  return 1 + Math.max(left, right);
}
```

### **Alternative — BFS**

```javascript
function maxDepthBFS(root) {
  if (!root) return 0;

  const queue = [root];
  let head = 0;
  let depth = 0;

  while (head < queue.length) {
    const size = queue.length - head;

    for (let i = 0; i < size; i++) {
      const node = queue[head++];

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    depth++;
  }

  return depth;
}
```

**Complexity**

| Approach | Time | Space      |
| -------- | ---- | ---------- |
| DFS      | O(N) | O(H) stack |
| BFS      | O(N) | O(W) queue |

H is tree height; W is maximum tree width.

**Senior follow-ups**

1. Find minimum depth.
2. Find maximum depth iteratively.
3. Find the deepest leaf.
4. Handle extremely deep, skewed trees.
5. Return the longest root-to-leaf path, not just its length.

## **36. Same Tree**

**Problem Statement**

Given two binary trees, determine whether they are structurally identical and contain the same values at corresponding positions.

**Input**

```plaintext
Tree 1:       Tree 2:

    1             1
   / \           / \
  2   3         2   3
```

**Output**

```javascript
true;
```

**Explanation**

Both trees have identical structure and values.

### **Optimized implementation**

```javascript
function isSameTree(p, q) {
  if (!p && !q) return true;

  if (!p || !q) return false;

  if (p.val !== q.val) return false;

  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```

### **Alternative — Iterative BFS**

```javascript
function isSameTreeBFS(p, q) {
  const queue = [[p, q]];
  let head = 0;

  while (head < queue.length) {
    const [a, b] = queue[head++];

    if (!a && !b) continue;

    if (!a || !b) return false;

    if (a.val !== b.val) return false;

    queue.push([a.left, b.left]);
    queue.push([a.right, b.right]);
  }

  return true;
}
```

**Complexity**

- Time: O(N) for trees with comparable sizes.
- DFS space: O(H).
- BFS space: O(W).

**Senior follow-ups**

1. Compare trees ignoring left/right orientation.
2. Check whether one tree is a mirror of another.
3. Compare trees with duplicate values.
4. Compare serialized trees.
5. Handle shared node references and cyclic object structures.

## **37. Subtree of Another Tree**

**Problem Statement**

Given two binary trees, `root` and `subRoot`, determine whether `subRoot` is a subtree of `root`.

A subtree must match both node values and structure.

**Input**

```plaintext
Root:

       3
      / \
     4   5
    / \
   1   2

SubRoot:

     4
    / \
   1   2
```

**Output**

```javascript
true;
```

**Explanation**

The subtree rooted at node `4` matches `subRoot` exactly.

### **Optimized straightforward implementation**

```javascript
function isSubtree(root, subRoot) {
  if (!subRoot) return true;

  if (!root) return false;

  if (isSameTree(root, subRoot)) {
    return true;
  }

  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}
```

This reuses the `isSameTree` function from Problem 36.

**Complexity**

- Worst-case time: O(N × M), where N and M are tree sizes.
- Auxiliary recursion space: O(H + H₂), approximately the combined recursion depths.

### **Alternative — Serialization and string matching**

Serialize both trees with explicit null markers, then search for the serialized `subRoot` representation in the serialized root.

A delimiter-safe representation is important.

For example:

```plaintext
Tree:
1
/
2

Serialization:
1,2,#,#,#
```

A serialized representation must distinguish structures such as a left child from a right child. Plain preorder values without null markers are insufficient.

A more advanced approach uses KMP on serialized token sequences.

**Complexity**

- Serialization: O(N + M).
- KMP matching: O(N + M).
- Space: O(N + M).

**Senior follow-ups**

1. Find all matching subtree locations.
2. Support duplicate values.
3. Use Merkle hashes to compare subtrees.
4. Explain why null markers are necessary.
5. Compare direct recursion with serialization.

## **38. Lowest Common Ancestor of a Binary Search Tree**

**Problem Statement**

Given a BST and two node values, find their lowest common ancestor.

The LCA is the deepest node that is an ancestor of both nodes.

**Input**

```plaintext
          6
        /   \
       2     8
      / \   / \
     0   4 7   9
        / \
       3   5
```

```javascript
p = 2;
q = 8;
```

**Output**

```javascript
6;
```

**Explanation**

Node `6` is the first node where the paths to `2` and `8` diverge.

### **Optimized implementation**

```javascript
function lowestCommonAncestor(root, p, q) {
  let current = root;

  while (current) {
    if (p < current.val && q < current.val) {
      current = current.left;
    } else if (p > current.val && q > current.val) {
      current = current.right;
    } else {
      return current;
    }
  }

  return null;
}
```

**Dry run**

- `6`: one value is smaller and one is larger.
- Neither both-left nor both-right applies.
- Therefore, `6` is the LCA.

**Complexity**

- Time: O(H).
- Space: O(1).

### **Alternative — General binary tree**

If the input is not a BST, use recursive traversal:

```javascript
function lowestCommonAncestorBT(root, p, q) {
  if (!root || root === p || root === q) {
    return root;
  }

  const left = lowestCommonAncestorBT(root.left, p, q);
  const right = lowestCommonAncestorBT(root.right, p, q);

  if (left && right) return root;

  return left || right;
}
```

This version assumes `p` and `q` are node references and both belong to the tree.

**Complexity**

- Time: O(N).
- Space: O(H).

**Senior follow-ups**

1. Find LCA when parent pointers are available.
2. Find LCA for multiple nodes.
3. Return the distance between two nodes.
4. Handle a target node that is not present.
5. Support repeated LCA queries efficiently.

## **39. Validate Binary Search Tree**

**Problem Statement**

Given a binary tree, determine whether it satisfies BST ordering rules.

For a strict BST:

- Every value in the left subtree is smaller than the node.
- Every value in the right subtree is greater than the node.

**Input**

```plaintext
      5
     / \
    1   4
       / \
      3   6
```

**Output**

```javascript
false;
```

**Explanation**

Node `3` is in the right subtree of `5`, but `3` is smaller than `5`.

Checking only immediate parent-child relationships is not sufficient.

### **Optimized implementation — Range validation**

```javascript
function isValidBST(root) {
  function validate(node, min, max) {
    if (!node) return true;

    if (node.val <= min || node.val >= max) {
      return false;
    }

    return (
      validate(node.left, min, node.val) && validate(node.right, node.val, max)
    );
  }

  return validate(root, -Infinity, Infinity);
}
```

### **Alternative — Inorder traversal**

Inorder traversal of a strict BST must produce strictly increasing values.

```javascript
function isValidBSTInorder(root) {
  let previous = -Infinity;

  function inorder(node) {
    if (!node) return true;

    if (!inorder(node.left)) return false;

    if (node.val <= previous) return false;

    previous = node.val;

    return inorder(node.right);
  }

  return inorder(root);
}
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(H).

**Important duplicate-value detail**

The implementation above rejects duplicates. If duplicates are permitted, define a consistent policy, such as duplicates only on the right, and adjust the bounds accordingly.

**Senior follow-ups**

1. Validate a BST with duplicate values.
2. Validate without recursion.
3. Recover a BST where two nodes were swapped.
4. Find the largest valid BST subtree.
5. Explain why local parent-child checks are insufficient.

## **40. Binary Tree Maximum Path Sum**

**Problem Statement**

Given a binary tree, find the maximum path sum.

A path can start and end at any nodes, but must follow connected parent-child edges without visiting a node more than once.

**Input**

```plaintext
      -10
      / \
     9   20
        /  \
       15   7
```

**Output**

```javascript
42;
```

**Explanation**

The maximum path is:

```plaintext
15 → 20 → 7
```

Sum:

\\[ 15 + 20 + 7 = 42 \\]

### **Optimized implementation**

```javascript
function maxPathSum(root) {
  let maxSum = -Infinity;

  function dfs(node) {
    if (!node) return 0;

    const left = Math.max(0, dfs(node.left));
    const right = Math.max(0, dfs(node.right));

    const currentPath = node.val + left + right;

    maxSum = Math.max(maxSum, currentPath);

    return node.val + Math.max(left, right);
  }

  dfs(root);

  return maxSum;
}
```

### **Why do we use&#x20;**`Math.max(0, ...)`**?**

A negative child contribution reduces the total path sum.

Therefore, ignore a negative contribution.

### **Dry run**

At node `20`:

```plaintext
left = 15
right = 7

currentPath = 20 + 15 + 7 = 42
```

The global maximum becomes `42`.

At node `-10`, the best downward contribution is calculated, but it cannot improve the global result.

**Complexity**

- Time: O(N).
- Space: O(H).

### **Alternative approaches**

1. Brute force: compute maximum paths starting from each node, potentially O(N²).
2. Postorder DFS: O(N), optimal.
3. Iterative postorder: O(N) time, O(N) auxiliary stack/state.

**Senior follow-ups**

1. Return the actual maximum-sum path.
2. Handle a tree containing only negative values.
3. Find the maximum root-to-leaf sum.
4. Find the maximum path between two leaves.
5. Return both the maximum sum and its endpoints.

## **41. Word Search**

**Problem Statement**

Given a 2D character board and a word, determine whether the word exists in the grid.

Characters must be adjacent horizontally or vertically. A cell cannot be reused in the same path.

**Input**

```javascript
const board = [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];

word = "ABCCED";
```

**Output**

```javascript
true;
```

**Explanation**

A valid path is:

```plaintext
A → B → C → C → E → D
```

### **Optimized implementation**

```javascript
function exist(board, word) {
  const rows = board.length;

  if (word.length === 0) return true;
  if (rows === 0) return false;

  const cols = board[0].length;

  if (cols === 0) return false;

  function dfs(r, c, index) {
    if (index === word.length) return true;

    if (
      r < 0 ||
      c < 0 ||
      r >= rows ||
      c >= cols ||
      board[r][c] !== word[index]
    ) {
      return false;
    }

    const char = board[r][c];

    // Mark visited
    board[r][c] = "#";

    const found =
      dfs(r + 1, c, index + 1) ||
      dfs(r - 1, c, index + 1) ||
      dfs(r, c + 1, index + 1) ||
      dfs(r, c - 1, index + 1);

    // Restore original value
    board[r][c] = char;

    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }

  return false;
}
```

**Important:** This implementation temporarily modifies the board and restores it after every DFS path. If the board must remain unchanged even when the implementation is interrupted by an exception, use a separate visited matrix with suitable cleanup.

**Complexity**

Let R and C be grid dimensions and L be word length.

- Time upper bound: O(R × C × 4 × 3^(L−1)).
- Recursion space: O(L).

**Alternative approaches**

- Backtracking with an in-place marker: less auxiliary memory.
- Backtracking with a visited matrix: leaves input untouched.
- Reverse the search word when its final character is rarer than its first to reduce starting candidates.

**Senior follow-ups**

1. Support diagonal movement.
2. Return the matching coordinates.
3. Search for multiple words using a Trie.
4. Avoid mutating the input.
5. Handle a large grid without recursion.

## **42. Number of Islands**

**Problem Statement**

Given a 2D grid containing `1` for land and `0` for water, count the number of connected islands.

Connections are horizontal or vertical.

**Input**

```javascript
const grid = [
  ["1", "1", "0", "0"],
  ["1", "1", "0", "0"],
  ["0", "0", "1", "0"],
  ["0", "0", "0", "1"],
];
```

**Output**

```javascript
3;
```

**Explanation**

There are three disconnected groups of land.

### **Optimized implementation — DFS**

```javascript
function numIslands(grid) {
  if (grid.length === 0 || grid[0].length === 0) {
    return 0;
  }

  const rows = grid.length;
  const cols = grid[0].length;

  let islands = 0;

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== "1") {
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
        islands++;
        dfs(r, c);
      }
    }
  }

  return islands;
}
```

### **Alternative — BFS**

```javascript
function numIslandsBFS(grid) {
  if (!grid.length || !grid[0].length) return 0;

  const rows = grid.length;
  const cols = grid[0].length;

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  let islands = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "1") continue;

      islands++;

      const queue = [[r, c]];
      let head = 0;

      grid[r][c] = "0";

      while (head < queue.length) {
        const [x, y] = queue[head++];

        for (const [dx, dy] of directions) {
          const nx = x + dx;
          const ny = y + dy;

          if (
            nx >= 0 &&
            ny >= 0 &&
            nx < rows &&
            ny < cols &&
            grid[nx][ny] === "1"
          ) {
            grid[nx][ny] = "0";
            queue.push([nx, ny]);
          }
        }
      }
    }
  }

  return islands;
}
```

**Complexity**

- Time: O(R × C).
- DFS recursion space: O(R × C) worst case.
- BFS queue space: O(R × C) worst case.

**Production consideration**

Recursive DFS can overflow the JavaScript call stack on a large grid. Iterative BFS or iterative DFS is safer for large inputs.

**Senior follow-ups**

1. Count islands without modifying the grid.
2. Find the largest island.
3. Find the perimeter of each island.
4. Support diagonal connectivity.
5. Find the shortest path between islands.

## **43. Clone Graph**

**Problem Statement**

Given a reference to a node in a connected undirected graph, return a deep copy of the graph.

**Input**

```plaintext
1 —— 2
|    |
4 —— 3
```

**Output**

A new graph with the same node values and connections, but with entirely separate node objects.

### **Optimized implementation**

```javascript
function cloneGraph(node) {
  if (!node) return null;

  const clones = new Map();

  function dfs(original) {
    if (clones.has(original)) {
      return clones.get(original);
    }

    const copy = new Node(original.val);

    clones.set(original, copy);

    for (const neighbor of original.neighbors) {
      copy.neighbors.push(dfs(neighbor));
    }

    return copy;
  }

  return dfs(node);
}
```

### **Why use a Map?**

Graphs may contain cycles.

Without a visited map, recursive cloning could revisit the same nodes indefinitely.

The Map preserves:

```plaintext
Original node → Cloned node
```

It also preserves the graph's connection structure.

**Dry run**

Starting at node `1`:

1. Create clone `1`.
2. Store original `1` → clone `1`.
3. Visit neighbor `2`.
4. Create clone `2`.
5. When traversal reaches an already-cloned node, reuse its clone.
6. Continue until all reachable nodes are copied.

**Complexity**

- Time: O(V + E).
- Space: O(V).

**Alternative approaches**

- BFS using a queue.
- DFS using recursion.
- Iterative DFS using an explicit stack.

**Senior follow-ups**

1. Clone a directed graph.
2. Clone a graph with self-loops.
3. Clone a disconnected graph.
4. Preserve edge weights.
5. Compare graph cloning with JSON serialization.
6. Explain why node values cannot always be used as Map keys when duplicate values exist.

## **44. Pacific Atlantic Water Flow**

**Problem Statement**

Given a matrix of heights, determine which cells can flow to both the Pacific and Atlantic oceans.

Water can flow from a cell to an adjacent cell with an equal or lower height.

- Pacific touches the top and left borders.
- Atlantic touches the bottom and right borders.

**Input**

```javascript
const heights = [
  [1, 2, 2, 3],
  [3, 2, 3, 4],
  [2, 4, 5, 3],
  [6, 7, 1, 4],
];
```

**Output**

An array of coordinates that can reach both oceans.

### **Key insight**

Instead of exploring downhill from every cell, reverse the search.

Start from ocean borders and move uphill or across equal-height cells.

A cell reached from both oceans is a valid answer.

### **Optimized implementation**

```javascript
function pacificAtlantic(heights) {
  if (!heights.length || !heights[0].length) {
    return [];
  }

  const rows = heights.length;
  const cols = heights[0].length;

  const pacific = Array.from({ length: rows }, () => Array(cols).fill(false));

  const atlantic = Array.from({ length: rows }, () => Array(cols).fill(false));

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  function bfs(queue, visited) {
    let head = 0;

    while (head < queue.length) {
      const [r, c] = queue[head++];

      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;

        if (
          nr < 0 ||
          nc < 0 ||
          nr >= rows ||
          nc >= cols ||
          visited[nr][nc] ||
          heights[nr][nc] < heights[r][c]
        ) {
          continue;
        }

        visited[nr][nc] = true;
        queue.push([nr, nc]);
      }
    }
  }

  const pacificQueue = [];
  const atlanticQueue = [];

  for (let r = 0; r < rows; r++) {
    pacificQueue.push([r, 0]);
    pacific[r][0] = true;

    atlanticQueue.push([r, cols - 1]);
    atlantic[r][cols - 1] = true;
  }

  for (let c = 0; c < cols; c++) {
    pacificQueue.push([0, c]);
    pacific[0][c] = true;

    atlanticQueue.push([rows - 1, c]);
    atlantic[rows - 1][c] = true;
  }

  bfs(pacificQueue, pacific);
  bfs(atlanticQueue, atlantic);

  const result = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (pacific[r][c] && atlantic[r][c]) {
        result.push([r, c]);
      }
    }
  }

  return result;
}
```

**Complexity**

- Time: O(R × C).
- Space: O(R × C).

**Alternative approaches**

1. DFS from each cell: potentially much slower because many paths are repeated.
2. Reverse DFS from borders: same asymptotic complexity as BFS.
3. Multi-source BFS: useful when several starting points share the same destination.

**Senior follow-ups**

1. Return a flow path to each ocean.
2. Support diagonal movement.
3. Find cells that reach three or more oceans.
4. Handle very large matrices using chunked processing.
5. Explain why reverse traversal works.

## **45. Set Matrix Zeroes**

**Problem Statement**

Given an M × N matrix, if any cell contains zero, set its entire row and column to zero.

Do this in place.

**Input**

```javascript
const matrix = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];
```

**Output**

```javascript
[
  [1, 0, 1],
  [0, 0, 0],
  [1, 0, 1],
];
```

**Explanation**

The zero at position `(1, 1)` causes the second row and second column to become zero.

### **Review**

Your first-row and first-column marker strategy is the optimal approach.

The important detail is tracking whether the original first row and first column contained zeroes before overwriting them.

### **Optimized implementation**

```javascript
function setZeroes(matrix) {
  const rows = matrix.length;

  if (rows === 0) return;

  const cols = matrix[0].length;

  if (cols === 0) return;

  let firstRowZero = false;
  let firstColZero = false;

  // Check original first row
  for (let c = 0; c < cols; c++) {
    if (matrix[0][c] === 0) {
      firstRowZero = true;
      break;
    }
  }

  // Check original first column
  for (let r = 0; r < rows; r++) {
    if (matrix[r][0] === 0) {
      firstColZero = true;
      break;
    }
  }

  // Use first row and column as markers
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[r][c] === 0) {
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
    }
  }

  // Apply markers
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[r][0] === 0 || matrix[0][c] === 0) {
        matrix[r][c] = 0;
      }
    }
  }

  // Zero first row if necessary
  if (firstRowZero) {
    for (let c = 0; c < cols; c++) {
      matrix[0][c] = 0;
    }
  }

  // Zero first column if necessary
  if (firstColZero) {
    for (let r = 0; r < rows; r++) {
      matrix[r][0] = 0;
    }
  }
}
```

**Dry run**

Input:

```javascript
[
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];
```

The zero at `(1,1)` marks:

```plaintext
matrix[1][0] = 0
matrix[0][1] = 0
```

Apply the markers:

```javascript
[
  [1, 0, 1],
  [0, 0, 0],
  [1, 0, 1],
];
```

**Complexity**

- Time: O(R × C).
- Auxiliary space: O(1).

### **Alternative approaches**

| Approach                 | Time     | Space    |
| ------------------------ | -------- | -------- |
| Separate row/column Sets | O(R × C) | O(R + C) |
| Copy matrix              | O(R × C) | O(R × C) |
| First-row/column markers | O(R × C) | O(1)     |

**Senior follow-ups**

1. Return a new matrix instead of mutating the original.
2. Handle rectangular matrices.
3. Handle a matrix with one row or one column.
4. Extend the rule to a configurable marker value.
5. Explain why markers must be applied in the correct order.

## **Part 5 — Complexity summary**

| #   | Problem           | Time                   | Auxiliary space     |
| --- | ----------------- | ---------------------- | ------------------- |
| 35  | Maximum Depth     | O(N)                   | O(H) DFS            |
| 36  | Same Tree         | O(N)                   | O(H) DFS            |
| 37  | Subtree           | O(N × M)               | O(H + H₂)           |
| 38  | LCA of BST        | O(H)                   | O(1)                |
| 39  | Validate BST      | O(N)                   | O(H)                |
| 40  | Maximum Path Sum  | O(N)                   | O(H)                |
| 41  | Word Search       | O(R × C × 4 × 3^(L−1)) | O(L)                |
| 42  | Number of Islands | O(R × C)               | O(R × C) worst case |
| 43  | Clone Graph       | O(V + E)               | O(V)                |
| 44  | Pacific Atlantic  | O(R × C)               | O(R × C)            |
| 45  | Set Matrix Zeroes | O(R × C)               | O(1)                |

## **Key senior-level concepts from Part 5**

1. **Tree DP:** Return information from child nodes to parent nodes.
2. **Postorder traversal:** Useful for height, balance, and maximum path sum.
3. **BST properties:** Use value ranges, not just parent-child comparisons.
4. **Backtracking:** Always restore temporary state when necessary.
5. **Graph cloning:** Use a Map to preserve node identity and prevent infinite recursion.
6. **BFS vs DFS:** Choose based on shortest-path needs, graph shape, and stack limitations.
7. **Matrix optimization:** Reuse the input matrix as marker storage when mutation is allowed.

**Next section:** Remaining Blind 75 problems, including Combination Sum, Course Schedule, Graph Valid Tree, Number of Connected Components, Alien Dictionary, Dynamic Programming, Intervals, and Bit Manipulation.

# **Blind 75 – Part 7: Intervals, Matrix & Bit Manipulation**

Continuing with the remaining problems in JavaScript. This section covers sorting, greedy algorithms, matrix transformations, and bitwise operations.

## **52. Insert Interval**

**Problem Statement**

Given a sorted list of non-overlapping intervals and a new interval, insert the new interval and merge overlapping intervals.

**Input**

```javascript
intervals = [
  [1, 3],
  [6, 9],
];

newInterval = [2, 5];
```

**Output**

```javascript
[
  [1, 5],
  [6, 9],
];
```

**Explanation**

The new interval `[2,5]` overlaps with `[1,3]`, so they merge into `[1,5]`.

### **Optimized implementation**

```javascript
function insert(intervals, newInterval) {
  const result = [];
  let i = 0;

  // 1. Add intervals before the new interval.
  while (i < intervals.length && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i]);
    i++;
  }

  // 2. Merge overlapping intervals.
  while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);

    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);

    i++;
  }

  result.push(newInterval);

  // 3. Add remaining intervals.
  while (i < intervals.length) {
    result.push(intervals[i]);
    i++;
  }

  return result;
}
```

**Dry run**

```plaintext
Existing: [1,3], [6,9]
New:      [2,5]

[1,3] overlaps with [2,5]
Merged: [1,5]

[6,9] does not overlap

Result:
[1,5], [6,9]
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1), excluding output.
- Output space: O(N).

### **Alternative approaches**

- Append the new interval, sort everything, and merge: O(N log N).
- Linear insertion is preferable because the original intervals are already sorted.

**Senior follow-ups**

1. Support unsorted intervals.
2. Merge intervals with open/closed boundaries.
3. Insert multiple new intervals.
4. Avoid mutating the input interval.
5. Handle intervals sharing endpoints.

## **53. Non-overlapping Intervals**

**Problem Statement**

Given a collection of intervals, return the minimum number of intervals to remove so that the remaining intervals do not overlap.

**Input**

```javascript
intervals = [
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 3],
];
```

**Output**

```javascript
1;
```

**Explanation**

Remove `[1,3]`.

Remaining:

```javascript
[
  [1, 2],
  [2, 3],
  [3, 4],
];
```

These intervals do not overlap under the standard convention that touching endpoints are allowed.

### **Optimized implementation — Greedy**

```javascript
function eraseOverlapIntervals(intervals) {
  if (intervals.length === 0) return 0;

  intervals.sort((a, b) => a[1] - b[1]);

  let removals = 0;
  let previousEnd = intervals[0][1];

  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];

    if (start < previousEnd) {
      removals++;
    } else {
      previousEnd = end;
    }
  }

  return removals;
}
```

**Key insight**

Always keep the interval that finishes earliest.

This leaves the maximum possible room for future intervals.

**Complexity**

- Time: O(N log N), due to sorting.
- Auxiliary space: Depends on sorting implementation; excluding sort internals, O(1).

### **Alternative approaches**

- Dynamic programming: useful for related weighted interval scheduling problems.
- Greedy sorting by start time alone is not sufficient; the earliest-ending strategy is the key.

**Senior follow-ups**

1. Return the intervals that should be removed.
2. Find the maximum number of non-overlapping intervals.
3. Assign weights or profits to intervals.
4. Support intervals with different endpoint conventions.

## **54. Meeting Rooms I**

**Problem Statement**

Given meeting time intervals, determine whether a person can attend all meetings.

**Input**

```javascript
intervals = [
  [0, 30],
  [5, 10],
  [15, 20],
];
```

**Output**

```javascript
false;
```

**Explanation**

The first meeting overlaps with the second and third meetings.

### **Optimized implementation**

```javascript
function canAttendMeetings(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);

  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < intervals[i - 1][1]) {
      return false;
    }
  }

  return true;
}
```

**Complexity**

- Time: O(N log N).
- Auxiliary space: O(1), excluding sorting internals.

### **Alternative — Copy before sorting**

If the original input must remain unchanged:

```javascript
function canAttendMeetingsSafe(intervals) {
  const sorted = intervals
    .map(([start, end]) => [start, end])
    .sort((a, b) => a[0] - b[0]);

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i][0] < sorted[i - 1][1]) {
      return false;
    }
  }

  return true;
}
```

**Senior follow-ups**

1. Return conflicting meeting pairs.
2. Find free time slots.
3. Support recurring meetings.
4. Handle meetings with equal start or end times.
5. Explain why sorting by start time works here.

## **55. Meeting Rooms II**

**Problem Statement**

Given meeting intervals, determine the minimum number of meeting rooms required.

**Input**

```javascript
intervals = [
  [0, 30],
  [5, 10],
  [15, 20],
];
```

**Output**

```javascript
2;
```

**Explanation**

Two meetings overlap at some points, so two rooms are required.

### **Optimized implementation — Min Heap**

The heap stores the end time of each currently allocated room.

```javascript
class MinHeap {
  constructor() {
    this.heap = [];
  }

  peek() {
    return this.heap[0];
  }

  push(value) {
    this.heap.push(value);

    let i = this.heap.length - 1;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (this.heap[parent] <= this.heap[i]) break;

      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];

      i = parent;
    }
  }

  pop() {
    if (this.heap.length === 0) return undefined;

    const minimum = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length > 0) {
      this.heap[0] = last;

      let i = 0;

      while (true) {
        let smallest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < this.heap.length && this.heap[left] < this.heap[smallest]) {
          smallest = left;
        }

        if (
          right < this.heap.length &&
          this.heap[right] < this.heap[smallest]
        ) {
          smallest = right;
        }

        if (smallest === i) break;

        [this.heap[i], this.heap[smallest]] = [
          this.heap[smallest],
          this.heap[i],
        ];

        i = smallest;
      }
    }

    return minimum;
  }

  get size() {
    return this.heap.length;
  }
}

function minMeetingRooms(intervals) {
  if (intervals.length === 0) return 0;

  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);

  const heap = new MinHeap();

  for (const [start, end] of sorted) {
    if (heap.size > 0 && heap.peek() <= start) {
      heap.pop();
    }

    heap.push(end);
  }

  return heap.size;
}
```

**Dry run**

```plaintext
Meetings:
[0,30], [5,10], [15,20]

Add 30 → heap [30]
Add 10 → heap [10,30]
Meeting starts at 15:
Remove 10 because 10 <= 15
Add 20 → heap [20,30]

Required rooms = 2
```

**Complexity**

- Time: O(N log N).
- Auxiliary space: O(N).

### **Alternative — Two sorted arrays**

Sort start times and end times independently. Use two pointers to track how many meetings are active.

```javascript
function minMeetingRoomsTwoPointers(intervals) {
  if (intervals.length === 0) return 0;

  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);
  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);

  let start = 0;
  let end = 0;
  let rooms = 0;
  let maxRooms = 0;

  while (start < starts.length) {
    if (starts[start] < ends[end]) {
      rooms++;
      maxRooms++;
      start++;
    } else {
      rooms--;
      end++;
    }
  }

  return maxRooms;
}
```

**Senior follow-ups**

1. Return the room assigned to each meeting.
2. Support meeting cancellation.
3. Find the maximum number of concurrent meetings.
4. Process streaming meeting schedules.
5. Compare min heap and two-pointer approaches.

## **56. Rotate Image**

**Problem Statement**

Given an N × N matrix, rotate the image 90 degrees clockwise in place.

**Input**

```javascript
matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

**Output**

```javascript
[
  [7, 4, 1],
  [8, 5, 2],
  [9, 6, 3],
];
```

### **Optimized implementation**

The operation consists of:

1. Transpose the matrix.
2. Reverse each row.

```javascript
function rotate(matrix) {
  const n = matrix.length;

  // Transpose
  for (let r = 0; r < n; r++) {
    for (let c = r + 1; c < n; c++) {
      [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];
    }
  }

  // Reverse each row
  for (let r = 0; r < n; r++) {
    matrix[r].reverse();
  }
}
```

**Dry run**

Original:

```plaintext
1 2 3
4 5 6
7 8 9
```

After transpose:

```plaintext
1 4 7
2 5 8
3 6 9
```

After reversing rows:

```plaintext
7 4 1
8 5 2
9 6 3
```

**Complexity**

- Time: O(N²).
- Auxiliary space: O(1).

### **Alternative — Four-way layer rotation**

Rotate four corresponding positions at a time, moving values around each layer.

This is also O(N²) time and O(1) auxiliary space.

**Senior follow-ups**

1. Rotate 90 degrees counterclockwise.
2. Rotate 180 degrees.
3. Rotate a rectangular matrix.
4. Rotate without mutating the original.
5. Explain why transpose plus reverse works.

## **57. Spiral Matrix**

**Problem Statement**

Given an M × N matrix, return all elements in spiral order.

**Input**

```javascript
matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

**Output**

```javascript
[1, 2, 3, 6, 9, 8, 7, 4, 5];
```

### **Optimized implementation — Boundary traversal**

```javascript
function spiralOrder(matrix) {
  if (!matrix.length || !matrix[0].length) {
    return [];
  }

  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  const result = [];

  while (top <= bottom && left <= right) {
    // Left to right
    for (let c = left; c <= right; c++) {
      result.push(matrix[top][c]);
    }
    top++;

    // Top to bottom
    for (let r = top; r <= bottom; r++) {
      result.push(matrix[r][right]);
    }
    right--;

    // Right to left
    if (top <= bottom) {
      for (let c = right; c >= left; c--) {
        result.push(matrix[bottom][c]);
      }
      bottom--;
    }

    // Bottom to top
    if (left <= right) {
      for (let r = bottom; r >= top; r--) {
        result.push(matrix[r][left]);
      }
      left++;
    }
  }

  return result;
}
```

**Dry run**

```plaintext
1 → 2 → 3
          ↓
4 ← 5 ← 6
↑
7 → 8 → 9
```

Result:

```javascript
[1, 2, 3, 6, 9, 8, 7, 4, 5];
```

**Complexity**

- Time: O(R × C).
- Auxiliary space: O(1), excluding output.
- Output space: O(R × C).

**Senior follow-ups**

1. Return spiral order counterclockwise.
2. Generate an N × N spiral matrix.
3. Handle single-row and single-column matrices.
4. Traverse a matrix using direction vectors.
5. Process a matrix without storing the output.

## **58. Number of 1 Bits**

**Problem Statement**

Given an unsigned 32-bit integer, return the number of set bits (`1` bits).

This is also called the Hamming weight.

**Input**

```javascript
n = 11;
```

Binary:

```plaintext
1011
```

**Output**

```javascript
3;
```

### **Optimized implementation — Brian Kernighan's Algorithm**

```javascript
function hammingWeight(n) {
  let count = 0;

  n >>>= 0;

  while (n !== 0) {
    n &= n - 1;
    count++;
  }

  return count;
}
```

**Explanation**

The expression:

```javascript
n & (n - 1);
```

removes the rightmost set bit.

Example:

```plaintext
1011
1010  → 1 bit removed

1010
1000  → 1 bit removed

1000
0000  → 1 bit removed
```

Total set bits = `3`.

**Complexity**

- Time: O(K), where K is the number of set bits; at most 32 iterations.
- Space: O(1).

### **Alternative — Check every bit**

```javascript
function hammingWeightLoop(n) {
  n >>>= 0;

  let count = 0;

  for (let i = 0; i < 32; i++) {
    count += n & 1;
    n >>>= 1;
  }

  return count;
}
```

**JavaScript interview detail**

JavaScript bitwise operators operate on 32-bit integers. `>>> 0` converts the input into an unsigned 32-bit representation.

**Senior follow-ups**

1. Find the number of zero bits in a 32-bit integer.
2. Determine whether a number is a power of two.
3. Find the number with odd occurrences.
4. Calculate Hamming distance between two numbers.
5. Explain signed versus unsigned right shift.

## **59. Counting Bits**

**Problem Statement**

Given an integer `n`, return an array where each element contains the number of set bits in its corresponding index.

**Input**

```javascript
n = 5;
```

**Output**

```javascript
[0, 1, 1, 2, 1, 2];
```

**Explanation**

```plaintext
0 = 000 → 0
1 = 001 → 1
2 = 010 → 1
3 = 011 → 2
4 = 100 → 1
5 = 101 → 2
```

### **Optimized implementation — Dynamic Programming**

```javascript
function countBits(n) {
  const dp = Array(n + 1).fill(0);

  for (let i = 1; i <= n; i++) {
    dp[i] = dp[i >> 1] + (i & 1);
  }

  return dp;
}
```

**Explanation**

For every integer:

\\[ bits(i) = bits(\lfloor i/2 \rfloor) + (i \bmod 2) \\]

The right shift removes the last binary bit.

### **Alternative — Power of two DP**

```javascript
function countBitsOffset(n) {
  const dp = Array(n + 1).fill(0);

  let offset = 1;

  for (let i = 1; i <= n; i++) {
    if (offset * 2 === i) {
      offset = i;
    }

    dp[i] = 1 + dp[i - offset];
  }

  return dp;
}
```

**Complexity**

- Time: O(N).
- Space: O(N) for output.

**Senior follow-ups**

1. Count bits for very large ranges.
2. Explain the relationship with powers of two.
3. Compare DP with Brian Kernighan's algorithm.
4. Implement using lookup tables.
5. Handle inputs beyond the 32-bit integer range using BigInt.

## **60. Reverse Bits**

**Problem Statement**

Reverse the bits of a given 32-bit unsigned integer.

**Input**

```javascript
n = 43261596;
```

Binary:

```plaintext
00000010100101000001111010011100
```

**Output**

```javascript
964176192;
```

### **Optimized implementation**

```javascript
function reverseBits(n) {
  n >>>= 0;

  let result = 0;

  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);

    n >>>= 1;
  }

  return result >>> 0;
}
```

**Explanation**

For every bit:

1. Shift the result left.
2. Extract the last bit from the input.
3. Add that bit to the result.
4. Shift the input right.

**Complexity**

- Time: O(1), exactly 32 iterations.
- Space: O(1).

**Important JavaScript detail**

The result may have its highest bit set, making the signed bitwise representation negative. Return `result >>> 0` to get the unsigned integer.

### **Senior follow-ups**

1. Reverse only the lower 16 bits.
2. Reverse bits using lookup tables.
3. Reverse a BigInt.
4. Explain why ordinary arithmetic division is less convenient here.
5. Compare bit reversal with byte reversal.

## **61. Missing Number**

**Problem Statement**

Given an array containing `n` distinct numbers from the range `[0, n]`, find the missing number.

**Input**

```javascript
nums = [3, 0, 1];
```

**Output**

```javascript
2;
```

**Explanation**

The complete range is:

```plaintext
[0, 1, 2, 3]
```

The missing number is `2`.

### **Optimized implementation — XOR**

```javascript
function missingNumber(nums) {
  let result = nums.length;

  for (let i = 0; i < nums.length; i++) {
    result ^= i;
    result ^= nums[i];
  }

  return result;
}
```

**Why XOR works**

Important properties:

```plaintext
a ^ a = 0
a ^ 0 = a
a ^ b ^ a = b
```

All present values cancel out, leaving the missing number.

### **Alternative — Mathematical sum**

```javascript
function missingNumberSum(nums) {
  const n = nums.length;

  const expected = (n * (n + 1)) / 2;

  const actual = nums.reduce((sum, value) => sum + value, 0);

  return expected - actual;
}
```

**Complexity**

| Approach | Time | Auxiliary space |
| -------- | ---- | --------------- |
| XOR      | O(N) | O(1)            |
| Sum      | O(N) | O(1)            |

**JavaScript consideration**

The XOR implementation uses 32-bit bitwise operations. For very large integer values outside that range, use a BigInt-based implementation or another arithmetic approach.

**Senior follow-ups**

1. Find two missing numbers.
2. Find a duplicate and missing number.
3. Find the missing number in an unsorted stream.
4. Handle values outside the expected range.
5. Compare XOR, sum, and Set approaches.

## **Part 7 — Complexity summary**

| #   | Problem                   | Time       | Auxiliary space        |
| --- | ------------------------- | ---------- | ---------------------- |
| 52  | Insert Interval           | O(N)       | O(1) excluding output  |
| 53  | Non-overlapping Intervals | O(N log N) | O(1) excluding sorting |
| 54  | Meeting Rooms I           | O(N log N) | O(1) excluding sorting |
| 55  | Meeting Rooms II          | O(N log N) | O(N)                   |
| 56  | Rotate Image              | O(N²)      | O(1)                   |
| 57  | Spiral Matrix             | O(R × C)   | O(1) excluding output  |
| 58  | Number of 1 Bits          | O(1)       | O(1)                   |
| 59  | Counting Bits             | O(N)       | O(N) output            |
| 60  | Reverse Bits              | O(1)       | O(1)                   |
| 61  | Missing Number            | O(N)       | O(1)                   |

## **Final Blind 75 interview revision checklist**

**Core patterns covered**

Arrays & HashingTwo Pointers & Sliding WindowStack, Search & Linked ListsTrees, Graphs & MatrixBacktracking, Graphs & DPIntervals, Matrix & Bits

**One important note:** The problems reviewed so far cover the sections in our working sequence. The exact contents of the original Blind 75 source may differ from the standard list, so this is a review of the problems we've worked through rather than a claim that every canonical Blind 75 problem has been covered.
