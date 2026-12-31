# Implement Set.prototype.difference()

### 225. Implement `Set.prototype.difference()`

Returns a new `Set` containing elements that are in this set but not in the given set.

```javascript
Set.prototype.myDifference = function (otherSet) {
  const result = new Set(this);
  for (const item of otherSet) {
    result.delete(item);
  }
  return result;
};

```

---

