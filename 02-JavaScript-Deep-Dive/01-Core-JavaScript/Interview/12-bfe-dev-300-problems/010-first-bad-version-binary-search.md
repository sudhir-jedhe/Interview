# First Bad Version (Binary Search)

### 10. First Bad Version (Binary Search)

```javascript
function firstBadVersion(isBad) {
  // Returns a function that takes version count n
  return function (n) {
    let left = 1;
    let right = n;

    while (left < right) {
      const mid = Math.floor(left + (right - left) / 2);
      if (isBad(mid)) {
        right = mid; // First bad is at mid or to the left
      } else {
        left = mid + 1; // First bad must be to the right
      }
    }

    return left;
  };
}

```

