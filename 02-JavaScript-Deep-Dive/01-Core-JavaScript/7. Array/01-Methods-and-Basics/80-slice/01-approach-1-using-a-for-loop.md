# Approach 1 – Using a for loop

### **Approach 1 – Using a for loop**

```javascript
function customSlice(arr, start = 0, end = arr.length) {
  const length = arr.length;

  start = start < 0 ? Math.max(length + start, 0) : Math.min(start, length);
  end = end < 0 ? Math.max(length + end, 0) : Math.min(end, length);

  const result = [];

  for (let i = start; i < end; i++) {
    result.push(arr[i]);
  }

  return result;
}

console.log(customSlice([1, 2, 3, 4, 5], 1, 4));
// [2, 3, 4]
```

This is a simplified implementation for ordinary arrays. It does not fully reproduce native `slice()` behavior for sparse arrays, array-like objects, and all argument conversions.

