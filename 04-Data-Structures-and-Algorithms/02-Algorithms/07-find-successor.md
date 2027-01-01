# **Find Successor in a Binary Tree – JavaScript Interview Explanation**

Your approach is logically correct for finding the next node in an inorder traversal, but there are a few important improvements.

The biggest issue is that your implementation stores the entire inorder traversal in an array and compares node values instead of node references.

Let's understand the problem and optimize it.

## **1. Problem Statement**

Given the root of a binary tree and a target node, find its **inorder successor**.

The inorder traversal follows:

```plaintext
Left → Root → Right
```

The inorder successor is the node visited immediately after the target node during inorder traversal.

If the target node is the last node in inorder traversal, return `null`.

**Important:** This problem is about a general binary tree, not necessarily a Binary Search Tree (BST).

## **2. Input**

Your tree:

Target node = 5

```javascript
const tree = new BinaryTree(1);

tree.left = new BinaryTree(2);
tree.right = new BinaryTree(3);

tree.left.left = new BinaryTree(4);
tree.left.right = new BinaryTree(5);

tree.left.left.left = new BinaryTree(6);

const targetNode = tree.left.right;
```

## **3. Output**

```plaintext
1
```

The inorder traversal is:

```plaintext
6 → 4 → 2 → 5 → 1 → 3
```

The node immediately after `5` is `1`.

Therefore, the successor is the node with value `1`.

## **4. Review of your implementation**

Your implementation:

```javascript
function findSuccessor(tree, targetNode) {
  let arr = [];

  inorderTraverse(tree, arr);

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === targetNode.val) {
      return arr[i + 1] || null;
    }
  }

  return null;
}

function inorderTraverse(tree, arr) {
  if (!tree) return;

  inorderTraverse(tree.left, arr);
  arr.push(tree.val);
  inorderTraverse(tree.right, arr);
}
```

### **What is good?**

- Correct inorder traversal.
- Correct traversal order.
- Handles an empty tree.
- Returns `null` if the target is not found.

### **Issues to improve**

**1. Comparing node values instead of node references**

```javascript
arr[i] === targetNode.val;
```

This can cause incorrect results when multiple nodes have the same value.

Instead, store node references:

```javascript
arr.push(tree);
```

Then compare:

```javascript
arr[i] === targetNode;
```

**2. Returning values instead of nodes**

The problem asks for the successor node.

Your implementation returns:

```javascript
arr[i + 1];
```

It should return the actual node reference.

**3. Using&#x20;**`|| null`

```javascript
return arr[i + 1] || null;
```

Prefer:

```javascript
return arr[i + 1] ?? null;
```

This avoids treating other falsy values as missing.

## **5. Approach 1: Inorder traversal using an array**

This is the simplest correction to your approach.

### **Implementation**

```javascript
function findSuccessor(tree, targetNode) {
  const nodes = [];

  function inorder(node) {
    if (!node) return;

    inorder(node.left);
    nodes.push(node);
    inorder(node.right);
  }

  inorder(tree);

  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i] === targetNode) {
      return nodes[i + 1] ?? null;
    }
  }

  return null;
}
```

### **Explanation**

1. Perform inorder traversal.
2. Store each node reference in an array.
3. Find the target node using reference equality.
4. Return the next node.
5. Return `null` if there is no successor.

**Complexity**

- Time: `O(N)`
- Space: `O(N)` for the traversal array, plus recursion stack.

This is a good baseline solution.

## **6. Approach 2: Inorder traversal without storing the entire array**

We can optimize the space complexity by tracking the previous visited node.

When the previous node is the target, the current node is its successor.

### **Implementation**

```javascript
function findSuccessor(tree, targetNode) {
  let previous = null;
  let successor = null;

  function inorder(node) {
    if (!node || successor) return;

    inorder(node.left);

    if (previous === targetNode) {
      successor = node;
      return;
    }

    previous = node;

    inorder(node.right);
  }

  inorder(tree);

  return successor;
}
```

### **Dry Run**

Inorder traversal:

```plaintext
6 → 4 → 2 → 5 → 1 → 3
```

