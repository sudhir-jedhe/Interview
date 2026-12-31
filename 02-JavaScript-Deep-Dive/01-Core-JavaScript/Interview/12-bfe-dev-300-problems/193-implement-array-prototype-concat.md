# Implement Array.prototype.concat()

### 193. Implement `Array.prototype.concat()`

Merges two or more arrays/values and returns a new array, honoring `Symbol.isConcatSpreadable`.

```javascript
Array.prototype.myConcat = function (...items) {
  const result = [];

  function addItem(item) {
    const isSpreadable =
      item && typeof item === 'object' && Symbol.isConcatSpreadable in item
        ? Boolean(item[Symbol.isConcatSpreadable])
        : Array.isArray(item);

    if (isSpreadable) {
      const len = item.length >>> 0;
      for (let i = 0; i < len; i++) {
        if (i in item) {
          result.push(item[i]);
        }
      }
    } else {
      result.push(item);
    }
  }

  addItem(this);
  for (const item of items) {
    addItem(item);
  }

  return result;
};

```

---

