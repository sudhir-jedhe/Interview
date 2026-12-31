# Implement Set.prototype.symmetricDifference()

### 226. Implement `Set.prototype.symmetricDifference()`

Returns a new `Set` containing elements present in either this set or the given set, but not in both.

```javascript
Set.prototype.mySymmetricDifference = function (otherSet) {
  const result = new Set(this);

  for (const item of otherSet) {
    if (result.has(item)) {
      result.delete(item);
    } else {
      result.add(item);
    }
  }

  return result;
};

```

---

