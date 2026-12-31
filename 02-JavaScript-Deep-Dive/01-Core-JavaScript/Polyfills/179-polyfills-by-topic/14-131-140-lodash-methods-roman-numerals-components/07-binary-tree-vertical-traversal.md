# Binary Tree Vertical Traversal

**137. Binary Tree Vertical Traversal**

```javascript
function verticalTraversal(root) {
  if (!root) return [];
  const q = [[root, 0, 0]],
    nodes = [];
  while (q.length) {
    const [n, r, c] = q.shift();
    nodes.push({ val: n.val, r, c });
    if (n.left) q.push([n.left, r + 1, c - 1]);
    if (n.right) q.push([n.right, r + 1, c + 1]);
  }
  nodes.sort((a, b) => a.c - b.c || a.r - b.r || a.val - b.val);
  const res = [];
  let curC = null,
    grp = [];
  nodes.forEach((item) => {
    if (item.c !== curC) {
      if (grp.length) res.push(grp);
      grp = [item.val];
      curC = item.c;
    } else grp.push(item.val);
  });
  if (grp.length) res.push(grp);
  return res;
}
```

