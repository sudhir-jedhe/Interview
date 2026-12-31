# Search Element Right Before Target with Binary Search

### 50. Search Element Right Before Target with Binary Search

Returns the element immediately preceding the *first* occurrence of the target in a sorted array. Returns `undefined` if the target is not found or is at the 0th index.

```javascript
function elementBefore(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let firstOccurrence = -1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (arr[mid] === target) {
      firstOccurrence = mid;
      right = mid - 1; // Hone in on the very first occurrence
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  // If found and it's not the very first element in the array
  if (firstOccurrence > 0) {
    return arr[firstOccurrence - 1];
  }

  return undefined;
}

```

