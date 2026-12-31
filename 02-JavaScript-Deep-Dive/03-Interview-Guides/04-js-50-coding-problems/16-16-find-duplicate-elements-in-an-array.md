# Find duplicate elements in an array

## **16. Find duplicate elements in an array**

```javascript
function findDuplicates(array) {
  const seen = new Set();
  const duplicates = new Set();

  for (const item of array) {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  }

  return [...duplicates];
}

console.log(findDuplicates([1, 2, 3, 2, 4, 1, 5]));

// [2, 1]
```

**Alternative using frequency counting:**

```javascript
function duplicateCounts(array) {
  const frequency = new Map();

  for (const item of array) {
    frequency.set(item, (frequency.get(item) || 0) + 1);
  }

  return [...frequency.entries()].filter(([value, count]) => count > 1);
}
```

**Complexity:** O(n) average time, O(n) space.

