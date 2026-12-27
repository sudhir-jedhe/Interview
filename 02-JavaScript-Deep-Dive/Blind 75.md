Here are the optimal JavaScript implementations and runnable examples for the 11 questions listed on this page.

---

### 1. [Minimum Coins for Change](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/coin-change?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Uses bottom-up Dynamic Programming to find the fewest coins needed to make up `amount`.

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

// Example
console.log(coinChange([1, 2, 5], 11)); // Output: 3 (5 + 5 + 1)
console.log(coinChange([2], 3));        // Output: -1

```

---

### 2. [Longest Increasing Subsequence](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/longest-increasing-subsequence?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Uses patience sorting with binary search for $O(n \log n)$ time complexity.

```javascript
function lengthOfLIS(nums) {
  const tails = [];

  for (const num of nums) {
    let left = 0, right = tails.length;
    while (left < right) {
      const mid = (left + right) >> 1;
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }
    tails[left] = num;
  }

  return tails.length;
}

// Example
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])); // Output: 4 ([2, 3, 7, 101])

```

---

### 3. [Task Coordination](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/task-coordination?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Calculates the minimum intervals needed by scheduling around the most frequent task(s) with cooldown `n`.

```javascript
function leastInterval(tasks, n) {
  const freq = new Array(26).fill(0);
  for (const task of tasks) {
    freq[task.charCodeAt(0) - 65]++;
  }

  const maxFreq = Math.max(...freq);
  const maxCount = freq.filter((f) => f === maxFreq).length;

  const intervals = (maxFreq - 1) * (n + 1) + maxCount;
  return Math.max(tasks.length, intervals);
}

// Example
console.log(leastInterval(['A', 'A', 'A', 'B', 'B', 'B'], 2)); // Output: 8 (A->B->idle->A->B->idle->A->B)

```

---

### 4. [Find Words in Grid](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/grid-find-words?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Builds a Trie from `words` and runs backtracking DFS across the board.

```javascript
function findWords(board, words) {
  const root = {};
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      if (!node[ch]) node[ch] = {};
      node = node[ch];
    }
    node.word = word;
  }

  const res = [];
  const rows = board.length, cols = board[0].length;

  function dfs(r, c, node) {
    const ch = board[r][c];
    const next = node[ch];
    if (!next) return;

    if (next.word) {
      res.push(next.word);
      next.word = null; // Avoid duplicates
    }

    board[r][c] = '#'; // Mark visited
    if (r > 0) dfs(r - 1, c, next);
    if (r < rows - 1) dfs(r + 1, c, next);
    if (c > 0) dfs(r, c - 1, next);
    if (c < cols - 1) dfs(r, c + 1, next);
    board[r][c] = ch; // Restore
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dfs(r, c, root);
    }
  }

  return res;
}

// Example
const board = [
  ['o', 'a', 'a', 'n'],
  ['e', 't', 'a', 'e'],
  ['i', 'h', 'k', 'r'],
  ['i', 'f', 'l', 'v'],
];
console.log(findWords(board, ['oath', 'pea', 'eat', 'rain'])); // Output: ['oath', 'eat']

```

---

### 5. [Number Stream Median](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/number-stream-median?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Maintains a sorted list via binary insertion (simple and concise in JS) to fetch the median in $O(1)$ time.

```javascript
class MedianFinder {
  constructor() {
    this.nums = [];
  }

  addNum(num) {
    let left = 0, right = this.nums.length;
    while (left < right) {
      const mid = (left + right) >> 1;
      if (this.nums[mid] < num) left = mid + 1;
      else right = mid;
    }
    this.nums.splice(left, 0, num);
  }

  findMedian() {
    const n = this.nums.length;
    const mid = n >> 1;
    return n % 2 === 0
      ? (this.nums[mid - 1] + this.nums[mid]) / 2
      : this.nums[mid];
  }
}

// Example
const mf = new MedianFinder();
mf.addNum(1);
mf.addNum(2);
console.log(mf.findMedian()); // Output: 1.5
mf.addNum(3);
console.log(mf.findMedian()); // Output: 2

