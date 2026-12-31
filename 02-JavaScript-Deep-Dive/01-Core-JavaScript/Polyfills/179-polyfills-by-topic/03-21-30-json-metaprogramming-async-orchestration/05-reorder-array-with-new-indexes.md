# Reorder Array with New Indexes

**25. Reorder Array with New Indexes**

```javascript
function sort(items, newOrder) {
  for (let i = 0; i < items.length; i++) {
    while (newOrder[i] !== i) {
      const target = newOrder[i];
      [items[i], items[target]] = [items[target], items[i]];
      [newOrder[i], newOrder[target]] = [newOrder[target], newOrder[i]];
    }
  }
}
```

