# Approach 3 – Using reduce()

### **Approach 3 – Using **`reduce()`

```javascript
function customSome(arr, callback) {
  return arr.reduce(
    (result, item, index) => result || callback(item, index, arr),
    false
  );
}
```

This returns the correct boolean for ordinary arrays, but it does not short-circuit iteration: `reduce()` still visits the remaining elements. It is therefore less efficient when an early match is likely.

