# Problem Statement

An **LRU (Least Recently Used) Cache** requires $O(1)$ time complexity for both `get` and `put` operations.

There are two primary ways to implement this in JavaScript:

1. **The Modern JS Way:** Using JavaScript's built-in `Map` (which maintains key insertion order).
2. **The Classic Data Structure Way:** Using a `HashMap` paired with a **Doubly Linked List** (frequently asked in algorithm/data structures interviews).

---

