# **Depth First Search (DFS)**

Your implementation is **correct**. You have implemented DFS using **recursive pre-order traversal**.

Let's review it and understand the different DFS approaches, their complexity, and common senior interview follow-ups.

## **1. Problem Statement**

Given a binary tree, implement Depth First Search (DFS) and return an array containing the values of the nodes in traversal order.

DFS explores one branch as deeply as possible before backtracking.

For this problem, we use **pre-order traversal**:

1. Visit the current node.
2. Traverse the left subtree.
3. Traverse the right subtree.

## **2. Input**

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

## **3. Output**

```javascript
[1, 2, 4, 5, 3, 7];
```

## **4. Explanation**

Traversal sequence:

1. Visit `1`.
2. Go left and visit `2`.
3. Go left and visit `4`.
4. Node `4` has no children, so backtrack to `2`.
5. Visit `5`.
6. Backtrack to `1`.
7. Go right and visit `3`.
8. Visit `7`.

**DFS traversal order**

# **1**

Step 1

# **2**

Step 2

# **4**

Step 3

# **5**

Step 4

# **3**

Step 5

# **7**

Step 6

Root → left subtree → right subtree

## **5. Review your implementation**

Your code:

```javascript
const depthFirstSearch = (tree) => {
  const finalArray = [];
  depthFirstSearchHelper(tree, finalArray);
  return finalArray;
};

const depthFirstSearchHelper = (tree, array) => {
  if (!tree) return;

  array.push(tree.value);

  depthFirstSearchHelper(tree.left, array);
  depthFirstSearchHelper(tree.right, array);
};
```

**What you did correctly:**

- Correctly handle an empty node using `if (!tree) return`.
- Visit the current node before its children.
- Recursively traverse left and right.
- Reuse the same output array instead of creating arrays at every recursive call.

Your driver code also produces the expected result.

One minor observation:

```javascript
console.log("DFS: ", depthFirstSearch(tree, 12));
```

The second argument `12` is unnecessary because your function accepts only one argument.

Use:

```javascript
console.log("DFS: ", depthFirstSearch(tree));
```

## **6. Alternative DFS approaches**

There are three common binary-tree DFS traversal orders.

### **A. Pre-order: Root → Left → Right**

Your implementation

```javascript
function preOrderDFS(root) {
  const result = [];

  function traverse(node) {
    if (!node) return;

    result.push(node.value);
    traverse(node.left);
    traverse(node.right);
  }

  traverse(root);
  return result;
}
```

Output:

```javascript
[1, 2, 4, 5, 3, 7];
```

### **B. In-order: Left → Root → Right**

```javascript
function inOrderDFS(root) {
  const result = [];

  function traverse(node) {
    if (!node) return;

    traverse(node.left);
    result.push(node.value);
    traverse(node.right);
  }

  traverse(root);
  return result;
}
```

Output:

```javascript
[4, 2, 5, 1, 3, 7];
```

**Important:** In-order traversal of a BST with the appropriate ordering produces values in sorted order.

### **C. Post-order: Left → Right → Root**

```javascript
function postOrderDFS(root) {
  const result = [];

  function traverse(node) {
    if (!node) return;

    traverse(node.left);
    traverse(node.right);
    result.push(node.value);
  }

  traverse(root);
  return result;
}
```

Output:

```javascript
[4, 5, 2, 7, 3, 1];
```

### **Comparison**

| Traversal  | Order             | Output          |
| ---------- | ----------------- | --------------- |
| Pre-order  | Root, Left, Right | `[1,2,4,5,3,7]` |
| In-order   | Left, Root, Right | `[4,2,5,1,3,7]` |
| Post-order | Left, Right, Root | `[4,5,2,7,3,1]` |

## **7. Iterative DFS using a Stack**

Recursion internally uses the call stack. We can implement DFS explicitly using a JavaScript array as a stack.

```javascript
function depthFirstSearchIterative(root) {
  if (!root) return [];

  const result = [];
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    result.push(node.value);

    // Push right first because stack follows LIFO.
    if (node.right) {
      stack.push(node.right);
    }

    if (node.left) {
      stack.push(node.left);
    }
  }

  return result;
}
```

Output:

```javascript
[1, 2, 4, 5, 3, 7];
```

**Why push right before left?**

A stack follows Last In, First Out (LIFO).

If we push right first and left second, the left node is processed first.

**Stack example**

Push right, then left

LIFO

Stack (top shown first)

**2** — next to process

3

Node 2 is popped before node 3, preserving pre-order DFS.

**Complexity:**

- Time: O(N)
- Space: O(H) average for a balanced tree; O(N) worst case for a highly skewed tree.

## **8. Time and Space Complexity**

Let:

- N = number of nodes.
- H = height of the tree.

| Approach      | Time | Auxiliary space |
| ------------- | ---- | --------------- |
| Recursive DFS | O(N) | O(H)            |
| Iterative DFS | O(N) | O(H)            |

The output array requires an additional O(N) space in both implementations.

For a balanced binary tree, H = O(log N). For a completely skewed tree, H = O(N).

## **9. Important edge cases**

| Input tree                | Expected output    |
| ------------------------- | ------------------ |
| `null`                    | `[]`               |
| Single node `1`           | `[1]`              |
| Root with left child `2`  | `[1, 2]`           |
| Root with right child `3` | `[1, 3]`           |
| Left-skewed tree          | Root-to-leaf order |
| Right-skewed tree         | Root-to-leaf order |

## **10. Senior interview follow-up questions**

Here are 15 useful variations to practice:

