# Approach 2: Decorate-sort-undecorate (your approach)

### **Approach 2: Decorate-sort-undecorate (your approach)**

```javascript
function stableSort(arr, compare) {
    return arr
        .map((item, index) => ({ item, index }))
        .sort((a, b) =>
            compare(a.item, b.item) || a.index - b.index
        )
        .map(entry => entry.item);
}
```

Complexity:

- Time: O(n log n), assuming a well-behaved comparator.
- Extra space: O(n).

Useful when explicitly implementing stability independently of the runtime's sort guarantee.

