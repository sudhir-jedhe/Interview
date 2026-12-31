# **Final complexity and concept revision**

| Challenge         | Core concept                       | Time complexity                 |
| ----------------- | ---------------------------------- | ------------------------------- |
| Custom filter     | Sparse-array handling              | O(n)                            |
| Custom reduce     | Optional initial value             | O(n)                            |
| Remove holes      | `Object.hasOwn()`                  | O(n)                            |
| Fisher-Yates      | Uniform random permutation         | O(n)                            |
| React large table | Virtualization and immutable state | O(n) update, O(v) rendered rows |

## **5 follow-up questions for senior interviews**

1. How would you implement a custom `flat()` method that supports arbitrary nesting depth?
2. How would you update a deeply nested object without using `structuredClone()`?
3. How would you implement an LRU cache using `Map`?
4. How would you prevent unnecessary React row re-renders when one customer changes?
5. How would you handle real-time updates to 100,000 records using WebSockets without repeatedly rebuilding the entire dataset?

These are natural next steps for testing advanced JavaScript and React performance knowledge.