1. Implement DFS without recursion.
2. Implement DFS using recursion but without a global or external result array.
3. Return the maximum depth of a binary tree using DFS.
4. Find the minimum depth of a binary tree.
5. Find whether a given value exists in a binary tree.
6. Return the path from root to a target node.
7. Find the sum of all nodes using DFS.
8. Find the maximum sum from root to leaf.
9. Count leaf nodes using DFS.
10. Find whether two binary trees are identical.
11. Perform DFS on a graph with cycle detection.
12. Implement DFS for an N-ary tree.
13. Find all paths from root to leaf.
14. Detect a cycle in a directed graph using DFS.
15. Handle a very deep tree without causing a JavaScript call-stack overflow.

**Important interview distinction:**

- DFS explores depth first, typically using recursion or a stack.
- BFS explores level by level, typically using a queue.
- Pre-order, in-order, and post-order are DFS traversal orders for binary trees.

Your recursive implementation is already a clean, correct solution. The next important step is mastering iterative DFS and graph DFS, especially cycle detection and visited-node management.

# **Depth First Search (DFS) — 15 Advanced Interview Variations**

We'll use JavaScript and the same binary-tree structure throughout:

```javascript
class BinaryTree {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

const tree = new BinaryTree(1);

tree.left = new BinaryTree(2);
tree.right = new BinaryTree(3);

tree.left.left = new BinaryTree(4);
tree.left.right = new BinaryTree(5);
tree.right.right = new BinaryTree(7);
```

Tree structure:

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

Expected pre-order DFS:

```javascript
[1, 2, 4, 5, 3, 7];
```

## **1. Implement DFS without recursion**

**Problem Statement:** Traverse a binary tree using DFS without using recursive function calls.

**Input**

The example tree above.

**Output**

```javascript
[1, 2, 4, 5, 3, 7];
```

**Explanation**

Recursion uses the JavaScript call stack internally. We can replace it with an explicit stack.

Since a stack follows LIFO (Last In, First Out), push the right child before the left child.

```javascript
function depthFirstSearch(root) {
  if (!root) return [];

  const result = [];
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    result.push(node.value);

    if (node.right) {
      stack.push(node.right);
    }

    if (node.left) {
      stack.push(node.left);
    }
  }

  return result;
}

console.log(depthFirstSearch(tree));
// [1, 2, 4, 5, 3, 7]
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H) average for a balanced tree, O(N) worst case.
- Output space: O(N).

**Interview follow-up:** How would you implement iterative in-order and post-order traversal? They require different stack handling.

## **2. Implement DFS using recursion without a global or external result array**

**Problem Statement:** Return DFS traversal values without passing a result array as an argument.

**Input**

The example tree.

**Output**

```javascript
[1, 2, 4, 5, 3, 7];
```

**Explanation**

Each recursive call returns its own array. The parent combines the results.

```javascript
function depthFirstSearch(root) {
  if (!root) return [];

  const left = depthFirstSearch(root.left);
  const right = depthFirstSearch(root.right);

  return [root.value, ...left, ...right];
}

console.log(depthFirstSearch(tree));
```

**Complexity:**

- Time: O(N) for the traversal, but array spreading and repeated copying can make this implementation O(N²) in a highly skewed tree.
- Space: O(N) for returned arrays, plus recursion stack O(H).

**More efficient alternative:**

Use a recursive generator. It produces values lazily without repeatedly building intermediate arrays.

```javascript
function* depthFirstSearch(root) {
  if (!root) return;

  yield root.value;

  yield* depthFirstSearch(root.left);
  yield* depthFirstSearch(root.right);
}

console.log([...depthFirstSearch(tree)]);
```

- Time: O(N)
- Auxiliary traversal space: O(H), excluding the collected output.
- Advantage: Supports lazy iteration and early termination.

## **3. Return the maximum depth of a binary tree using DFS**

**Problem Statement:** Find the maximum number of nodes along a root-to-leaf path.

**Input**

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

**Output**

```javascript
3;
```

**Explanation**

The longest paths are:

```plaintext
1 → 2 → 4
1 → 2 → 5
1 → 3 → 7
```

Each contains three nodes.

At every node, calculate the maximum depth of its children and add one for the current node.

```javascript
function maxDepth(root) {
  if (!root) return 0;

  const leftDepth = maxDepth(root.left);
  const rightDepth = maxDepth(root.right);

  return 1 + Math.max(leftDepth, rightDepth);
}

console.log(maxDepth(tree)); // 3
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H)

**Alternative: Iterative DFS**

```javascript
function maxDepthIterative(root) {
  if (!root) return 0;

  let maximum = 0;
  const stack = [{ node: root, depth: 1 }];

  while (stack.length > 0) {
    const { node, depth } = stack.pop();

    maximum = Math.max(maximum, depth);

    if (node.left) {
      stack.push({ node: node.left, depth: depth + 1 });
    }

    if (node.right) {
      stack.push({ node: node.right, depth: depth + 1 });
    }
  }

  return maximum;
}
```

## **4. Find the minimum depth of a binary tree**

**Problem Statement:** Find the minimum number of nodes from the root to the nearest leaf.

**Input**

```plaintext
        1
       / \
      2   3
     /
    4
```

**Output**

```javascript
2;
```

**Explanation**

The nearest leaf is node `3`.

Path:

```plaintext
1 → 3
```

A common mistake is to return the minimum of the left and right depths without checking for missing children.

If a node has only one child, that child must be followed because the node itself is not a leaf.

```javascript
function minDepth(root) {
  if (!root) return 0;

  if (!root.left && !root.right) {
    return 1;
  }

  if (!root.left) {
    return 1 + minDepth(root.right);
  }

  if (!root.right) {
    return 1 + minDepth(root.left);
  }

  return 1 + Math.min(minDepth(root.left), minDepth(root.right));
}
```

