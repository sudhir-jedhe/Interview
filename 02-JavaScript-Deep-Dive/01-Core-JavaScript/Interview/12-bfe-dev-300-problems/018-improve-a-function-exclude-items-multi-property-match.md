# Improve a Function (Exclude Items / Multi-Property Match)

### 18. Improve a Function (Exclude Items / Multi-Property Match)

Optimizes nested $O(N \times M)$ searches down to $O(N + M)$ using lookups.

```javascript
// Exclude items matching ANY of the key-value exclusion pairs
function excludeItems(items, excludes) {
  const excludeMap = new Map();

  for (const { k, v } of excludes) {
    if (!excludeMap.has(k)) {
      excludeMap.set(k, new Set());
    }
    excludeMap.get(k).add(v);
  }

  return items.filter(item => {
    return Object.keys(item).every(key => {
      if (!excludeMap.has(key)) return true;
      return !excludeMap.get(key).has(item[key]);
    });
  });
}

```

---

