# Find Leftmost / First Dominant Element in Array

### 158. Find Leftmost / First Dominant Element in Array

Finds all elements that are strictly greater than all elements to their right.

```javascript
function findDominant(arr) {
  const result = [];
  let maxFromRight = -Infinity;

  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] > maxFromRight) {
      result.push(arr[i]);
      maxFromRight = arr[i];
    }
  }

  return result.reverse();
}

```

---