**Complexity:**

- Time: O(N) worst case.
- Auxiliary space: O(H).

**Alternative:** BFS can stop as soon as it finds the first leaf, making it useful when the nearest leaf is shallow.

## **5. Find whether a given value exists in a binary tree**

**Problem Statement:** Search for a target value using DFS and return `true` if it exists; otherwise, return `false`.

**Input**

```javascript
target = 5;
```

**Output**

```javascript
true;
```

**Explanation**

Visit each node until the target is found. We can stop immediately rather than traversing the entire tree.

```javascript
function containsValue(root, target) {
  if (!root) return false;

  if (root.value === target) {
    return true;
  }

  return containsValue(root.left, target) || containsValue(root.right, target);
}

console.log(containsValue(tree, 5)); // true
console.log(containsValue(tree, 10)); // false
```

**Complexity:**

- Time: O(N) worst case; best case O(1).
- Auxiliary space: O(H).

**Alternative: Iterative DFS**

```javascript
function containsValueIterative(root, target) {
  if (!root) return false;

  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    if (node.value === target) return true;

    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }

  return false;
}
```

## **6. Return the path from root to a target node**

**Problem Statement:** Return the sequence of node values from the root to the target node.

**Input**

```javascript
target = 5;
```

**Output**

```javascript
[1, 2, 5];
```

**Explanation**

Use backtracking:

1. Add the current node to the path.
2. Search the left subtree.
3. Search the right subtree.
4. If neither subtree contains the target, remove the current node.

```javascript
function findPath(root, target) {
  const path = [];

  function dfs(node) {
    if (!node) return false;

    path.push(node.value);

    if (node.value === target) {
      return true;
    }

    if (dfs(node.left) || dfs(node.right)) {
      return true;
    }

    path.pop();
    return false;
  }

  return dfs(root) ? path : [];
}

console.log(findPath(tree, 5));
// [1, 2, 5]
```

**Complexity:**

- Time: O(N) worst case.
- Auxiliary space: O(H), excluding the returned path.

**Important duplicate-value consideration:**

If multiple nodes contain the same value, this implementation returns the first matching node in DFS order.

For an unambiguous target, pass a node reference and compare using:

```javascript
node === targetNode;
```

This is especially important in trees containing duplicate values.

**Alternative: Iterative DFS**

Store the parent of each visited node in a `Map`, then reconstruct the path when the target is found. This avoids recursive calls but uses O(N) additional space.

## **7. Find the sum of all nodes using DFS**

**Problem Statement:** Calculate the sum of all node values in a binary tree.

**Input**

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

**Output**

```javascript
22;
```

**Explanation**

Add every node's value:

```plaintext
1 + 2 + 3 + 4 + 5 + 7 = 22
```

```javascript
function sumOfNodes(root) {
  if (!root) return 0;

  return root.value + sumOfNodes(root.left) + sumOfNodes(root.right);
}

console.log(sumOfNodes(tree)); // 22
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H)

**Alternative: Iterative DFS**

```javascript
function sumOfNodesIterative(root) {
  if (!root) return 0;

  let sum = 0;
  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    sum += node.value;

    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }

  return sum;
}
```

## **8. Find the maximum sum from root to leaf**

**Problem Statement:** Find the maximum sum of node values along any root-to-leaf path.

**Input**

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

**Output**

```javascript
11;
```

**Explanation**

Calculate the possible root-to-leaf paths:

| Path      | Sum |
| --------- | --- |
| 1 → 2 → 4 | 7   |
| 1 → 2 → 5 | 8   |
| 1 → 3 → 7 | 11  |

The maximum sum is `11`.

```javascript
function maxRootToLeafSum(root) {
  if (!root) return -Infinity;

  if (!root.left && !root.right) {
    return root.value;
  }

  return (
    root.value +
    Math.max(maxRootToLeafSum(root.left), maxRootToLeafSum(root.right))
  );
}

console.log(maxRootToLeafSum(tree)); // 11
```

**Why return&#x20;**`-Infinity`**&#x20;for a null node?**

It prevents a missing child from incorrectly being treated as a valid path with sum zero. This matters when the tree contains negative values.

For an empty tree, this implementation returns `-Infinity`; you can instead validate the root and return `null` if that better matches the application's API.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H)

**Senior follow-up:** Return the actual maximum-sum path, not just its sum. You can maintain the current path and copy it whenever a better leaf sum is found.

## **9. Count leaf nodes using DFS**

**Problem Statement:** Count the number of leaf nodes in a binary tree.

A leaf node is a node that has neither a left nor a right child.

**Input**

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

**Output**

```javascript
3;
```

**Explanation**

The leaf nodes are:

```plaintext
4, 5, 7
```

```javascript
function countLeafNodes(root) {
  if (!root) return 0;

  if (!root.left && !root.right) {
    return 1;
  }

  return countLeafNodes(root.left) + countLeafNodes(root.right);
}

console.log(countLeafNodes(tree)); // 3
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H)

**Alternative:** Iterative DFS with a stack and a counter. Increment the counter whenever the popped node has no children.

## **10. Find whether two binary trees are identical**

**Problem Statement:** Given two binary trees, determine whether they have exactly the same structure and node values.

**Input**

```plaintext
Tree A:        Tree B:

    1              1
   / \            / \
  2   3          2   3
```

**Output**

```javascript
true;
```

**Explanation**

Two trees are identical if:

1. Both nodes are null, or
2. Both nodes exist and have equal values.
3. Their left subtrees are identical.
4. Their right subtrees are identical.

