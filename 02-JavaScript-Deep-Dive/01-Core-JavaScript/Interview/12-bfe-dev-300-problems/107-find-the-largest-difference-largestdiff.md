# Find the Largest Difference (largestDiff)

### 107. Find the Largest Difference (`largestDiff`)

Computes the maximum absolute difference between any two elements in an array.

```javascript
function largestDiff(arr) {
  if (!arr || arr.length <= 1) return 0;

  let min = arr[0];
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
    if (arr[i] > max) max = arr[i];
  }

  return max - min;
}

```

---

