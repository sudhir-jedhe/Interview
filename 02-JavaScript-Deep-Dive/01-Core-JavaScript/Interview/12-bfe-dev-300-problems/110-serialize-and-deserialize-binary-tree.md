# Serialize and Deserialize Binary Tree

### 110. Serialize and Deserialize Binary Tree

Encodes a binary tree to a string and decodes it back to the original tree structure using pre-order traversal.

```javascript
function serialize(root) {
  const result = [];

  function buildString(node) {
    if (node === null) {
      result.push('#');
      return;
    }
    result.push(String(node.val));
    buildString(node.left);
    buildString(node.right);
  }

  buildString(root);
  return result.join(',');
}

function deserialize(data) {
  const nodes = data.split(',');
  let index = 0;

  function buildTree() {
    if (index >= nodes.length || nodes[index] === '#') {
      index++;
      return null;
    }

    const node = new Node(Number(nodes[index++]));
    node.left = buildTree();
    node.right = buildTree();
    return node;
  }

  return buildTree();
}

```