```

---

### 6. [Trie (Prefix Tree)](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/trie-prefix-tree?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Implements `insert`, `search`, and `startsWith` using nested plain objects.

```javascript
class Trie {
  constructor() {
    this.root = {};
  }

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node[ch]) node[ch] = {};
      node = node[ch];
    }
    node.isEnd = true;
  }

  search(word) {
    const node = this._traverse(word);
    return !!node && !!node.isEnd;
  }

  startsWith(prefix) {
    return !!this._traverse(prefix);
  }

  _traverse(str) {
    let node = this.root;
    for (const ch of str) {
      if (!node[ch]) return null;
      node = node[ch];
    }
    return node;
  }
}

// Example
const trie = new Trie();
trie.insert('apple');
console.log(trie.search('apple'));   // Output: true
console.log(trie.search('app'));     // Output: false
console.log(trie.startsWith('app')); // Output: true

```

---

### 7. [Word Finder](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/word-finder?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Trie that supports `.` as a single-character wildcard during search.

```javascript
class WordDictionary {
  constructor() {
    this.root = {};
  }

  addWord(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node[ch]) node[ch] = {};
      node = node[ch];
    }
    node.isEnd = true;
  }

  search(word) {
    function dfs(index, node) {
      if (index === word.length) return !!node.isEnd;
      const ch = word[index];

      if (ch === '.') {
        for (const key in node) {
          if (key !== 'isEnd' && dfs(index + 1, node[key])) return true;
        }
        return false;
      }

      return node[ch] ? dfs(index + 1, node[ch]) : false;
    }

    return dfs(0, this.root);
  }
}

// Example
const wd = new WordDictionary();
wd.addWord('bad');
wd.addWord('dad');
console.log(wd.search('pad')); // Output: false
console.log(wd.search('.ad')); // Output: true
console.log(wd.search('b..')); // Output: true

```

---

### 8. [Most Common Elements](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/array-most-common-elements?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Uses bucket sort by frequency to achieve $O(n)$ time complexity.

```javascript
function topKFrequent(nums, k) {
  const freqMap = new Map();
  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, freq] of freqMap.entries()) {
    buckets[freq].push(num);
  }

  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    result.push(...buckets[i]);
  }

  return result.slice(0, k);
}

// Example
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // Output: [1, 2]

```

---

### 9. [Binary Tree Rebuilding from Preorder and Inorder Traversals](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/binary-tree-rebuilding-from-traversals?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Uses a hash map for $O(1)$ inorder index lookup while recursively building subtrees.

```javascript
class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function buildTree(preorder, inorder) {
  const map = new Map();
  inorder.forEach((val, idx) => map.set(val, idx));
  let preIdx = 0;

  function helper(left, right) {
    if (left > right) return null;
    const rootVal = preorder[preIdx++];
    const root = new TreeNode(rootVal);
    const mid = map.get(rootVal);

    root.left = helper(left, mid - 1);
    root.right = helper(mid + 1, right);
    return root;
  }

  return helper(0, inorder.length - 1);
}

// Example
const tree = buildTree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]);
console.log(tree.val, tree.left.val, tree.right.val); // Output: 3 9 20

```

---

### 10. [Binary Tree Serialization and Deserialization](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/binary-tree-serialization-deserialization?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Uses preorder DFS with `'N'` markers for `null` nodes.

```javascript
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

function deserialize(data) {
  const vals = data.split(',');
  let i = 0;

  function dfs() {
    if (vals[i] === 'N') {
      i++;
      return null;
    }
    const node = new TreeNode(Number(vals[i++]));
    node.left = dfs();
    node.right = dfs();
    return node;
  }

  return dfs();
}

// Example
const root = new TreeNode(1, new TreeNode(2), new TreeNode(3));
const encoded = serialize(root);
console.log(encoded);              // Output: "1,2,N,N,3,N,N"
console.log(deserialize(encoded)); // Output: TreeNode { val: 1, left: ..., right: ... }

