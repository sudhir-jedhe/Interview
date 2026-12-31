# Implement Set.prototype.union()

### 223. Implement `Set.prototype.union()`

Returns a new `Set` containing elements that are present in this set, the given set, or both.

```javascript
Set.prototype.myUnion = function (otherSet) {
  const result = new Set(this);
  for (const item of otherSet) {
    result.add(item);
  }
  return result;
};

```

---

