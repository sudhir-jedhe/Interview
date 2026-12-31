# Implement Array.prototype.findLastIndex()

### 232. Implement `Array.prototype.findLastIndex()`

Iterates through the array in reverse order and returns the index of the first element that satisfies the provided testing function.

```javascript
Array.prototype.myFindLastIndex = function (callback, thisArg) {
  const len = this.length >>> 0;

  for (let i = len - 1; i >= 0; i--) {
    if (callback.call(thisArg, this[i], i, this)) {
      return i;
    }
  }

  return -1;
};

```

---

