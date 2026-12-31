# Approach 4: Using reduce()

### **Approach 4: Using **`reduce()`

```javascript
function toReversed(arr) {
  return arr.reduce(
    (result, value) => [value, ...result],
    []
  );
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

This is concise but inefficient because each spread creates another array.

- Time complexity: O(n²) in typical implementations.
- Space complexity: O(n²) cumulative allocation.

Avoid this approach for large arrays.

