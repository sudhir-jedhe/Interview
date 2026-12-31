# Data Structures, Algorithms & Big-O — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-Data-Structures/](01-Data-Structures/README.md)

---

## 1. Data Structure Complexity Table

| Structure | Access | Search | Insert | Delete | Typical Use |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Array** | $O(1)$ | $O(n)$ | $O(n)$ *(push $O(1)$)* | $O(n)$ | Contiguous storage, stacks |
| **Hash Map / Set** | — | $O(1)$ avg | $O(1)$ avg | $O(1)$ avg | Caching, frequency count, dedup |
| **Linked List** | $O(n)$ | $O(n)$ | $O(1)$ at head | $O(1)$ w/ ref | LRU cache, queues |
| **Binary Heap** | Peek $O(1)$ | $O(n)$ | $O(\log n)$ | $O(\log n)$ | Top-K, Dijkstra, schedulers |
| **BST (balanced)** | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | Ordered lookups, range queries |
| **Trie** | $O(L)$ | $O(L)$ | $O(L)$ | $O(L)$ | Autocomplete, prefix matching |

---

## 2. Pattern Recognition Matrix (Interview Shortcut)

| If the Problem Says… | Try Pattern |
| :--- | :--- |
| Sorted array + target / pair | **Two Pointers** or **Binary Search** |
| Longest/shortest contiguous subarray/substring | **Sliding Window** |
| Next greater/smaller element / histograms | **Monotonic Stack** |
| Top K / Kth largest / merge K sorted | **Heap (Priority Queue)** |
| Shortest path (unweighted graph) | **BFS** (Queue) |
| Connected components / cycles / all paths | **DFS** (Recursion/Stack) or **Union-Find** |
| Task dependencies / ordering | **Topological Sort** (Kahn's BFS) |
| Optimal substructure + overlapping subproblems | **Dynamic Programming** (memo / tab) |

---

## 3. Regex Quick Tokens

| Token | Meaning |
| :--- | :--- |
| `\d` / `\w` / `\s` | Digit / word char / whitespace |
| `^` / `$` | Start / end of string (or line with `m`) |
| `(?<=...)` / `(?=...)` | Positive lookbehind / lookahead |
| `+?` / `*?` | Non-greedy (lazy) quantifier |
| `(?:...)` | Non-capturing group |

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. When is QuickSort's worst case $O(n^2)$, and which algorithm guarantees $O(n \log n)$ worst-case?
<details><summary>Show Answer</summary>

QuickSort degrades to $O(n^2)$ on already-sorted inputs with a bad pivot (first/last element). **Merge Sort** and **Heap Sort** guarantee $O(n \log n)$ worst-case (Merge Sort is stable, uses $O(n)$ extra space).
</details>

### Q2. In JavaScript, why is `arr.shift()` risky inside a BFS loop?
<details><summary>Show Answer</summary>

`Array.prototype.shift()` is **$O(n)$** because it re-indexes all remaining elements. Use a head index pointer (`const node = q[head++]`) for true $O(1)$ dequeue.
</details>

### Q3. What distinguishes Memoization from Tabulation in Dynamic Programming?
<details><summary>Show Answer</summary>

**Memoization** is top-down (recursion + cache, computes only needed states). **Tabulation** is bottom-up (iterative table, avoids call-stack overflow and often allows space compression).
</details>
