# Remove Zeroes

### 165. Remove Zeroes

Removes all `0`s from an array in place without using additional array allocations.

```javascript
function removeZeros(arr) {
  let writeIdx = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[writeIdx++] = arr[i];
    }
  }

  arr.length = writeIdx;
  return arr;
}

```

---