| Current node | Previous node | Action                   |
| ------------ | ------------- | ------------------------ |
| 6            | null          | Update previous          |
| 4            | 6             | Update previous          |
| 2            | 4             | Update previous          |
| 5            | 2             | Update previous          |
| 1            | 5             | Target found as previous |
| 3            | -             | Already stopped          |

Result:

```javascript
BinaryTree { val: 1 }
```

### **Complexity**

- Time: `O(N)` worst case.
- Auxiliary space: `O(H)` recursion stack, where H is tree height.

This is better than storing all nodes.

## **7. Approach 3: Iterative inorder traversal using a stack**

For very deep trees, recursion can cause a JavaScript call-stack overflow.

An explicit stack avoids that limitation.

### **Implementation**

```javascript
function findSuccessor(tree, targetNode) {
  const stack = [];
  let current = tree;
  let previous = null;

  while (current || stack.length > 0) {
    // Traverse left subtree.
    while (current) {
      stack.push(current);
      current = current.left;
    }

    // Visit current node.
    current = stack.pop();

    if (previous === targetNode) {
      return current;
    }

    previous = current;

    // Traverse right subtree.
    current = current.right;
  }

  return null;
}
```

### **Explanation**

The stack simulates recursive inorder traversal.

1. Push nodes while moving left.
2. Pop a node and visit it.
3. Check whether the previously visited node is the target.
4. Move to the right subtree.
5. Stop immediately when the successor is found.

**Complexity**

- Time: `O(N)` worst case.
- Auxiliary space: `O(H)`.

Recommended general binary-tree solution

This is a strong interview solution because it avoids storing all nodes and avoids recursive call-stack limitations.

## **8. Approach 4: Parent pointers – O(1) auxiliary space**

If every node maintains a reference to its parent, we can find the successor without traversing the entire tree.

There are two cases.

**Case 1: Target has a right subtree**

The successor is the leftmost node in its right subtree.

**Case 2: Target does not have a right subtree**

Move upward through parent pointers until finding an ancestor where the target lies in that ancestor's left subtree.

### **Implementation**

```javascript
function findSuccessor(targetNode) {
  if (!targetNode) return null;

  // Case 1: Right subtree exists.
  if (targetNode.right) {
    let current = targetNode.right;

    while (current.left) {
      current = current.left;
    }

    return current;
  }

  // Case 2: Move upward.
  let current = targetNode;

  while (current.parent && current.parent.right === current) {
    current = current.parent;
  }

  return current.parent;
}
```

### **Example**

Consider:

```plaintext
       20
      /  \
    10    30
      \
      15
```

For target `15`:

- No right subtree.
- Move to parent `10`.
- `15` is the right child of `10`, so continue.
- Move to `20`.
- `10` is the left child of `20`.

Successor = `20`.

### **Complexity**

- Time: `O(H)`
- Auxiliary space: `O(1)`

**Important:** Your original `BinaryTree` class does not have parent references. You would need to add them when building the tree.

## **9. BST-specific optimization**

The problem description mentions BST, but your example is actually a general binary tree.

If the input is guaranteed to be a valid BST, and you have the target node's value rather than a parent pointer, you can use BST properties to find its successor.

For a BST:

- If the target has a right child, find the minimum node in the right subtree.
- Otherwise, search from the root for the smallest ancestor candidate greater than the target value.

```javascript
function findSuccessorBST(root, target) {
  if (!root || !target) return null;

  if (target.right) {
    let current = target.right;

    while (current.left) {
      current = current.left;
    }

    return current;
  }

  let successor = null;
  let current = root;

  while (current) {
    if (target.val < current.val) {
      successor = current;
      current = current.left;
    } else if (target.val > current.val) {
      current = current.right;
    } else {
      break;
    }
  }

  return successor;
}
```

This version assumes unique BST keys and that the target belongs to the tree.

- Time: `O(H)`
- Space: `O(1)`

## **10. Compare all approaches**

