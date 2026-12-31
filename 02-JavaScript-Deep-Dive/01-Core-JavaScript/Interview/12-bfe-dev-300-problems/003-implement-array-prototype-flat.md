# Implement Array.prototype.flat()

### 3. Implement `Array.prototype.flat()`

```javascript
Array.prototype.myFlat = function (depth = 1) {
  const result = [];

  (function flatten(arr, currentDepth) {
    for (const item of arr) {
      if (Array.isArray(item) && currentDepth > 0) {
        flatten(item, currentDepth - 1);
      } else if (item !== undefined) {
        result.push(item);
      }
    }
  })(this, depth);

  return result;
};

```

---

