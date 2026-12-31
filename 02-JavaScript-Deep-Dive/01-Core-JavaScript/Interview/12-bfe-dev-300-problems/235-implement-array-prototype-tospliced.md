# Implement Array.prototype.toSpliced()

### 235. Implement `Array.prototype.toSpliced()`

Returns a new array with some elements removed and/or replaced at a given index without mutating the original array.

```javascript
Array.prototype.myToSpliced = function (start, deleteCount, ...items) {
  const copy = Array.from(this);
  copy.splice(start, deleteCount, ...items);
  return copy;
};

```

---

