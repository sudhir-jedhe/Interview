# Convert Flat Data with Parent References to Nested Tree Structure

### 283. Convert Flat Data with Parent References to Nested Tree Structure

Converts an array of nodes containing `{ id, parentId }` into a hierarchical tree representation in $O(N)$ time.

```javascript
function arrayToTree(items) {
  const rootNodes = [];
  const map = new Map();

  // Initialize all items with empty children arrays
  for (const item of items) {
    map.set(item.id, { ...item, children: [] });
  }

  for (const item of items) {
    const node = map.get(item.id);
    if (item.parentId === null || item.parentId === undefined || !map.has(item.parentId)) {
      rootNodes.push(node);
    } else {
      const parent = map.get(item.parentId);
      parent.children.push(node);
    }
  }

  return rootNodes;
}

```

---