```

---

### 11. [Binary Search Tree Kth Smallest Element](https://www.greatfrontend.com/interviews/study/blind75/questions/algo/binary-search-tree-kth-smallest?qns_context=c2ca540b-4e54-47a8-a11d-f44ff669a277)

Performs an iterative inorder traversal, stopping as soon as the `k`th node is visited.

```javascript
function kthSmallest(root, k) {
  const stack = [];
  let curr = root;

  while (curr || stack.length > 0) {
    while (curr) {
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

// Example
const bst = new TreeNode(3, new TreeNode(1, null, new TreeNode(2)), new TreeNode(4));
console.log(kthSmallest(bst, 1)); // Output: 1
console.log(kthSmallest(bst, 3)); // Output: 3

```

Here are the time and space complexity breakdowns for each of the 11 JavaScript solutions above.

| #   | Problem                        | Time                           | Space          |
| --- | ------------------------------ | ------------------------------ | -------------- |
| 1   | Minimum Coins for Change       | $O(A \cdot C)$                 | $O(A)$         |
| 2   | Longest Increasing Subsequence | $O(n \log n)$                  | $O(n)$         |
| 3   | Task Coordination              | $O(n)$                         | $O(1)$         |
| 4   | Find Words in Grid             | $O(M \cdot N \cdot 4^L)$       | $O(W \cdot L)$ |
| 5   | Number Stream Median           | Add: $O(n)$, Find: $O(1)$      | $O(n)$         |
| 6   | Trie (Prefix Tree)             | $O(L)$ per operation           | $O(T)$         |
| 7   | Word Finder                    | Add: $O(L)$, Search: $O(26^L)$ | $O(T)$         |
| 8   | Most Common Elements           | $O(n)$                         | $O(n)$         |
| 9   | Binary Tree Rebuilding         | $O(n)$                         | $O(n)$         |
| 10  | Binary Tree Serialization      | $O(n)$                         | $O(n)$         |
| 11  | BST Kth Smallest Element       | $O(H + k)$                     | $O(H)$         |

---

### Detailed Breakdown

**1. Minimum Coins for Change**

* **Time:** $O(A \cdot C)$, where $A$ is `amount` and $C$ is the number of coins. The outer loop runs $A$ times, and the inner loop checks each of the $C$ coins.
* **Space:** $O(A)$ for the `dp` array of length `amount + 1`.

**2. Longest Increasing Subsequence**

* **Time:** $O(n \log n)$, where $n$ is the length of `nums`. For each element, binary search on `tails` takes $O(\log n)$.
* **Space:** $O(n)$ in the worst case when the entire array is strictly increasing.

**3. Task Coordination**

* **Time:** $O(n)$, where $n$ is the number of tasks. Counting frequencies and scanning the fixed 26-letter array is linear.
* **Space:** $O(1)$, since `freq` always has a fixed size of 26.

**4. Find Words in Grid**

* **Time:** $O(M \cdot N \cdot 4^L)$, where $M \times N$ is the grid size and $L$ is the maximum word length. Each cell can start a DFS branching up to 4 directions (effectively 3 after the first step), bounded by $L$.
* **Space:** $O(W \cdot L)$ to store all $W$ words in the Trie, plus $O(L)$ for the recursion call stack.

**5. Number Stream Median**

* **Time:** `addNum` is $O(n)$ because `Array.prototype.splice` shifts elements after the $O(\log n)$ binary search; `findMedian` is $O(1)$ via direct index access. *(A dual-heap approach improves `addNum` to $O(\log n)$.)*
* **Space:** $O(n)$ to store all streamed numbers in `this.nums`.

**6. Trie (Prefix Tree)**

* **Time:** $O(L)$ for `insert`, `search`, and `startsWith`, where $L$ is the length of the word or prefix.
* **Space:** $O(T)$, where $T$ is the total number of characters across all inserted words stored as nodes.

**7. Word Finder**

* **Time:** `addWord` is $O(L)$. `search` is $O(L)$ without wildcards, and up to $O(26^L)$ in the worst case when every character is `.`.
* **Space:** $O(T)$ for the Trie nodes, plus $O(L)$ for the DFS recursion stack during `search`.

**8. Most Common Elements**

* **Time:** $O(n)$ to build the frequency map, place elements into buckets, and collect the top $k$ elements from the highest buckets.
* **Space:** $O(n)$ for both `freqMap` and the `buckets` array.

**9. Binary Tree Rebuilding from Preorder and Inorder Traversals**

* **Time:** $O(n)$, where $n$ is the number of nodes. Building the `map` is $O(n)$, and each node is constructed once with $O(1)$ index lookup.
* **Space:** $O(n)$ for the index hash map, plus $O(H)$ for the recursion stack ($O(n)$ worst case for a skewed tree, $O(\log n)$ for a balanced tree).

**10. Binary Tree Serialization and Deserialization**

* **Time:** $O(n)$ for both `serialize` and `deserialize`, since each node and null marker is visited once.
* **Space:** $O(n)$ to store the serialized array/string and the recursion stack in the worst case.

**11. Binary Search Tree Kth Smallest Element**

* **Time:** $O(H + k)$, where $H$ is the height of the tree. It traverses down to the leftmost node ($O(H)$) and then pops up to $k$ nodes.
* **Space:** $O(H)$ for the explicit stack ($O(\log n)$ for a balanced BST, $O(n)$ for a skewed BST).

The open page only displays questions 1–11, so here are the remaining **standard Blind 75** questions in JavaScript with runnable examples, organized by category.

To keep the code readable and complete without cutting off, this is **Part 1** (Arrays, Two Pointers, Sliding Window, Binary Search, Stack, and Linked List).

---

### Arrays & Hashing

#### 1. Two Sum

```javascript
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (map.has(need)) return [map.get(need), i];
    map.set(nums[i], i);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]

```

#### 2. Contains Duplicate

```javascript
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}
console.log(containsDuplicate([1, 2, 3, 1])); // true

```

#### 3. Valid Anagram

```javascript
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  return count.every((c) => c === 0);
}
console.log(isAnagram("anagram", "nagaram")); // true

