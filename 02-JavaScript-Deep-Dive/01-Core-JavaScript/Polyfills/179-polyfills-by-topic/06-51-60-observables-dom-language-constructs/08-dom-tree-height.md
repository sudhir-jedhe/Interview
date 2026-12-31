# DOM Tree Height

**58. DOM Tree Height**

```javascript
function getHeight(tree) {
  if (!tree) return 0;
  let max = 0;
  for (const child of tree.children) max = Math.max(max, getHeight(child));
  return max + 1;
}
```

