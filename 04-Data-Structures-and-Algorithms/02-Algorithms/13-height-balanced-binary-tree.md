# **Height Balanced Binary Tree – Code Review**

Your implementation is **correct and optimal**. You're using the same bottom-up tree DP pattern as the Binary Tree Diameter problem.

The important difference is that instead of calculating the diameter, you're checking whether every node satisfies the height-balance condition.

Correct implementation

Optimal O(N)

## **1. Problem Statement**

Given the root of a binary tree, determine whether it is height-balanced.

A binary tree is height-balanced if, at **every node**, the difference between the heights of its left and right subtrees is at most 1.

\\[ |Height(left)-Height(right)| \leq 1 \\]

**Important:** Checking only the root is insufficient. Every node must satisfy the condition.

## **2. Input**

Your driver code creates this tree:

```plaintext
             1
           /   \
          2     3
         / \     \
        4   5     6
           / \
          6   7
```

## **3. Output**

```javascript
true;
```

## **4. Explanation**

Let's calculate the height from the bottom up.

Remember your implementation uses:

```javascript
if (!tree) {
  return new TreeInfo(true, -1);
}
```

This means:

- Null node height = -1
- Leaf node height = 0

| Node      | Left height | Right height | Height | Balanced? |
| --------- | ----------- | ------------ | ------ | --------- |
| 4         | -1          | -1           | 0      | Yes       |
| 6 (left)  | -1          | -1           | 0      | Yes       |
| 7         | -1          | -1           | 0      | Yes       |
| 5         | 0           | 0            | 1      | Yes       |
| 2         | 0           | 1            | 2      | Yes       |
| 6 (right) | -1          | -1           | 0      | Yes       |
| 3         | -1          | 0            | 1      | Yes       |
| 1         | 2           | 1            | 3      | Yes       |

Every node has a height difference of at most 1.

Therefore, the result is `true`.

## **5. Review of your implementation**

Your main implementation:

```javascript
function heightBalancedBinaryTree(tree) {
  let treeInfo = heightBalancedBinaryTreeHelper(tree);
  console.log(treeInfo);

  return treeInfo.isBalanced;
}
```

This is correct.

One minor improvement: remove `console.log(treeInfo)` from production code unless you are debugging.

Your helper:

```javascript
const heightBalancedBinaryTreeHelper = (tree) => {
  if (!tree) {
    return new TreeInfo(true, -1);
  }

  let leftSubtreeInfo = heightBalancedBinaryTreeHelper(tree.left);

  let rightSubtreeInfo = heightBalancedBinaryTreeHelper(tree.right);

  let isBalanced =
    leftSubtreeInfo.isBalanced &&
    rightSubtreeInfo.isBalanced &&
    Math.abs(leftSubtreeInfo.height - rightSubtreeInfo.height) <= 1;

  let height = Math.max(leftSubtreeInfo.height, rightSubtreeInfo.height) + 1;

  return new TreeInfo(isBalanced, height);
};
```

All the important logic is correct.

### **Why your implementation is efficient**

You calculate each subtree's height once and reuse it when processing its parent.

You also check three conditions:

```javascript
leftSubtreeInfo.isBalanced;
rightSubtreeInfo.isBalanced;
Math.abs(leftSubtreeInfo.height - rightSubtreeInfo.height) <= 1;
```

All three must be true.

This ensures that balance is checked throughout the entire tree, not just at the root.

## **6. Optimized implementation**

Your existing implementation is already optimal in asymptotic complexity.

I would make a small improvement: stop processing as soon as an unbalanced subtree is discovered.

```javascript
function heightBalancedBinaryTree(root) {
  function getHeight(node) {
    if (!node) return -1;

    const leftHeight = getHeight(node.left);

    if (leftHeight === -2) return -2;

    const rightHeight = getHeight(node.right);

    if (rightHeight === -2) return -2;

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return -2;
    }

    return 1 + Math.max(leftHeight, rightHeight);
  }

  return getHeight(root) !== -2;
}
```

Here:

- `-1` represents an empty subtree.
- `-2` represents an unbalanced subtree.
- Any non-negative result represents a valid subtree height.

Why this is useful

Once a subtree is unbalanced, its parent does not need its actual height. It only needs to know that the subtree is unbalanced.

This allows early termination.

Complexity:

| Metric                  | Complexity      |
| ----------------------- | --------------- |
| Time                    | O(N) worst case |
| Auxiliary space         | O(H)            |
| Balanced tree recursion | O(log N)        |
| Skewed tree recursion   | O(N)            |

