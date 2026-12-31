# Traverse DOM Level by Level (BFS)

**104. Traverse DOM Level by Level (BFS)**

```javascript
function flatten(root) {
  if (!root) return [];
  const q = [root],
    res = [];
  while (q.length) {
    const node = q.shift();
    res.push(node);
    for (const c of node.children) q.push(c);
  }
  return res;
}
```

