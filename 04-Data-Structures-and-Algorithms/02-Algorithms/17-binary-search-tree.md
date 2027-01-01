# **Binary Search Tree (BST) – JavaScript Code Review**

Your implementation is a good start. You have implemented all four major BST operations:

1. `insert()` – Insert a new value.
2. `search()` – Find a value.
3. `traverse()` – Visit nodes in preorder.
4. `delete()` – Remove a value while maintaining BST properties.

There are a few important interview-level details to correct, particularly **duplicate values, deleting the root node, and the return type of&#x20;**`search()`.

## **1. Problem Statement**

Construct a Binary Search Tree with the following properties:

- Left subtree contains values smaller than the current node.
- Right subtree contains values greater than or equal to the current node, according to the duplicate policy used in your implementation.
- Both subtrees must independently satisfy the BST property.

Implement:

| Method          | Responsibility             |
| --------------- | -------------------------- |
| `insert(value)` | Insert a value             |
| `search(value)` | Search for a value         |
| `traverse()`    | Perform preorder traversal |
| `delete(value)` | Delete a value             |
| `getMinValue()` | Find the smallest value    |

## **2. Input**

```javascript
const tree = new BST(10);

tree.insert(5);
tree.insert(15);
tree.insert(2);
tree.insert(5);
tree.insert(13);
tree.insert(22);
tree.insert(1);
tree.insert(14);
```

## **3. Expected BST**

```plaintext
              10
            /    \
           5      15
          / \    /  \
         2   5  13   22
        /          \
       1            14
```

Notice that duplicate `5` is inserted into the right subtree of the first `5`.

## **4. Expected Output**

Preorder traversal (Root → Left → Right):

```plaintext
10 5 2 1 5 15 13 14 22
```

Your expected output is correct.

## **5. Review of your implementation**

### **A. Constructor**

Your code:

```javascript
constructor(value) {
  this.left = null;
  this.value = value;
  this.right = null;
}
```

Correct

Each node stores:

- `value`
- `left`
- `right`

No changes required for the basic implementation.

### **B. Insert**

Your implementation:

```javascript
insert(value) {
  let currentNode = this;

  while (true) {
    if (value < currentNode.value) {
      if (currentNode.left === null) {
        currentNode.left = new BST(value);
        break;
      } else {
        currentNode = currentNode.left;
      }
    } else {
      if (currentNode.right === null) {
        currentNode.right = new BST(value);
        break;
      } else {
        currentNode = currentNode.right;
      }
    }
  }

  return this;
}
```

Correct

**Important observation:** Your implementation inserts duplicates into the right subtree because you use:

```javascript
if (value < currentNode.value)
```

Otherwise, the value goes right.

This is a valid duplicate policy, provided searching, deletion, and validation follow the same policy.

**Complexity:**

| Case          | Time     |
| ------------- | -------- |
| Balanced tree | O(log N) |
| Skewed tree   | O(N)     |

Auxiliary space: O(1).

### **C. Search**

Your implementation:

```javascript
search(value) {
  let currentNode = this;

  while (currentNode !== null) {
    if (value < currentNode.value) {
      currentNode = currentNode.left;
    } else if (value > currentNode.value) {
      currentNode = currentNode.right;
    } else {
      return currentNode;
    }
  }

  return null;
}
```

Return type differs from the problem statement

Your implementation returns:

- A node object when found.
- `null` when not found.

But the problem statement explicitly asks for `true` or `false`.

If the interviewer asks for a boolean, use:

```javascript
search(value) {
  let currentNode = this;

  while (currentNode !== null) {
    if (value < currentNode.value) {
      currentNode = currentNode.left;
    } else if (value > currentNode.value) {
      currentNode = currentNode.right;
    } else {
      return true;
    }
  }

  return false;
}
```

If you need the actual node, your original implementation is useful.

**Complexity:**

- Average balanced tree: O(log N).
- Worst case: O(N).
- Auxiliary space: O(1).

### **D. Preorder Traversal**

Your implementation:

```javascript
traverse() {
  let currentNode = this;

  if (currentNode === null) {
    return;
  }

  console.log(currentNode.value);
  currentNode.left && currentNode.left.traverse();
  currentNode.right && currentNode.right.traverse();
}
```

Correct

This follows:

```plaintext
Root → Left → Right
```

However, your implementation prints each value separately.

For interview platforms, returning an array is generally more useful.

```javascript
traverse(result = []) {
  result.push(this.value);

  if (this.left) {
    this.left.traverse(result);
  }

  if (this.right) {
    this.right.traverse(result);
  }

  return result;
}
```

Usage:

```javascript
console.log(tree.traverse());
```

Output:

```javascript
[10, 5, 2, 1, 5, 15, 13, 14, 22];
```

**Complexity:**

- Time: O(N).
- Auxiliary recursion space: O(H).
- Output space: O(N).

### **E. Delete**

This is the most important part of your implementation.

BST deletion has three major cases:

**Case 1: Node has no children (leaf)**