| Approach          | Time | Auxiliary space | Requirement            |
| ----------------- | ---- | --------------- | ---------------------- |
| Inorder + array   | O(N) | O(N)            | General binary tree    |
| Recursive inorder | O(N) | O(H)            | General binary tree    |
| Iterative inorder | O(N) | O(H)            | General binary tree    |
| Parent pointers   | O(H) | O(1)            | Parent references      |
| BST optimization  | O(H) | O(1)            | Valid BST, unique keys |

## **11. Senior-level interview follow-up questions**

1. Find the inorder predecessor instead of the successor.
2. Find the successor when duplicate node values exist.
3. Find the successor without parent pointers and without recursion.
4. Find the successor in a BST with duplicate keys.
5. Find the Kth successor of a given node.
6. Find the successor in a tree where nodes have multiple children.
7. Find the successor when the target node might not belong to the tree.
8. Find the successor of every node in one traversal.
9. Find the inorder successor in a BST that is modified frequently.
10. Find the successor using Morris inorder traversal with `O(1)` auxiliary space.

**My recommendation:** For your current example, learn Approach 3 (iterative inorder traversal). It works for a general binary tree, uses `O(H)` auxiliary space, and stops as soon as the successor is identified.

Remember: **Inorder successor is about node identity and traversal order, not necessarily the next greater value**, unless the tree is a valid BST.

# **Find Successor – 10 Advanced Binary Tree Interview Variations**

Before implementing these variations, remember one important distinction:

- **Binary tree:** Inorder successor depends on traversal order (`Left → Root → Right`).
- **Binary Search Tree (BST):** Inorder traversal also produces sorted values, so the successor is generally the next greater key.
- **Node identity:** Two nodes can have the same value but still be different nodes.

We will use JavaScript and return actual node references rather than just node values.

## **Common Binary Tree Node**

```javascript
class BinaryTree {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}
```

## **1. Find the inorder predecessor instead of the successor**

### **Problem Statement**

Find the node immediately before the target node in inorder traversal.

Inorder traversal:

```plaintext
Left → Root → Right
```

The predecessor is the node visited immediately before the target.

### **Input**

```plaintext
        1
       / \
      2   3
     / \
    4   5
   /
  6

Target = 5
```

Inorder traversal:

```plaintext
6 → 4 → 2 → 5 → 1 → 3
```

### **Output**

```plaintext
2
```

### **Approach: Iterative inorder traversal**

Maintain the previously visited node. When the current node is the target, return the previous node.

### **Implementation**

```javascript
function findPredecessor(root, targetNode) {
  const stack = [];
  let current = root;
  let previous = null;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    if (current === targetNode) {
      return previous;
    }

    previous = current;
    current = current.right;
  }

  return null;
}
```

### **Explanation**

Inorder traversal:

```plaintext
6 → 4 → 2 → 5 → 1 → 3
```

When node `5` is visited, the previous node is `2`.

Therefore, predecessor = `2`.

**Complexity**

- Time: `O(N)` worst case.
- Space: `O(H)` for the stack.

## **2. Find the successor when duplicate node values exist**

### **Problem Statement**

Find the inorder successor when multiple nodes have identical values.

Consider:

```plaintext
       10
      /  \
     5    15
    / \
   3   5
```

Inorder traversal:

```plaintext
3 → 5 → 5 → 10 → 15
```

Suppose the target is the second node containing `5`.

The successor should be `10`.

### **Important concept**

Never identify the target using:

```javascript
current.val === targetNode.val;
```

Instead, use:

```javascript
current === targetNode;
```

JavaScript object reference equality distinguishes two different nodes even when their values are identical.

### **Implementation**

```javascript
function findSuccessor(root, targetNode) {
  const stack = [];
  let current = root;
  let previous = null;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    if (previous === targetNode) {
      return current;
    }

    previous = current;
    current = current.right;
  }

  return null;
}
```

### **Test**

```javascript
const root = new BinaryTree(10);
root.left = new BinaryTree(5);
root.right = new BinaryTree(15);

root.left.left = new BinaryTree(3);
root.left.right = new BinaryTree(5);

const target = root.left.right;

console.log(findSuccessor(root, target)?.val); // 10
```

**Complexity**

- Time: `O(N)`
- Space: `O(H)`

