# **Binary Tree Diameter – JavaScript DSA Interview Preparation**

Your implementation is **correct and optimal**. You are using a post-order DFS approach that calculates the height and diameter of each subtree in a single traversal.

This is an important binary tree interview problem because it tests your understanding of:

- Depth First Search (DFS).
- Tree height and depth.
- Post-order traversal.
- Recursion and bottom-up calculations.
- Optimizing repeated tree traversals.

## **1. Problem Statement**

Given the root of a binary tree, find the diameter of the tree.

The **diameter** is the length of the longest path between any two nodes in the tree.

Important:

- The path does not need to pass through the root.
- The diameter is measured in the number of edges, not nodes.
- The path can pass through any node in the tree.

## **2. Input**

Your example creates this binary tree:

```plaintext
             1
           /   \
          3     2
         / \
        7   4
       /     \
      8       5
     /         \
    9           6
```

## **3. Output**

```javascript
6;
```

## **4. Explanation**

The longest path is:

```plaintext
9 → 8 → 7 → 3 → 4 → 5 → 6
```

There are 7 nodes and therefore 6 edges.

**Longest path (diameter)**

## **9**

## **8**

## **7**

## **3**

## **4**

## **5**

## **6**

# **6 edges**

The longest path passes through node `3`, not the root `1`.

## **5. Review your implementation**

Your code:

```javascript
class TreeInfo {
  constructor(diameter, height) {
    this.diameter = diameter;
    this.height = height;
  }
}

const diameterOfBinaryTree = (root) => {
  return getTreeInfo(root).diameter;
};

const getTreeInfo = (tree) => {
  if (!tree) {
    return new TreeInfo(0, 0);
  }

  let leftTreeInfo = getTreeInfo(tree.left);
  let rightTreeInfo = getTreeInfo(tree.right);

  let longestPathThroughRoot = leftTreeInfo.height + rightTreeInfo.height;

  let maximumDiameterSoFar = Math.max(
    leftTreeInfo.diameter,
    rightTreeInfo.diameter,
  );

  let currentDiameter = Math.max(longestPathThroughRoot, maximumDiameterSoFar);

  let currentHeight = 1 + Math.max(leftTreeInfo.height, rightTreeInfo.height);

  return new TreeInfo(currentDiameter, currentHeight);
};
```

### **What you did correctly**

1. Used post-order traversal: Left → Right → Root.
2. Calculated the left and right subtree heights.
3. Calculated the longest path passing through the current node.
4. Compared that path with the maximum diameter of both subtrees.
5. Returned both height and diameter to the parent node.

**No logical errors in your implementation.**

One small improvement: use `const` instead of `let` because these variables are not reassigned.

## **6. Understand the mathematical logic**

There are two important calculations.

**A. Calculate the height**

\\[ Height(node)=1+\max(Height(left),Height(right)) \\]

**B. Calculate the diameter**

\\[ Diameter(node)=\max \begin{cases} Height(left)+Height(right)\\\ Diameter(left)\\\ Diameter(right) \end{cases} \\]

Why do we calculate all three?

Because the longest path can be:

1. Completely inside the left subtree.
2. Completely inside the right subtree.
3. Passing through the current node.

We need the maximum of all three.

## **7. Optimized implementation**

Your implementation is already optimal. Here is a slightly cleaner version using plain objects instead of a separate class.

```javascript
function diameterOfBinaryTree(root) {
  function getTreeInfo(node) {
    if (!node) {
      return { height: 0, diameter: 0 };
    }

    const left = getTreeInfo(node.left);
    const right = getTreeInfo(node.right);

    const height = 1 + Math.max(left.height, right.height);

    const diameter = Math.max(
      left.height + right.height,
      left.diameter,
      right.diameter,
    );

    return { height, diameter };
  }

  return getTreeInfo(root).diameter;
}
```

The advantage is that the implementation is shorter while preserving exactly the same logic.

## **8. Dry run**

Input:

```plaintext
             1
           /   \
          3     2
         / \
        7   4
       /     \
      8       5
     /         \
    9           6
```