[PPT - Binary Search Trees PowerPoint Presentation, free download - ID:4189233](https://images.openai.com/static-rsc-4/aDG5FwF319MpIBTudfCCnM7g8q8JeVcHwHJ2M3nmNuvFlVjWo5Gog8akmJC1H2uYUt-jZOToXFYyG8OlFBjg1Ae1uQoA2FTpmeLakwpq1yF8rEgGn2WAwYzGT9FthAniXnR1SdCe83oZ228CN4unSNxWBTt1yy8SnJ2_qNiKNDU?purpose=inline)

[slideserve.com](https://www.slideserve.com/trent/binary-search-trees?utm_source=chatgpt.com)

Remove the node by setting the corresponding parent reference to `null`.

**Case 2: Node has one child**

[Deletion in Binary Search Tree (BST) - GeeksforGeeks](https://images.openai.com/static-rsc-4/4DU4tQDG9Wx2vc1IXnxCgWhPLr4C1FALJNsbm6sTamKRZH7qza5nLbAa86DNq1ZU0SvrbgW1IaBXlQbIcgk3SECii-ZCgbNSMGQzdy8KxJqczwrA4Q2uuEBD49DpTAbX2tSMUK0iPceR6gWhwq_Vgg0SHdPrWOfUl7QGI7gVtFY?purpose=inline)

[geeksforgeeks.org](https://www.geeksforgeeks.org/dsa/deletion-in-binary-search-tree/?utm_source=chatgpt.com)

Connect the parent directly to the existing child.

**Case 3: Node has two children**

[PPT - Efficient Searching Techniques: From Linear to Binary Search and Tree Structures PowerPoint Presentation - ID:3432522](https://images.openai.com/static-rsc-4/fdb8bi65a-itzm9X4lT5aqbhdv2W5nSbDZnNoBnrlc9-ZmgzQZlb5SCSBxKjbzl3nmGnw4N1eoq7EKhn5Wlg3Q2jdaTr82nBKgfUFdVvzCo0c_WM6S8dFaU93wFTY9loHq7Zoz7ps0sYhZDI-_DpcmNhedqXVuhQhYwXUA3QKi4?purpose=inline)

[slideserve.com](https://www.slideserve.com/sanam/chapter-7?utm_source=chatgpt.com)

Replace the node value with its inorder successor (smallest value in the right subtree), then delete that successor node.

Your two-child deletion logic is correct:

```javascript
currentNode.value = currentNode.right.getMinValue();
currentNode.right.delete(currentNode.value, currentNode);
```

You correctly:

1. Find the minimum value in the right subtree.
2. Copy it to the node being deleted.
3. Delete the original successor node.

Your parent-reference logic also handles leaf and one-child deletion.

**One important limitation:** When the tree consists of a single root node, you cannot delete that root using the current class design. You simply do nothing.

A BST that can become empty needs a separate root reference or a wrapper class.

#### **Problems to consider in your delete implementation**

Your implementation handles the three deletion cases, but there are two important design considerations.

**1. Deleting the only root node**

Your code:

```javascript
else {
  // single node tree - do nothing
}
```

A node cannot remove itself from existence when the caller still holds a reference to it.

For example:

```javascript
const tree = new BST(10);
tree.delete(10);
```

The tree still contains `10`.

**2. Root management**

Your current implementation modifies the root node's contents to handle root deletion. This works for many cases, but it cannot represent an empty tree cleanly.

A better design is to introduce a BST wrapper that owns a `root` reference. Then deleting the root can simply set:

```javascript
this.root = null;
```

This is a more flexible production-style design.

## **6. Recommended complete implementation**

This version:

- Supports insertion.
- Supports boolean search.
- Supports preorder traversal.
- Supports all three deletion cases.
- Supports deleting the root, including the only node.
- Inserts duplicates to the right.
- Deletes one matching occurrence at a time.

```javascript
class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor(value = null) {
    this.root = value === null ? null : new BSTNode(value);
  }

  // Insert
  insert(value) {
    const newNode = new BSTNode(value);

    if (!this.root) {
      this.root = newNode;
      return this;
    }

    let current = this.root;

    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          break;
        }

        current = current.left;
      } else {
        // Equal values go right.
        if (!current.right) {
          current.right = newNode;
          break;
        }

        current = current.right;
      }
    }

    return this;
  }

  // Search: returns true or false
  search(value) {
    let current = this.root;

    while (current) {
      if (value < current.value) {
        current = current.left;
      } else if (value > current.value) {
        current = current.right;
      } else {
        return true;
      }
    }

    return false;
  }

  // Preorder traversal
  traverse() {
    const result = [];

    function preorder(node) {
      if (!node) return;

      result.push(node.value);
      preorder(node.left);
      preorder(node.right);
    }

    preorder(this.root);

    return result;
  }

  // Delete one occurrence
  delete(value) {
    this.root = this._deleteNode(this.root, value);
    return this;
  }

  _deleteNode(node, value) {
    if (!node) return null;

    if (value < node.value) {
      node.left = this._deleteNode(node.left, value);
    } else if (value > node.value) {
      node.right = this._deleteNode(node.right, value);
    } else {
      // Case 1: No children
      if (!node.left && !node.right) {
        return null;
      }

      // Case 2: Only right child
      if (!node.left) {
        return node.right;
      }

      // Case 2: Only left child
      if (!node.right) {
        return node.left;
      }

      // Case 3: Two children
      const successor = this._getMinNode(node.right);

      node.value = successor.value;

      // Remove the successor from the right subtree.
      node.right = this._deleteNode(node.right, successor.value);
    }

    return node;
  }

  // Find minimum node
  _getMinNode(node) {
    let current = node;

    while (current.left) {
      current = current.left;
    }

    return current;
  }
}
```

### **Test the implementation**

```javascript
const tree = new BST(10);

tree.insert(5);
tree.insert(15);
tree.insert(2);
tree.insert(5);
tree.insert(13);
tree.insert(22);
tree.insert(1);
tree.insert(14);

console.log(tree.traverse());
// [10, 5, 2, 1, 5, 15, 13, 14, 22]

console.log(tree.search(13));
// true

console.log(tree.search(100));
// false

tree.delete(10);

console.log(tree.traverse());
// [13, 5, 2, 1, 5, 15, 14, 22]

tree.delete(5);

console.log(tree.traverse());
// [13, 2, 1, 5, 15, 14, 22]
```

Notice that deleting `10` replaces it with its inorder successor, `13`.

The remaining duplicate `5` is still present after deleting one occurrence of `5`.

## **7. Understanding BST deletion with a dry run**

Consider:

```plaintext
        10
       /  \
      5    15
     / \   / \
    2   5 13  22
   /        \
  1          14
```

### **Case 1: Delete a leaf node**

```javascript
tree.delete(1);
```

Before:

```plaintext
    2
   /
  1
```

After:

```plaintext
    2
```

The parent reference becomes `null`.

### **Case 2: Delete a node with one child**

```javascript
tree.delete(13);
```

Before:

```plaintext
    15
   /
  13
    \
     14
```

After:

```plaintext
    15
   /
  14
```

The deleted node is replaced by its child.

### **Case 3: Delete a node with two children**

```javascript
tree.delete(10);
```

Before:

```plaintext
        10
       /  \
      5    15
          /
         13
           \
            14
```

Find the smallest node in the right subtree:

```plaintext
13
```

Replace `10` with `13`, then delete the original `13`.

After:

```plaintext
        13
       /  \
      5    15
          /
         14
```

### **Why use the inorder successor?**

The inorder successor is the smallest value in the right subtree.

Therefore:

- It is greater than or equal to the deleted node.
- All values in the left subtree remain smaller.
- All remaining values in the right subtree remain greater than or equal to the replacement.

This preserves the BST ordering.

## **8. Time and space complexity**

Let:

- N = number of nodes.
- H = height of the tree.

| Operation          | Average balanced tree | Worst-case skewed tree |
| ------------------ | --------------------- | ---------------------- |
| Insert             | O(log N)              | O(N)                   |
| Search             | O(log N)              | O(N)                   |
| Delete             | O(log N)              | O(N)                   |
| Preorder traversal | O(N)                  | O(N)                   |
| Find minimum       | O(log N)              | O(N)                   |

Space complexity:

| Operation           | Auxiliary space |
| ------------------- | --------------- |
| Iterative insert    | O(1)            |
| Iterative search    | O(1)            |
| Recursive delete    | O(H)            |
| Recursive traversal | O(H)            |

A balanced tree has height approximately O(log N). A completely skewed tree can have height O(N).

## **9. Important BST interview follow-ups**

These are the next concepts worth mastering.

| #   | Follow-up                            | Main concept                        |
| --- | ------------------------------------ | ----------------------------------- |
| 1   | Implement BST without recursion      | Iterative traversal                 |
| 2   | Find minimum and maximum             | Leftmost and rightmost nodes        |
| 3   | Find inorder successor               | Next node in inorder                |
| 4   | Find inorder predecessor             | Previous node in inorder            |
| 5   | Validate a BST                       | Minimum/maximum bounds              |
| 6   | Find kth smallest element            | Inorder traversal                   |
| 7   | Find kth largest element             | Reverse inorder                     |
| 8   | Find lowest common ancestor          | BST ordering                        |
| 9   | Find all values in a range           | Subtree pruning                     |
| 10  | Remove all duplicate values          | Duplicate policy                    |
| 11  | Convert BST into sorted array        | Inorder traversal                   |
| 12  | Recover a BST with two swapped nodes | Inorder violations                  |
| 13  | Balance an unbalanced BST            | Sorted array and divide-and-conquer |
| 14  | Implement AVL tree                   | Rotations and height balance        |
| 15  | Implement Red-Black Tree             | Color properties and rotations      |

## **10. Important senior-level considerations**

**1. Duplicate handling**

Your implementation sends duplicates right:

```javascript
if (value < current.value) {
  // left
} else {
  // right
}
```

Your deletion and validation algorithms must follow the same convention.

**2. Search return type**

The original problem requests `true` or `false`. Returning a node or `null` is also useful, but it is a different API contract.

**3. Root deletion**

A wrapper class with a `root` property is preferable when the tree can become empty.

**4. Recursive stack overflow**

A highly skewed tree can cause recursive traversal or deletion to exceed JavaScript's call-stack limit. Iterative implementations are preferable when tree depth is uncontrolled.

**5. Balanced versus unbalanced BST**

A regular BST does not automatically rebalance itself. Repeatedly inserting sorted values can turn it into a linked-list-like structure.

[B+ tree와 동시성 관리 | Jijihuny's blog](https://images.openai.com/static-rsc-4/v4WqL9ZqCL_ybWrJx3_mtDXewdshVDFbaO4ykVAZWppS5GuO7muQ6IX8eh60d3c1ACqcmmXI6ulhL1KFHmtGXmBsk50zLhCKIbI5Oa5jZkNuV1DPlAwqUqZfyjdZXHeMGiCXw7S091O_NC5UNIrJO0a9nV_tl73HCpHGWBKy3z0?purpose=inline)

[jijihuny.github.io](https://jijihuny.github.io/blog/database/b_plus_tree?utm_source=chatgpt.com)

For guaranteed logarithmic operations, consider AVL or Red-Black trees.

## **11. Quick knowledge check**

**BST interview quiz**

0/5 answered

**1. What is the time complexity of searching in a balanced BST?**

O(1)

O(log N)

O(N²)

**2. Which node replaces a deleted node with two children in our implementation?**

Largest in left subtree

Smallest in right subtree

Root node

**3. Where are duplicate values inserted in your implementation?**

Always left

Always right

Randomly

**4. What is the worst-case search complexity of an ordinary BST?**

O(log N)

O(N)

O(1)

**5. Why use a root property in a BST wrapper?**

To make search O(1)

To support an empty tree after deleting its root

To prevent duplicate values

Check answers

**My recommendation:** Make sure you understand BST deletion particularly well. Interviewers frequently use the two-child deletion case, duplicate handling, and root deletion to distinguish someone who understands the data structure from someone who has only memorized the implementation.

# **Binary Search Tree – 15 Advanced Interview Problems in JavaScript**

These 15 problems cover important BST concepts, from iterative operations to self-balancing trees.

We'll use this example BST for the first 13 problems:

```plaintext
                 10
               /    \
              5      15
             / \    /  \
            2   7  13   22
           /        \
          1          14
```

Assume:

- Values are unique unless a problem explicitly discusses duplicates.
- Left subtree values are smaller than the node.
- Right subtree values are greater than the node.

# **1. Implement BST without recursion**

**Problem Statement**

Implement insertion, searching, deletion, and traversal using iteration instead of recursion.

**Input**

```javascript
const tree = new BST(10);
tree.insert(5);
tree.insert(15);
tree.insert(2);
tree.insert(7);
```

**Output**

Preorder:

```javascript
[10, 5, 2, 7, 15];
```

**Explanation**

Recursion implicitly uses the call stack. We can replace it with an explicit stack or pointer.

### **Implementation**

```javascript
class BST {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }

  insert(value) {
    let current = this;

    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = new BST(value);
          break;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = new BST(value);
          break;
        }
        current = current.right;
      }
    }

    return this;
  }

  search(value) {
    let current = this;

    while (current) {
      if (value === current.value) return true;

      current = value < current.value ? current.left : current.right;
    }

    return false;
  }

  traverse() {
    const result = [];
    const stack = [this];

    while (stack.length) {
      const node = stack.pop();

      result.push(node.value);

      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }

    return result;
  }
}
```

**Complexity**

- Insert: O(H).
- Search: O(H).
- Traversal: O(N).
- Auxiliary traversal space: O(N) worst case.

**Alternative:** Use an iterative inorder traversal with a stack when sorted output is required.

# **2. Find minimum and maximum**

**Problem Statement**

Find the smallest and largest values in a BST.

**Input**

```javascript
const tree = new BST(10);
```

**Output**

```javascript
Minimum: 1;
Maximum: 22;
```

**Explanation**

BST ordering gives us a simple observation:

- Minimum: Keep moving left.
- Maximum: Keep moving right.

### **Implementation**

```javascript
function findMin(root) {
  if (!root) return null;

  let current = root;

  while (current.left) {
    current = current.left;
  }

  return current.value;
}

function findMax(root) {
  if (!root) return null;

  let current = root;

  while (current.right) {
    current = current.right;
  }

  return current.value;
}
```

**Complexity**

- Time: O(H).
- Auxiliary space: O(1).

**Alternative:** Recursive implementation takes O(H) time and O(H) call-stack space.

# **3. Find inorder successor**

**Problem Statement**

Find the next node in inorder traversal after a given node.

**Input**

```javascript
target = 10;
```

**Output**

```javascript
13;
```

**Explanation**

Inorder traversal:

```javascript
[1, 2, 5, 7, 10, 13, 14, 15, 22];
```

The successor of `10` is `13`.

There are two cases:

1. If the target has a right subtree, find its minimum node.
2. Otherwise, find the lowest ancestor for which the target lies in its left subtree.

### **Implementation with parent pointers**

Assume every node has a `parent` reference.

```javascript
function inorderSuccessor(node) {
  if (!node) return null;

  if (node.right) {
    let current = node.right;

    while (current.left) {
      current = current.left;
    }

    return current;
  }

  let current = node;
  let parent = current.parent;

  while (parent && current === parent.right) {
    current = parent;
    parent = parent.parent;
  }

  return parent;
}
```

**Complexity**

- Time: O(H).
- Auxiliary space: O(1).

**Alternative:** Without parent pointers, perform an iterative search from the root while tracking the smallest candidate greater than the target.

# **4. Find inorder predecessor**

**Problem Statement**

Find the node immediately before a given node in inorder traversal.

**Input**

```javascript
target = 10;
```

**Output**

```javascript
7;
```

**Explanation**

Inorder traversal:

```javascript
[1, 2, 5, 7, 10, 13, 14, 15, 22];
```

The predecessor of `10` is `7`.

Two cases:

1. If the target has a left subtree, find its maximum node.
2. Otherwise, find the lowest ancestor for which the target lies in its right subtree.

### **Implementation**

```javascript
function inorderPredecessor(node) {
  if (!node) return null;

  if (node.left) {
    let current = node.left;

    while (current.right) {
      current = current.right;
    }

    return current;
  }

  let current = node;
  let parent = current.parent;

  while (parent && current === parent.left) {
    current = parent;
    parent = parent.parent;
  }

  return parent;
}
```

**Complexity**

- Time: O(H).
- Auxiliary space: O(1).

# **5. Validate a BST**

**Problem Statement**

Determine whether a binary tree satisfies BST ordering.

**Input**

```javascript
const tree = {
  value: 10,
  left: {
    value: 5,
    left: { value: 2, left: null, right: null },
    right: { value: 12, left: null, right: null },
  },
  right: {
    value: 15,
    left: null,
    right: null,
  },
};
```

**Output**

```javascript
false;
```

**Explanation**

Node `12` is in the left subtree of `10`, but `12 > 10`.

Checking only the immediate children is insufficient. Every node must satisfy the bounds inherited from all its ancestors.

### **Optimized implementation**

```javascript
function validateBST(root) {
  function validate(node, min, max) {
    if (!node) return true;

    if (node.value <= min || node.value >= max) {
      return false;
    }

    return (
      validate(node.left, min, node.value) &&
      validate(node.right, node.value, max)
    );
  }

  return validate(root, -Infinity, Infinity);
}
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(H).

**Alternative:** Inorder traversal should produce a strictly increasing sequence for a BST with unique values. Check that each value is greater than the previous one.

# **6. Find kth smallest element**

**Problem Statement**

Find the kth smallest value in a BST.

**Input**

```javascript
k = 3;
```

**Output**

```javascript
5;
```

**Explanation**

Inorder traversal produces sorted values:

```javascript
[1, 2, 5, 7, 10, 13, 14, 15, 22];
```

The third smallest value is `5`.

### **Optimized implementation**

```javascript
function kthSmallest(root, k) {
  const stack = [];
  let current = root;
  let count = 0;

  while (current || stack.length) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    count++;

    if (count === k) {
      return current.value;
    }

    current = current.right;
  }

  return null;
}
```

**Complexity**

- Time: O(H + K).
- Auxiliary space: O(H).

**Alternative:** Maintain a subtree-size property on every node. This can support kth-smallest queries in O(H), provided subtree sizes are correctly updated during insertions and deletions.

# **7. Find kth largest element**

**Problem Statement**

Find the kth largest value in a BST.

**Input**

```javascript
k = 2;
```

**Output**

```javascript
15;
```

**Explanation**

Use reverse inorder traversal:

```plaintext
Right → Root → Left
```

This produces descending order:

```javascript
[22, 15, 14, 13, 10, 7, 5, 2, 1];
```

The second largest value is `15`.

### **Implementation**

```javascript
function kthLargest(root, k) {
  const stack = [];
  let current = root;
  let count = 0;

  while (current || stack.length) {
    while (current) {
      stack.push(current);
      current = current.right;
    }

    current = stack.pop();

    count++;

    if (count === k) {
      return current.value;
    }

    current = current.left;
  }

  return null;
}
```

**Complexity**

- Time: O(H + K).
- Auxiliary space: O(H).

**Alternative:** Use subtree sizes to find the kth largest in O(H).

# **8. Find lowest common ancestor (LCA)**

**Problem Statement**

Find the lowest common ancestor of two nodes in a BST.

**Input**

```javascript
node1 = 1;
node2 = 7;
```

**Output**

```javascript
5;
```

**Explanation**

The lowest common ancestor is the lowest node that has both target nodes as descendants.

The BST property helps:

- If both target values are smaller, move left.
- If both are larger, move right.
- Otherwise, the current node is the split point and therefore the LCA.

### **Implementation**

```javascript
function lowestCommonAncestor(root, p, q) {
  let current = root;

  while (current) {
    if (p < current.value && q < current.value) {
      current = current.left;
    } else if (p > current.value && q > current.value) {
      current = current.right;
    } else {
      return current.value;
    }
  }

  return null;
}
```

**Complexity**

- Time: O(H).
- Auxiliary space: O(1).

**Important:** This implementation assumes both values exist in the BST and values are unique. If that is not guaranteed, verify membership first.

# **9. Find all values within a range**

**Problem Statement**

Return all values between a minimum and maximum, inclusive.

**Input**

```javascript
min = 5;
max = 15;
```

**Output**

```javascript
[5, 7, 10, 13, 14, 15];
```

**Explanation**

The key optimization is subtree pruning.

If the current value is smaller than the minimum, there is no reason to explore its left subtree.

If it is larger than the maximum, there is no reason to explore its right subtree.

### **Implementation**

```javascript
function rangeLookup(root, min, max) {
  const result = [];

  function dfs(node) {
    if (!node) return;

    if (node.value > min) {
      dfs(node.left);
    }

    if (node.value >= min && node.value <= max) {
      result.push(node.value);
    }

    if (node.value < max) {
      dfs(node.right);
    }
  }

  dfs(root);

  return result;
}
```

**Complexity**

- Time: O(H + K) for a suitably balanced tree and range traversal, with worst case O(N).
- Auxiliary space: O(H), excluding output.
- K = number of returned values.

**Alternative:** Iterative inorder traversal with early termination once values exceed the maximum.

# **10. Remove all duplicate values**

**Problem Statement**

Given a BST that allows duplicate values, remove duplicates so that only one occurrence of each value remains.

**Input**

```javascript
[10, 5, 15, 5, 10, 15, 2];
```

**Output**

```javascript
[2, 5, 10, 15];
```

**Explanation**

A simple strategy is:

1. Perform inorder traversal.
2. Remove adjacent duplicates from the sorted result.
3. Build a new BST from the unique sorted values.

### **Implementation**

```javascript
function removeDuplicates(root) {
  const values = [];

  function inorder(node) {
    if (!node) return;

    inorder(node.left);
    values.push(node.value);
    inorder(node.right);
  }

  inorder(root);

  const unique = values.filter(
    (value, index) => index === 0 || value !== values[index - 1],
  );

  return buildBalancedBST(unique, 0, unique.length - 1);
}

function buildBalancedBST(arr, left, right) {
  if (left > right) return null;

  const mid = left + Math.floor((right - left) / 2);

  const node = new BSTNode(arr[mid]);

  node.left = buildBalancedBST(arr, left, mid - 1);
  node.right = buildBalancedBST(arr, mid + 1, right);

  return node;
}
```

**Complexity**

- Inorder traversal: O(N).
- Building the tree: O(N).
- Total time: O(N).
- Auxiliary space: O(N).

**Alternative:** Delete duplicates individually. This is more complicated and may be less efficient than rebuilding the tree.

# **11. Convert BST into sorted array**

**Problem Statement**

Convert a BST into an ascending sorted array.

**Input**

```javascript
const tree = new BST(10);
tree.insert(5);
tree.insert(15);
tree.insert(2);
tree.insert(7);
```

**Output**

```javascript
[2, 5, 7, 10, 15];
```

**Explanation**

Inorder traversal of a BST returns values in sorted order.

### **Implementation**

```javascript
function bstToSortedArray(root) {
  const result = [];
  const stack = [];
  let current = root;

  while (current || stack.length) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    result.push(current.value);

    current = current.right;
  }

  return result;
}
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(H), excluding output.
- Output space: O(N).

**Alternative:** Use a recursive inorder traversal or a generator to produce values lazily.

# **12. Recover a BST with two swapped nodes**

**Problem Statement**

Two nodes in a BST have had their values swapped accidentally. Recover the original BST by swapping those two values.

**Input**

Correct BST:

```plaintext
        10
       /  \
      5    15
     / \
    2   7
```

Suppose values `5` and `15` are swapped:

```plaintext
        10
       /  \
      15   5
     / \
    2   7
```

**Output**

Restore the original BST.

**Explanation**

Inorder traversal of a valid BST must be sorted.

Before recovery:

```javascript
[2, 15, 7, 10, 5];
```

There are two ordering violations:

- `15 > 7`
- `10 > 5`

Track:

- First misplaced node.
- Previous node.
- Second misplaced node.

### **Implementation**

```javascript
function recoverBST(root) {
  let first = null;
  let second = null;
  let previous = null;

  function inorder(node) {
    if (!node) return;

    inorder(node.left);

    if (previous && previous.value > node.value) {
      if (!first) {
        first = previous;
      }

      second = node;
    }

    previous = node;

    inorder(node.right);
  }

  inorder(root);

  if (first && second) {
    [first.value, second.value] = [second.value, first.value];
  }

  return root;
}
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(H).

**Alternative:** Morris inorder traversal achieves O(1) auxiliary space, but it temporarily modifies tree pointers and must restore every temporary link.

# **13. Balance an unbalanced BST**

**Problem Statement**

Convert an unbalanced BST into a height-balanced BST containing the same values.

**Input**

A skewed BST:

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

**Output**

```plaintext
       3
      / \
     1   4
      \   \
       2   5
```

**Explanation**

1. Convert the BST into a sorted array using inorder traversal.
2. Select the middle element as the root.
3. Recursively build the left and right subtrees.

### **Implementation**

```javascript
function balanceBST(root) {
  const values = [];

  function inorder(node) {
    if (!node) return;

    inorder(node.left);
    values.push(node.value);
    inorder(node.right);
  }

  inorder(root);

  function build(left, right) {
    if (left > right) return null;

    const mid = left + Math.floor((right - left) / 2);

    const node = new BSTNode(values[mid]);

    node.left = build(left, mid - 1);
    node.right = build(mid + 1, right);

    return node;
  }

  return build(0, values.length - 1);
}
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(N).
- Resulting height: O(log N).

**Alternative:** Use an AVL or Red-Black tree to maintain balance during insertions and deletions rather than rebuilding periodically.

# **14. Implement an AVL tree**

**Problem Statement**

Implement a self-balancing BST that maintains a height difference of at most one between the left and right subtrees of every node.

**Explanation**

An AVL tree is a BST with an additional balancing property:

\\[ BF = height(left) - height(right) \\]

A valid AVL node must satisfy:

\\[ -1 \leq BF \leq 1 \\]

When the balance factor becomes invalid, perform rotations.

[AVL Tree Rotations](https://images.openai.com/static-rsc-4/hxIgswDGwoz_9vOPWf9a-JNeWy4tci5gqQqsgOUWjwk_n-D044tY1S5oCkLPOfUWljyz9PvibvRDpeYYsNua3e4A14vMWmYl6KTSbnSJOU5v7_8hMD2f9E98kVWmuCF2cfhxFMWS_0dOMRYdXqHAivhhuxF2WDGQvxUuHrj7_zc?purpose=inline)

[AVL Tree Rotations](https://images.openai.com/static-rsc-4/CckR_Yza3DrmkHTS-t_kIaUUVs5F6MqgGzqbjkBJT5tH-nPRV1L-PWmez_fTP3OB7cIqc7UDBoNUsLVV2aTaFvMLZrdAbBIDtalMOsZjzBkEc_NYF_QYkt0SbiTCe94U3feqQAxYHdg0UDY5vKkBjI-O_s9zNC-mf4II_1IyZAk?purpose=inline)

[Linked List ( Data Structures ): AVL Tree](https://images.openai.com/static-rsc-4/Crr1qS51AXKfymErrlUs_KQK2EVAAC5iBnm1ssP-VqMiYn9xeKi0tc6RUVjhwpMoEAMYGOHI8Wc41hD_9jJzf_EqEiHKnnV73Sx-jXnsHDxrfjuEs2MhniVvSlGoMnexuZAngOVpuVeVqU-7WfG0CPgPYkaJiRj5gTakk3L-clI?purpose=inline)

8

### **Four rotation cases**

| Case | Cause             | Correction                                  |
| ---- | ----------------- | ------------------------------------------- |
| LL   | Left-left heavy   | Right rotation                              |
| RR   | Right-right heavy | Left rotation                               |
| LR   | Left-right heavy  | Left rotation on child, then right rotation |
| RL   | Right-left heavy  | Right rotation on child, then left rotation |

### **Implementation: Node and rotations**

```javascript
class AVLNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

function height(node) {
  return node ? node.height : 0;
}

function updateHeight(node) {
  node.height = 1 + Math.max(height(node.left), height(node.right));
}

function balanceFactor(node) {
  return height(node.left) - height(node.right);
}

function rightRotate(y) {
  const x = y.left;
  const subtree = x.right;

  x.right = y;
  y.left = subtree;

  updateHeight(y);
  updateHeight(x);

  return x;
}

function leftRotate(x) {
  const y = x.right;
  const subtree = y.left;

  y.left = x;
  x.right = subtree;

  updateHeight(x);
  updateHeight(y);

  return y;
}
```

### **AVL insertion**

```javascript
function avlInsert(root, value) {
  if (!root) return new AVLNode(value);

  if (value < root.value) {
    root.left = avlInsert(root.left, value);
  } else if (value > root.value) {
    root.right = avlInsert(root.right, value);
  } else {
    return root;
  }

  updateHeight(root);

  const balance = balanceFactor(root);

  // LL
  if (balance > 1 && value < root.left.value) {
    return rightRotate(root);
  }

  // RR
  if (balance < -1 && value > root.right.value) {
    return leftRotate(root);
  }

  // LR
  if (balance > 1 && value > root.left.value) {
    root.left = leftRotate(root.left);
    return rightRotate(root);
  }

  // RL
  if (balance < -1 && value < root.right.value) {
    root.right = rightRotate(root.right);
    return leftRotate(root);
  }

  return root;
}
```

Usage:

```javascript
let root = null;

[10, 20, 30, 40, 50, 25].forEach((value) => {
  root = avlInsert(root, value);
});
```

**Complexity**

| Operation | Complexity |
| --------- | ---------- |
| Search    | O(log N)   |
| Insert    | O(log N)   |
| Delete    | O(log N)   |
| Traversal | O(N)       |

This implementation demonstrates AVL insertion. A complete AVL implementation also needs deletion with height updates and rebalancing while unwinding the recursive calls.

# **15. Implement a Red-Black Tree**

**Problem Statement**

Implement a self-balancing BST using node colors and rotations.

**Explanation**

A Red-Black Tree uses five properties:

1. Every node is red or black.
2. The root is black.
3. All null leaves (NIL sentinels) are black.
4. A red node cannot have a red child.
5. Every path from a node to its descendant NIL leaves has the same number of black nodes.

[Red Black Tree Insertion](https://images.openai.com/static-rsc-4/AZHvMbxhTH7cQYuJLdhVkOFLCY3dfXoSxyKhtL6vKNRkITJGCa0WJ3PyYwXNNA7XoOtjj3AdFrViMShYJmHlaIXW80G9cF6aN9EEA4x-n66bJQ6APcHlynY12GE_rhN-1zYeTgILdH70OQyBUJX72jgGBqcbX4DPVMMfSqscDcM?purpose=inline)

[pages.cs.wisc.edu](https://pages.cs.wisc.edu/~zhang3257/?utm_source=chatgpt.com)

These properties guarantee logarithmic height.

### **Example node structure**

```javascript
const RED = "RED";
const BLACK = "BLACK";

class RBNode {
  constructor(value, color = RED) {
    this.value = value;
    this.color = color;
    this.left = null;
    this.right = null;
    this.parent = null;
  }
}
```

### **Core rotation example**

```javascript
function rotateLeft(root, x) {
  const y = x.right;

  x.right = y.left;

  if (y.left) {
    y.left.parent = x;
  }

  y.parent = x.parent;

  if (!x.parent) {
    root = y;
  } else if (x === x.parent.left) {
    x.parent.left = y;
  } else {
    x.parent.right = y;
  }

  y.left = x;
  x.parent = y;

  return root;
}
```

A right rotation is the mirror operation.

### **Insertion overview**

1. Insert the new node using ordinary BST insertion.
2. Color the new node red.
3. If its parent is black, the tree is valid.
4. If its parent is red, use the uncle's color to choose recoloring or rotations.
5. Make the root black.

**Complexity**

| Operation | Complexity |
| --------- | ---------- |
| Search    | O(log N)   |
| Insert    | O(log N)   |
| Delete    | O(log N)   |
| Traversal | O(N)       |

**Production trade-off:** Red-Black Trees provide predictable logarithmic operations with fewer balancing constraints than AVL trees. Full implementation requires insertion and deletion fix-up procedures, including recoloring and rotations.

# **Summary: All 15 problems**

| #   | Problem           | Main technique                    | Time complexity           |
| --- | ----------------- | --------------------------------- | ------------------------- |
| 1   | Iterative BST     | Stack and pointers                | O(H) / O(N)               |
| 2   | Minimum / Maximum | Leftmost / rightmost              | O(H)                      |
| 3   | Successor         | Parent pointers                   | O(H)                      |
| 4   | Predecessor       | Parent pointers                   | O(H)                      |
| 5   | Validate BST      | Range bounds                      | O(N)                      |
| 6   | Kth smallest      | Inorder                           | O(H + K)                  |
| 7   | Kth largest       | Reverse inorder                   | O(H + K)                  |
| 8   | LCA               | BST ordering                      | O(H)                      |
| 9   | Range lookup      | Pruning                           | O(H + K) typical balanced |
| 10  | Remove duplicates | Inorder + rebuild                 | O(N)                      |
| 11  | Sorted array      | Inorder                           | O(N)                      |
| 12  | Recover BST       | Inorder violations                | O(N)                      |
| 13  | Balance BST       | Sorted array + divide-and-conquer | O(N)                      |
| 14  | AVL tree          | Rotations                         | O(log N)                  |
| 15  | Red-Black Tree    | Recoloring + rotations            | O(log N)                  |

## **Recommended interview preparation order**

I recommend mastering these in three stages:

Stage 1

**Core BST operations**

Problems 1–9: iterative operations, successor, predecessor, validation, kth element, LCA, and range lookup.

Stage 2

**BST transformations**

Problems 10–13: duplicate removal, conversion, recovery, and balancing.

Stage 3

**Self-balancing trees**

Problems 14–15: AVL and Red-Black Trees, including rotations and balancing invariants.

**Important distinction:** A normal BST can degrade to O(N) operations. AVL and Red-Black Trees maintain O(log N) search, insertion, and deletion by actively balancing the tree.

For senior interviews, focus especially on problems 3, 5, 6, 8, 12, and 14. These reveal whether you understand BST invariants rather than just traversal syntax.
