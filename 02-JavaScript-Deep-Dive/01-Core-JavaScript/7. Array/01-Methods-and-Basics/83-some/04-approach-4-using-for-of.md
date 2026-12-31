# Approach 4 – Using for...of

### **Approach 4 – Using **`for...of`

```javascript
function customSome(arr, callback) {
  let index = 0;

  for (const item of arr) {
    if (callback(item, index, arr)) {
      return true;
    }
    index++;
  }

  return false;
}
```

This is concise, but it does not have exactly the same sparse-array behavior as native `some()`. `for...of` visits holes as `undefined`.

