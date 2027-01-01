# Algorithms — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md) · **Top 12 JS Templates:** [00-TOP-12-INTERVIEW-PATTERNS-JS.md](00-TOP-12-INTERVIEW-PATTERNS-JS.md)

## Pattern Recognition Shortcut

| Prompt Clue | Pattern | Time Target |
| :--- | :--- | :---: |
| Pair/triplet in **sorted** array | Two Pointers | `O(n)` |
| Find target in sorted / monotonic space | Binary Search | `O(log n)` |
| Longest/shortest **contiguous** subarray/substring | Sliding Window | `O(n)` |
| Next greater/smaller element, histogram | Monotonic Stack | `O(n)` |
| Top K / Kth largest / stream median | Min/Max Heap | `O(n log k)` |
| Shortest path in **unweighted** graph | BFS (index queue!) | `O(V + E)` |
| All subsets / permutations / combinations | Backtracking (DFS) | `O(2^n)` / `O(n!)` |
| Task dependencies / cycle in DAG | Topological Sort (Kahn's) | `O(V + E)` |
| Overlapping subproblems + optimal choice | Dynamic Programming | `O(n)`–`O(n^2)` |
| Overlapping ranges / meetings | Sort by start + Merge | `O(n log n)` |

## Sorting Comparison

| Algorithm | Best | Average | Worst | Space | Stable? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Merge Sort** | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | Yes |
| **Quick Sort** | `O(n log n)` | `O(n log n)` | `O(n^2)` | `O(log n)` | No |
| **Heap Sort** | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(1)` | No |
| **Insertion Sort** | `O(n)` | `O(n^2)` | `O(n^2)` | `O(1)` | Yes |