## **3. Find the successor without parent pointers and without recursion**

### **Problem Statement**

Find the inorder successor in a general binary tree without:

- Parent pointers.
- Recursive function calls.
- Storing the complete inorder traversal.

### **Approach: Iterative DFS using a stack**

This is the same optimized technique used in Question 2.

### **Implementation**

```javascript
function findSuccessor(root, targetNode) {
  const stack = [];
  let current = root;
  let previous = null;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    if (previous === targetNode) {
      return current;
    }

    previous = current;
    current = current.right;
  }

  return null;
}
```

### **Why does it work?**

The stack simulates recursive inorder traversal.

1. Go as far left as possible.
2. Visit the node.
3. Check whether the previously visited node is the target.
4. Traverse the right subtree.

We stop immediately when the successor is found.

**Complexity**

- Time: `O(N)` worst case.
- Space: `O(H)`.

This is particularly useful for deep trees because it avoids JavaScript recursion limits.

## **4. Find the successor in a BST with duplicate keys**

### **Problem Statement**

Find the inorder successor when a BST allows duplicate values.

The important challenge is that comparing only node values may not uniquely identify a node.

Consider:

```plaintext
        10
       /  \
      5    15
     / \
    3   5
```

Inorder traversal:

```plaintext
3 → 5 → 5 → 10 → 15
```

Suppose the target is the second node containing `5`.

### **Output**

```plaintext
10
```

### **Approach**

For a BST with duplicate keys, the duplicate-placement policy must be defined:

- Duplicates always go left.
- Duplicates always go right.
- Duplicates can go on either side.

The simplest reliable solution when you have a target node reference is iterative inorder traversal.

```javascript
function findSuccessorBST(root, targetNode) {
  const stack = [];
  let current = root;
  let previous = null;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    if (previous === targetNode) {
      return current;
    }

    previous = current;
    current = current.right;
  }

  return null;
}
```

**Complexity**

- Time: `O(N)`
- Space: `O(H)`

### **Can we optimize this to O(H)?**

Yes, if nodes have parent pointers.

```javascript
function findSuccessorWithParent(target) {
  if (!target) return null;

  if (target.right) {
    let current = target.right;

    while (current.left) {
      current = current.left;
    }

    return current;
  }

  let current = target;

  while (current.parent && current.parent.right === current) {
    current = current.parent;
  }

  return current.parent;
}
```

This works with duplicate values because it uses node identity and structural relationships rather than comparing values.

- Time: `O(H)`
- Space: `O(1)`

**Senior interview point:** If duplicates are allowed, a BST search based only on `target.val` may be ambiguous. Use node references, parent relationships, or a composite unique key.

## **5. Find the Kth successor of a given node**

### **Problem Statement**

Find the Kth node after the target in inorder traversal.

For example:

```plaintext
Inorder traversal:

6 → 4 → 2 → 5 → 1 → 3
```

Target = `2`

| K   | Successor |
| --- | --------- |
| 1   | 5         |
| 2   | 1         |
| 3   | 3         |
| 4   | null      |

### **Implementation**

```javascript
function findKthSuccessor(root, targetNode, k) {
  if (!Number.isInteger(k) || k <= 0) {
    return null;
  }

  const stack = [];
  let current = root;
  let foundTarget = false;
  let count = 0;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    if (foundTarget) {
      count++;

      if (count === k) {
        return current;
      }
    }

    if (current === targetNode) {
      foundTarget = true;
    }

    current = current.right;
  }

  return null;
}
```

### **Explanation**

1. Perform iterative inorder traversal.
2. Find the target using reference equality.
3. Start counting nodes after the target.
4. Return the node when the count reaches `k`.
5. Return `null` if fewer than `k` successors exist.

### **Test**

```javascript
const root = new BinaryTree(1);

root.left = new BinaryTree(2);
root.right = new BinaryTree(3);

root.left.left = new BinaryTree(4);
root.left.right = new BinaryTree(5);

root.left.left.left = new BinaryTree(6);

const target = root.left.left; // Node 4

console.log(findKthSuccessor(root, target, 1)?.val); // 2
console.log(findKthSuccessor(root, target, 2)?.val); // 5
console.log(findKthSuccessor(root, target, 3)?.val); // 1
```

