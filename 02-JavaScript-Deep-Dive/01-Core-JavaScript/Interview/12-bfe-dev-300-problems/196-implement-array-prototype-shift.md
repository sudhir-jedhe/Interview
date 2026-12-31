# Implement Array.prototype.shift()

### 196. Implement `Array.prototype.shift()`

Removes the first element from an array and returns that removed element.

```javascript
Array.prototype.myShift = function () {
  const len = this.length >>> 0;
  if (len === 0) {
    this.length = 0;
    return undefined;
  }

  const first = this[0];

  for (let i = 1; i < len; i++) {
    if (i in this) {
      this[i - 1] = this[i];
    } else {
      delete this[i - 1];
    }
  }

  delete this[len - 1];
  this.length = len - 1;
  return first;
};

```

---

