# Implement Array.prototype.includes()

### 185. Implement `Array.prototype.includes()`

Correctly handles `NaN` comparisons and negative starting offsets.

```javascript
Array.prototype.myIncludes = function (searchElement, fromIndex = 0) {
  const len = this.length >>> 0;
  if (len === 0) return false;

  let k = Number(fromIndex) || 0;
  if (k < 0) {
    k = Math.max(len + k, 0);
  }

  for (; k < len; k++) {
    const current = this[k];
    // Object.is / SameValueZero comparison handles NaN === NaN and +0 === -0
    if (current === searchElement || (Number.isNaN(current) && Number.isNaN(searchElement))) {
      return true;
    }
  }

  return false;
};

```

---