**Complexity**

- Time: `O(N)` worst case.
- Space: `O(H)`.

**Interview follow-up:** What if you need to find the 100th successor repeatedly? Consider maintaining an inorder sequence or using an order-statistics tree, depending on how frequently the tree changes.

## **6. Find the successor in a tree where nodes have multiple children**

### **Problem Statement**

Find the successor in a tree where each node can have multiple children.

Unlike binary trees, an n-ary tree does not have one universally accepted inorder traversal definition.

We must define the traversal first.

For this example, use the following generalized inorder convention:

1. Traverse the first child.
2. Visit the current node.
3. Traverse the remaining children from left to right.

### **Input**

```plaintext
          A
        / | \
       B  C  D
      / \
     E   F
```

Traversal:

```plaintext
E → B → F → A → C → D
```

Target = `B`

### **Output**

```plaintext
F
```

### **Implementation**

```javascript
class NaryNode {
  constructor(val) {
    this.val = val;
    this.children = [];
  }
}

function findNarySuccessor(root, target) {
  if (!root) return null;

  const stack = [
    {
      node: root,
      stage: 0,
      nextChild: 1,
    },
  ];

  let previous = null;

  while (stack.length > 0) {
    const frame = stack[stack.length - 1];
    const { node } = frame;

    // Stage 0: Traverse first child.
    if (frame.stage === 0) {
      frame.stage = 1;

      if (node.children.length > 0) {
        stack.push({
          node: node.children[0],
          stage: 0,
          nextChild: 1,
        });
      }

      continue;
    }

    // Stage 1: Visit current node.
    if (frame.stage === 1) {
      frame.stage = 2;

      if (previous === target) {
        return node;
      }

      previous = node;
      continue;
    }

    // Stage 2: Traverse remaining children.
    if (frame.nextChild < node.children.length) {
      const child = node.children[frame.nextChild++];

      stack.push({
        node: child,
        stage: 0,
        nextChild: 1,
      });

      continue;
    }

    stack.pop();
  }

  return null;
}
```

### **Test**

```javascript
const root = new NaryNode("A");

const b = new NaryNode("B");
const c = new NaryNode("C");
const d = new NaryNode("D");

root.children = [b, c, d];

b.children = [new NaryNode("E"), new NaryNode("F")];

console.log(findNarySuccessor(root, b)?.val); // F
```

**Complexity**

- Time: `O(N)`
- Space: `O(H)` for the traversal frames.

**Senior interview point:** Always clarify the traversal definition for an n-ary tree before implementing an inorder successor.

## **7. Find the successor when the target node might not belong to the tree**

### **Problem Statement**

The target node may be:

- Present in the tree.
- Not present in the tree.
- `null` or `undefined`.

We should return `null` if the target does not belong to the tree.

### **Input**

```javascript
const root = new BinaryTree(10);

root.left = new BinaryTree(5);
root.right = new BinaryTree(15);

const target = new BinaryTree(5);
```

Notice that `target` has the same value as `root.left`, but it is a different object.

### **Output**

```javascript
null;
```

### **Implementation**

```javascript
function findSuccessor(root, targetNode) {
  if (!root || !targetNode) return null;

  const stack = [];
  let current = root;
  let previous = null;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    if (previous === targetNode) {
      return current;
    }

    previous = current;
    current = current.right;
  }

  return null;
}
```

### **Why does this work?**

We compare:

```javascript
previous === targetNode;
```

Not:

```javascript
previous.val === targetNode.val;
```

If the exact target object is never visited, the function returns `null`.

### **Test**

```javascript
const root = new BinaryTree(10);

root.left = new BinaryTree(5);
root.right = new BinaryTree(15);

console.log(findSuccessor(root, root.left)?.val); // 10

console.log(findSuccessor(root, new BinaryTree(5))); // null
```

**Complexity**

- Time: `O(N)` worst case.
- Space: `O(H)`.

