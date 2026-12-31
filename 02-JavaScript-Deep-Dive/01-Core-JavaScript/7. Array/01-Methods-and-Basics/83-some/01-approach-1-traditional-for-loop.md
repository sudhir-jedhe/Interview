# Approach 1 – Traditional for loop

### **Approach 1 – Traditional for loop**

The simplest implementation for normal arrays:

```javascript
function customSome(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], i, arr)) {
      return true;
    }
  }

  return false;
}
```

This version is suitable for dense arrays. It does not skip sparse-array holes, unlike native `some()`.

