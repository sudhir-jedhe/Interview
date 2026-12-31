# Implement Array.prototype.toSorted()

### 234. Implement `Array.prototype.toSorted()`

Returns a new sorted array without mutating the original array.

```javascript
Array.prototype.myToSorted = function (compareFn) {
  const copy = Array.from(this);
  return copy.sort(compareFn);
};

```

---

