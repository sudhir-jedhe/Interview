# Implement Array.prototype.indexOf()

### 21. Implement `Array.prototype.indexOf()`

```javascript
Array.prototype.myIndexOf = function (searchElement, fromIndex = 0) {
  const len = this.length >>> 0;
  if (len === 0) return -1;

  let k = Number(fromIndex) || 0;

  // Handle negative index offset from array length
  if (k < 0) {
    k = Math.max(len + k, 0);
  }

  for (; k < len; k++) {
    // Check property existence to properly handle sparse arrays
    if (k in this && this[k] === searchElement) {
      return k;
    }
  }

  return -1;
};

```

---

