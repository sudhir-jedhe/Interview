# Corresponding Node in Two Identical DOM Trees

**19. Corresponding Node in Two Identical DOM Trees**

```javascript
function findCorrespondingNode(rootA, rootB, target) {
  if (rootA === target) return rootB;
  const path = [];
  let curr = target;
  while (curr !== rootA) {
    const parent = curr.parentNode;
    path.push(Array.prototype.indexOf.call(parent.children, curr));
    curr = parent;
  }
  return path.reduceRight((node, idx) => node.children[idx], rootB);
}
```

