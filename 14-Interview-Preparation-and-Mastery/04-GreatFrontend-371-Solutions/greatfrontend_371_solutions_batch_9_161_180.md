# GreatFrontEnd 371 Solutions — Batch 9 (Questions 161–180)

This file covers questions **161 to 180** with their title, question description, input/output examples, and JavaScript implementations.

## 161. Longest Non-repeating Substring

**Meta:** Free · Algo coding · Medium

### Question Description

Given a string `s`, find the length of the longest substring without repeating characters.

### Input / Output

* **Input:** `lengthOfLongestSubstring('abcabcbb')`

* **Output:** `3` (`'abc'`)

### Solution (JS)

```js
export function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
```

## 162. Longest Repeating Substring After Replacements

**Meta:** Free · Algo coding · Medium

### Question Description

Given a string `s` and an integer `k`, return the length of the longest substring containing the same letter you can get after performing at most `k` character replacements.

### Input / Output

* **Input:** `characterReplacement('AABABBA', 1)`

* **Output:** `4` (`'AABA'` -> `'AAAA'`)

### Solution (JS)

```js
export function characterReplacement(s, k) {
  const count = new Map();
  let left = 0;
  let maxFreq = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    count.set(ch, (count.get(ch) || 0) + 1);
    maxFreq = Math.max(maxFreq, count.get(ch));

    while (right - left + 1 - maxFreq > k) {
      const leftCh = s[left];
      count.set(leftCh, count.get(leftCh) - 1);
      left++;
    }

    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
```

## 163. Palindromic Substrings

**Meta:** Free · Algo coding · Medium

### Question Description

Given a string `s`, return the total number of palindromic substrings in it.

### Input / Output

* **Input:** `countSubstrings('aaa')`

* **Output:** `6` (`'a'`, `'a'`, `'a'`, `'aa'`, `'aa'`, `'aaa'`)

### Solution (JS)

```js
export function countSubstrings(s) {
  let count = 0;

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      count++;
      l--;
      r++;
    }
  }

  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }

  return count;
}
```

## 164. Shortest Substring Containing Characters

**Meta:** Free · Algo coding · Hard

### Question Description

Given two strings `s` and `t`, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window. Return `''` if none exists.

### Input / Output

* **Input:** `minWindow('ADOBECODEBANC', 'ABC')`

* **Output:** `'BANC'`

### Solution (JS)

```js
export function minWindow(s, t) {
  if (!t || t.length > s.length) return '';

  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);

  let have = 0;
  const required = need.size;
  const window = new Map();
  let left = 0;
  let res = [-1, -1];
  let resLen = Infinity;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    window.set(ch, (window.get(ch) || 0) + 1);

    if (need.has(ch) && window.get(ch) === need.get(ch)) {
      have++;
    }

    while (have === required) {
      if (right - left + 1 < resLen) {
        res = [left, right];
        resLen = right - left + 1;
      }
      const leftCh = s[left];
      window.set(leftCh, window.get(leftCh) - 1);
      if (need.has(leftCh) && window.get(leftCh) < need.get(leftCh)) {
        have--;
      }
      left++;
    }
  }

  return resLen === Infinity ? '' : s.slice(res[0], res[1] + 1);
}
```

## 165. String Anagram Groups

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array of strings `strs`, group all anagrams together.

### Input / Output

* **Input:** `groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])`

* **Output:** `[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`

### Solution (JS)

```js
export function groupAnagrams(strs) {
  const groups = new Map();

  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }

  return Array.from(groups.values());
}
```

## 166. Balanced Brackets

**Meta:** Free · Algo coding · Easy

### Question Description

Given a string `s` containing only `'('`, `')'`, `'{'`, `'}'`, `'['`, and `']'`, determine if the brackets are balanced and properly nested.

### Input / Output

* **Input:** `isBalancedBrackets('({[]})')`

* **Output:** `true`

### Solution (JS)

```js
export function isBalancedBrackets(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };

  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }

  return stack.length === 0;
}
```

## 167. Find Word in Grid

**Meta:** Free · Algo coding · Medium

### Question Description

Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid formed by sequentially adjacent cells (without reusing a cell).

### Input / Output

* **Input:** `board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']]`, `word = 'ABCCED'`

* **Output:** `true`

### Solution (JS)