```javascript
function areIdentical(root1, root2) {
  if (!root1 && !root2) return true;

  if (!root1 || !root2) return false;

  if (root1.value !== root2.value) {
    return false;
  }

  return (
    areIdentical(root1.left, root2.left) &&
    areIdentical(root1.right, root2.right)
  );
}
```

**Example**

```javascript
const treeA = new BinaryTree(1);
treeA.left = new BinaryTree(2);
treeA.right = new BinaryTree(3);

const treeB = new BinaryTree(1);
treeB.left = new BinaryTree(2);
treeB.right = new BinaryTree(3);

console.log(areIdentical(treeA, treeB)); // true
```

**Complexity:**

- Time: O(N) when both trees have N nodes.
- Auxiliary space: O(H) for the recursive call stack.

**Interview follow-up:** How would you check whether one tree is a subtree of another? One approach is to traverse the larger tree and compare candidate subtrees using this function.

## **11. Perform DFS on a graph with cycle detection**

**Problem Statement:** Traverse an undirected graph using DFS and detect whether a cycle exists.

**Input**

```plaintext
    1 ----- 2
    |       |
    |       |
    4 ----- 3
```

**Output**

```javascript
true;
```

**Explanation**

In an undirected graph, if we visit an already-visited neighbor that is not the current node's parent, we have detected a cycle.

We maintain:

- `visited`: nodes already visited.
- `parent`: the node from which we reached the current node.

```javascript
function hasUndirectedCycle(graph) {
  const visited = new Set();

  function dfs(node, parent) {
    visited.add(node);

    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor, node)) return true;
      } else if (neighbor !== parent) {
        return true;
      }
    }

    return false;
  }

  for (const node of graph.keys()) {
    if (!visited.has(node)) {
      if (dfs(node, null)) return true;
    }
  }

  return false;
}
```

**Example**

```javascript
const graph = new Map([
  [1, [2, 4]],
  [2, [1, 3]],
  [3, [2, 4]],
  [4, [1, 3]],
]);

console.log(hasUndirectedCycle(graph)); // true
```

**Complexity:**

- Time: O(V + E)
- Space: O(V), including visited and recursion stack.

Here V is the number of vertices and E is the number of edges.

**Important:** This parent-node approach assumes a simple undirected graph without parallel edges. For a multigraph, track parent edge IDs rather than just parent vertices.

## **12. Implement DFS for an N-ary tree**

**Problem Statement:** Implement DFS for a tree where each node can have any number of children.

Unlike a binary tree, an N-ary tree has a `children` array.

**Input**

```plaintext
          1
       /  |  \
      2   3   4
     / \      |
    5   6     7
```

**Output**

```javascript
[1, 2, 5, 6, 3, 4, 7];
```

**Explanation**

Visit the current node, then recursively visit each child from left to right.

```javascript
class NaryNode {
  constructor(value) {
    this.value = value;
    this.children = [];
  }
}

function naryDFS(root) {
  const result = [];

  function traverse(node) {
    if (!node) return;

    result.push(node.value);

    for (const child of node.children) {
      traverse(child);
    }
  }

  traverse(root);
  return result;
}
```

**Example**

```javascript
const root = new NaryNode(1);

const node2 = new NaryNode(2);
const node3 = new NaryNode(3);
const node4 = new NaryNode(4);

root.children = [node2, node3, node4];

node2.children = [new NaryNode(5), new NaryNode(6)];

node4.children = [new NaryNode(7)];

console.log(naryDFS(root));
// [1, 2, 5, 6, 3, 4, 7]
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H), excluding output.

**Iterative alternative:**

```javascript
function naryDFSIterative(root) {
  if (!root) return [];

  const result = [];
  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    result.push(node.value);

    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }

  return result;
}
```

We push children in reverse order to preserve left-to-right traversal.

## **13. Find all paths from root to leaf**

**Problem Statement:** Return every path from the root node to a leaf node.

**Input**

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

**Output**

```javascript
[
  [1, 2, 4],
  [1, 2, 5],
  [1, 3, 7],
];
```

**Explanation**

Use backtracking:

1. Add the current node to the path.
2. If it is a leaf, save a copy of the path.
3. Otherwise, explore its children.
4. Remove the current node before returning.

```javascript
function findAllRootToLeafPaths(root) {
  const result = [];
  const path = [];

  function dfs(node) {
    if (!node) return;

    path.push(node.value);

    if (!node.left && !node.right) {
      result.push([...path]);
    } else {
      dfs(node.left);
      dfs(node.right);
    }

    path.pop();
  }

  dfs(root);

  return result;
}

console.log(findAllRootToLeafPaths(tree));
```

**Why use&#x20;**`[...path]`**?**

Because `path` is shared and modified during backtracking. Copying preserves each completed path independently.

**Complexity:**

- Time: O(N + total number of values copied into paths).
- Auxiliary space: O(H) for the current path and recursion stack.
- Output space: Depends on the number and lengths of root-to-leaf paths.

For a highly branching tree, the output itself can be large.

**Senior follow-up:** Return only paths whose sum equals a target.

```javascript
function findPathsWithSum(root, target) {
  const result = [];
  const path = [];

  function dfs(node, remaining) {
    if (!node) return;

    path.push(node.value);
    remaining -= node.value;

    if (!node.left && !node.right) {
      if (remaining === 0) {
        result.push([...path]);
      }
    } else {
      dfs(node.left, remaining);
      dfs(node.right, remaining);
    }

    path.pop();
  }

  dfs(root, target);
  return result;
}

