# Implement Array.prototype.at()

### 201. Implement `Array.prototype.at()`

Takes an integer value and returns the item at that index, allowing for positive and negative integers (negative integers count back from the last item).

```javascript
Array.prototype.myAt = function (index) {
  const len = this.length >>> 0;
  let relativeIndex = Number(index) || 0;

  if (relativeIndex < 0) {
    relativeIndex += len;
  }

  if (relativeIndex < 0 || relativeIndex >= len) {
    return undefined;
  }

  return this[relativeIndex];
};

```

---

