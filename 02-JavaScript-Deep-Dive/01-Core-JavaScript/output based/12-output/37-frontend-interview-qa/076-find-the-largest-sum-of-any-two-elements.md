# Find the Largest Sum of Any Two Elements

### 17. Find the Largest Sum of Any Two Elements

Tracks the two highest values in a single pass in $O(n)$ time without sorting ($O(n \log n)$).

```javascript
function largestSumOfTwo(arr) {
  if (arr.length < 2) return null;

  let max1 = -Infinity;
  let max2 = -Infinity;

  for (const num of arr) {
    if (num > max1) {
      max2 = max1;
      max1 = num;
    } else if (num > max2) {
      max2 = num;
    }
  }

  return max1 + max2;
}

```

---