console.log(findPathsWithSum(tree, 7));
// [[1, 2, 4]]
```

## **14. Detect a cycle in a directed graph using DFS**

**Problem Statement:** Determine whether a directed graph contains a cycle.

**Input**

```plaintext
1 → 2 → 3
    ↑   |
    └───┘
```

**Output**

```javascript
true;
```

**Explanation**

For directed graphs, a visited set alone is not enough.

We need three states for each node:

| State | Meaning                  |
| ----- | ------------------------ |
| 0     | Not visited              |
| 1     | Currently being explored |
| 2     | Fully explored           |

If DFS reaches a node with state `1`, it has reached a node already on the current DFS path. This means a directed cycle exists.

```javascript
function hasDirectedCycle(graph) {
  const state = new Map();

  function dfs(node) {
    state.set(node, 1);

    for (const neighbor of graph.get(node) || []) {
      const neighborState = state.get(neighbor) || 0;

      if (neighborState === 1) {
        return true;
      }

      if (neighborState === 0 && dfs(neighbor)) {
        return true;
      }
    }

    state.set(node, 2);
    return false;
  }

  for (const node of graph.keys()) {
    if ((state.get(node) || 0) === 0) {
      if (dfs(node)) return true;
    }
  }

  return false;
}
```

**Example**

```javascript
const graph = new Map([
  [1, [2]],
  [2, [3]],
  [3, [2]],
]);

console.log(hasDirectedCycle(graph)); // true
```

**Complexity:**

- Time: O(V + E)
- Space: O(V), including state storage and recursion stack.

### **Important interview distinction**

| Undirected graph                               | Directed graph                           |
| ---------------------------------------------- | ---------------------------------------- |
| Track visited nodes and parent                 | Track three DFS states                   |
| Visited neighbor other than parent means cycle | Neighbor in current DFS path means cycle |
| Parent tracking                                | Recursion-stack tracking                 |

**Real-world applications:**

- Detecting circular dependencies in module imports.
- Detecting dependency cycles in build systems.
- Detecting circular task dependencies.
- Validating directed workflows.

## **15. Handle a very deep tree without causing a JavaScript call-stack overflow**

**Problem Statement:** Traverse a very deep tree without recursive function calls.

**Why is this important?**

JavaScript has a finite call stack. A sufficiently deep recursive tree can throw:

```plaintext
RangeError: Maximum call stack size exceeded
```

For example, a linked-list-shaped tree:

```plaintext
1
 \
  2
   \
    3
     \
      4
       \
        ...
```

Recursive DFS uses one function call per level, so its call stack grows with tree height.

**Solution: Iterative DFS using an explicit stack**

```javascript
function depthFirstSearch(root) {
  if (!root) return [];

  const result = [];
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    result.push(node.value);

    if (node.right) {
      stack.push(node.right);
    }

    if (node.left) {
      stack.push(node.left);
    }
  }

  return result;
}
```

**Example: Create a deep tree**

```javascript
const root = new BinaryTree(1);
let current = root;

for (let i = 2; i <= 100000; i++) {
  current.right = new BinaryTree(i);
  current = current.right;
}

const result = depthFirstSearch(root);

console.log(result.length); // 100000
```

The iterative version avoids recursive call-stack growth.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H) for a single-branch tree.
- Output space: O(N).

**Important:** An explicit stack does not eliminate memory usage. It moves traversal state from the JavaScript call stack into a data structure that you manage. This avoids the call-stack limit, but memory is still O(H).

For extremely large datasets, consider processing nodes incrementally and sending results to a consumer rather than storing every value in one output array.

# **Final interview revision**

## **1. Binary tree DFS patterns**

| Problem                  | Main technique                    |
| ------------------------ | --------------------------------- |
| DFS traversal            | Pre-order / in-order / post-order |
| Maximum depth            | `1 + Math.max(left, right)`       |
| Minimum depth            | Handle missing children           |
| Search value             | Early return                      |
| Root-to-target path      | Backtracking                      |
| Sum of nodes             | Recursive aggregation             |
| Maximum root-to-leaf sum | Recursive maximum                 |
| Count leaves             | Leaf condition                    |
| Identical trees          | Compare corresponding nodes       |
| All root-to-leaf paths   | Backtracking + path copy          |

## **2. Graph DFS patterns**

| Problem          | Main technique   |
| ---------------- | ---------------- |
| Graph traversal  | Visited Set      |
| Undirected cycle | Visited + parent |
| Directed cycle   | Three-state DFS  |
| N-ary tree       | Iterate children |
| Deep tree        | Explicit stack   |

## **3. DFS vs BFS**

| Feature                           | DFS               | BFS                        |
| --------------------------------- | ----------------- | -------------------------- |
| Data structure                    | Stack             | Queue                      |
| Traversal                         | Depth first       | Level by level             |
| Shortest path in unweighted graph | Not guaranteed    | Guaranteed                 |
| Tree maximum depth                | DFS works         | BFS works                  |
| Tree minimum depth                | DFS works         | BFS can stop at first leaf |
| Cycle detection                   | Common approach   | Also possible              |
| Memory                            | O(H) for tree DFS | O(W) for tree BFS          |

Here H is tree height and W is maximum tree width.

## **4. Important senior-level interview questions**

These are especially useful beyond the standard implementations:

1. How do you avoid revisiting nodes in a graph?
2. Why is a `visited` Set required for graph DFS but not necessarily for a tree?
3. Why does directed cycle detection need three states?
4. How do you reconstruct a path after DFS?
5. How do you implement DFS with early termination?
6. How do you handle duplicate node values?
7. How do you avoid stack overflow for deeply nested structures?
8. How do you detect cycles in object graphs?
9. How do you perform DFS on a graph with disconnected components?
10. How do you implement iterative post-order traversal?

**My recommendation for interview practice:** Focus particularly on iterative DFS, backtracking, graph cycle detection, and path reconstruction. These patterns appear repeatedly in tree, graph, dependency-management, and frontend data-structure problems.

# **DFS — 10 Senior-Level Interview Questions and Answers**

These questions cover important DFS concepts used in binary trees, graphs, JavaScript object traversal, dependency resolution, and large data structures.

We'll use JavaScript implementations and practical examples.

## **1. How do you avoid revisiting nodes in a graph?**

**Problem Statement:** Implement DFS on a graph where multiple nodes can point to the same node. Ensure each node is visited only once.

**Input**

```plaintext
    1
   / \
  2   3
   \ /
    4
