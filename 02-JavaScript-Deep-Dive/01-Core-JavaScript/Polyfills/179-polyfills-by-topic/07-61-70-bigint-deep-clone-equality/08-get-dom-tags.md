# Get DOM Tags

**68. Get DOM Tags**

```javascript
function getTags(tree) {
  const tags = new Set();
  const walk = (node) => {
    if (!node) return;
    tags.add(node.tagName.toLowerCase());
    for (const c of node.children) walk(c);
  };
  walk(tree);
  return Array.from(tags);
}
```

