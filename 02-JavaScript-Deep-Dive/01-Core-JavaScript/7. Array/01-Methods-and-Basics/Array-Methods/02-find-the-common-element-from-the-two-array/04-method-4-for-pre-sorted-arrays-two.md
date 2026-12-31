# Method 4: For Pre-Sorted Arrays (Two Pointers)

### Method 4: For Pre-Sorted Arrays (Two Pointers)

* **Time Complexity:** $O(n + m)$
* **Space Complexity:** $O(1)$ auxiliary space

```javascript
function findCommonSorted(arr1, arr2) {
  let i = 0, j = 0;
  const result = [];

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] === arr2[j]) {
      // Avoid duplicate inserts
      if (result.length === 0 || result[result.length - 1] !== arr1[i]) {
        result.push(arr1[i]);
      }
      i++;
      j++;
    } else if (arr1[i] < arr2[j]) {
      i++;
    } else {
      j++;
    }
  }

  return result;
}

// Example:
console.log(findCommonSorted([1, 2, 4, 5, 6], [2, 3, 5, 7])); 
// Output: [2, 5]

```