```

**Output**

```javascript
[1, 2, 4, 3];
```

**Explanation**

A graph can contain multiple paths to the same node.

Without tracking visited nodes:

- Node `4` might be visited multiple times.
- A cyclic graph might cause infinite traversal.

Use a JavaScript `Set` to track visited nodes.

```javascript
function dfs(graph, start) {
  const visited = new Set();
  const result = [];

  function traverse(node) {
    if (visited.has(node)) return;

    visited.add(node);
    result.push(node);

    for (const neighbor of graph.get(node) || []) {
      traverse(neighbor);
    }
  }

  traverse(start);

  return result;
}
```

**Example**

```javascript
const graph = new Map([
  [1, [2, 3]],
  [2, [4]],
  [3, [4]],
  [4, [1]],
]);

console.log(dfs(graph, 1));
// [1, 2, 4, 3]
```

**Complexity:**

- Time: O(V + E)
- Space: O(V)

**Senior interview insight:**

Mark a node as visited before exploring its neighbors.

```javascript
visited.add(node);
```

If you mark it after exploring neighbors, cycles can cause infinite recursion.

## **2. Why is a&#x20;**`visited`**&#x20;Set required for graph DFS but not necessarily for a tree?**

**Problem Statement:** Explain why graph traversal generally needs a visited set, whereas ordinary tree traversal does not.

**Explanation**

A tree has these structural properties:

- One root (for a rooted tree).
- Every non-root node has exactly one parent.
- No cycles.
- Exactly one path from the root to each reachable node.

A graph does not necessarily have these properties.

**Tree**

[A Trip to Binary Tree Traversal. It’s just me trying to explain how to… | by Leo Lin (leocantthinkofaname) | Medium](https://images.openai.com/static-rsc-4/wePbmvlPvmL49JrvX7PnhEXz9dpVUNfp9PTFPUCCgsrFlRZ5rYpXxZ5_Axje_26Vo8FmUKtApgsoapVDbXXT1NUH5kw2Nb9GUlt-KK_wYxlfeDHfPKFYK9-GRxc69JV2hLqLgimgxT458_glK99cicuukZiVaJFGCl-yqdFYCQQ?purpose=inline)

No cycles

**Graph**

[4 Special Graphs in Graph Theory with Examples | by Dr. Caleb M. Bowyer | Medium](https://images.openai.com/static-rsc-4/UcaFVF9ImTZHqtDZSdCHYN4hqLAip15AFat87oSDI-vr_r4PQ_uPGL1rXvx0Xs8G0zM0-TcRL_x2DwQKlzySFY8PFCw2DxF7NaVTpj7GD_bZTHDepZkjYCSTtyDdYsQDdxvR_OUQrc8cR6bz9TH9MJ0SuHwVWJ99MMzYM7OlHx8?purpose=inline)

May contain cycles

**Tree DFS without visited**

```javascript
function treeDFS(node, result = []) {
  if (!node) return result;

  result.push(node.value);

  treeDFS(node.left, result);
  treeDFS(node.right, result);

  return result;
}
```

**Graph DFS with visited**

```javascript
function graphDFS(graph, start) {
  const visited = new Set();
  const result = [];

  function traverse(node) {
    if (visited.has(node)) return;

    visited.add(node);
    result.push(node);

    for (const neighbor of graph.get(node) || []) {
      traverse(neighbor);
    }
  }

  traverse(start);

  return result;
}
```

**Important exception:** If a structure called a tree contains shared child references or cycles, it is no longer a conventional tree. You should consider visited tracking.

## **3. Why does directed cycle detection need three states?**

**Problem Statement:** Detect a cycle in a directed graph using DFS.

**Explanation**

A simple `visited` Set cannot distinguish between:

- A node currently being explored.
- A node that was explored completely in a previous branch.

We need three states:

0

**Unvisited**

Not explored yet

1

**Visiting**

Currently in DFS path

2

**Visited**

Fully explored

If we encounter a node in state `1`, we have found a back edge and therefore a directed cycle.

**Implementation**

```javascript
function hasCycle(graph) {
  const state = new Map();

  function dfs(node) {
    state.set(node, 1);

    for (const neighbor of graph.get(node) || []) {
      const neighborState = state.get(neighbor) || 0;

      if (neighborState === 1) {
        return true;
      }

      if (neighborState === 0 && dfs(neighbor)) {
        return true;
      }
    }

    state.set(node, 2);

    return false;
  }

  for (const node of graph.keys()) {
    if ((state.get(node) || 0) === 0) {
      if (dfs(node)) return true;
    }
  }

  return false;
}
```

**Example**

```javascript
const graph = new Map([
  [1, [2]],
  [2, [3]],
  [3, [2]],
]);

