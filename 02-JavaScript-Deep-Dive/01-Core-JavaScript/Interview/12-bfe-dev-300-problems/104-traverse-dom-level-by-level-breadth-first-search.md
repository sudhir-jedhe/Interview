# Traverse DOM Level by Level (Breadth-First Search)

### 104. Traverse DOM Level by Level (Breadth-First Search)

Traverses a DOM tree and collects all `Element` nodes row by row.

```javascript
function flatten(root) {
  if (!root) return [];

  const result = [];
  const queue = [root];

  while (queue.length > 0) {
    const node = queue.shift();
    result.push(node);

    for (const child of node.children) {
      queue.push(child);
    }
  }

  return result;
}

```

---