Remember: DFS calculates the information for children before calculating the parent.

### **Step 1: Leftmost subtree**

Node `9`:

```javascript
height = 1;
diameter = 0;
```

Node `8`:

```javascript
height = 1 + max(1, 0) = 2
diameter = max(1 + 0, 0, 0) = 1
```

Node `7`:

```javascript
height = 3;
diameter = 2;
```

### **Step 2: Right subtree of node 3**

Node `6`:

```javascript
height = 1;
diameter = 0;
```

Node `5`:

```javascript
height = 2;
diameter = 1;
```

Node `4`:

```javascript
height = 3;
diameter = 2;
```

### **Step 3: Calculate node 3**

At node `3`:

```javascript
left.height = 3;
right.height = 3;

left.diameter = 2;
right.diameter = 2;
```

Longest path through node `3`:

```javascript
3 + 3 = 6
```

Maximum existing subtree diameter:

```javascript
Math.max(2, 2) = 2
```

Therefore:

```javascript
diameter = Math.max(6, 2) = 6
height = 1 + Math.max(3, 3) = 4
```

### **Step 4: Calculate node 1**

At node `1`:

```javascript
left.height = 4;
right.height = 1;

left.diameter = 6;
right.diameter = 0;
```

Longest path through node `1`:

```javascript
4 + 1 = 5
```

Maximum existing subtree diameter:

```javascript
Math.max(6, 0) = 6
```

Therefore:

```javascript
diameter = Math.max(5, 6) = 6
```

Final output: 6

Notice that the diameter is found inside the left subtree, not through the root.

## **9. Time and Space Complexity**

Let:

- N = total number of nodes.
- H = height of the binary tree.

| Complexity      | Value    | Explanation                        |
| --------------- | -------- | ---------------------------------- |
| Time            | O(N)     | Each node is visited exactly once. |
| Auxiliary space | O(H)     | Recursive call stack.              |
| Balanced tree   | O(log N) | Tree height is logarithmic.        |
| Skewed tree     | O(N)     | Tree height can equal node count.  |

The returned objects also require temporary allocations, but the auxiliary working space remains O(H) for the recursive traversal.

## **10. Alternative approaches**

### **Approach A: Brute force – calculate height repeatedly**

For every node:

1. Calculate its left subtree height.
2. Calculate its right subtree height.
3. Calculate the diameter through that node.
4. Recursively calculate the diameter of its children.

```javascript
function diameterBruteForce(root) {
  if (!root) return 0;

  const leftHeight = getHeight(root.left);
  const rightHeight = getHeight(root.right);

  const throughRoot = leftHeight + rightHeight;

  return Math.max(
    throughRoot,
    diameterBruteForce(root.left),
    diameterBruteForce(root.right),
  );
}

function getHeight(node) {
  if (!node) return 0;

  return 1 + Math.max(getHeight(node.left), getHeight(node.right));
}
```

Complexity:

- Balanced tree: O(N log N).
- Worst-case skewed tree: O(N²).
- Auxiliary space: O(H).

**Why is it inefficient?**

The same subtree heights are calculated repeatedly.

### **Approach B: Optimized post-order DFS**

Your approach:

- Calculate height once per node.
- Calculate diameter using the already calculated child information.
- Return both values to the parent.

Complexity:

- Time: O(N).
- Auxiliary space: O(H).

Recommended approach

# **11. Important interview follow-ups**

These are useful variations to practice after understanding the original problem.

### **1. Return diameter in number of nodes instead of edges**

For a non-empty tree:

\\[ DiameterNodes = DiameterEdges + 1 \\]

For an empty tree, return `0`.

```javascript
function diameterInNodes(root) {
  if (!root) return 0;

  function dfs(node) {
    if (!node) return { height: 0, diameter: 0 };

    const left = dfs(node.left);
    const right = dfs(node.right);

    return {
      height: 1 + Math.max(left.height, right.height),
      diameter: Math.max(
        left.height + right.height + 1,
        left.diameter,
        right.diameter,
      ),
    };
  }

  return dfs(root).diameter;
}
```

