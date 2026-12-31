# Implement Array.prototype.copyWithin()

### 222. Implement `Array.prototype.copyWithin()`

Shallow copies part of an array to another location in the same array and returns it without modifying its length.

```javascript
Array.prototype.myCopyWithin = function (target, start = 0, end = this.length) {
  const len = this.length >>> 0;

  let to = Number(target) || 0;
  let from = Number(start) || 0;
  let finalEnd = end === undefined ? len : Number(end) || 0;

  to = to < 0 ? Math.max(len + to, 0) : Math.min(to, len);
  from = from < 0 ? Math.max(len + from, 0) : Math.min(from, len);
  finalEnd = finalEnd < 0 ? Math.max(len + finalEnd, 0) : Math.min(finalEnd, len);

  let count = Math.min(finalEnd - from, len - to);

  if (from < to && to < from + count) {
    // Copy backward to handle overlapping source and target ranges
    from = from + count - 1;
    to = to + count - 1;
    while (count > 0) {
      if (from in this) {
        this[to] = this[from];
      } else {
        delete this[to];
      }
      from--;
      to--;
      count--;
    }
  } else {
    // Copy forward
    while (count > 0) {
      if (from in this) {
        this[to] = this[from];
      } else {
        delete this[to];
      }
      from++;
      to++;
      count--;
    }
  }

  return this;
};

```

---

