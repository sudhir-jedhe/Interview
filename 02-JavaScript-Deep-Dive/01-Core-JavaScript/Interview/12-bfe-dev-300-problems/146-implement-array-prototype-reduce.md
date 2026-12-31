# Implement Array.prototype.reduce()

### 146. Implement `Array.prototype.reduce()`

```javascript
Array.prototype.myReduce = function (callback, initialValue) {
  const len = this.length >>> 0;
  let accumulator = initialValue;
  let startIndex = 0;

  if (arguments.length < 2) {
    let foundInitial = false;
    while (startIndex < len) {
      if (startIndex in this) {
        accumulator = this[startIndex++];
        foundInitial = true;
        break;
      }
      startIndex++;
    }

    if (!foundInitial) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
  }

  for (let i = startIndex; i < len; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};

```

---

