# Top 12 DSA Interview Patterns — Runnable JavaScript Guide

> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)  
> Copy-pasteable, interview-ready JS templates covering ~90% of frontend & fullstack coding rounds.

---

## 1. Hash Map / Frequency Counter — `O(n)`
```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
```

## 2. Two Pointers (Sorted Array) — `O(n)`
```js
function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let l = 0, r = clean.length - 1;
  while (l < r) {
    if (clean[l++] !== clean[r--]) return false;
  }
  return true;
}
```

## 3. Sliding Window (Longest Unique Substring) — `O(n)`
```js
function lengthOfLongestSubstring(s) {
  const last = new Map();
  let start = 0, best = 0;
  for (let end = 0; end < s.length; end++) {
    if (last.has(s[end]) && last.get(s[end]) >= start) {
      start = last.get(s[end]) + 1;
    }
    last.set(s[end], end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}
```

## 4. Fast & Slow Pointers (Cycle Detection) — `O(n)` / `O(1)`
```js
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

## 5. Monotonic Stack (Next Greater Element) — `O(n)`
```js
function dailyTemperatures(temps) {
  const res = new Array(temps.length).fill(0);
  const stack = []; // indices
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack.at(-1)]) {
      const idx = stack.pop();
      res[idx] = i - idx;
    }
    stack.push(i);
  }
  return res;
}
```

## 6. Binary Search — `O(log n)`
```js
function binarySearch(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
```

## 7. Merge Intervals — `O(n log n)`
```js
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  intervals.sort((a, b) => a[0] - b[0]);
  const out = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = out.at(-1);
    if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
    else out.push(intervals[i]);
  }
  return out;
}
```

## 8. BFS Level Order (Index Queue — avoids `O(n)` `shift()`!)
```js
function levelOrder(root) {
  if (!root) return [];
  const res = [], q = [root];
  let head = 0;
  while (head < q.length) {
    const size = q.length - head, level = [];
    for (let i = 0; i < size; i++) {
      const node = q[head++];
      level.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    res.push(level);
  }
  return res;
}
```

## 9. DFS Backtracking (Subsets) — `O(n * 2^n)`
```js
function subsets(nums) {
  const res = [], path = [];
  function dfs(idx) {
    res.push([...path]);
    for (let i = idx; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  }
  dfs(0);
  return res;
}
```

## 10. Topological Sort (Kahn's BFS) — `O(V + E)`
```js
function topoSort(n, edges) {
  const indeg = new Array(n).fill(0);
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : []; // empty = cycle!
}
```

## 11. `O(1)` LRU Cache (Using JS `Map`)
```js
class LRUCache {
  constructor(capacity) { this.cap = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, val);
    if (this.map.size > this.cap) this.map.delete(this.map.keys().next().value);
  }
}
```

## 12. 1D Dynamic Programming (House Robber) — `O(n)` / `O(1)`
```js
function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const n of nums) {
    const next = Math.max(prev1, prev2 + n);
    prev2 = prev1;
    prev1 = next;
  }
  return prev1;
}
```
