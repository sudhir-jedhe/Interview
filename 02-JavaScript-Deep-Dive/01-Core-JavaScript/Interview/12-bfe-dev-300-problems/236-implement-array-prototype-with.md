# Implement Array.prototype.with()

### 236. Implement `Array.prototype.with()`

Returns a new array with the element at the specified index replaced with the given value without modifying the original array.

```javascript
Array.prototype.myWith = function (index, value) {
  const len = this.length >>> 0;
  let relativeIndex = Number(index) || 0;

  if (relativeIndex < 0) {
    relativeIndex += len;
  }

  if (relativeIndex < 0 || relativeIndex >= len) {
    throw new RangeError(`Invalid index: ${index}`);
  }

  const result = new Array(len);
  for (let i = 0; i < len; i++) {
    result[i] = i === relativeIndex ? value : this[i];
  }

  return result;
};

```

---

