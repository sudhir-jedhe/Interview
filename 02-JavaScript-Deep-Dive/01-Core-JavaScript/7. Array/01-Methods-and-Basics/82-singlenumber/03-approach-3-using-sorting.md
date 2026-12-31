# Approach 3 – Using sorting

### **Approach 3 – Using sorting**

Sort the array, then compare neighboring elements.

```javascript
function singleNumber(nums) {
  const sorted = [...nums].sort((a, b) => a - b);

  for (let i = 0; i < sorted.length; i += 2) {
    if (sorted[i] !== sorted[i + 1]) {
      return sorted[i];
    }
  }
}
```

Example:

```plaintext
Input:  [4, 1, 2, 1, 2]
Sorted: [1, 1, 2, 2, 4]

Compare:
1 === 1 → pair
2 === 2 → pair
4 !== undefined → single number
```

- Time: O(n log n).
- Extra space: O(n) for the copied array, plus sorting implementation space.
- Advantage: Easy to understand and useful when sorted output is also needed.