### **2. Return the actual longest path**

Instead of returning only the diameter, return the actual nodes forming the longest path.

For your example:

```javascript
[9, 8, 7, 3, 4, 5, 6];
```

One approach is to maintain the deepest node and its parent while traversing, then reconstruct the path through the diameter's center node.

### **3. Find the maximum diameter and the node where it occurs**

Maintain an additional variable:

```javascript
let diameterNode = null;
```

Whenever the current node produces a diameter larger than the existing maximum, update:

```javascript
diameterNode = node;
```

Return:

```javascript
{
  (diameter, diameterNode);
}
```

This identifies the node through which the longest path passes.

### **4. Handle a completely skewed binary tree**

Example:

```plaintext
1
 \
  2
   \
    3
     \
      4
       \
        5
```

Output:

```javascript
4;
```

The diameter equals the number of edges.

Your recursive implementation works logically, but a sufficiently deep tree can cause a JavaScript call-stack overflow.

For very deep trees, consider iterative post-order traversal.

### **5. Find the diameter of an N-ary tree**

Instead of two children, each node can have multiple children.

The two largest child heights determine the longest path through that node.

```javascript
function diameterNaryTree(root) {
  let diameter = 0;

  function dfs(node) {
    if (!node) return 0;

    let largest = 0;
    let secondLargest = 0;

    for (const child of node.children) {
      const height = dfs(child);

      if (height > largest) {
        secondLargest = largest;
        largest = height;
      } else if (height > secondLargest) {
        secondLargest = height;
      }
    }

    diameter = Math.max(diameter, largest + secondLargest);

    return largest + 1;
  }

  dfs(root);
  return diameter;
}
```

Complexity: O(N) time, O(H) recursive stack.

### **6. Find the diameter using iterative post-order traversal**

Use a stack and a Map to store the calculated height of each node.

```javascript
function diameterIterative(root) {
  if (!root) return 0;

  const stack = [[root, false]];
  const heights = new Map();

  let diameter = 0;

  while (stack.length) {
    const [node, visited] = stack.pop();

    if (!visited) {
      stack.push([node, true]);

      if (node.right) stack.push([node.right, false]);
      if (node.left) stack.push([node.left, false]);
    } else {
      const leftHeight = heights.get(node.left) || 0;
      const rightHeight = heights.get(node.right) || 0;

      diameter = Math.max(diameter, leftHeight + rightHeight);

      heights.set(node, 1 + Math.max(leftHeight, rightHeight));
    }
  }

  return diameter;
}
```

Complexity:

- Time: O(N).
- Space: O(N) for the stack and height Map in the worst case.

This avoids recursive call-stack overflow.

# **12. Edge cases to test**

| Input                          | Expected diameter (edges) |
| ------------------------------ | ------------------------- |
| `null`                         | 0                         |
| Single node                    | 0                         |
| Two connected nodes            | 1                         |
| Three-node balanced tree       | 2                         |
| Left-skewed tree with 5 nodes  | 4                         |
| Right-skewed tree with 5 nodes | 4                         |
| Balanced tree with 7 nodes     | 4                         |
| Your example                   | 6                         |

# **13. Senior-level interview questions**

1. Why is post-order traversal required for this solution?
2. Why do we return both height and diameter?
3. Can the diameter pass through a node other than the root?
4. Why does the brute-force implementation become O(N²) for a skewed tree?
5. What is the difference between diameter measured in edges and diameter measured in nodes?
6. How would you reconstruct the actual longest path?
7. How would you implement this without recursion?
8. How would you adapt the algorithm for an N-ary tree?
9. Can a tree have multiple paths with the same maximum diameter?
10. How would you calculate diameter if nodes have weighted edges?

**Important interview takeaway:** This problem demonstrates a common tree DP pattern: return information from child subtrees and combine it at the parent. The same pattern appears in maximum path sum, balanced binary tree, subtree height, and several other tree problems.

