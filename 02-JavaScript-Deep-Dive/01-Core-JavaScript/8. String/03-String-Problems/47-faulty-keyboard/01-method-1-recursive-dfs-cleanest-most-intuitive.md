# Method 1: Recursive DFS (Cleanest & Most Intuitive)

### Method 1: Recursive DFS (Cleanest & Most Intuitive)

We pass the running sum down the recursion stack. When we reach a leaf node (both `left` and `right` are `null`), we return the accumulated number for that path.

```javascript
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */

/**
 * @param {TreeNode} root
 * @return {number}
 */
function sumNumbers(root) {
  function dfs(node, currentSum) {
    if (!node) return 0;

    // Calculate current running number for this path
    currentSum = currentSum * 10 + node.val;

    // If it's a leaf node, return the completed number
    if (!node.left && !node.right) {
      return currentSum;
    }

    // Otherwise, sum up results from left and right subtrees
    return dfs(node.left, currentSum) + dfs(node.right, currentSum);
  }

  return dfs(root, 0);
}

```

---

