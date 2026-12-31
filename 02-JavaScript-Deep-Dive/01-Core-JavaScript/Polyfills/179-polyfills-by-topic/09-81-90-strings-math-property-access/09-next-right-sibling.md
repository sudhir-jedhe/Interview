# Next Right Sibling

**89. Next Right Sibling**

```javascript
function nextRightSibling(root, target) {
  if (!root || !target) return null;
  const q = [root];
  while (q.length) {
    const size = q.length;
    for (let i = 0; i < size; i++) {
      const node = q.shift();
      if (node === target) return i === size - 1 ? null : q[0];
      for (const child of node.children) q.push(child);
    }
  }
  return null;
}
```

