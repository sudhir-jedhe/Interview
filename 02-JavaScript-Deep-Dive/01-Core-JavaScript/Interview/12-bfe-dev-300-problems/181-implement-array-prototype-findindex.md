# Implement Array.prototype.findIndex()

### 181. Implement `Array.prototype.findIndex()`

```javascript
Array.prototype.myFindIndex = function (callback, thisArg) {
  const len = this.length >>> 0;

  for (let i = 0; i < len; i++) {
    if (callback.call(thisArg, this[i], i, this)) {
      return i;
    }
  }

  return -1;
};

```

---

