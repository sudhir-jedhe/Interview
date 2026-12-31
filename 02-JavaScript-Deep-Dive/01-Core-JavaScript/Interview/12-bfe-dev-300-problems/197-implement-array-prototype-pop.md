# Implement Array.prototype.pop()

### 197. Implement `Array.prototype.pop()`

Removes the last element from an array and returns that value to the caller.

```javascript
Array.prototype.myPop = function () {
  const len = this.length >>> 0;
  if (len === 0) {
    this.length = 0;
    return undefined;
  }

  const lastIndex = len - 1;
  const value = this[lastIndex];

  delete this[lastIndex];
  this.length = lastIndex;

  return value;
};

```

---