```

#### 4. Group Anagrams

```javascript
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return Array.from(map.values());
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

```

#### 5. Product of Array Except Self

```javascript
function productExceptSelf(nums) {
  const res = new Array(nums.length).fill(1);
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }
  return res;
}
console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]

```

#### 6. Longest Consecutive Sequence

```javascript
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (!set.has(n - 1)) {
      let len = 1;
      while (set.has(n + len)) len++;
      best = Math.max(best, len);
    }
  }
  return best;
}
console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // 4

```

#### 7. Encode and Decode Strings

```javascript
function encode(strs) {
  return strs.map((s) => `${s.length}#${s}`).join('');
}
function decode(str) {
  const res = [];
  let i = 0;
  while (i < str.length) {
    const j = str.indexOf('#', i);
    const len = Number(str.slice(i, j));
    res.push(str.slice(j + 1, j + 1 + len));
    i = j + 1 + len;
  }
  return res;
}
console.log(decode(encode(["lint", "code", "love", "you"])));

```

---

### Two Pointers

#### 8. Valid Palindrome

```javascript
function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let l = 0, r = clean.length - 1;
  while (l < r) {
    if (clean[l++] !== clean[r--]) return false;
  }
  return true;
}
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true

```

#### 9. 3Sum

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        res.push([nums[i], nums[l++], nums[r--]]);
        while (l < r && nums[l] === nums[l - 1]) l++;
      }
    }
  }
  return res;
}
console.log(threeSum([-1, 0, 1, 2, -1, -4])); // [[-1,-1,2],[-1,0,1]]

```

#### 10. Container With Most Water

```javascript
function maxArea(height) {
  let l = 0, r = height.length - 1, max = 0;
  while (l < r) {
    max = Math.max(max, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return max;
}
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); // 49

```

---

### Sliding Window

#### 11. Best Time to Buy and Sell Stock

```javascript
function maxProfit(prices) {
  let min = Infinity, profit = 0;
  for (const p of prices) {
    min = Math.min(min, p);
    profit = Math.max(profit, p - min);
  }
  return profit;
}
console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5

```

#### 12. Longest Substring Without Repeating Characters

```javascript
function lengthOfLongestSubstring(s) {
  const set = new Set();
  let l = 0, max = 0;
  for (let r = 0; r < s.length; r++) {
    while (set.has(s[r])) set.delete(s[l++]);
    set.add(s[r]);
    max = Math.max(max, r - l + 1);
  }
  return max;
}
console.log(lengthOfLongestSubstring("abcabcbb")); // 3

```

#### 13. Longest Repeating Character Replacement

```javascript
function characterReplacement(s, k) {
  const count = new Array(26).fill(0);
  let l = 0, maxFreq = 0, res = 0;
  for (let r = 0; r < s.length; r++) {
    const idx = s.charCodeAt(r) - 65;
    maxFreq = Math.max(maxFreq, ++count[idx]);
    while (r - l + 1 - maxFreq > k) count[s.charCodeAt(l++) - 65]--;
    res = Math.max(res, r - l + 1);
  }
  return res;
}
console.log(characterReplacement("AABABBA", 1)); // 4

```

#### 14. Minimum Window Substring

