# Method 3: Preserving Multiplicity / Duplicates (Multiset Intersection)

### Method 3: Preserving Multiplicity / Duplicates (Multiset Intersection)

If `[2, 2]` appears in both arrays and you want both occurrences matched:

* **Time Complexity:** $O(n + m)$

```javascript
function findCommonWithDuplicates(arr1, arr2) {
  const countMap = new Map();
  for (const num of arr1) {
    countMap.set(num, (countMap.get(num) || 0) + 1);
  }

  const result = [];
  for (const num of arr2) {
    if (countMap.get(num) > 0) {
      result.push(num);
      countMap.set(num, countMap.get(num) - 1);
    }
  }

  return result;
}

// Example:
const a = [1, 2, 2, 1];
const b = [2, 2];

console.log(findCommonWithDuplicates(a, b)); 
// Output: [2, 2]

```

---

