# Implement Array.prototype.fill()

### 191. Implement `Array.prototype.fill()`

Fills all the elements of an array from a start index to an end index with a static value.

```javascript
Array.prototype.myFill = function (value, start = 0, end = this.length) {
  const len = this.length >>> 0;
  
  let relativeStart = Number(start) || 0;
  let relativeEnd = end === undefined ? len : Number(end) || 0;

  let actualStart = relativeStart < 0 
    ? Math.max(len + relativeStart, 0) 
    : Math.min(relativeStart, len);
    
  let actualEnd = relativeEnd < 0 
    ? Math.max(len + relativeEnd, 0) 
    : Math.min(relativeEnd, len);

  for (let i = actualStart; i < actualEnd; i++) {
    this[i] = value;
  }

  return this;
};

```

---