```js
export function findWordInGrid(board, word) {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r, c, idx) {
    if (idx === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[idx]) {
      return false;
    }

    const temp = board[r][c];
    board[r][c] = '#';

    const found =
      dfs(r + 1, c, idx + 1) ||
      dfs(r - 1, c, idx + 1) ||
      dfs(r, c + 1, idx + 1) ||
      dfs(r, c - 1, idx + 1);

    board[r][c] = temp;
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

## 168. String Anagram

**Meta:** Free · Algo coding · Easy

### Question Description

Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.

### Input / Output

* **Input:** `isAnagram('anagram', 'nagaram')`

* **Output:** `true`

### Solution (JS)

```js
export function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Map();

  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);
  for (const ch of t) {
    if (!count.has(ch) || count.get(ch) === 0) return false;
    count.set(ch, count.get(ch) - 1);
  }

  return true;
}
```

## 169. String Palindrome

**Meta:** Free · Algo coding · Easy

### Question Description

Determine if a string is a palindrome after converting all uppercase letters to lowercase and removing non-alphanumeric characters.

### Input / Output

* **Input:** `isPalindrome('A man, a plan, a canal: Panama')`

* **Output:** `true`

### Solution (JS)

```js
export function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;

  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }

  return true;
}
```

## 170. Disjoint Intervals

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array of intervals `[start, end]`, return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.

### Input / Output

* **Input:** `eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]])`

* **Output:** `1`

### Solution (JS)

```js
export function eraseOverlapIntervals(intervals) {
  if (intervals.length === 0) return 0;
  intervals.sort((a, b) => a[1] - b[1]);

  let removed = 0;
  let prevEnd = intervals[0][1];

  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < prevEnd) {
      removed++;
    } else {
      prevEnd = intervals[i][1];
    }
  }

  return removed;
}
```

## 171. Extraterrestrial Language

**Meta:** Free · Algo coding · Hard

### Question Description

Given a sorted list of words from an alien language, derive and return a string of the unique letters in their valid lexicographical order, or `''` if the order is invalid.

### Input / Output

* **Input:** `alienOrder(['wrt', 'wrf', 'er', 'ett', 'rftt'])`

* **Output:** `'wertf'`

### Solution (JS)

```js
export function alienOrder(words) {
  const adj = new Map();
  for (const w of words) {
    for (const ch of w) {
      if (!adj.has(ch)) adj.set(ch, new Set());
    }
  }

  for (let i = 0; i < words.length - 1; i++) {
    const w1 = words[i];
    const w2 = words[i + 1];
    const minLen = Math.min(w1.length, w2.length);
    if (w1.length > w2.length && w1.slice(0, minLen) === w2.slice(0, minLen)) {
      return '';
    }
    for (let j = 0; j < minLen; j++) {
      if (w1[j] !== w2[j]) {
        adj.get(w1[j]).add(w2[j]);
        break;
      }
    }
  }

  const visit = new Map(); // true = visiting, false = visited
  const result = [];

  function dfs(c) {
    if (visit.has(c)) return visit.get(c);
    visit.set(c, true);
    for (const nei of adj.get(c)) {
      if (dfs(nei)) return true;
    }
    visit.set(c, false);
    result.push(c);
    return false;
  }

  for (const c of adj.keys()) {
    if (dfs(c)) return '';
  }

  return result.reverse().join('');
}
```

## 172. Merge New Interval

**Meta:** Free · Algo coding · Medium

### Question Description

Given a sorted list of non-overlapping intervals and a `newInterval`, insert `newInterval` and merge overlapping intervals if necessary.

### Input / Output

* **Input:** `insertInterval([[1, 3], [6, 9]], [2, 5])`

* **Output:** `[[1, 5], [6, 9]]`

### Solution (JS)

```js
export function insertInterval(intervals, newInterval) {
  const result = [];
  let [newStart, newEnd] = newInterval;

  for (let i = 0; i < intervals.length; i++) {
    const [start, end] = intervals[i];
    if (newEnd < start) {
      result.push([newStart, newEnd]);
      return result.concat(intervals.slice(i));
    } else if (newStart > end) {
      result.push([start, end]);
    } else {
      newStart = Math.min(newStart, start);
      newEnd = Math.max(newEnd, end);
    }
  }

  result.push([newStart, newEnd]);
  return result;
}
```

## 173. Merge Overlapping Intervals

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array of intervals `[start, end]`, merge all overlapping intervals and return an array of non-overlapping intervals.

### Input / Output

* **Input:** `mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]])`

* **Output:** `[[1, 6], [8, 10], [15, 18]]`

### Solution (JS)

```js
export function mergeIntervals(intervals) {
  if (intervals.length === 0) return [];
  intervals.sort((a, b) => a[0] - b[0]);

  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      merged.push(intervals[i]);
    }
  }

  return merged;
}
```

## 174. Delete Nth Node from End of Linked List

**Meta:** Free · Algo coding · Medium

### Question Description

Given the `head` of a linked list, remove the `n`-th node from the end of the list and return its head.

### Input / Output

* **Input:** `head = [1, 2, 3, 4, 5]`, `n = 2`

* **Output:** `[1, 2, 3, 5]`

### Solution (JS)

```js
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