```javascript
function minWindow(s, t) {
  const need = {};
  for (const ch of t) need[ch] = (need[ch] || 0) + 1;
  let l = 0, have = 0, req = Object.keys(need).length;
  let res = [-1, Infinity];
  const win = {};

  for (let r = 0; r < s.length; r++) {
    const ch = s[r];
    win[ch] = (win[ch] || 0) + 1;
    if (need[ch] && win[ch] === need[ch]) have++;

    while (have === req) {
      if (r - l + 1 < res[1]) res = [l, r - l + 1];
      const leftCh = s[l++];
      win[leftCh]--;
      if (need[leftCh] && win[leftCh] < need[leftCh]) have--;
    }
  }
  return res[1] === Infinity ? "" : s.slice(res[0], res[0] + res[1]);
}
console.log(minWindow("ADOBECODEBANC", "ABC")); // "BANC"

```

---

### Stack & Binary Search

#### 15. Valid Parentheses

```javascript
function isValid(s) {
  const stack = [];
  const map = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if (map[ch]) {
      if (stack.pop() !== map[ch]) return false;
    } else stack.push(ch);
  }
  return stack.length === 0;
}
console.log(isValid("()[]{}")); // true

```

#### 16. Find Minimum in Rotated Sorted Array

```javascript
function findMin(nums) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const mid = (l + r) >> 1;
    if (nums[mid] > nums[r]) l = mid + 1;
    else r = mid;
  }
  return nums[l];
}
console.log(findMin([3, 4, 5, 1, 2])); // 1

```

#### 17. Search in Rotated Sorted Array

```javascript
function search(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const mid = (l + r) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[l] <= nums[mid]) {
      if (nums[l] <= target && target < nums[mid]) r = mid - 1;
      else l = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[r]) l = mid + 1;
      else r = mid - 1;
    }
  }
  return -1;
}
console.log(search([4, 5, 6, 7, 0, 1, 2], 0)); // 4

```

---

### Linked List

```javascript
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

```

#### 18. Reverse Linked List

```javascript
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

```

#### 19. Merge Two Sorted Lists

```javascript
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode();
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val < l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}

```

#### 20. Linked List Cycle

```javascript
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

```

#### 21. Reorder List

```javascript
function reorderList(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  let prev = null, curr = slow.next;
  slow.next = null;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  let first = head, second = prev;
  while (second) {
    const t1 = first.next, t2 = second.next;
    first.next = second;
    second.next = t1;
    first = t1;
    second = t2;
  }
}

```

#### 22. Remove Nth Node From End of List

```javascript
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let left = dummy, right = head;
  while (n-- > 0) right = right.next;
  while (right) {
    left = left.next;
    right = right.next;
  }
  left.next = left.next.next;
  return dummy.next;
}

```

#### 23. Merge K Sorted Lists

```javascript
function mergeKLists(lists) {
  if (!lists.length) return null;
  while (lists.length > 1) {
    const merged = [];
    for (let i = 0; i < lists.length; i += 2) {
      merged.push(mergeTwoLists(lists[i], lists[i + 1] || null));
    }
    lists = merged;
  }
  return lists[0];
}

```

---
Here are the **missing runnable examples** for the Tree, Linked List, Graph, and Matrix functions, followed by the **time and space complexity table** for all 65 questions from Parts 1–4.

---

### 1. Missing Runnable Examples

