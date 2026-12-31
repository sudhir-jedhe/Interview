# Binary Tree Vertical Order Traversal

### 137. Binary Tree Vertical Order Traversal

Groups node values by vertical column order (left to right) and top-to-bottom depth using BFS.

```javascript
function verticalTraversal(root) {
  if (!root) return [];

  // Map: column offset -> array of values
  const colMap = new Map();
  // Queue stores [node, column]
  const queue = [[root, 0]];
  let minCol = 0;
  let maxCol = 0;

  while (queue.length > 0) {
    const [node, col] = queue.shift();

    minCol = Math.min(minCol, col);
    maxCol = Math.max(maxCol, col);

    if (!colMap.has(col)) {
      colMap.set(col, []);
    }
    colMap.get(col).push(node.val);

    if (node.left) queue.push([node.left, col - 1]);
    if (node.right) queue.push([node.right, col + 1]);
  }

  const result = [];
  for (let c = minCol; c <= maxCol; c++) {
    if (colMap.has(c)) {
      result.push(colMap.get(c));
    }
  }

  return result;
}

```

---

