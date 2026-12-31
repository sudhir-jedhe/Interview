# Implement Array.prototype.unshift()

### 195. Implement `Array.prototype.unshift()`

Inserts given elements to the beginning of an array and returns the new length of the array.

```javascript
Array.prototype.myUnshift = function (...items) {
  const addCount = items.length;
  const len = this.length >>> 0;

  for (let i = len - 1; i >= 0; i--) {
    if (i in this) {
      this[i + addCount] = this[i];
    } else {
      delete this[i + addCount];
    }
  }

  for (let i = 0; i < addCount; i++) {
    this[i] = items[i];
  }

  this.length = len + addCount;
  return this.length;
};

```

---