```javascript
// --- Helpers ---
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

const buildList = (arr) => {
  const dummy = new ListNode();
  let curr = dummy;
  for (const v of arr) {
    curr.next = new ListNode(v);
    curr = curr.next;
  }
  return dummy.next;
};

const listToArr = (head) => {
  const res = [];
  while (head) {
    res.push(head.val);
    head = head.next;
  }
  return res;
};

// --- Linked List Examples ---
console.log('Reverse List:', listToArr(reverseList(buildList([1, 2, 3, 4, 5])))); // [5, 4, 3, 2, 1]

console.log(
  'Merge Two Lists:',
  listToArr(mergeTwoLists(buildList([1, 2, 4]), buildList([1, 3, 4])))
); // [1, 1, 2, 3, 4, 4]

const cyclic = buildList([3, 2, 0, -4]);
cyclic.next.next.next.next = cyclic.next; // cycle back to 2
console.log('Has Cycle:', hasCycle(cyclic)); // true

const toReorder = buildList([1, 2, 3, 4]);
reorderList(toReorder);
console.log('Reorder List:', listToArr(toReorder)); // [1, 4, 2, 3]

console.log('Remove Nth:', listToArr(removeNthFromEnd(buildList([1, 2, 3, 4, 5]), 2))); // [1, 2, 3, 5]

console.log(
  'Merge K Lists:',
  listToArr(mergeKLists([buildList([1, 4, 5]), buildList([1, 3, 4]), buildList([2, 6])]))
); // [1, 1, 2, 3, 4, 4, 5, 6]

// --- Tree Examples ---
const tree1 = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(7, new TreeNode(6), new TreeNode(9)));
const tree2 = new TreeNode(4, new TreeNode(2), new TreeNode(7));
const subTree = new TreeNode(2);

console.log('Invert Tree:', levelOrder(invertTree(tree1))); // [[4], [7, 2], [9, 6, 3, 1]]
console.log('Max Depth:', maxDepth(tree1));                // 3
console.log('Same Tree:', isSameTree(tree2, tree2));       // true
console.log('Is Subtree:', isSubtree(tree2, subTree));     // true
console.log('LCA of BST:', lowestCommonAncestor(tree2, tree2.left, tree2.right).val); // 4
console.log('Level Order:', levelOrder(tree2));            // [[4], [2, 7]]
console.log('Valid BST:', isValidBST(tree2));              // true
console.log('Max Path Sum:', maxPathSum(new TreeNode(-10, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7))))); // 42

// --- Graph & Matrix Examples ---
const board = [['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']];
console.log('Word Search:', exist(board, 'ABCCED')); // true

const grid = [['1', '1', '0', '0'], ['1', '0', '0', '0'], ['0', '0', '1', '1']];
console.log('Num Islands:', numIslands(grid)); // 2

const n1 = { val: 1, neighbors: [] }, n2 = { val: 2, neighbors: [] };
n1.neighbors.push(n2); n2.neighbors.push(n1);
console.log('Clone Graph:', cloneGraph(n1).val, cloneGraph(n1).neighbors[0].val); // 1 2

const heights = [[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]];
console.log('Pacific Atlantic:', pacificAtlantic(heights)); // [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]

console.log('Set Matrix Zeroes:', setZeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]])); // [[1,0,1],[0,0,0],[1,0,1]]
console.log('Reverse Bits:', reverseBits(43261596)); // 964176192

```

---

### 2. Time & Space Complexity (Parts 1–4)

#### Part 1: Arrays, Two Pointers, Sliding Window, Stack, Binary Search & Linked List

| #   | Problem                        | Time                  | Space                |
| --- | ------------------------------ | --------------------- | -------------------- |
| 1   | Two Sum                        | $O(n)$                | $O(n)$               |
| 2   | Contains Duplicate             | $O(n)$                | $O(n)$               |
| 3   | Valid Anagram                  | $O(n)$                | $O(1)$               |
| 4   | Group Anagrams                 | $O(n \cdot k \log k)$ | $O(n \cdot k)$       |
| 5   | Product of Array Except Self   | $O(n)$                | $O(1)$ extra         |
| 6   | Longest Consecutive Sequence   | $O(n)$                | $O(n)$               |
| 7   | Encode and Decode Strings      | $O(n)$                | $O(n)$               |
| 8   | Valid Palindrome               | $O(n)$                | $O(n)$               |
| 9   | 3Sum                           | $O(n^2)$              | $O(1)$ extra         |
| 10  | Container With Most Water      | $O(n)$                | $O(1)$               |
| 11  | Best Time to Buy & Sell Stock  | $O(n)$                | $O(1)$               |
| 12  | Longest Substring No Repeat    | $O(n)$                | $O(\min(n, \Sigma))$ |
| 13  | Longest Repeating Char Replace | $O(n)$                | $O(1)$               |
| 14  | Minimum Window Substring       | $O(n + m)$            | $O(n + m)$           |
| 15  | Valid Parentheses              | $O(n)$                | $O(n)$               |
| 16  | Find Min in Rotated Array      | $O(\log n)$           | $O(1)$               |
| 17  | Search in Rotated Array        | $O(\log n)$           | $O(1)$               |
| 18  | Reverse Linked List            | $O(n)$                | $O(1)$               |
| 19  | Merge Two Sorted Lists         | $O(n + m)$            | $O(1)$               |
| 20  | Linked List Cycle              | $O(n)$                | $O(1)$               |
| 21  | Reorder List                   | $O(n)$                | $O(1)$               |
| 22  | Remove Nth Node From End       | $O(n)$                | $O(1)$               |
| 23  | Merge K Sorted Lists           | $O(N \log k)$         | $O(1)$ extra         |

