# Approach 1: Depth First Search (DFS) Recursion

### Approach 1: Depth First Search (DFS) Recursion

```javascript
/**
 * @param {HTMLElement} tree
 * @return {string[]}
 */
function getTags(tree) {
  const result = {};

  const dfs = (node, result) => {
    if (!node) return; // Stop if the node is null
    result[node.tagName.toLowerCase()] = 1; // Store unique tags in result (as keys)

    // Recursively visit each child node
    for (const child of node.children) {
      dfs(child, result);
    }
  };

  // Start DFS traversal from the root node
  dfs(tree, result);

  // Return the keys of the result object (unique tag names)
  return Object.keys(result);
}
```

### Explanation

- This is a **Depth First Search (DFS)** approach using recursion. We traverse each node in the DOM tree, store its tag name in a result object, and ensure uniqueness using the object's keys.
- The keys in the result object represent the tag names, and we return these keys as an array.