console.log(hasCycle(graph)); // true
```

**Complexity:**

- Time: O(V + E)
- Space: O(V)

**Senior interview insight:** This is the same principle used in detecting circular dependencies in module systems and build tools.

## **4. How do you reconstruct a path after DFS?**

**Problem Statement:** Given a graph, find a path from a starting node to a target node.

**Input**

```plaintext
1 → 2 → 4
 \       ↑
  → 3 ───┘
```

Start: `1`

Target: `4`

**Output**

```javascript
[1, 2, 4];
```

**Explanation**

Maintain a `parent` Map.

Whenever DFS discovers a node, record the node from which it was reached.

Once the target is found, follow parent references backwards.

```javascript
function findPath(graph, start, target) {
  const visited = new Set();
  const parent = new Map();

  function dfs(node) {
    if (node === target) return true;

    visited.add(node);

    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        parent.set(neighbor, node);

        if (dfs(neighbor)) {
          return true;
        }
      }
    }

    return false;
  }

  if (!dfs(start)) return [];

  const path = [];

  let current = target;

  while (current !== undefined) {
    path.push(current);

    if (current === start) break;

    current = parent.get(current);
  }

  return path.reverse();
}
```

**Example**

```javascript
const graph = new Map([
  [1, [2, 3]],
  [2, [4]],
  [3, [4]],
  [4, []],
]);

console.log(findPath(graph, 1, 4));
// [1, 2, 4]
```

**Complexity:**

- Time: O(V + E)
- Space: O(V)

**Important:** DFS returns a valid path, but it does not guarantee the shortest path. For the shortest path in an unweighted graph, use BFS.

## **5. How do you implement DFS with early termination?**

**Problem Statement:** Search for a target node and stop immediately when it is found.

**Input**

```javascript
target = 5;
```

**Output**

```javascript
true;
```

**Explanation**

Instead of traversing the entire tree, return immediately when the target is found.

```javascript
function searchDFS(root, target) {
  if (!root) return false;

  if (root.value === target) {
    return true;
  }

  return searchDFS(root.left, target) || searchDFS(root.right, target);
}
```

**Why does this work?**

JavaScript's `||` operator uses short-circuit evaluation.

If the left subtree returns `true`, the right subtree is not explored.

**Iterative implementation**

```javascript
function searchDFSIterative(root, target) {
  if (!root) return false;

  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    if (node.value === target) {
      return true;
    }

    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }

  return false;
}
```

**Complexity:**

- Best-case time: O(1)
- Worst-case time: O(N)
- Auxiliary space: O(H) for recursion or O(N) worst case for the explicit stack.

**Senior interview follow-up:** How would you cancel a long-running DFS? Pass an `AbortSignal` or cancellation flag and check it periodically during traversal.

## **6. How do you handle duplicate node values?**

**Problem Statement:** Search for a particular node when multiple nodes have the same value.

**Input**

```plaintext
       1
      / \
     2   2
    /     \
   5       5
```

Suppose the target is the right-side node containing `5`.

**Explanation**

Comparing values is not enough:

```javascript
node.value === target;
```

Both nodes contain `5`.

Instead, compare node references:

```javascript
node === targetNode;
```

**Implementation**

```javascript
function findNode(root, targetNode) {
  if (!root) return false;

  if (root === targetNode) {
    return true;
  }

  return findNode(root.left, targetNode) || findNode(root.right, targetNode);
}
```

**Example**

```javascript
const root = new BinaryTree(1);

root.left = new BinaryTree(2);
root.right = new BinaryTree(2);

root.left.left = new BinaryTree(5);
root.right.right = new BinaryTree(5);

const targetNode = root.right.right;

console.log(findNode(root, targetNode)); // true
```

**Alternative:** If nodes have unique IDs, compare IDs instead of values.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H)

**Senior interview insight:** Distinguish between node identity and node value. This is important when handling duplicate records, graph entities, and object references.

## **7. How do you avoid stack overflow for deeply nested structures?**

**Problem Statement:** Traverse a deeply nested tree or object without relying on recursive calls.

**Explanation**

Recursive DFS consumes JavaScript call-stack space.

For a deeply nested structure, recursion may throw:

```plaintext
RangeError: Maximum call stack size exceeded
```

Use an explicit stack instead.

**Implementation**

```javascript
function iterativeDFS(root) {
  if (!root) return [];

  const result = [];
  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    result.push(node.value);

    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }

  return result;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H) for a tree.
- Output space: O(N).

**Alternative: Generator**

Generators can provide lazy traversal, which avoids building the complete output array:

```javascript
function* dfs(root) {
  const stack = root ? [root] : [];

  while (stack.length) {
    const node = stack.pop();

    yield node.value;

    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
}
```

Usage:

```javascript
for (const value of dfs(tree)) {
  console.log(value);

  if (value === 5) break;
}
```

This is useful when processing large trees or when the consumer may stop early.

## **8. How do you detect cycles in object graphs?**

**Problem Statement:** Given a nested JavaScript object, detect whether it contains a circular reference.

**Input**

```javascript
const obj = {
  name: "Node A",
  child: {
    name: "Node B",
  },
};

obj.child.parent = obj;
```

**Output**

```javascript
true;
```

**Explanation**

The object references itself indirectly:

```plaintext
obj → child → parent → obj
```

Use a `WeakSet` to track objects on the current DFS path.

Why use the current path instead of a global visited set?

Because a shared reference is not necessarily a cycle.

For example:

```javascript
const shared = { value: 10 };

const data = {
  left: shared,
  right: shared,
};
```

This contains a shared object, but no circular reference.

**Implementation**