# **Binary Tree Diameter – 10 Senior-Level Interview Follow-ups**

Let's go through all 10 questions with explanations, JavaScript implementations, examples, and complexity analysis.

## **1. Why is post-order traversal required for this solution?**

**Answer:** Because we need the height of the left and right subtrees before calculating the diameter through the current node.

Post-order traversal follows:

```plaintext
Left → Right → Root
```

Consider:

```plaintext
        1
       / \
      2   3
     / \
    4   5
```

To calculate the diameter at node `1`, we need:

```javascript
leftHeight = 2;
rightHeight = 1;

diameter = leftHeight + rightHeight;
// 3
```

We cannot calculate the diameter at node `1` until we know the heights of both child subtrees.

[Preorder, Inorder and Postorder Traversal using Recursion](https://images.openai.com/static-rsc-4/cNLtML0XNMrUw6TgWIrfWnuencE_xg4OGm0am06WZrVOQw5qQ1pdeizzFAAT9xyK2bXcvFKIBTHZ6pglB0bi6uoRrEG1exJ2ymrDZ8CWTzr-8bftwes0mO6iwK3sOG01XkI784V3dDZPlMiENLa12dZSDZjsv4J4-O3VvqLFe6s?purpose=inline)

[enjoyalgorithms.com](https://www.enjoyalgorithms.com/blog/binary-tree-traversals-preorder-inorder-postorder/?utm_source=chatgpt.com)

**Why not pre-order?**

Pre-order visits the root before its children, so the required child heights are not available yet.

**Why not in-order?**

In-order visits the root between its children. It is possible to design a solution using other traversal strategies, but post-order naturally supports bottom-up tree calculations.

**Interview takeaway:** Whenever a parent calculation depends on information returned by its children, post-order DFS is a natural choice.

## **2. Why do we return both height and diameter?**

**Answer:** Because the parent node needs two different pieces of information from each child subtree.

- `height`: helps calculate the longest path passing through the parent.
- `diameter`: tells us the longest path already found inside that subtree.

Consider:

```plaintext
        1
       / \
      2   3
     /
    4
```

At node `1`:

```javascript
left.height = 2;
right.height = 1;

left.diameter = 1;
right.diameter = 0;
```

There are three possibilities:

```javascript
const throughRoot = left.height + right.height;

const leftDiameter = left.diameter;

const rightDiameter = right.diameter;

const diameter = Math.max(throughRoot, leftDiameter, rightDiameter);
```

The result is:

```javascript
Math.max(3, 1, 0); // 3
```

The return object:

```javascript
{
  height: 3,
  diameter: 3
}
```

**Can we avoid returning both?**

Yes. We can maintain a global or outer `diameter` variable and return only height.

```javascript
function diameterOfBinaryTree(root) {
  let diameter = 0;

  function height(node) {
    if (!node) return 0;

    const left = height(node.left);
    const right = height(node.right);

    diameter = Math.max(diameter, left + right);

    return 1 + Math.max(left, right);
  }

  height(root);

  return diameter;
}
```

This is equally efficient.

- Time: O(N).
- Auxiliary space: O(H).

**Interview takeaway:** Returning multiple values is useful when parent nodes need several pieces of information. An outer variable is another valid approach when only one global result is needed.

## **3. Can the diameter pass through a node other than the root?**

**Answer: Yes. The diameter can pass through any node in the tree.**

Consider:

```plaintext
             1
           /   \
          3     2
         / \
        7   4
       /     \
      8       5
     /         \
    9           6
```

The longest path is:

```plaintext
9 → 8 → 7 → 3 → 4 → 5 → 6
```

The diameter passes through node `3`, not node `1`.

This is why we calculate the diameter for every node:

\\[ D(node)=\max( D(left), D(right), H(left)+H(right) ) \\]

The answer is the maximum diameter found anywhere in the tree.

[How To Calculate Diameter of Binary Tree?](https://images.openai.com/static-rsc-4/gkrEzKVLlKZ-HNwiWyLzbbpnvMfQL92UC6aOZpPYffTj39gHNYbm_Tot4wrsVv1B6NG7AEF8utU2Jck7vyL1tUlDCEIWijdQ3zFttbqvXlAiJWwS4meh-6OYDIVFCT74B8lMdgBogb6UyzNHhzqS8LFlpPrT81nIWpj7ShX3EB0?purpose=inline)

[codingzap.com](https://codingzap.com/diameter-of-binary-tree/?utm_source=chatgpt.com)

**Interview takeaway:** Never assume the root is part of the longest path.

## **4. Why does the brute-force implementation become O(N²) for a skewed tree?**

Consider this brute-force implementation:

```javascript
function diameterBruteForce(root) {
  if (!root) return 0;

  const leftHeight = getHeight(root.left);
  const rightHeight = getHeight(root.right);

  return Math.max(
    leftHeight + rightHeight,
    diameterBruteForce(root.left),
    diameterBruteForce(root.right),
  );
}

function getHeight(node) {
  if (!node) return 0;

  return 1 + Math.max(getHeight(node.left), getHeight(node.right));
}
```

Consider a skewed tree:

```plaintext
1
 \
  2
   \
    3
     \
      4
       \
        5
```

At each node, `getHeight()` traverses the remaining subtree.

| Node | Nodes visited by height calculation |
| ---- | ----------------------------------- |
| 1    | 4                                   |
| 2    | 3                                   |
| 3    | 2                                   |
| 4    | 1                                   |
| 5    | 0                                   |

Total:

\\[ 4+3+2+1+0 \\]

For N nodes:

\\[ (N-1)+(N-2)+...+1 \\]

\\[ = \frac{N(N-1)}{2} \\]

Therefore:

- Time: O(N²).
- Auxiliary space: O(N) due to recursion.

**Optimized solution:** Calculate height and diameter together in one post-order traversal. Each node is visited once.

- Time: O(N).
- Auxiliary space: O(H).

## **5. What is the difference between diameter measured in edges and diameter measured in nodes?**

Consider:

```plaintext
1 → 2 → 3 → 4
```

There are:

- 4 nodes.
- 3 edges.

**Diameter comparison**

# **1**

# **2**

# **3**

# **4**

# **3**

**Edges**

# **4**

**Nodes**

For a non-empty tree:

\\[ Diameter\_{nodes}=Diameter\_{edges}+1 \\]

Your original implementation measures diameter in edges because:

```javascript
left.height + right.height;
```

And the base case is:

```javascript
if (!node) return { height: 0, diameter: 0 };
```

**Important edge case:** An empty tree has diameter zero under both conventions. A single-node tree has zero edges but one node.

## **6. How would you reconstruct the actual longest path?**

**Answer:** Maintain the deepest node on each side of the node that produces the maximum diameter.

We need:

1. The maximum diameter.
2. The node where that diameter passes.
3. The deepest leaf in the left subtree.
4. The deepest leaf in the right subtree.

Then reconstruct the path by walking through parent pointers.

### **JavaScript implementation**

```javascript
function diameterWithPath(root) {
  if (!root) {
    return { diameter: 0, path: [] };
  }

  const parent = new Map();

  let maxDiameter = 0;
  let diameterNode = null;

  function dfs(node) {
    if (!node) {
      return { height: 0, deepestNode: null };
    }

    const left = dfs(node.left);
    const right = dfs(node.right);

    if (node.left) parent.set(node.left, node);
    if (node.right) parent.set(node.right, node);

    const currentDiameter = left.height + right.height;

    if (currentDiameter > maxDiameter) {
      maxDiameter = currentDiameter;
      diameterNode = node;
    }

    return {
      height: 1 + Math.max(left.height, right.height),
      deepestNode:
        left.height >= right.height
          ? left.deepestNode || node
          : right.deepestNode || node,
    };
  }

  dfs(root);

  // Find the deepest node in each direction.
  function deepestLeaf(node) {
    if (!node) return null;

    if (!node.left && !node.right) return node;

    const left = deepestLeaf(node.left);
    const right = deepestLeaf(node.right);

    return getDepth(left) >= getDepth(right) ? left : right;
  }

  function getDepth(node) {
    let depth = 0;

    while (node) {
      depth++;
      node = parent.get(node);
    }

    return depth;
  }

  const leftLeaf = deepestLeaf(diameterNode.left);
  const rightLeaf = deepestLeaf(diameterNode.right);

  function pathToAncestor(node, ancestor) {
    const path = [];

    while (node && node !== ancestor) {
      path.push(node);
      node = parent.get(node);
    }

    if (ancestor) path.push(ancestor);

    return path;
  }

  const leftPath = leftLeaf
    ? pathToAncestor(leftLeaf, diameterNode)
    : [diameterNode];

  const rightPath = rightLeaf ? pathToAncestor(rightLeaf, diameterNode) : [];

  return {
    diameter: maxDiameter,
    path: [...leftPath, ...rightPath.reverse()].map((node) => node.val),
  };
}
```

**Note:** This version uses an additional traversal to find the deepest leaves. Its time complexity is O(N), and auxiliary space is O(N) because of the parent Map.

Example output:

```javascript
{
  diameter: 6,
  path: [9, 8, 7, 3, 4, 5, 6]
}
```

**Interview takeaway:** The key is to store enough information during traversal to reconstruct the path, rather than only returning its length.

## **7. How would you implement this without recursion?**

**Answer:** Use iterative post-order DFS with an explicit stack.

The stack stores:

```javascript
[node, visited];
```

- `visited = false`: process the children first.
- `visited = true`: both children have been processed; calculate the current node's height and diameter.

### **JavaScript implementation**

```javascript
function diameterIterative(root) {
  if (!root) return 0;

  const stack = [[root, false]];
  const heights = new Map();

  let diameter = 0;

  while (stack.length > 0) {
    const [node, visited] = stack.pop();

    if (!visited) {
      stack.push([node, true]);

      if (node.right) {
        stack.push([node.right, false]);
      }

      if (node.left) {
        stack.push([node.left, false]);
      }
    } else {
      const leftHeight = heights.get(node.left) || 0;
      const rightHeight = heights.get(node.right) || 0;

      diameter = Math.max(diameter, leftHeight + rightHeight);

      heights.set(node, 1 + Math.max(leftHeight, rightHeight));
    }
  }

  return diameter;
}
```

### **Complexity**

| Metric                | Complexity      |
| --------------------- | --------------- |
| Time                  | O(N)            |
| Stack space           | O(N) worst case |
| Height Map            | O(N)            |
| Total auxiliary space | O(N)            |

**Why use this?**

JavaScript has a finite call-stack limit. A sufficiently deep tree can cause a stack overflow with recursive DFS.

The iterative version uses heap memory instead of recursive calls.

## **8. How would you adapt the algorithm for an N-ary tree?**

In a binary tree, each node has at most two children.

An N-ary tree can have any number of children.

For example:

```plaintext
             A
          /  |  \
         B   C   D
        / \      |
       E   F     G
```

The longest path through a node is formed by the two deepest child subtrees.

**Key idea:** Find the largest and second-largest child heights.

### **JavaScript implementation**

```javascript
function diameterNaryTree(root) {
  let diameter = 0;

  function dfs(node) {
    if (!node) return 0;

    let largest = 0;
    let secondLargest = 0;

    for (const child of node.children) {
      const height = dfs(child);

      if (height > largest) {
        secondLargest = largest;
        largest = height;
      } else if (height > secondLargest) {
        secondLargest = height;
      }
    }

    diameter = Math.max(diameter, largest + secondLargest);

    return largest + 1;
  }

  dfs(root);

  return diameter;
}
```

Complexity:

- Time: O(N).
- Auxiliary space: O(H).

**Interview takeaway:** For a tree with many children, the longest path through a node uses its two deepest child branches.

## **9. Can a tree have multiple paths with the same maximum diameter?**

**Answer: Yes.**

Consider:

```plaintext
        1
       / \
      2   3
     /     \
    4       5
```

There are two paths:

```plaintext
4 → 2 → 1 → 3 → 5
```

In this particular tree, the path is unique. But a tree can have multiple longest paths.

For example:

```plaintext
          1
         / \
        2   3
       /     \
      4       5
     /         \
    6           7
```

The longest path is unique here as well. To see multiple longest paths, consider a balanced tree:

```plaintext
          1
        /   \
       2     3
      / \   / \
     4   5 6   7
```

All four paths between opposite-side leaves have diameter 4:

```plaintext
4 → 2 → 1 → 3 → 6
4 → 2 → 1 → 3 → 7
5 → 2 → 1 → 3 → 6
5 → 2 → 1 → 3 → 7
```

To collect all maximum paths, instead of replacing the path when a new maximum is found, maintain a collection:

```javascript
if (currentDiameter > maxDiameter) {
  maxDiameter = currentDiameter;
  paths = [currentPath];
} else if (currentDiameter === maxDiameter) {
  paths.push(currentPath);
}
```

For production code, be aware that the number of maximum paths can be large. Output space must account for all returned paths.

**Interview takeaway:** Returning one maximum path and returning every maximum path are different requirements.

## **10. How would you calculate diameter if nodes have weighted edges?**

Now assume every edge has a weight.

The diameter is the **maximum sum of edge weights along any path**.

Example:

```plaintext
        A
       / \
    5 /   \ 2
     B     C
    /       \
  10         8
  /           \
 D             E
```

Possible paths:

```plaintext
D → B → A → C → E

10 + 5 + 2 + 8 = 25
```

The weighted diameter is `25`.

### **JavaScript implementation**

Assume each node has children represented as `{ node, weight }`.

```javascript
function weightedTreeDiameter(root) {
  let diameter = 0;

  function dfs(node) {
    if (!node) return 0;

    let largest = 0;
    let secondLargest = 0;

    for (const edge of node.children) {
      const pathWeight = edge.weight + dfs(edge.node);

      if (pathWeight > largest) {
        secondLargest = largest;
        largest = pathWeight;
      } else if (pathWeight > secondLargest) {
        secondLargest = pathWeight;
      }
    }

    diameter = Math.max(diameter, largest + secondLargest);

    return largest;
  }

  dfs(root);

  return diameter;
}
```

**Important assumption:** This implementation assumes non-negative edge weights. For negative weights, the problem definition needs to specify whether a path must contain at least one edge. The recurrence must then account for negative path sums rather than treating zero as an automatically valid branch.

Complexity:

- Time: O(N).
- Auxiliary space: O(H).

# **Final revision – 10 questions**

| #   | Interview question              | Main concept                 |
| --- | ------------------------------- | ---------------------------- |
| 1   | Why post-order?                 | Bottom-up calculation        |
| 2   | Why return height and diameter? | Multiple subtree information |
| 3   | Can diameter avoid the root?    | Any-node path                |
| 4   | Why O(N²) brute force?          | Repeated subtree traversal   |
| 5   | Edges vs nodes?                 | Diameter definition          |
| 6   | Reconstruct longest path?       | Parent pointers              |
| 7   | Avoid recursion?                | Iterative post-order         |
| 8   | N-ary tree?                     | Two largest child heights    |
| 9   | Multiple maximum paths?         | Tie handling                 |
| 10  | Weighted edges?                 | Maximum path weight          |

## **Additional problems to practice**

These problems use similar tree-DP patterns:

1. **Maximum Path Sum in Binary Tree** – calculate the maximum sum path.
2. **Balanced Binary Tree** – calculate height while checking balance.
3. **Binary Tree Maximum Path Sum** – LeetCode 124.
4. **Height of Binary Tree** – recursive and iterative DFS.
5. **Largest Independent Set in a Tree** – tree DP with multiple states.

**Most important senior interview concept:** Don't just memorize the diameter formula. Understand how each node receives information from its children and combines that information to produce a result for its parent. That bottom-up reasoning is reusable across many tree problems.
