# Method 1: Using Set (Optimal for Unique Values)

### Method 1: Using `Set` (Optimal for Unique Values)

* **Time Complexity:** $O(n + m)$
* **Space Complexity:** $O(n)$

```javascript
function findCommonElements(arr1, arr2) {
  const set1 = new Set(arr1);
  // Filter arr2 against set1, then wrap in a Set to remove duplicate matches
  return [...new Set(arr2.filter(item => set1.has(item)))];
}

// Example:
const a = [1, 2, 2, 3, 4];
const b = [2, 2, 4, 6, 7];

console.log(findCommonElements(a, b)); 
// Output: [2, 4]

```

---

