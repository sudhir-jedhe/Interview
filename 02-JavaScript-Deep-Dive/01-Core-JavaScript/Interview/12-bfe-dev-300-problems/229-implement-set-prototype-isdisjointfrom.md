# Implement Set.prototype.isDisjointFrom()

### 229. Implement `Set.prototype.isDisjointFrom()`

Determines if this set and the given set have no elements in common.

```javascript
Set.prototype.myIsDisjointFrom = function (otherSet) {
  const [smaller, larger] = this.size <= otherSet.size
    ? [this, otherSet]
    : [otherSet, this];

  for (const item of smaller) {
    if (larger.has(item)) {
      return false;
    }
  }

  return true;
};

```

---

