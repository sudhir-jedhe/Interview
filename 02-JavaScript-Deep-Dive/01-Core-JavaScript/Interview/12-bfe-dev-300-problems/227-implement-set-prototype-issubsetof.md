# Implement Set.prototype.isSubsetOf()

### 227. Implement `Set.prototype.isSubsetOf()`

Determines if all elements of this set are present in the given set.

```javascript
Set.prototype.myIsSubsetOf = function (otherSet) {
  if (this.size > otherSet.size) {
    return false;
  }

  for (const item of this) {
    if (!otherSet.has(item)) {
      return false;
    }
  }

  return true;
};

```

---