## **7. Alternative approaches**

### **Approach 1: Brute force – calculate height separately**

```javascript
function heightBalancedBinaryTree(root) {
  if (!root) return true;

  const leftHeight = getHeight(root.left);
  const rightHeight = getHeight(root.right);

  if (Math.abs(leftHeight - rightHeight) > 1) {
    return false;
  }

  return (
    heightBalancedBinaryTree(root.left) && heightBalancedBinaryTree(root.right)
  );
}

function getHeight(node) {
  if (!node) return -1;

  return 1 + Math.max(getHeight(node.left), getHeight(node.right));
}
```

Complexity:

- Balanced tree: O(N log N).
- Skewed tree: O(N²).
- Auxiliary space: O(H).

The problem is repeated height calculation.

### **Approach 2: Bottom-up tree DP – your approach**

Return both balance status and height from every subtree.

- Time: O(N).
- Auxiliary space: O(H).

This is the recommended approach.

## **8. Important edge cases**

| Input                               | Expected output |
| ----------------------------------- | --------------- |
| `null`                              | `true`          |
| Single node                         | `true`          |
| Root with two children              | `true`          |
| Left and right heights differ by 1  | `true`          |
| Left and right heights differ by 2  | `false`         |
| Unbalanced subtree below root       | `false`         |
| Completely skewed tree with 4 nodes | `false`         |

**Important:** An empty tree is generally considered height-balanced.

## **9. Dry run of an unbalanced tree**

Consider:

```plaintext
        1
       /
      2
     /
    3
   /
  4
```

Bottom-up calculation:

| Node | Left height | Right height | Difference | Balanced? |
| ---- | ----------- | ------------ | ---------- | --------- |
| 4    | -1          | -1           | 0          | Yes       |
| 3    | 0           | -1           | 1          | Yes       |
| 2    | 1           | -1           | 2          | No        |
| 1    | Not needed  | Not needed   | —          | No        |

The optimized implementation returns `-2` at node `2` and propagates it upward.

Output:

```javascript
false;
```

# **10. Senior-level interview follow-ups**

These are useful variations to practice after understanding your implementation.

1\. Why do we return -1 for a null node instead of 0?2. Why must we check both subtrees' balance status?A parent can have balanced child heights while one of its descendants is already unbalanced.3. Why is post-order traversal required?The parent needs the heights and balance status of both children before making its decision.4. Can we solve this in O(N) using a global variable?Yes. Return only height and update a shared balanced flag during post-order traversal.5. How do we avoid recursion stack overflow?Use iterative post-order traversal with an explicit stack and a Map of computed heights/statuses.6. What is the difference between height-balanced and a complete binary tree?Height-balanced concerns subtree height differences; complete concerns the placement of nodes level by level.7. What is the difference between height-balanced and a perfect binary tree?Perfect trees have all internal nodes with two children and all leaves at the same depth; height-balanced trees need not.8. How would you check balance after inserting a node into a BST?Update heights and balance information while walking back up the insertion path; AVL trees use rotations when necessary.9. How would you return the first unbalanced node?During post-order traversal, return or record the first node whose child heights differ by more than one.10. Can we calculate height and diameter and balance in one traversal?Yes. Return height, diameter, and isBalanced together from every subtree.

## **11. Important connection: Diameter + Height + Balance**

These three problems use almost the same post-order tree-DP pattern.

| Problem              | Information returned by each subtree |
| -------------------- | ------------------------------------ |
| Binary Tree Diameter | Height + Diameter                    |
| Height Balanced Tree | Height + Balance status              |
| Combined solution    | Height + Diameter + Balance status   |

You can solve all three in one traversal:

```javascript
function analyzeTree(root) {
  function dfs(node) {
    if (!node) {
      return {
        height: -1,
        diameter: 0,
        isBalanced: true,
      };
    }

    const left = dfs(node.left);
    const right = dfs(node.right);

    const height = 1 + Math.max(left.height, right.height);

    const diameter = Math.max(
      left.height + right.height + 2,
      left.diameter,
      right.diameter,
    );

    const isBalanced =
      left.isBalanced &&
      right.isBalanced &&
      Math.abs(left.height - right.height) <= 1;

    return {
      height,
      diameter,
      isBalanced,
    };
  }

  return dfs(root);
}
```

**Complexity:** O(N) time and O(H) auxiliary recursion space.

The key concept to remember for senior interviews is **post-order tree DP**: calculate information from the children, combine it at the current node, and return the result to the parent.
