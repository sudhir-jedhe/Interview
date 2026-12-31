# Implement Array.prototype.flatMap()

### 230. Implement `Array.prototype.flatMap()`

Maps each element using a mapping function and flattens the result into a new array by a depth of 1.

```javascript
Array.prototype.myFlatMap = function (callback, thisArg) {
  const len = this.length >>> 0;
  const result = [];

  for (let i = 0; i < len; i++) {
    if (i in this) {
      const mappedValue = callback.call(thisArg, this[i], i, this);

      if (Array.isArray(mappedValue)) {
        for (let j = 0; j < mappedValue.length; j++) {
          if (j in mappedValue) {
            result.push(mappedValue[j]);
          }
        }
      } else {
        result.push(mappedValue);
      }
    }
  }

  return result;
};

```

