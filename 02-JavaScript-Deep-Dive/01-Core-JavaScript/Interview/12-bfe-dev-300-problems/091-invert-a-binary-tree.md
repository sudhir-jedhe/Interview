# Invert a Binary Tree

### 91. Invert a Binary Tree

Recursively swaps left and right child nodes for every node in the binary tree.

```javascript
function invertTree(root) {
  if (root === null) return null;

  const left = invertTree(root.left);
  const right = invertTree(root.right);

  root.left = right;
  root.right = left;

  return root;
}

```

---

