# Reorder Array with New Indexes (with $O(1)$ Extra Space)

### 142. Reorder Array with New Indexes (with $O(1)$ Extra Space)

Permutes elements in place using index cycle-following without allocating auxiliary arrays.

```javascript
function sort(items, newOrder) {
  for (let i = 0; i < items.length; i++) {
    while (newOrder[i] !== i) {
      const targetIdx = newOrder[i];
      
      [items[i], items[targetIdx]] = [items[targetIdx], items[i]];
      [newOrder[i], newOrder[targetIdx]] = [newOrder[targetIdx], newOrder[i]];
    }
  }
}

```

---

