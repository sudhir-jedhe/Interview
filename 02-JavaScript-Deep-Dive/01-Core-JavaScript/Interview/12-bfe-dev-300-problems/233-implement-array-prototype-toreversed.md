# Implement Array.prototype.toReversed()

### 233. Implement `Array.prototype.toReversed()`

Returns a new array with the elements in reversed order without mutating the original array.

```javascript
Array.prototype.myToReversed = function () {
  const len = this.length >>> 0;
  const result = new Array(len);

  for (let i = 0; i < len; i++) {
    result[i] = this[len - 1 - i];
  }

  return result;
};

```

---

