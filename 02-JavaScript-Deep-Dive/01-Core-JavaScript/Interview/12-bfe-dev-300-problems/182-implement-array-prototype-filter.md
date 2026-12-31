# Implement Array.prototype.filter()

### 182. Implement `Array.prototype.filter()`

```javascript
Array.prototype.myFilter = function (callback, thisArg) {
  const len = this.length >>> 0;
  const result = [];

  for (let i = 0; i < len; i++) {
    // Preserve sparse array semantics by checking property existence
    if (i in this) {
      const val = this[i];
      if (callback.call(thisArg, val, i, this)) {
        result.push(val);
      }
    }
  }

  return result;
};

```

---