**Important:** If your application identifies nodes using unique IDs rather than object references, compare those IDs after validating that they uniquely identify nodes.

## **8. Find the successor of every node in one traversal**

### **Problem Statement**

Instead of finding the successor of one target node, calculate the inorder successor for every node in a single traversal.

### **Input**

```plaintext
        1
       / \
      2   3
     / \
    4   5
   /
  6
```

Inorder traversal:

```plaintext
6 → 4 → 2 → 5 → 1 → 3
```

### **Output**

```plaintext
6 → 4
4 → 2
2 → 5
5 → 1
1 → 3
3 → null
```

### **Approach: Maintain previous node**

Whenever we visit a new node, the previously visited node's successor is the current node.

### **Implementation**

```javascript
function findAllSuccessors(root) {
  const successorMap = new Map();
  const stack = [];

  let current = root;
  let previous = null;

  while (current || stack.length > 0) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    if (previous) {
      successorMap.set(previous, current);
    }

    previous = current;
    current = current.right;
  }

  if (previous) {
    successorMap.set(previous, null);
  }

  return successorMap;
}
```

### **Test**

```javascript
const successors = findAllSuccessors(tree);

for (const [node, successor] of successors) {
  console.log(node.val, "→", successor?.val ?? null);
}
```

### **Explanation**

We avoid repeatedly searching for each node's successor.

Instead, one inorder traversal establishes all adjacent relationships.

**Complexity**

- Time: `O(N)`
- Space: `O(N)` for the Map.
- Traversal stack: `O(H)`.

**Why is this better?**

If we independently search for every node's successor, the total worst-case time can become `O(N²)`.

One traversal reduces it to `O(N)`.

## **9. Find the inorder successor in a BST that is modified frequently**

### **Problem Statement**

Suppose a BST frequently receives:

- Insert operations.
- Delete operations.
- Successor queries.

Repeatedly traversing the entire tree for every successor query can be expensive.

### **Recommended approach: Maintain parent pointers**

Add a parent reference to each node.

```javascript
class BSTNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.parent = null;
  }
}
```

### **Successor implementation**

```javascript
function findSuccessor(target) {
  if (!target) return null;

  // Case 1: Right subtree exists.
  if (target.right) {
    let current = target.right;

    while (current.left) {
      current = current.left;
    }

    return current;
  }

  // Case 2: Move up through parent pointers.
  let current = target;

  while (current.parent && current.parent.right === current) {
    current = current.parent;
  }

  return current.parent;
}
```

### **Example**

```plaintext
        20
       /  \
     10    30
       \
        15
```

Target = `15`

1. Target has no right subtree.
2. Move to parent `10`.
3. `15` is the right child of `10`, so continue.
4. Move to `20`.
5. `10` is the left child of `20`.

Successor = `20`.

### **Complexity**

| Operation | Unbalanced BST | Balanced BST |
| --------- | -------------- | ------------ |
| Search    | O(N)           | O(log N)     |
| Insert    | O(N)           | O(log N)     |
| Delete    | O(N)           | O(log N)     |
| Successor | O(H)           | O(log N)     |

### **Senior-level architecture consideration**

For frequently modified trees:

- Maintain parent references during insertion and deletion.
- Update parent references whenever nodes are moved.
- Use a balanced BST if predictable performance matters.
- If successor queries are extremely frequent, consider a threaded BST that maintains inorder predecessor/successor links.

A threaded BST can make successor lookup `O(1)` when direct successor links are maintained, but insertion and deletion become more complex because those links must also be updated.

## **10. Find the successor using Morris inorder traversal with O(1) auxiliary space**

Advanced interview problem

### **Problem Statement**

Find the inorder successor without using:

- Recursion.
- An explicit stack.
- An auxiliary array.

Morris traversal temporarily modifies the tree's right pointers to create threads.

These temporary links are restored during traversal.

### **Key concept**

For every node:

1. If there is no left child, visit the node and move right.
2. Otherwise, find the rightmost node in the left subtree.
3. If its right pointer is `null`, temporarily connect it to the current node.
4. If its right pointer already points to the current node, remove that connection, visit the current node, and move right.

