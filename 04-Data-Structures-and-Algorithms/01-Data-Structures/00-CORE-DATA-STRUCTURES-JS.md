# Core Data Structures — Runnable JavaScript Implementations

> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)  
> Interview-ready JS implementations of the 7 core data structures JS doesn't ship built-in.

---

## 1. Queue (`O(1)` Enqueue & Dequeue — avoids `O(n)` `shift()`!)
```js
class Queue {
  constructor() { this.items = {}; this.head = 0; this.tail = 0; }
  enqueue(val) { this.items[this.tail++] = val; }
  dequeue() {
    if (this.isEmpty()) return undefined;
    const val = this.items[this.head];
    delete this.items[this.head++];
    return val;
  }
  peek() { return this.items[this.head]; }
  get size() { return this.tail - this.head; }
  isEmpty() { return this.size === 0; }
}
```

## 2. Min-Heap / Priority Queue (`O(log n)` push & pop)
```js
class MinHeap {
  constructor() { this.h = []; }
  peek() { return this.h[0]; }
  get size() { return this.h.length; }
  push(val) {
    this.h.push(val);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.h[p] <= this.h[i]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  pop() {
    if (!this.h.length) return undefined;
    const top = this.h[0];
    const last = this.h.pop();
    if (this.h.length) {
      this.h[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < this.h.length && this.h[l] < this.h[s]) s = l;
        if (r < this.h.length && this.h[r] < this.h[s]) s = r;
        if (s === i) break;
        [this.h[i], this.h[s]] = [this.h[s], this.h[i]];
        i = s;
      }
    }
    return top;
  }
}
```

## 3. Trie (Prefix Tree — Autocomplete in `O(L)`)
```js
class TrieNode {
  constructor() { this.children = new Map(); this.isEnd = false; }
}
class Trie {
  constructor() { this.root = new TrieNode(); }
  insert(word) {
    let cur = this.root;
    for (const ch of word) {
      if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());
      cur = cur.children.get(ch);
    }
    cur.isEnd = true;
  }
  search(word) {
    const node = this._find(word);
    return Boolean(node?.isEnd);
  }
  startsWith(prefix) { return Boolean(this._find(prefix)); }
  _find(str) {
    let cur = this.root;
    for (const ch of str) {
      if (!cur.children.has(ch)) return null;
      cur = cur.children.get(ch);
    }
    return cur;
  }
}
```

## 4. Union-Find / Disjoint Set (Path Compression + Rank)
```js
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
    this.components = n;
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a, b) {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
    this.components--;
    return true;
  }
}
```

## 5. Singly Linked List Reverse (`O(n)` / `O(1)`)
```js
function reverseList(head) {
  let prev = null, cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}
```

## 6. Graph DFS & Cycle Check
```js
function hasCycleDirected(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);
  // 0 = unvisited, 1 = visiting (on stack), 2 = done
  const state = new Array(n).fill(0);
  function dfs(u) {
    state[u] = 1;
    for (const v of adj[u]) {
      if (state[v] === 1) return true;
      if (state[v] === 0 && dfs(v)) return true;
    }
    state[u] = 2;
    return false;
  }
  for (let i = 0; i < n; i++) if (state[i] === 0 && dfs(i)) return true;
  return false;
}
```

## 7. Binary Tree Max Depth
```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```
