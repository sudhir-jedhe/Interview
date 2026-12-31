# Next Right Sibling in DOM Tree

### 89. Next Right Sibling in DOM Tree

Finds the closest node on the same horizontal level (next right sibling) using Breadth-First Search (BFS).

```javascript
function nextRightSibling(root, target) {
  if (!root || !target) return null;

  const queue = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();

      if (node === target) {
        // If target is not the last node in this level, return its neighbor
        return i < levelSize - 1 ? queue[0] : null;
      }

      for (const child of node.children) {
        queue.push(child);
      }
    }
  }

  return null;
}

```

---

