# Implement Set.prototype.isSupersetOf()

### 228. Implement `Set.prototype.isSupersetOf()`

Determines if all elements of the given set are present in this set.

```javascript
Set.prototype.myIsSupersetOf = function (otherSet) {
  if (this.size < otherSet.size) {
    return false;
  }

  for (const item of otherSet) {
    if (!this.has(item)) {
      return false;
    }
  }

  return true;
};

```

---

