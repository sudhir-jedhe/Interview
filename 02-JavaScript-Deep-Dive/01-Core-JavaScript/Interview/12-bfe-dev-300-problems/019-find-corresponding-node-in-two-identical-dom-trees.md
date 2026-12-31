# Find Corresponding Node in Two Identical DOM Trees

### 19. Find Corresponding Node in Two Identical DOM Trees

Tracks child index paths from the target node to the root, then replays the path down the clone.

```javascript
function findCorrespondingNode(rootA, rootB, target) {
  if (rootA === target) return rootB;

  // Build the path of indices from target up to rootA
  const path = [];
  let curr = target;

  while (curr !== rootA) {
    const parent = curr.parentElement;
    const index = Array.prototype.indexOf.call(parent.children, curr);
    path.push(index);
    curr = parent;
  }

  // Traverse the same path down rootB
  return path.reduceRight((node, idx) => node.children[idx], rootB);
}

```

---

