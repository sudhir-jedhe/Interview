# Serialize and Deserialize Binary Tree

**110. Serialize and Deserialize Binary Tree**

```javascript
function serialize(root) {
  const res = [];
  const dfs = (n) => {
    if (!n) return res.push("#");
    res.push(n.val);
    dfs(n.left);
    dfs(n.right);
  };
  dfs(root);
  return res.join(",");
}
function deserialize(str) {
  const vals = str.split(",");
  const build = () => {
    const val = vals.shift();
    if (val === "#") return null;
    const node = { val: +val, left: null, right: null };
    node.left = build();
    node.right = build();
    return node;
  };
  return build();
}
```

---

