# Implement Array.prototype.reverse()

### 199. Implement `Array.prototype.reverse()`

Reverses an array in place, modifying the original array reference.

```javascript
Array.prototype.myReverse = function () {
  const len = this.length >>> 0;
  const mid = Math.floor(len / 2);

  for (let i = 0; i < mid; i++) {
    const lower = i;
    const upper = len - 1 - i;

    const lowerExists = lower in this;
    const upperExists = upper in this;

    const lowerVal = this[lower];
    const upperVal = this[upper];

    if (lowerExists && upperExists) {
      this[lower] = upperVal;
      this[upper] = lowerVal;
    } else if (lowerExists && !upperExists) {
      this[upper] = lowerVal;
      delete this[lower];
    } else if (!lowerExists && upperExists) {
      this[lower] = upperVal;
      delete this[upper];
    }
  }

  return this;
};

```

---

