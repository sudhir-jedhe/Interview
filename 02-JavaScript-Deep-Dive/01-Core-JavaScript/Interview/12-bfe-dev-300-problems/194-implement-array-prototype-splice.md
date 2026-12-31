# Implement Array.prototype.splice()

### 194. Implement `Array.prototype.splice()`

Changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.

```javascript
Array.prototype.mySplice = function (start, deleteCount, ...items) {
  const len = this.length >>> 0;
  let actualStart = Number(start) || 0;

  if (actualStart < 0) {
    actualStart = Math.max(len + actualStart, 0);
  } else {
    actualStart = Math.min(actualStart, len);
  }

  let actualDeleteCount;
  if (arguments.length === 1) {
    actualDeleteCount = len - actualStart;
  } else {
    actualDeleteCount = Math.min(Math.max(Number(deleteCount) || 0, 0), len - actualStart);
  }

  const removed = [];
  for (let i = 0; i < actualDeleteCount; i++) {
    if (actualStart + i in this) {
      removed.push(this[actualStart + i]);
    }
  }

  const itemCount = items.length;
  const shiftCount = itemCount - actualDeleteCount;

  if (shiftCount > 0) {
    for (let i = len - 1; i >= actualStart + actualDeleteCount; i--) {
      this[i + shiftCount] = this[i];
    }
  } else if (shiftCount < 0) {
    for (let i = actualStart + actualDeleteCount; i < len; i++) {
      this[i + shiftCount] = this[i];
    }
    for (let i = len + shiftCount; i < len; i++) {
      delete this[i];
    }
  }

  for (let i = 0; i < itemCount; i++) {
    this[actualStart + i] = items[i];
  }

  this.length = len + shiftCount;
  return removed;
};

```

---

