# **Invert Binary Tree – Code Review**

All **three implementations are correct**. They invert the binary tree by swapping the left and right children of every node.

You have implemented:

1. Iterative BFS using a Queue.
2. Recursive DFS using post-order traversal.
3. Recursive DFS using pre-order traversal.

Let's review the differences, complexity, and interview follow-ups.

All 3 implementations correct

## **1. Problem Statement**

Given the root of a binary tree, invert the tree so that it becomes the mirror image of the original tree.

At every node:

- Original left child becomes right child.
- Original right child becomes left child.

## **2. Input**

Your example:

```plaintext
             1
           /   \
          2     3
         / \   / \
        4   5 6   7
       / \
      8   9
```

## **3. Output**

```plaintext
             1
           /   \
          3     2
         / \   / \
        7   6 5   4
                 / \
                9   8
```

**Correction:** Your problem description's output omits node `6` and shows a different arrangement. The correct mirror of your actual driver-code tree is the diagram above.

## **4. Explanation**

At every node, perform:

```javascript
const temp = node.left;

node.left = node.right;
node.right = temp;
```

For example:

Before:

```plaintext
       2
      / \
     4   5
```

After:

```plaintext
       2
      / \
     5   4
```

This operation is repeated for every node.

[91. invert a binary tree | BFE.dev - prepare for Front-End job interviews.](https://images.openai.com/static-rsc-4/FmJyUsZ8yrW5EEttueEYXVLADUgnJ6lhVnFe7DXKgtCzZqzlGGFudAV9YmiEJA_DwXa7VJ4JWTH5G6eTGvV5ZsLiW5sCriRjlVvIogftGE2rE2kDN4ZX9yMAS9c5QOoVRep0y2_7Jt4CHCIJYvz7_Pr3MeYJlGJg2ot6056_-JY?purpose=inline)

[bigfrontend.dev](https://bigfrontend.dev/problem/invert-a-binary-tree?utm_source=chatgpt.com)

## **5. Review of your three implementations**

### **Approach 1: Iterative BFS – Queue**

Your code:

```javascript
const invertBinaryTree = (tree) => {
  if (!tree) return null;

  let queue = [tree];

  while (queue.length) {
    let currentNode = queue.shift();

    let left = currentNode.left;
    let right = currentNode.right;

    currentNode.left = right;
    currentNode.right = left;

    if (left) queue.push(left);
    if (right) queue.push(right);
  }

  return tree;
};
```

Correct

**How it works:**

1. Start with the root.
2. Remove a node from the queue.
3. Swap its left and right children.
4. Add its original children to the queue.
5. Continue until the queue is empty.

One important detail: You correctly enqueue `left` and `right`, which are the original child references captured before swapping.

**Performance improvement:** JavaScript `Array.shift()` can require O(N) element movement per operation. This can make the overall queue implementation O(N²) in the worst case.

Use a queue index instead:

```javascript
function invertBinaryTree(root) {
  if (!root) return null;

  const queue = [root];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    [node.left, node.right] = [node.right, node.left];

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return root;
}
```

- Time: O(N).
- Auxiliary space: O(N) worst case.

### **Approach 2: Recursive DFS – Post-order**

Your code:

```javascript
const invertBinaryTree = (tree) => {
  if (!tree) return null;

  let left = invertBinaryTree(tree.left);
  let right = invertBinaryTree(tree.right);

  tree.left = right;
  tree.right = left;

  return tree;
};
```

Correct

This follows:

```plaintext
Left → Right → Root
```

**Dry run:**

```plaintext
       2
      / \
     4   5
```

1. Invert subtree rooted at `4`.
2. Invert subtree rooted at `5`.
3. Swap the children of `2`.

The same operation happens recursively for every node.

- Time: O(N).
- Auxiliary space: O(H).

### **Approach 3: Recursive DFS – Pre-order**

Your code:

```javascript
const invertBinaryTree = (tree) => {
  if (!tree) return null;

  swapLeftRight(tree);

  invertBinaryTree(tree.left);
  invertBinaryTree(tree.right);

  return tree;
};

const swapLeftRight = (tree) => {
  let left = tree.left;
  tree.left = tree.right;
  tree.right = left;
};
```

Correct

This follows:

```plaintext
Root → Left → Right
```

You swap the children first, then recursively invert the new left and right subtrees.

This is also correct because both subtrees are eventually inverted regardless of which one is processed first.

- Time: O(N).
- Auxiliary space: O(H).

## **6. Comparison of all three approaches**

| Approach      | Traversal   | Time | Auxiliary space |
| ------------- | ----------- | ---- | --------------- |
| Iterative BFS | Level-order | O(N) | O(N)            |
| Recursive DFS | Post-order  | O(N) | O(H)            |
| Recursive DFS | Pre-order   | O(N) | O(H)            |

**Which should you use?**

- Use iterative BFS when you want to avoid recursion.
- Use recursive DFS when you want simple, readable code.
- Use pre-order when the operation can be performed immediately at each node.

All three modify the original tree rather than creating a separate tree.

## **7. Alternative: Create a new inverted tree without modifying the original**

Sometimes an interviewer asks:

"What if you cannot modify the original tree?"

In that case, create new nodes.

```javascript
function invertBinaryTreeCopy(root) {
  if (!root) return null;

  const newRoot = new BinaryTree(root.value);

  newRoot.left = invertBinaryTreeCopy(root.right);
  newRoot.right = invertBinaryTreeCopy(root.left);

  return newRoot;
}
```

Now the original tree remains unchanged.

| Metric                    | Complexity |
| ------------------------- | ---------- |
| Time                      | O(N)       |
| Auxiliary recursion space | O(H)       |
| New tree storage          | O(N)       |

This is useful when the original tree is immutable or shared by multiple consumers.

# **8. Important edge cases**

| Input                  | Expected result                    |
| ---------------------- | ---------------------------------- |
| `null`                 | `null`                             |
| Single node            | Same tree                          |
| Two nodes, left child  | Right child                        |
| Two nodes, right child | Left child                         |
| Complete binary tree   | All children swapped               |
| Left-skewed tree       | Becomes right-skewed               |
| Right-skewed tree      | Becomes left-skewed                |
| Duplicate values       | Still works; swaps node references |

# **9. Senior-level interview follow-ups**

Here are 10 important variations.

1\. Can we invert a binary tree without recursion?2. Why does swapping at every node create a mirror tree?3. Does inversion change the BST property?4. Can we invert the tree without modifying the original?5. How do we invert an N-ary tree?6. How do we check whether a tree is symmetric?7. What happens if the tree is extremely deep?8. Can we invert a tree using Morris traversal?9. How do we verify that a tree was correctly inverted?10. What is the difference between invert and serialize/deserialize?

## **10. Important connection with previous tree problems**

You have now covered several different tree patterns:

| Problem                     | Main technique                 |
| --------------------------- | ------------------------------ |
| Binary Tree Diameter        | Post-order DFS                 |
| Height Balanced Binary Tree | Post-order DFS                 |
| BST Traversal               | Preorder / Inorder / Postorder |
| Invert Binary Tree          | BFS / DFS                      |
| Find Successor              | Inorder traversal              |
| Validate BST                | DFS with bounds                |

**Senior interview takeaway:** Invert Binary Tree is primarily a tree transformation problem. Unlike diameter and height-balanced problems, you don't need information returned from child subtrees. You simply transform each node and visit every child exactly once.

# **Invert Binary Tree – 10 Advanced Follow-ups (JavaScript)**

Let's implement each variation with the key concept, code, and complexity.

We'll use this binary tree structure:

```javascript
class BinaryTree {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
```

## **1. Can we invert a binary tree without recursion?**

**Answer:** Yes. Use either iterative BFS (queue) or iterative DFS (stack).

### **Approach A: Iterative BFS**

```javascript
function invertBinaryTreeBFS(root) {
  if (!root) return null;

  const queue = [root];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    [node.left, node.right] = [node.right, node.left];

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return root;
}
```

### **Approach B: Iterative DFS**

```javascript
function invertBinaryTreeDFS(root) {
  if (!root) return null;

  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    [node.left, node.right] = [node.right, node.left];

    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }

  return root;
}
```

### **Complexity**

| Approach | Time | Auxiliary space |
| -------- | ---- | --------------- |
| BFS      | O(N) | O(N) worst case |
| DFS      | O(N) | O(N) worst case |

**Interview takeaway:** Iterative DFS is useful when recursive traversal might exceed the JavaScript call-stack limit. BFS and DFS both visit every node once.

## **2. Why does swapping at every node create a mirror tree?**

**Answer:** Because every node exchanges its left and right subtrees, and this operation is applied recursively throughout the tree.

Original:

```plaintext
        1
       / \
      2   3
     / \   \
    4   5   6
```

Inverted:

```plaintext
        1
       / \
      3   2
     /   / \
    6   5   4
```

At every node:

```javascript
[node.left, node.right] = [node.right, node.left];
```

The operation changes the position of each subtree without changing its internal node values.

[91. invert a binary tree | BFE.dev - prepare for Front-End job interviews.](https://images.openai.com/static-rsc-4/FmJyUsZ8yrW5EEttueEYXVLADUgnJ6lhVnFe7DXKgtCzZqzlGGFudAV9YmiEJA_DwXa7VJ4JWTH5G6eTGvV5ZsLiW5sCriRjlVvIogftGE2rE2kDN4ZX9yMAS9c5QOoVRep0y2_7Jt4CHCIJYvz7_Pr3MeYJlGJg2ot6056_-JY?purpose=inline)

[bigfrontend.dev](https://bigfrontend.dev/problem/invert-a-binary-tree?utm_source=chatgpt.com)

**Important:** Inverting twice restores the original tree.

\\[ Invert(Invert(T))=T \\]

This property is useful for testing.

## **3. Does inversion change the BST property?**

**Answer:** Generally, yes. An ordinary ascending BST becomes a mirrored BST.

Original BST:

```plaintext
        10
       /  \
      5    18
     / \     \
    1   7     21
```

Inverted:

```plaintext
        10
       /  \
      18   5
     /    / \
    21   7   1
```

The resulting tree follows the reverse ordering:

- Left subtree values are greater than the node.
- Right subtree values are smaller than the node.

It is sometimes called a mirrored BST or reverse BST.

**Important interview distinction:** The inverted tree is still structurally a binary tree, but it no longer satisfies the conventional BST ordering rule.

## **4. Can we invert the tree without modifying the original?**

**Answer:** Yes. Create a new tree and assign the original right subtree to the new left subtree, and vice versa.

### **JavaScript implementation**

```javascript
function invertBinaryTreeCopy(root) {
  if (!root) return null;

  const newNode = new BinaryTree(root.value);

  newNode.left = invertBinaryTreeCopy(root.right);
  newNode.right = invertBinaryTreeCopy(root.left);

  return newNode;
}
```

### **Example**

```javascript
const invertedTree = invertBinaryTreeCopy(tree);
```

Now:

- `tree` remains unchanged.
- `invertedTree` contains the mirror image.
- Original and inverted nodes are separate objects.

### **Complexity**

- Time: O(N).
- Auxiliary recursion space: O(H).
- New tree storage: O(N).

**Senior interview consideration:** If nodes contain additional properties, the copy operation must preserve them. Also, if the input is a graph with shared references or cycles rather than a true tree, use a reference Map to preserve graph relationships and prevent infinite recursion.

## **5. How do we invert an N-ary tree?**

An N-ary tree can have multiple children per node.

For a chosen ordering of children, define its mirror as reversing the child order at every node.

### **Input**

```plaintext
          A
        / | \
       B  C  D
      / \
     E   F
```

### **Output**

```plaintext
          A
        / | \
       D  C  B
             / \
            F   E
```

### **JavaScript implementation**

```javascript
function invertNaryTree(root) {
  if (!root) return null;

  root.children.reverse();

  for (const child of root.children) {
    invertNaryTree(child);
  }

  return root;
}
```

### **Complexity**

- Time: O(N), because the total number of child references processed across the tree is O(N).
- Auxiliary recursion space: O(H).
- The `reverse()` operation is in-place.

**Important:** Unlike binary trees, an N-ary tree has no universal geometric mirror unless the child ordering is defined. Reversing children is one common definition.

## **6. How do we check whether a tree is symmetric?**

**Problem Statement:** Given a binary tree, determine whether it is symmetric around its root.

Example:

```plaintext
        1
       / \
      2   2
     / \ / \
    3  4 4  3
```

Output:

```javascript
true;
```

### **Key idea**

Compare mirrored pairs:

- Left subtree's left child with right subtree's right child.
- Left subtree's right child with right subtree's left child.

### **JavaScript implementation**

```javascript
function isSymmetric(root) {
  if (!root) return true;

  function isMirror(left, right) {
    if (!left && !right) return true;

    if (!left || !right) return false;

    if (left.value !== right.value) return false;

    return isMirror(left.left, right.right) && isMirror(left.right, right.left);
  }

  return isMirror(root.left, root.right);
}
```

### **Complexity**

- Time: O(N).
- Auxiliary space: O(H).

**Important:** Symmetry requires both matching structure and matching values.

A tree can contain the same values on both sides and still not be symmetric if their positions differ.

## **7. What happens if the tree is extremely deep?**

Recursive DFS may cause:

```plaintext
RangeError: Maximum call stack size exceeded
```

This happens because JavaScript has a finite call-stack limit.

### **Solution: Iterative DFS**

```javascript
function invertBinaryTree(root) {
  if (!root) return null;

  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    const temp = node.left;
    node.left = node.right;
    node.right = temp;

    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }

  return root;
}
```

### **Complexity**

- Time: O(N).
- Auxiliary space: O(N) worst case.

**Senior interview takeaway:** For deeply nested or untrusted tree structures, iterative traversal avoids recursive call-stack exhaustion. It still needs heap memory for the explicit stack.

## **8. Can we invert a tree using Morris traversal?**

**Answer:** Technically, you can combine tree threading with a traversal, but Morris traversal is unnecessary for inversion.

Morris traversal is primarily useful for inorder or preorder traversal with O(1) auxiliary space.

For inversion, a normal iterative DFS or BFS is much simpler and safer.

Why avoid Morris here?

- It temporarily changes tree pointers.
- Every temporary thread must be restored.
- Inversion itself changes child pointers.
- Combining the two operations makes pointer management unnecessarily complicated.

**Interview answer:** Prefer iterative DFS with a stack. It is easier to implement, review, and maintain.

## **9. How do we verify that a tree was correctly inverted?**

One useful property is:

**Inverting the same tree twice must restore its original structure and values.**

```javascript
function testInvertTwice(root) {
  const original = serialize(root);

  invertBinaryTreeBFS(root);
  invertBinaryTreeBFS(root);

  const restored = serialize(root);

  return original === restored;
}

function serialize(root) {
  if (!root) return "#";

  return [root.value, serialize(root.left), serialize(root.right)].join(",");
}
```

Example:

```javascript
console.log(testInvertTwice(tree));
// true
```

This test works because serialization includes both values and null-child positions.

**Additional testing:** Test an empty tree, single-node tree, left-skewed tree, right-skewed tree, and tree with duplicate values.

## **10. What is the difference between invert and serialize/deserialize?**

| Operation   | Purpose                                                   |
| ----------- | --------------------------------------------------------- |
| Invert      | Swap left and right subtrees recursively                  |
| Serialize   | Convert a tree into a string or structured representation |
| Deserialize | Reconstruct a tree from its serialized representation     |

### **Example serialization**

Original tree:

```plaintext
       1
      / \
     2   3
```

Serialized representation:

```javascript
"1,2,#,#,3,#,#";
```

Here `#` represents a null child.

### **Deserialize implementation**

```javascript
function deserialize(data) {
  const values = data.split(",");
  let index = 0;

  function build() {
    const value = values[index++];

    if (value === "#") return null;

    const node = new BinaryTree(Number(value));

    node.left = build();
    node.right = build();

    return node;
  }

  return build();
}
```

This implementation assumes node values are numbers and the input serialization is valid.

**Key distinction:** Inversion transforms an existing tree; serialization and deserialization convert between tree structure and a data representation.

# **Final revision – 10 follow-ups**

| #   | Topic                   | Key concept                       |
| --- | ----------------------- | --------------------------------- |
| 1   | Without recursion       | Iterative BFS / DFS               |
| 2   | Why mirror works        | Swap children at every node       |
| 3   | BST property            | Reverse ordering                  |
| 4   | Preserve original       | Deep copy                         |
| 5   | N-ary inversion         | Reverse child arrays              |
| 6   | Symmetric tree          | Mirrored pair comparison          |
| 7   | Deep tree               | Explicit stack                    |
| 8   | Morris traversal        | Threading and pointer restoration |
| 9   | Verify inversion        | Double inversion                  |
| 10  | Serialize / deserialize | Structural representation         |

## **Additional practice problems**

These are closely related:

1. Invert Binary Tree – LeetCode 226.
2. Symmetric Tree – LeetCode 101.
3. Same Tree – LeetCode 100.
4. Subtree of Another Tree – LeetCode 572.
5. Serialize and Deserialize Binary Tree – LeetCode 297.

**Most important interview takeaway:** Inversion is a simple tree transformation: visit each node exactly once and exchange its children. The key is knowing when to choose recursive DFS, iterative DFS, or BFS based on tree depth and memory constraints.
