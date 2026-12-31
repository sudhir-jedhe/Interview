# Write a recursive DOM traversal function

## **44. Write a recursive DOM traversal function**

```javascript
function traverseDOM(node, callback) {
  callback(node);

  for (const child of node.children) {
    traverseDOM(child, callback);
  }
}

traverseDOM(document.body, (node) => {
  console.log(node.tagName);
});
```

**Iterative alternative:**

```javascript
function traverseDOMIterative(root, callback) {
  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    callback(node);

    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }
}
```

**Complexity:** O(n) time. Recursive stack space is O(h), where h is the tree height.