export function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let left = dummy;
  let right = head;

  for (let i = 0; i < n; i++) {
    right = right.next;
  }

  while (right) {
    left = left.next;
    right = right.next;
  }

  left.next = left.next.next;
  return dummy.next;
}
```

## 175. Linked Lists Combine K Sorted

**Meta:** Free · Algo coding · Hard

### Question Description

Given an array of `k` sorted linked lists, merge them all into one sorted linked list.

### Input / Output

* **Input:** `lists = [[1, 4, 5], [1, 3, 4], [2, 6]]`

* **Output:** `[1, 1, 2, 3, 4, 4, 5, 6]`

### Solution (JS)

```js
function mergeTwo(l1, l2) {
  const dummy = new ListNode();
  let tail = dummy;

  while (l1 && l2) {
    if (l1.val < l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }

  tail.next = l1 || l2;
  return dummy.next;
}

export function mergeKLists(lists) {
  if (!lists || lists.length === 0) return null;

  while (lists.length > 1) {
    const merged = [];
    for (let i = 0; i < lists.length; i += 2) {
      const l1 = lists[i];
      const l2 = i + 1 < lists.length ? lists[i + 1] : null;
      merged.push(mergeTwo(l1, l2));
    }
    lists = merged;
  }

  return lists[0];
}
```

## 176. Rearrange Linked List

**Meta:** Free · Algo coding · Medium

### Question Description

Reorder a singly linked list `L0 -> L1 -> ... -> Ln` into `L0 -> Ln -> L1 -> Ln-1 -> ...` in-place.

### Input / Output

* **Input:** `[1, 2, 3, 4, 5]`

* **Output:** `[1, 5, 2, 4, 3]`

### Solution (JS)

```js
export function reorderList(head) {
  if (!head || !head.next) return;

  let slow = head;
  let fast = head.next;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let second = slow.next;
  slow.next = null;
  let prev = null;
  while (second) {
    const next = second.next;
    second.next = prev;
    prev = second;
    second = next;
  }

  let first = head;
  second = prev;
  while (second) {
    const t1 = first.next;
    const t2 = second.next;
    first.next = second;
    second.next = t1;
    first = t1;
    second = t2;
  }
}
```

## 177. Linked List Reversal

**Meta:** Free · Algo coding · Easy

### Question Description

Reverse a singly linked list and return the new head.

### Input / Output

* **Input:** `[1, 2, 3, 4, 5]`

* **Output:** `[5, 4, 3, 2, 1]`

### Solution (JS)

```js
export function reverseList(head) {
  let prev = null;
  let curr = head;

  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  return prev;
}
```

## 178. Linked Lists Combine Two Sorted

**Meta:** Free · Algo coding · Easy

### Question Description

Merge two sorted linked lists into a single sorted linked list.

### Input / Output

* **Input:** `l1 = [1, 2, 4]`, `l2 = [1, 3, 4]`

* **Output:** `[1, 1, 2, 3, 4, 4]`

### Solution (JS)

```js
export function mergeTwoLists(l1, l2) {
  const dummy = new ListNode();
  let tail = dummy;

  while (l1 && l2) {
    if (l1.val < l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }

  tail.next = l1 || l2;
  return dummy.next;
}
```

## 179. Matrix Rotation

**Meta:** Free · Algo coding · Medium

### Question Description

Rotate an `n x n` 2D matrix by 90 degrees clockwise in-place.

### Input / Output

* **Input:** `[[1, 2, 3], [4, 5, 6], [7, 8, 9]]`

* **Output:** `[[7, 4, 1], [8, 5, 2], [9, 6, 3]]`

### Solution (JS)

```js
export function rotateMatrix(matrix) {
  const n = matrix.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }

  for (const row of matrix) {
    row.reverse();
  }

  return matrix;
}
```

## 180. Matrix Zeroing

**Meta:** Free · Algo coding · Medium

### Question Description

Given an `m x n` integer matrix, if an element is `0`, set its entire row and column to `0` in-place.

### Input / Output

* **Input:** `[[1, 1, 1], [1, 0, 1], [1, 1, 1]]`

* **Output:** `[[1, 0, 1], [0, 0, 0], [1, 0, 1]]`

### Solution (JS)

```js
export function setZeroes(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let firstRowZero = false;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] === 0) {
        matrix[0][c] = 0;
        if (r > 0) matrix[r][0] = 0;
        else firstRowZero = true;
      }
    }
  }

  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[0][c] === 0 || matrix[r][0] === 0) {
        matrix[r][c] = 0;
      }
    }
  }

  if (matrix[0][0] === 0) {
    for (let r = 0; r < rows; r++) matrix[r][0] = 0;
  }

  if (firstRowZero) {
    for (let c = 0; c < cols; c++) matrix[0][c] = 0;
  }

  return matrix;
}
```
