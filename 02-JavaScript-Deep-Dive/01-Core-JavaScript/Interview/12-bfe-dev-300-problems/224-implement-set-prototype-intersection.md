# Implement Set.prototype.intersection()

### 224. Implement `Set.prototype.intersection()`

Returns a new `Set` containing elements present in both this set and the given set.

```javascript
Set.prototype.myIntersection = function (otherSet) {
  const result = new Set();
  const [smaller, larger] = this.size <= otherSet.size
    ? [this, otherSet]
    : [otherSet, this];

  for (const item of smaller) {
    if (larger.has(item)) {
      result.add(item);
    }
  }

  return result;
};

```

---

