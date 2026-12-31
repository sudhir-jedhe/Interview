# **Final interview revision**

| Question             | Most important concept                              |
| -------------------- | --------------------------------------------------- |
| 1. map vs find       | Sparse-array behavior                               |
| 2. length = 0 vs []  | Reference identity                                  |
| 3. Custom map        | `index in source`                                   |
| 4. Random sort       | Inconsistent comparator; Fisher-Yates               |
| 5. Large React array | Immutable updates, normalized state, virtualization |

## **Additional coding challenges**

Try these without looking at the solutions:

1. Implement custom `filter()` while preserving sparse-array behavior.
2. Implement custom `reduce()` with correct handling of an omitted initial value.
3. Write a function to remove holes from a sparse array without removing explicit `undefined` values.
4. Implement Fisher-Yates shuffle using an injectable random-number function for testing.
5. Build a React table with 100,000 records, ID-based updates, search, and virtualization.

