# Implement Array.prototype.findLast()

### 231. Implement `Array.prototype.findLast()`

Iterates through the array in reverse order and returns the value of the first element that satisfies the provided testing function.

```javascript
Array.prototype.myFindLast = function (callback, thisArg) {
  const len = this.length >>> 0;

  for (let i = len - 1; i >= 0; i--) {
    const val = this[i];
    if (callback.call(thisArg, val, i, this)) {
      return val;
    }
  }

  return undefined;
};

```

---

