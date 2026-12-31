# Improve a Function (Linear Lookups)

**18. Improve a Function (Linear Lookups)**

```javascript
function excludeItems(items, excludes) {
  const map = new Map();
  excludes.forEach((e) => {
    if (!map.has(e.k)) map.set(e.k, new Set());
    map.get(e.k).add(e.v);
  });
  return items.filter((item) =>
    Object.keys(item).every((k) => !map.has(k) || !map.get(k).has(item[k])),
  );
}
```

