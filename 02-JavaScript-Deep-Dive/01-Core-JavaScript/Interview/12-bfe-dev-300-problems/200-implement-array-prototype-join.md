# Implement Array.prototype.join()

### 200. Implement `Array.prototype.join()`

Converts all elements of an array into a string separated by the specified separator string.

```javascript
Array.prototype.myJoin = function (separator = ',') {
  const len = this.length >>> 0;
  const sep = String(separator);
  let result = '';

  for (let i = 0; i < len; i++) {
    if (i > 0) {
      result += sep;
    }
    const val = this[i];
    if (val !== undefined && val !== null) {
      result += String(val);
    }
  }

  return result;
};

```