#### Parts 2–4: Trees, Graphs, DP, Greedy, Intervals, Matrix & Bits

| #   | Problem                       | Time                     | Space          |
| --- | ----------------------------- | ------------------------ | -------------- |
| 1   | Invert Binary Tree            | $O(n)$                   | $O(H)$         |
| 2   | Max Depth of Binary Tree      | $O(n)$                   | $O(H)$         |
| 3   | Same Tree                     | $O(n)$                   | $O(H)$         |
| 4   | Subtree of Another Tree       | $O(n \cdot m)$           | $O(H)$         |
| 5   | LCA of a BST                  | $O(H)$                   | $O(1)$         |
| 6   | Level Order Traversal         | $O(n)$                   | $O(n)$         |
| 7   | Validate BST                  | $O(n)$                   | $O(H)$         |
| 8   | Max Path Sum                  | $O(n)$                   | $O(H)$         |
| 9   | Combination Sum               | $O(2^{T/M})$             | $O(T/M)$       |
| 10  | Word Search                   | $O(R \cdot C \cdot 4^L)$ | $O(L)$         |
| 11  | Number of Islands             | $O(R \cdot C)$           | $O(R \cdot C)$ |
| 12  | Clone Graph                   | $O(V + E)$               | $O(V)$         |
| 13  | Pacific Atlantic Water Flow   | $O(R \cdot C)$           | $O(R \cdot C)$ |
| 14  | Course Schedule               | $O(V + E)$               | $O(V + E)$     |
| 15  | Connected Components          | $O(E \cdot \alpha(V))$   | $O(V)$         |
| 16  | Graph Valid Tree              | $O(E \cdot \alpha(V))$   | $O(V)$         |
| 17  | Alien Dictionary              | $O(C)$                   | $O(V + E)$     |
| 18  | Climbing Stairs               | $O(n)$                   | $O(1)$         |
| 19  | House Robber                  | $O(n)$                   | $O(1)$         |
| 20  | House Robber II               | $O(n)$                   | $O(1)$         |
| 21  | Longest Palindromic Substring | $O(n^2)$                 | $O(1)$         |
| 22  | Palindromic Substrings        | $O(n^2)$                 | $O(1)$         |
| 23  | Decode Ways                   | $O(n)$                   | $O(1)$         |
| 24  | Maximum Product Subarray      | $O(n)$                   | $O(1)$         |
| 25  | Word Break                    | $O(n \cdot m \cdot L)$   | $O(n)$         |
| 26  | Unique Paths                  | $O(m \cdot n)$           | $O(n)$         |
| 27  | Longest Common Subsequence    | $O(m \cdot n)$           | $O(m \cdot n)$ |
| 28  | Maximum Subarray              | $O(n)$                   | $O(1)$         |
| 29  | Jump Game                     | $O(n)$                   | $O(1)$         |
| 30  | Insert Interval               | $O(n)$                   | $O(n)$         |
| 31  | Merge Intervals               | $O(n \log n)$            | $O(n)$         |
| 32  | Non-overlapping Intervals     | $O(n \log n)$            | $O(1)$ extra   |
| 33  | Meeting Rooms                 | $O(n \log n)$            | $O(1)$ extra   |
| 34  | Meeting Rooms II              | $O(n \log n)$            | $O(n)$         |
| 35  | Rotate Image                  | $O(n^2)$                 | $O(1)$         |
| 36  | Spiral Matrix                 | $O(R \cdot C)$           | $O(1)$ extra   |
| 37  | Set Matrix Zeroes             | $O(R \cdot C)$           | $O(1)$         |
| 38  | Number of 1 Bits              | $O(k)$ set bits          | $O(1)$         |
| 39  | Counting Bits                 | $O(n)$                   | $O(n)$         |
| 40  | Reverse Bits                  | $O(1)$                   | $O(1)$         |
| 41  | Missing Number                | $O(n)$                   | $O(1)$         |
| 42  | Sum of Two Integers           | $O(1)$                   | $O(1)$         |
