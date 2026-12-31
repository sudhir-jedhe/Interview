# Previous Left Sibling

**158. Previous Left Sibling**

```javascript
function previousLeftSibling(root, target) {
  if (!root || !target) return null;
  const q = [root];
  while (q.length) {
    const size = q.length;
    let prev = null;
    for (let i = 0; i < size; i++) {
      const cur = q.shift();
      if (cur === target) return prev;
      prev = cur;
      for (const child of cur.children) q.push(child);
    }
  }
  return null;
}
```

