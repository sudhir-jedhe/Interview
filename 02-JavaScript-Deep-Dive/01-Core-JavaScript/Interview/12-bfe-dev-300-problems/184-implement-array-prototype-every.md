# Implement Array.prototype.every()

### 184. Implement `Array.prototype.every()`

```javascript
Array.prototype.myEvery = function (callback, thisArg) {
  const len = this.length >>> 0;

  for (let i = 0; i < len; i++) {
    if (i in this && !callback.call(thisArg, this[i], i, this)) {
      return false;
    }
  }

  return true;
};

```

---

