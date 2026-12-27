# Blind 75 & Algorithmic Coding Solutions (JavaScript)

A complete reference guide containing the problem statements, optimal JavaScript solutions, time/space complexities, and runnable examples for all 12 questions.

---

## Table of Contents

- [Blind 75 \& Algorithmic Coding Solutions (JavaScript)](#blind-75--algorithmic-coding-solutions-javascript)
  - [Table of Contents](#table-of-contents)
  - [1. Matrix Spiral Traversal (Medium)](#1-matrix-spiral-traversal-medium)
  - [2. Minimum Coins for Change (Medium)](#2-minimum-coins-for-change-medium)
  - [3. Longest Increasing Subsequence (Medium)](#3-longest-increasing-subsequence-medium)
  - [4. Task Coordination (Medium)](#4-task-coordination-medium)
  - [5. Find Words in Grid (Hard)](#5-find-words-in-grid-hard)
  - [6. Number Stream Median (Hard)](#6-number-stream-median-hard)
  - [7. Trie (Prefix Tree) (Medium)](#7-trie-prefix-tree-medium)
  - [8. Word Finder (Wildcard Dictionary) (Medium)](#8-word-finder-wildcard-dictionary-medium)
  - [9. Most Common Elements (Medium)](#9-most-common-elements-medium)
  - [10. Binary Tree Rebuilding from Preorder and Inorder Traversals (Medium)](#10-binary-tree-rebuilding-from-preorder-and-inorder-traversals-medium)
  - [11. Binary Tree Serialization and Deserialization (Hard)](#11-binary-tree-serialization-and-deserialization-hard)
  - [12. Binary Search Tree Kth Smallest Element (Medium)](#12-binary-search-tree-kth-smallest-element-medium)

---

## 1. Matrix Spiral Traversal (Medium)

**Question:**  
Implement a function to traverse an $m \times n$ matrix in spiral order (clockwise from the outside layer to the inside layer) and return all elements as a 1D array.

**Complexity:**  

- **Time:** $O(m \times n)$  
- **Space:** $O(1)$ auxiliary (excluding output array)

```javascript
/**
 * Traverses a 2D matrix in spiral order.
 * @param {number[][]} matrix
 * @return {number[]}
 */
function spiralOrder(matrix) {
    if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
        return [];
    }

    const result = [];
    let top = 0;
    let bottom = matrix.length - 1;
    let left = 0;
    let right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        // 1. Left to Right along the top row
        for (let col = left; col <= right; col++) {
            result.push(matrix[top][col]);
        }
        top++;

        // 2. Top to Bottom along the right column
        for (let row = top; row <= bottom; row++) {
            result.push(matrix[row][right]);
        }
        right--;

        // 3. Right to Left along the bottom row
        if (top <= bottom) {
            for (let col = right; col >= left; col--) {
                result.push(matrix[bottom][col]);
            }
            bottom--;
        }

        // 4. Bottom to Top along the left column
        if (left <= right) {
            for (let row = bottom; row >= top; row--) {
                result.push(matrix[row][left]);
            }
            left++;
        }
    }

    return result;
}

// Example Usage
const matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
];
console.log(spiralOrder(matrix));
// Output: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
```

---

## 2. Minimum Coins for Change (Medium)

**Question:**  
Given an array of coin denominations `coins` and a total `amount`, implement a function to return the fewest number of coins needed to make up that amount. If that amount cannot be made up by any combination of the coins, return `-1`.

**Complexity:**  

- **Time:** $O(\text{amount} \times n)$  
- **Space:** $O(\text{amount})$

```javascript
/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;

    for (let a = 1; a <= amount; a++) {
        for (const coin of coins) {
            if (a - coin >= 0) {
                dp[a] = Math.min(dp[a], dp[a - coin] + 1);
            }
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
}

// Example Usage
console.log(coinChange([1, 2, 5], 11)); // Output: 3 (5 + 5 + 1)
console.log(coinChange([2], 3));         // Output: -1
```

---

## 3. Longest Increasing Subsequence (Medium)

**Question:**  
Given an integer array `nums`, implement a function to find the length of the longest strictly increasing subsequence.

**Complexity:**  

- **Time:** $O(n \log n)$ (Patience Sorting with Binary Search)  
- **Space:** $O(n)$

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
function lengthOfLIS(nums) {
    const tails = [];

    for (const num of nums) {
        let left = 0;
        let right = tails.length;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        if (left === tails.length) {
            tails.push(num);
        } else {
            tails[left] = num;
        }
    }

    return tails.length;
}

// Example Usage
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])); // Output: 4 ([2, 3, 7, 101])
console.log(lengthOfLIS([0, 1, 0, 3, 2, 3]));           // Output: 4
```

---

## 4. Task Coordination (Medium)

**Question:**  
Given an array of CPU tasks (uppercase letters `A-Z`) and a non-negative cooldown interval `n`, implement a function to find the minimum number of intervals required to finish all tasks such that identical tasks are separated by at least `n` intervals.

**Complexity:**  

- **Time:** $O(t)$ where $t$ is the number of tasks  
- **Space:** $O(1)$

```javascript
/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
function leastInterval(tasks, n) {
    const freq = new Array(26).fill(0);
    for (const task of tasks) {
        freq[task.charCodeAt(0) - 65]++;
    }

    const maxFreq = Math.max(...freq);
    let maxCount = 0;
    for (const count of freq) {
        if (count === maxFreq) maxCount++;
    }

    const partCount = maxFreq - 1;
    const partLength = n + 1;
    const minIntervals = partCount * partLength + maxCount;

    return Math.max(tasks.length, minIntervals);
}

// Example Usage
console.log(leastInterval(['A', 'A', 'A', 'B', 'B', 'B'], 2)); // Output: 8 (A B _ A B _ A B)
console.log(leastInterval(['A', 'A', 'A', 'B', 'B', 'B'], 0)); // Output: 6
```

---

## 5. Find Words in Grid (Hard)

**Question:**  
Given an $m \times n$ `board` of characters and a list of strings `words`, implement a function to find and return all words on the board formed by sequentially adjacent cells (horizontally or vertically). The same cell may not be used more than once in a word.

**Complexity:**  

- **Time:** $O(m \times n \times 3^L)$ where $L$ is max word length  
- **Space:** $O(\text{total chars in words})$

```javascript
class WordTrieNode {
    constructor() {
        this.children = {};
        this.word = null;
    }
}

/**
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
function findWords(board, words) {
    const root = new WordTrieNode();

    for (const word of words) {
        let node = root;
        for (const ch of word) {
            if (!node.children[ch]) node.children[ch] = new WordTrieNode();
            node = node.children[ch];
        }
        node.word = word;
    }

    const rows = board.length;
    const cols = board[0].length;
    const result = [];

    function dfs(r, c, parent) {
        const ch = board[r][c];
        const currNode = parent.children[ch];
        if (!currNode) return;

        if (currNode.word !== null) {
            result.push(currNode.word);
            currNode.word = null; // Avoid duplicates
        }

        board[r][c] = '#'; // Mark visited
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] !== '#') {
                dfs(nr, nc, currNode);
            }
        }

        board[r][c] = ch; // Restore cell

        // Prune leaf nodes for performance
        if (Object.keys(currNode.children).length === 0) {
            delete parent.children[ch];
        }
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (root.children[board[r][c]]) {
                dfs(r, c, root);
            }
        }
    }

    return result;
}

// Example Usage
const board = [
    ['o', 'a', 'a', 'n'],
    ['e', 't', 'a', 'e'],
    ['i', 'h', 'k', 'r'],
    ['i', 'f', 'l', 'v']
];
console.log(findWords(board, ['oath', 'pea', 'eat', 'rain']));
// Output: ['oath', 'eat']
```

---

## 6. Number Stream Median (Hard)

**Question:**  
Design a data structure `MedianFinder` that supports adding integers from a data stream (`addNum`) and returning the median of all elements so far (`findMedian`).

**Complexity:**  

- **Time:** `addNum`: $O(\log n)$, `findMedian`: $O(1)$  
- **Space:** $O(n)$

```javascript
class Heap {
    constructor(compare) {
        this.data = [];
        this.compare = compare;
    }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(val) {
        this.data.push(val);
        this._siftUp(this.data.length - 1);
    }
    pop() {
        const top = this.data[0];
        const last = this.data.pop();
        if (this.data.length > 0) {
            this.data[0] = last;
            this._siftDown(0);
        }
        return top;
    }
    _siftUp(i) {
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (this.compare(this.data[i], this.data[p]) < 0) {
                [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
                i = p;
            } else break;
        }
    }
    _siftDown(i) {
        const n = this.data.length;
        while (true) {
            let best = i;
            const l = 2 * i + 1;
            const r = 2 * i + 2;
            if (l < n && this.compare(this.data[l], this.data[best]) < 0) best = l;
            if (r < n && this.compare(this.data[r], this.data[best]) < 0) best = r;
            if (best !== i) {
                [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
                i = best;
            } else break;
        }
    }
}

class MedianFinder {
    constructor() {
        this.low = new Heap((a, b) => b - a);  // Max-heap for smaller half
        this.high = new Heap((a, b) => a - b); // Min-heap for larger half
    }

    addNum(num) {
        this.low.push(num);
        this.high.push(this.low.pop());
        if (this.low.size() < this.high.size()) {
            this.low.push(this.high.pop());
        }
    }

    findMedian() {
        if (this.low.size() > this.high.size()) {
            return this.low.peek();
        }
        return (this.low.peek() + this.high.peek()) / 2;
    }
}

// Example Usage
const mf = new MedianFinder();
mf.addNum(1);
mf.addNum(2);
console.log(mf.findMedian()); // Output: 1.5
mf.addNum(3);
console.log(mf.findMedian()); // Output: 2
```

---

## 7. Trie (Prefix Tree) (Medium)

**Question:**  
Implement a Trie (Prefix Tree) with `insert(word)`, `search(word)`, and `startsWith(prefix)` functionality.

**Complexity:**  

- **Time:** $O(L)$ per operation, where $L$ is the word/prefix length  
- **Space:** $O(\text{total chars stored})$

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
        for (const ch of word) {
            if (!node.children.has(ch)) {
                node.children.set(ch, new TrieNode());
            }
            node = node.children.get(ch);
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
        for (const ch of str) {
            if (!node.children.has(ch)) return null;
            node = node.children.get(ch);
        }
        return node;
    }
}

// Example Usage
const trie = new Trie();
trie.insert('apple');
console.log(trie.search('apple'));     // Output: true
console.log(trie.search('app'));       // Output: false
console.log(trie.startsWith('app'));   // Output: true
trie.insert('app');
console.log(trie.search('app'));       // Output: true
```

---

## 8. Word Finder (Wildcard Dictionary) (Medium)

**Question:**  
Implement a data structure `WordDictionary` that supports adding words (`addWord`) and searching for words (`search`) where a dot `'.'` can match any single letter.

**Complexity:**  

- **Time:** `addWord`: $O(L)$, `search`: $O(26^L)$ worst-case with wildcards  
- **Space:** $O(\text{total chars stored})$

```javascript
class WordDictionary {
    constructor() {
        this.root = { children: {}, isEnd: false };
    }

    addWord(word) {
        let node = this.root;
        for (const ch of word) {
            if (!node.children[ch]) {
                node.children[ch] = { children: {}, isEnd: false };
            }
            node = node.children[ch];
        }
        node.isEnd = true;
    }

    search(word) {
        const dfs = (index, node) => {
            if (index === word.length) return node.isEnd;

            const ch = word[index];
            if (ch === '.') {
                for (const key in node.children) {
                    if (dfs(index + 1, node.children[key])) return true;
                }
                return false;
            }

            if (!node.children[ch]) return false;
            return dfs(index + 1, node.children[ch]);
        };

        return dfs(0, this.root);
    }
}

// Example Usage
const wd = new WordDictionary();
wd.addWord('bad');
wd.addWord('dad');
wd.addWord('mad');
console.log(wd.search('pad')); // Output: false
console.log(wd.search('bad')); // Output: true
console.log(wd.search('.ad')); // Output: true
console.log(wd.search('b..')); // Output: true
```

---

## 9. Most Common Elements (Medium)

**Question:**  
Given an integer array `nums` and an integer `k`, implement a function to return the `k` most frequent elements.

**Complexity:**  

- **Time:** $O(n)$ (Bucket Sort)  
- **Space:** $O(n)$

```javascript
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function topKFrequent(nums, k) {
    const countMap = new Map();
    for (const num of nums) {
        countMap.set(num, (countMap.get(num) || 0) + 1);
    }

    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, freq] of countMap.entries()) {
        buckets[freq].push(num);
    }

    const result = [];
    for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
        for (const num of buckets[i]) {
            result.push(num);
            if (result.length === k) break;
        }
    }

    return result;
}

// Example Usage
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // Output: [1, 2]
console.log(topKFrequent([1], 1));                // Output: [1]
```

---

## 10. Binary Tree Rebuilding from Preorder and Inorder Traversals (Medium)

**Question:**  
Given two integer arrays `preorder` and `inorder` representing the preorder and inorder traversals of a binary tree, implement a function to construct and return the binary tree.

**Complexity:**  

- **Time:** $O(n)$  
- **Space:** $O(n)$

```javascript
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
function buildTree(preorder, inorder) {
    const inorderMap = new Map();
    for (let i = 0; i < inorder.length; i++) {
        inorderMap.set(inorder[i], i);
    }

    let preIdx = 0;

    function build(left, right) {
        if (left > right) return null;

        const rootVal = preorder[preIdx++];
        const root = new TreeNode(rootVal);
        const mid = inorderMap.get(rootVal);

        root.left = build(left, mid - 1);
        root.right = build(mid + 1, right);
        return root;
    }

    return build(0, inorder.length - 1);
}

// Example Usage
const rebuiltTree = buildTree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]);
console.log(rebuiltTree.val);        // Output: 3
console.log(rebuiltTree.left.val);   // Output: 9
console.log(rebuiltTree.right.val);  // Output: 20
```

---

## 11. Binary Tree Serialization and Deserialization (Hard)

**Question:**  
Design an algorithm to serialize a binary tree to a string and deserialize that string back to the original tree structure.

**Complexity:**  

- **Time:** $O(n)$  
- **Space:** $O(n)$

```javascript
/**
 * Encodes a tree to a single string.
 * @param {TreeNode} root
 * @return {string}
 */
function serialize(root) {
    const res = [];

    function dfs(node) {
        if (!node) {
            res.push('N');
            return;
        }
        res.push(String(node.val));
        dfs(node.left);
        dfs(node.right);
    }

    dfs(root);
    return res.join(',');
}

/**
 * Decodes your encoded data to tree.
 * @param {string} data
 * @return {TreeNode}
 */
function deserialize(data) {
    const values = data.split(',');
    let idx = 0;

    function dfs() {
        if (values[idx] === 'N') {
            idx++;
            return null;
        }
        const node = new TreeNode(Number(values[idx++]));
        node.left = dfs();
        node.right = dfs();
        return node;
    }

    return dfs();
}

// Example Usage
const root = new TreeNode(1, new TreeNode(2), new TreeNode(3, new TreeNode(4), new TreeNode(5)));
const serialized = serialize(root);
console.log(serialized);                 // Output: "1,2,N,N,3,4,N,N,5,N,N"
const restored = deserialize(serialized);
console.log(restored.right.left.val);    // Output: 4
```

---

## 12. Binary Search Tree Kth Smallest Element (Medium)

**Question:**  
Given the root of a Binary Search Tree (BST) and an integer `k`, implement a function to return the $k$-th smallest value (1-indexed) of all the values of the nodes in the tree.

**Complexity:**  

- **Time:** $O(H + k)$ where $H$ is tree height  
- **Space:** $O(H)$

```javascript
/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
function kthSmallest(root, k) {
    const stack = [];
    let curr = root;

    while (curr !== null || stack.length > 0) {
        while (curr !== null) {
            stack.push(curr);
            curr = curr.left;
        }

        curr = stack.pop();
        k--;
        if (k === 0) return curr.val;

        curr = curr.right;
    }

    return -1;
}

// Example Usage
const bst = new TreeNode(
    5,
    new TreeNode(3, new TreeNode(2, new TreeNode(1)), new TreeNode(4)),
    new TreeNode(6)
);
console.log(kthSmallest(bst, 3)); // Output: 3
console.log(kthSmallest(bst, 1)); // Output: 1
```

I will now update `blind_75_js_solutions.md` to include all 75 Blind 75 algorithmic coding problems, organized by category with problem descriptions, complexity analyses, optimal JavaScript implementations, and runnable examples.

I have updated `blind_75_js_solutions.md` with all **75 Blind 75** problems in JavaScript, organized into 10 categories with shared helper classes, complexity analyses, optimal implementations, and examples.