### **Implementation**

```javascript
function findSuccessorMorris(root, targetNode) {
  let current = root;
  let previous = null;
  let successor = null;

  while (current) {
    if (!current.left) {
      // Visit current node.
      if (previous === targetNode && successor === null) {
        successor = current;
      }

      previous = current;
      current = current.right;
    } else {
      // Find inorder predecessor.
      let predecessor = current.left;

      while (predecessor.right && predecessor.right !== current) {
        predecessor = predecessor.right;
      }

      if (!predecessor.right) {
        // Create temporary thread.
        predecessor.right = current;
        current = current.left;
      } else {
        // Remove temporary thread.
        predecessor.right = null;

        // Visit current node.
        if (previous === targetNode && successor === null) {
          successor = current;
        }

        previous = current;
        current = current.right;
      }
    }
  }

  return successor;
}
```

### **Dry Run**

Inorder traversal:

```plaintext
6 → 4 → 2 → 5 → 1 → 3
```

Target = `5`

| Visited node | Previous node | Action                       |
| ------------ | ------------- | ---------------------------- |
| 6            | null          | Continue                     |
| 4            | 6             | Continue                     |
| 2            | 4             | Continue                     |
| 5            | 2             | Continue                     |
| 1            | 5             | Store successor              |
| 3            | 1             | Continue and restore threads |

Result:

```javascript
BinaryTree { val: 1 }
```

### **Why don't we return immediately when we find the successor?**

This is a particularly important interview detail.

Morris traversal temporarily modifies the original tree.

If we return immediately after finding the successor, some temporary threaded links might remain.

That could leave the tree corrupted.

Instead, we:

1. Store the successor.
2. Continue the traversal.
3. Restore all temporary links.
4. Return the stored successor.

### **Complexity**

- Time: `O(N)`
- Auxiliary space: `O(1)`

**Important:** Morris traversal temporarily modifies the input tree. Do not use it when concurrent readers or other operations require the tree to remain unchanged throughout traversal.

# **Final comparison – All 10 variations**

| #   | Problem                        | Recommended approach             | Time              | Auxiliary space |
| --- | ------------------------------ | -------------------------------- | ----------------- | --------------- |
| 1   | Inorder predecessor            | Iterative inorder                | O(N)              | O(H)            |
| 2   | Duplicate node values          | Reference equality               | O(N)              | O(H)            |
| 3   | No parent pointers / recursion | Iterative DFS                    | O(N)              | O(H)            |
| 4   | BST with duplicate keys        | Structural successor / traversal | O(H) with parents | O(1)            |
| 5   | Kth successor                  | Inorder + counter                | O(N)              | O(H)            |
| 6   | Multiple children              | Generalized traversal            | O(N)              | O(H)            |
| 7   | Target not in tree             | Reference validation             | O(N)              | O(H)            |
| 8   | All successors                 | Single inorder traversal         | O(N)              | O(N)            |
| 9   | Frequently modified BST        | Parent pointers / balanced BST   | O(H)              | O(1) per query  |
| 10  | Morris traversal               | Temporary threading              | O(N)              | O(1)            |

## **Important senior interview concepts**

1. **Node identity vs node value:** Duplicate values require reference-based identification or unique IDs.
2. **Traversal order:** Successor is defined by traversal order, not simply by comparing values.
3. **Parent pointers:** Useful for efficient repeated successor queries.
4. **Balanced BST:** Keeps tree height around `O(log N)`.
5. **Morris traversal:** Achieves `O(1)` auxiliary space by temporarily changing pointers.
6. **Batch processing:** Finding all successors in one traversal is more efficient than repeatedly searching.

## **Practice challenge**

Try implementing this combined problem:

**Given a BST, implement a class that supports:**

- `insert(value)`
- `delete(value)`
- `find(value)`
- `successor(node)`
- `predecessor(node)`
- `kthSuccessor(node, k)`

Maintain parent pointers and ensure the implementation handles duplicate values according to a clearly defined insertion policy.

This combines BST operations, tree traversal, node identity, and successor/predecessor logic into one realistic senior-level interview exercise.
