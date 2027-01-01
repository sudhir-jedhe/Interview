# Data Structures — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md) · **Runnable JS:** [core-dsa.mjs](core-dsa.mjs) · **Tests:** [core-dsa.test.mjs](core-dsa.test.mjs)

## Complexity Quick Reference

| Data Structure | Access | Search | Insert | Delete | Typical Use Case |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Array** | `O(1)` | `O(n)` | `O(n)` *(push `O(1)`)* | `O(n)` | Indexing, two pointers, sliding window |
| **Hash Map / Set** | — | `O(1)` avg | `O(1)` avg | `O(1)` avg | Dedup, frequency map, LRU cache |
| **Linked List** | `O(n)` | `O(n)` | `O(1)` head | `O(1)` w/ ref | Fast splice, LRU doubly-linked nodes |
| **Stack / Queue** | `O(1)` top/front | `O(n)` | `O(1)` | `O(1)` | DFS, undo/redo, BFS, monotonic stack |
| **Min/Max Heap** | Peek `O(1)` | `O(n)` | `O(log n)` | `O(log n)` | Top-K, merge K sorted, Dijkstra |
| **Balanced BST** | `O(log n)` | `O(log n)` | `O(log n)` | `O(log n)` | Ordered iteration, range queries |
| **Trie** | `O(L)` | `O(L)` | `O(L)` | `O(L)` | Autocomplete, prefix matching |
| **Union-Find** | — | `O(α(n))` | — | — | Connected components, Kruskal MST |

Run the unit tests locally:

```bash
node --test 04-Data-Structures-and-Algorithms/01-Data-Structures/core-dsa.test.mjs
```
