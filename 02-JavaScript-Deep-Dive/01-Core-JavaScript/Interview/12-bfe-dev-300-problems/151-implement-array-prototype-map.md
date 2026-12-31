# Implement Array.prototype.map()

### 151. Implement `Array.prototype.map()`

```javascript
Array.prototype.myMap = function (callback, thisArg) {
  const len = this.length >>> 0;
  const result = new Array(len);

  for (let i = 0; i < len; i++) {
    // Preserve sparse array holes
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }

  return result;
};

```

---

