# Get DOM Tags Count

### 68. Get DOM Tags Count

Traverses the DOM tree and aggregates tag counts normalized to lowercase.

```javascript
function getTags(tree) {
  const counts = new Map();

  function traverse(node) {
    if (!node || node.nodeType !== 1) return; // Only process element nodes

    const tag = node.tagName.toLowerCase();
    counts.set(tag, (counts.get(tag) || 0) + 1);

    for (const child of node.children) {
      traverse(child);
    }
  }

  traverse(tree);
  return Object.fromEntries(counts);
}

```

---

