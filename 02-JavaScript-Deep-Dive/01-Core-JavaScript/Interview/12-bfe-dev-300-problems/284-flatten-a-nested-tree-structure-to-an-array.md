# Flatten a Nested Tree Structure to an Array

### 284. Flatten a Nested Tree Structure to an Array

Performs the inverse operation of tree generation, flattening nested hierarchy nodes into a list.

```javascript
function treeToArray(tree) {
  const result = [];
  const nodes = Array.isArray(tree) ? [...tree] : [tree];

  while (nodes.length > 0) {
    const { children = [], ...rest } = nodes.shift();
    result.push(rest);
    for (const child of children) {
      nodes.push(child);
    }
  }

  return result;
}

```

---

