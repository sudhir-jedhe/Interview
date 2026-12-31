# Move Zeroes to End

### 168. Move Zeroes to End

Moves all `0`s to the end of an array in place while maintaining the relative order of non-zero elements.

```javascript
function moveZeros(arr) {
  let writeIdx = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[writeIdx], arr[i]] = [arr[i], arr[writeIdx]];
      writeIdx++;
    }
  }

  return arr;
}

```

---

