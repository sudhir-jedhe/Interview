# Get DOM Tree Height

### 58. Get DOM Tree Height

Computes the maximum depth of a DOM tree starting from a given node.

```javascript
function getHeight(tree) {
  if (!tree) return 0;

  let maxHeight = 0;
  for (const child of tree.children) {
    maxHeight = Math.max(maxHeight, getHeight(child));
  }

  return 1 + maxHeight;
}

```

---

