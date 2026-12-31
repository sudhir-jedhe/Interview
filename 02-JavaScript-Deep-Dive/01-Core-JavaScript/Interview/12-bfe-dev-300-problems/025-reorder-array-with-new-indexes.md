# Reorder Array with New Indexes

### 25. Reorder Array with New Indexes

```javascript
function sort(items, newOrder) {
  for (let i = 0; i < items.length; i++) {
    // Cyclic permutation placement
    while (newOrder[i] !== i) {
      const targetIdx = newOrder[i];
      [items[i], items[targetIdx]] = [items[targetIdx], items[i]];
      [newOrder[i], newOrder[targetIdx]] = [newOrder[targetIdx], newOrder[i]];
    }
  }
}

```

---

