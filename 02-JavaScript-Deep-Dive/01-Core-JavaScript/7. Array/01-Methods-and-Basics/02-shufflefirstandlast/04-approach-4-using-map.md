# Approach 4 – Using map()

### **Approach 4 – Using map()**

```javascript
function swapFirstAndLast(arr) {
  return arr.map((value, index) => {
    if (index === 0) {
      return arr[arr.length - 1];
    }

    if (index === arr.length - 1) {
      return arr[0];
    }

    return value;
  });
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

- Time: O(n).
- Extra space: O(n) for the output array.
- Does not mutate original array.
- Preserves sparse array holes in the mapped output.

