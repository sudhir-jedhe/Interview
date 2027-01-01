# DSA & Blind 75 Study Roadmap (JavaScript Interview Edition)

> **Back to Track:** [README.md](README.md) · **Cheat Sheet:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md) · **Runnable Templates:** [core-dsa.mjs](01-Data-Structures/core-dsa.mjs) · **Curated Course:** [dsa-interview-mastery/README.md](dsa-interview-mastery/README.md)

## Pattern-by-Pattern Study Order

| Order | Pattern | Must-Solve Classics | Key Repo Resource |
| :-: | :--- | :--- | :--- |
| **1** | **Arrays & Hashing** | Two Sum, Contains Duplicate, Group Anagrams, Top K Frequent, Product Except Self | [01-Data-Structures](01-Data-Structures/00-CORE-DATA-STRUCTURES-JS.md) |
| **2** | **Two Pointers** | Valid Palindrome, 3Sum, Container With Most Water | [03-containerwithmaxwater.md](02-Algorithms/03-containerwithmaxwater.md) |
| **3** | **Sliding Window** | Best Time to Buy/Sell Stock, Longest Unique Substring, Min Window Substring | [00-TOP-12-INTERVIEW-PATTERNS-JS.md](02-Algorithms/00-TOP-12-INTERVIEW-PATTERNS-JS.md) |
| **4** | **Stack & Monotonic Stack** | Valid Parentheses, Min Stack, Daily Temperatures | [stack/](01-Data-Structures/stack/README.md) |
| **5** | **Binary Search** | Binary Search, Search Rotated Array, Find Min in Rotated Array | [searching/](01-Data-Structures/searching/README.md) |
| **6** | **Linked Lists** | Reverse List, Merge Two Sorted, Linked List Cycle, LRU Cache | [linkedList/](01-Data-Structures/linkedList/README.md) |
| **7** | **Trees & BST** | Invert Tree, Max Depth, Level Order, Validate BST, LCA | [05-trees-bst](dsa-interview-mastery/05-trees-bst/README.md) |
| **8** | **Heap & Priority Queue** | Kth Largest, Merge K Sorted Lists, Find Median from Stream | [07-heaps-priority-queues](dsa-interview-mastery/07-heaps-priority-queues/README.md) |
| **9** | **Backtracking** | Subsets, Combination Sum, Permutations, Word Search | [11-recursion-backtracking](dsa-interview-mastery/11-recursion-backtracking/README.md) |
| **10** | **Graphs & Topo Sort** | Number of Islands, Clone Graph, Course Schedule, Flood Fill | [06-graphs](dsa-interview-mastery/06-graphs/README.md) · [01-flood-fill-algorithm.md](02-Algorithms/01-flood-fill-algorithm.md) |
| **11** | **Dynamic Programming** | Climbing Stairs, House Robber, Coin Change, LIS, LCS | [13-dynamic-programming](dsa-interview-mastery/13-dynamic-programming/README.md) |
| **12** | **Intervals & Greedy** | Merge Intervals, Insert Interval, Non-overlapping Intervals | [02-Algorithms/00-CHEAT-SHEET.md](02-Algorithms/00-CHEAT-SHEET.md) |
| **13** | **Regex & Parsing** | URL Validation, Input Sanitization, Lookaheads, Safe Non-ReDoS | [03-Regex/README.md](03-Regex/README.md) |

## Self-Check Workflow
1. Read the pattern cheat sheet ([01-Data-Structures](01-Data-Structures/00-CHEAT-SHEET.md) · [02-Algorithms](02-Algorithms/00-CHEAT-SHEET.md)).
2. Code the solution cold in JS, then compare against [core-dsa.mjs](01-Data-Structures/core-dsa.mjs).
3. Run `node --test 04-Data-Structures-and-Algorithms/01-Data-Structures/core-dsa.test.mjs` to verify all 9 test suites pass.
4. State **Time + Space complexity** and **empty/single/duplicate/cycle** edge cases out loud.