```javascript
function hasCircularReference(root) {
  const active = new WeakSet();

  function dfs(value) {
    if (value === null || typeof value !== "object") {
      return false;
    }

    if (active.has(value)) {
      return true;
    }

    active.add(value);

    for (const key of Object.keys(value)) {
      if (dfs(value[key])) {
        return true;
      }
    }

    active.delete(value);

    return false;
  }

  return dfs(root);
}
```

**Example**

```javascript
const obj = {
  name: "Node A",
  child: {
    name: "Node B",
  },
};

obj.child.parent = obj;

console.log(hasCircularReference(obj)); // true
```

**Complexity:**

- Time: O(V + E), assuming ordinary enumerable object properties.
- Space: O(D) for the active recursion path, where D is maximum nesting depth.

**Important limitations:**

- This example follows enumerable string-keyed own properties.
- It does not inspect symbol keys or non-enumerable properties.
- It does not traverse `Map` or `Set` entries.
- Getters may execute when their values are accessed.

For arbitrary object graphs, use an explicit stack with enter/exit events to avoid recursion depth limits.

## **9. How do you perform DFS on a graph with disconnected components?**

**Problem Statement:** Traverse every vertex in a graph, even when some vertices cannot be reached from the starting vertex.

**Input**

```plaintext
Component 1:       Component 2:

  1 → 2               4 → 5
      ↓
      3

Isolated: 6
```

**Output**

One possible DFS order:

```javascript
[1, 2, 3, 4, 5, 6];
```

**Explanation**

A DFS starting from node `1` only visits nodes reachable from `1`.

To cover all components:

1. Iterate through every graph vertex.
2. If it is unvisited, start a new DFS.
3. Continue until all vertices are visited.

```javascript
function dfsAllComponents(graph) {
  const visited = new Set();
  const result = [];

  function dfs(node) {
    visited.add(node);
    result.push(node);

    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      }
    }
  }

  for (const node of graph.keys()) {
    if (!visited.has(node)) {
      dfs(node);
    }
  }

  return result;
}
```

**Example**

```javascript
const graph = new Map([
  [1, [2]],
  [2, [3]],
  [3, []],
  [4, [5]],
  [5, []],
  [6, []],
]);

console.log(dfsAllComponents(graph));
// [1, 2, 3, 4, 5, 6]
```

**Complexity:**

- Time: O(V + E)
- Space: O(V)

**Senior interview insight:** This pattern is useful for:

- Finding connected components.
- Network analysis.
- Dependency graphs.
- Detecting cycles in all graph components.
- Finding isolated entities.

## **10. How do you implement iterative post-order traversal?**

**Problem Statement:** Implement post-order DFS without recursion.

Post-order means:

1. Traverse left subtree.
2. Traverse right subtree.
3. Visit root.

**Input**

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   7
```

**Output**

```javascript
[4, 5, 2, 7, 3, 1];
```

**Approach 1: Two stacks**

This is one of the easiest iterative solutions to understand.

```javascript
function postOrderDFS(root) {
  if (!root) return [];

  const stack1 = [root];
  const stack2 = [];
  const result = [];

  while (stack1.length) {
    const node = stack1.pop();

    stack2.push(node);

    if (node.left) {
      stack1.push(node.left);
    }

    if (node.right) {
      stack1.push(node.right);
    }
  }

  while (stack2.length) {
    result.push(stack2.pop().value);
  }

  return result;
}
```

**Why does this work?**

The first stack generates a root-right-left-like reverse processing order. The second stack reverses that order into left-right-root.

**Complexity:**

- Time: O(N)
- Space: O(N)

**Approach 2: One stack**

A more advanced approach uses one stack and tracks the previously processed node.

```javascript
function postOrderDFSOneStack(root) {
  const result = [];
  const stack = [];

  let current = root;
  let lastVisited = null;

  while (current || stack.length) {
    if (current) {
      stack.push(current);
      current = current.left;
    } else {
      const peek = stack[stack.length - 1];

      if (peek.right && lastVisited !== peek.right) {
        current = peek.right;
      } else {
        result.push(peek.value);
        lastVisited = stack.pop();
      }
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(H) for the traversal stack.
- Output space: O(N).

**When to use which?**

| Approach   | Advantage                          | Trade-off            |
| ---------- | ---------------------------------- | -------------------- |
| Two stacks | Easier to understand and implement | O(N) auxiliary space |
| One stack  | More memory-efficient              | More complex logic   |

# **Final revision: 10 questions at a glance**

| #   | Interview question           | Key concept                     |
| --- | ---------------------------- | ------------------------------- |
| 1   | Avoid revisiting graph nodes | `visited` Set                   |
| 2   | Tree vs graph visited        | Structural properties           |
| 3   | Directed cycle detection     | Three-state DFS                 |
| 4   | Reconstruct path             | Parent Map                      |
| 5   | Early termination            | Short-circuit return            |
| 6   | Duplicate values             | Object identity                 |
| 7   | Avoid stack overflow         | Iterative DFS                   |
| 8   | Object graph cycles          | `WeakSet` active path           |
| 9   | Disconnected graph           | DFS from every unvisited vertex |
| 10  | Iterative post-order         | One-stack or two-stack          |

## **What to master for senior JavaScript interviews**

I would prioritize these five patterns:

1. **Visited Set:** Graph traversal and duplicate processing prevention.
2. **Three-state DFS:** Directed cycle detection and dependency resolution.
3. **Backtracking:** Root-to-leaf paths and constraint-based searching.
4. **Parent Map:** Path reconstruction and graph navigation.
5. **Iterative DFS:** Deep structures, generators, and avoiding recursion limits.

One particularly important distinction: a global visited set is correct for graph traversal where each node should be processed once, while cycle detection in object graphs may require tracking only the active traversal path so that shared references are not incorrectly classified as cycles.
