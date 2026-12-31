# Implement Array.prototype.some()

### 183. Implement `Array.prototype.some()`

```javascript
Array.prototype.mySome = function (callback, thisArg) {
  const len = this.length >>> 0;

  for (let i = 0; i < len; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      return true;
    }
  }

  return false;
};

```

---

