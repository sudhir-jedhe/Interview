# Implement Array.prototype.find()

### 180. Implement `Array.prototype.find()`

```javascript
Array.prototype.myFind = function (callback, thisArg) {
  const len = this.length >>> 0;

  for (let i = 0; i < len; i++) {
    const value = this[i];
    if (callback.call(thisArg, value, i, this)) {
      return value;
    }
  }

  return undefined;
};

```

