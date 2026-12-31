# Implement Array.prototype.slice()

### 192. Implement `Array.prototype.slice()`

Returns a shallow copy of a portion of an array into a new array object selected from `start` to `end` (end not included).

```javascript
Array.prototype.mySlice = function (start = 0, end = this.length) {
  const len = this.length >>> 0;
  const result = [];

  let k = Number(start) || 0;
  let finalEnd = end === undefined ? len : Number(end) || 0;

  k = k < 0 ? Math.max(len + k, 0) : Math.min(k, len);
  finalEnd = finalEnd < 0 ? Math.max(len + finalEnd, 0) : Math.min(finalEnd, len);

  while (k < finalEnd) {
    if (k in this) {
      result.push(this[k]);
    }
    k++;
  }

  return result;
};

```

---

