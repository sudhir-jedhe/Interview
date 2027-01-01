# **BST Traversal – Code Review**

Your implementation is **correct**. You have implemented all three standard Binary Search Tree (BST) traversals using recursion.

The main difference between them is the order in which the current node is processed relative to its left and right subtrees.

All three implementations correct

## **1. Problem Statement**

Given a Binary Search Tree, implement:

1. Preorder traversal – Root → Left → Right.
2. Inorder traversal – Left → Root → Right.
3. Postorder traversal – Left → Right → Root.

## **2. Input**

Your BST:

```plaintext
             10
           /    \
          5      18
         / \       \
        1   7       21
```

## **3. Output**

**Preorder – Root → Left → Right**

# **10 5 1 7 18 21**

**Postorder – Left → Right → Root**

# **1 7 5 21 18 10**

**Inorder – Left → Root → Right**

# **1 5 7 10 18 21**

**Correction in your problem description:** The postorder example contains `20`, but the tree has `21`. The correct postorder traversal is `1 7 5 21 18 10`.

## **4. Explanation**

### **A. Preorder traversal**

Order:

```plaintext
Root → Left → Right
```

Your implementation:

```javascript
function preOrderTraversal(tree) {
  if (!tree) return;

  process.stdout.write(tree.value + " ");

  preOrderTraversal(tree.left);
  preOrderTraversal(tree.right);
}
```

Execution:

1. Visit `10`.
2. Visit left subtree: `5`.
3. Visit left subtree of `5`: `1`.
4. Visit right subtree of `5`: `7`.
5. Visit right subtree of `10`: `18`.
6. Visit right subtree of `18`: `21`.

Output:

```plaintext
10 5 1 7 18 21
```

[PPT - CS503: Eighth Lecture, Fall 2008 Binary Trees PowerPoint Presentation - ID:549254](https://images.openai.com/static-rsc-4/AKPvU6Xaamr_1zMvJYbrUpC46o5q6Yt-lVGCPbmKkwJN1glx0ZG1xN5PErDRmHLrffcJB-FWvfKOzvll6FI1lYdha-QZu0qwvm_DT702KTpiM1D3coaOPDnt8IaoIsIvmAPY-UsiSICu8Fmj24y_no4iqXlDLmdZqI1Ge69ybAs?purpose=inline)

[slideserve.com](https://www.slideserve.com/dreama/cs503-eighth-lecture-fall-2008-binary-trees-powerpoint-ppt-presentation?utm_source=chatgpt.com)

**Use cases:**

- Copying or serializing a tree.
- Creating a tree from preorder data when additional information is available.
- Processing parent nodes before children.

### **B. Postorder traversal**

Order:

```plaintext
Left → Right → Root
```

Your implementation:

```javascript
function postOrderTraversal(tree) {
  if (!tree) return;

  postOrderTraversal(tree.left);
  postOrderTraversal(tree.right);

  process.stdout.write(tree.value + " ");
}
```

Execution:

1. Visit `1`.
2. Visit `7`.
3. Visit `5`.
4. Visit `21`.
5. Visit `18`.
6. Visit `10`.

Output:

```plaintext
1 7 5 21 18 10
```

[Become Master in Tree - Discuss - LeetCode](https://images.openai.com/static-rsc-4/jwzgmQ9LpCydwZXo8pyWuSTnobsY5XKSjxGpxL25Biy-PHSPK8UjyGahCUBWnGqITlyJMS0GIMIaScSTQbZ1PKxXlVb8ylje_uxUMD6_dKb7iqlDTswWiZ6YszIbaxmZH9SCBh4SfwEp0o-EKezkgl1D1WFPWtxuyv4Sr62Ymk8?purpose=inline)

[leetcode.com](https://leetcode.com/discuss/study-guide/1820334/become-master-in-tree/?utm_source=chatgpt.com)

**Use cases:**

- Deleting a tree.
- Calculating tree height.
- Calculating tree diameter.
- Checking whether a tree is height-balanced.
- Bottom-up tree dynamic programming.

### **C. Inorder traversal**

Order:

```plaintext
Left → Root → Right
```

Your implementation:

```javascript
function inOrderTraversal(tree) {
  if (!tree) return;

  inOrderTraversal(tree.left);

  process.stdout.write(tree.value + " ");

  inOrderTraversal(tree.right);
}
```

Output:

```plaintext
1 5 7 10 18 21
```

[Traversal of Binary Tree - PreOrder, InOrder and PostOrder](https://images.openai.com/static-rsc-4/hn9I-Ni3I2T-vwimo37uQt64kFAqBYG-wbCPLTSiSAq9C42wY42JyZhPnfTnW1dEFwhBGTJ-hMIBTALlPUhiVFolrhZDz0KhYpUSNKwo0nILXKx1fIJy2ILTqjZcopM4-FqKAZkJDBKrg0pIlvY3_4JWhW63eFP0trke6nxkg3w?purpose=inline)

[saralcode.com](https://www.saralcode.com/dsa/traversal-of-binary-tree-preorder-inorder-and-postorder?utm_source=chatgpt.com)

**Important BST property:** Inorder traversal of a BST with the usual ordering rules produces values in ascending order.

Use cases:

- Getting sorted BST values.
- Finding the kth smallest element.
- Checking whether a binary tree is a BST.
- Finding predecessor and successor.

## **5. Review of your BST insert implementation**

Your insertion implementation is also correct.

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

One important detail:

```javascript
if (value < currentNode.value)
```

Otherwise, the value goes into the right subtree.

Your implementation therefore places duplicate values on the right.

This is a valid duplicate-handling policy, provided your search and validation logic follow the same policy.

## **6. Improved implementation – Return arrays instead of printing**

For interviews and coding platforms, returning arrays is usually more useful than printing directly.

```javascript
function inOrderTraversal(tree, result = []) {
  if (!tree) return result;

  inOrderTraversal(tree.left, result);
  result.push(tree.value);
  inOrderTraversal(tree.right, result);

  return result;
}

function preOrderTraversal(tree, result = []) {
  if (!tree) return result;

  result.push(tree.value);
  preOrderTraversal(tree.left, result);
  preOrderTraversal(tree.right, result);

  return result;
}

function postOrderTraversal(tree, result = []) {
  if (!tree) return result;

  postOrderTraversal(tree.left, result);
  postOrderTraversal(tree.right, result);
  result.push(tree.value);

  return result;
}
```

Usage:

```javascript
console.log(preOrderTraversal(tree));
// [10, 5, 1, 7, 18, 21]

console.log(postOrderTraversal(tree));
// [1, 7, 5, 21, 18, 10]

console.log(inOrderTraversal(tree));
// [1, 5, 7, 10, 18, 21]
```

### **Complexity**

Let N be the total number of nodes and H be the tree height.

| Traversal | Time | Auxiliary recursion space |
| --------- | ---- | ------------------------- |
| Preorder  | O(N) | O(H)                      |
| Inorder   | O(N) | O(H)                      |
| Postorder | O(N) | O(H)                      |

The returned result array requires O(N) additional space.

## **7. Alternative approach – Iterative traversals**

Recursive traversal uses the JavaScript call stack. Iterative traversal uses an explicit stack.

### **A. Iterative preorder**

```javascript
function preOrderIterative(root) {
  if (!root) return [];

  const result = [];
  const stack = [root];

  while (stack.length) {
    const node = stack.pop();

    result.push(node.value);

    // Right first because stack is LIFO.
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }

  return result;
}
```

### **B. Iterative inorder**

```javascript
function inOrderIterative(root) {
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

### **C. Iterative postorder – Two stacks**

```javascript
function postOrderIterative(root) {
  if (!root) return [];

  const stack1 = [root];
  const stack2 = [];
  const result = [];

  while (stack1.length) {
    const node = stack1.pop();

    stack2.push(node);

    if (node.left) stack1.push(node.left);
    if (node.right) stack1.push(node.right);
  }

  while (stack2.length) {
    result.push(stack2.pop().value);
  }

  return result;
}
```

| Approach            | Time | Auxiliary space |
| ------------------- | ---- | --------------- |
| Recursive preorder  | O(N) | O(H)            |
| Recursive inorder   | O(N) | O(H)            |
| Recursive postorder | O(N) | O(H)            |
| Iterative preorder  | O(N) | O(N) worst case |
| Iterative inorder   | O(N) | O(H)            |
| Iterative postorder | O(N) | O(N)            |

## **8. Important BST traversal variations**

These are common interview follow-ups.

1\. Find the kth smallest element in a BSTUse inorder traversal. The values arrive in ascending order. Stop once the kth node is visited. O(H + K) time with iterative inorder, O(H) auxiliary space.2. Find the kth largest element in a BSTUse reverse inorder: Right → Root → Left. Stop at the kth visited node. O(H + K) time.3. Validate whether a binary tree is a BSTUse lower and upper bounds for every node. Check that each value lies strictly within its allowed range. O(N) time and O(H) recursion space.4. Find the predecessor and successorInorder predecessor is the previous node in sorted order; successor is the next node. Use parent pointers or BST search logic for O(H) time.5. Find the lowest common ancestor in a BSTCompare both target values with the current node. Move left if both are smaller, right if both are larger; otherwise the current node is the LCA. O(H) time.6. Find whether two BSTs contain the same valuesCompare their inorder sequences. O(N + M) time and O(N + M) result storage; alternatively compare sorted streams to reduce storage.7. Convert a BST into a sorted arrayUse inorder traversal and append every visited value. O(N) time and O(N) output space.8. Find the range of values in a BSTUse BST pruning: skip the left subtree if the current value is below the lower bound and skip the right subtree if it exceeds the upper bound. O(N) worst case.9. Recover a BST where two nodes were swappedUse inorder traversal to find one or two ordering violations, then swap the misplaced node values. O(N) time and O(H) stack space; Morris traversal can reduce auxiliary space.10. Implement Morris inorder traversalUse temporary predecessor threads to traverse without recursion or an explicit stack. O(N) time and O(1) auxiliary space, but the tree is temporarily modified and must be restored.

## **9. Important interview comparison**

| Traversal | Order             | Common application   |
| --------- | ----------------- | -------------------- |
| Preorder  | Root, Left, Right | Serialization        |
| Inorder   | Left, Root, Right | Sorted BST values    |
| Postorder | Left, Right, Root | Tree DP and deletion |

**Remember these three patterns:**

```javascript
// Preorder
process(node);
dfs(node.left);
dfs(node.right);

// Inorder
dfs(node.left);
process(node);
dfs(node.right);

// Postorder
dfs(node.left);
dfs(node.right);
process(node);
```

The only difference is where `process(node)` appears.

**My recommendation:** Practise implementing all three recursively and iteratively. Then practise kth smallest, kth largest, BST validation, and Morris traversal. These are natural follow-ups in senior JavaScript/DSA interviews.

# **BST Traversal – 10 Advanced Interview Problems (JavaScript)**

These are important BST interview problems. We'll cover the problem statement, example, optimized JavaScript implementation, explanation, complexity, and important edge cases for each.

First, let's use this BST for examples:

```plaintext
             10
           /    \
          5      18
         / \       \
        1   7       21
```

Inorder traversal:

```javascript
[1, 5, 7, 10, 18, 21];
```

# **1. Find the Kth Smallest Element in a BST**

## **Problem Statement**

Given a BST and an integer `k`, return the kth smallest element.

## **Input**

```javascript
BST = [10, 5, 18, 1, 7, 21];
k = 3;
```

## **Output**

```javascript
7;
```

## **Explanation**

Inorder traversal produces sorted values:

```plaintext
1 → 5 → 7 → 10 → 18 → 21
```

The third smallest element is `7`.

## **Optimized approach – Iterative Inorder**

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

### **Complexity**

- Time: O(H + K), worst case O(N).
- Auxiliary space: O(H).

**Why O(H + K)?** We descend to the first node in O(H), then visit the next K nodes in inorder.

### **Important edge cases**

- `k = 1`: smallest element.
- `k = N`: largest element.
- `k > N`: return `null`.
- `k <= 0`: invalid input.
- Duplicate values: define whether duplicates count as separate elements.

# **2. Find the Kth Largest Element in a BST**

## **Problem Statement**

Given a BST and integer `k`, return the kth largest element.

## **Input**

```javascript
k = 2;
```

## **Output**

```javascript
18;
```

## **Explanation**

Reverse inorder traversal:

```plaintext
21 → 18 → 10 → 7 → 5 → 1
```

The second largest element is `18`.

## **Optimized approach – Reverse Inorder**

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

### **Complexity**

- Time: O(H + K), worst case O(N).
- Auxiliary space: O(H).

**Interview takeaway:** Kth smallest uses inorder; kth largest uses reverse inorder.

# **3. Validate Whether a Binary Tree Is a BST**

## **Problem Statement**

Given a binary tree, determine whether it satisfies BST ordering rules.

For this implementation, assume:

- Left subtree values are strictly smaller.
- Right subtree values are strictly greater.
- Duplicate values are not allowed.

## **Input**

```plaintext
       10
      /  \
     5    18
         /
        7
```

## **Output**

```javascript
false;
```

## **Explanation**

Node `7` is in the right subtree of `10`, but `7 < 10`.

Checking only the immediate parent-child relationship is insufficient.

## **Optimized approach – Range validation**

Each node must satisfy a valid lower and upper bound.

```javascript
function validateBst(tree) {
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

  return validate(tree, -Infinity, Infinity);
}
```

### **Dry run**

At root:

```plaintext
10: (-Infinity, Infinity)
```

Left child:

```plaintext
5: (-Infinity, 10)
```

Right child:

```plaintext
18: (10, Infinity)
```

Node `7` under node `18`:

```plaintext
7: (10, 18)
```

Since `7` is not greater than `10`, validation fails.

### **Complexity**

- Time: O(N).
- Auxiliary space: O(H).

**Important:** The strict bounds above reject duplicates. If your BST permits duplicates on the right, use inclusive/exclusive bounds consistently with your insertion policy.

# **4. Find the Inorder Predecessor and Successor**

## **Problem Statement**

Given a BST and a target value, find:

- Predecessor: largest value smaller than the target.
- Successor: smallest value larger than the target.

## **Input**

```javascript
target = 10;
```

## **Output**

```javascript
{
  predecessor: 7,
  successor: 18
}
```

## **Optimized approach**

```javascript
function findPredecessorSuccessor(root, target) {
  let predecessor = null;
  let successor = null;

  let current = root;

  while (current) {
    if (target < current.value) {
      successor = current;
      current = current.left;
    } else if (target > current.value) {
      predecessor = current;
      current = current.right;
    } else {
      // Predecessor: maximum in left subtree.
      if (current.left) {
        let node = current.left;

        while (node.right) {
          node = node.right;
        }

        predecessor = node;
      }

      // Successor: minimum in right subtree.
      if (current.right) {
        let node = current.right;

        while (node.left) {
          node = node.left;
        }

        successor = node;
      }

      break;
    }
  }

  return {
    predecessor: predecessor?.value ?? null,
    successor: successor?.value ?? null,
  };
}
```

### **Complexity**

- Time: O(H).
- Auxiliary space: O(1).

**Important:** This implementation finds predecessor and successor of an existing target value. If the target does not exist, it returns the nearest smaller and larger values encountered during the search, which are still its predecessor and successor in the BST's sorted value set.

# **5. Find the Lowest Common Ancestor (LCA) in a BST**

## **Problem Statement**

Given a BST and two target nodes, find their lowest common ancestor.

The LCA is the lowest node that is an ancestor of both targets.

## **Input**

```javascript
node1 = 1;
node2 = 7;
```

## **Output**

```javascript
5;
```

## **Explanation**

Both nodes are located in the left subtree of `10`, and their lowest common ancestor is `5`.

## **Optimized approach**

```javascript
function lowestCommonAncestor(root, p, q) {
  let current = root;

  while (current) {
    if (p.value < current.value && q.value < current.value) {
      current = current.left;
    } else if (p.value > current.value && q.value > current.value) {
      current = current.right;
    } else {
      return current;
    }
  }

  return null;
}
```

### **Complexity**

- Time: O(H).
- Auxiliary space: O(1).

**Important:** This implementation assumes both target nodes belong to the BST and that values are unique. If membership is not guaranteed, validate that both nodes exist before returning an LCA.

# **6. Check Whether Two BSTs Contain the Same Values**

## **Problem Statement**

Given two BSTs, determine whether they contain the same values.

Their shapes may be different.

## **Input**

```javascript
Tree1 = [10, 5, 18, 1, 7, 21];

Tree2 = [5, 1, 10, 7, 18, 21];
```

## **Output**

```javascript
true;
```

## **Explanation**

Their inorder traversals are identical:

```javascript
[1, 5, 7, 10, 18, 21];
```

## **Optimized approach – Compare inorder traversals**

```javascript
function sameBstsValues(root1, root2) {
  function inorder(root, result) {
    if (!root) return;

    inorder(root.left, result);
    result.push(root.value);
    inorder(root.right, result);
  }

  const first = [];
  const second = [];

  inorder(root1, first);
  inorder(root2, second);

  if (first.length !== second.length) {
    return false;
  }

  for (let i = 0; i < first.length; i++) {
    if (first[i] !== second[i]) {
      return false;
    }
  }

  return true;
}
```

### **Complexity**

- Time: O(N + M).
- Auxiliary space: O(N + M) for both arrays.

### **Alternative – Compare sorted iterators**

We can use two iterative inorder generators and compare values as they are produced.

This avoids storing both complete arrays.

```javascript
function* inorderGenerator(root) {
  const stack = [];
  let current = root;

  while (current || stack.length) {
    while (current) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop();

    yield current.value;

    current = current.right;
  }
}

function sameBstsValuesStreaming(root1, root2) {
  const a = inorderGenerator(root1);
  const b = inorderGenerator(root2);

  while (true) {
    const x = a.next();
    const y = b.next();

    if (x.done || y.done) {
      return x.done === y.done;
    }

    if (x.value !== y.value) {
      return false;
    }
  }
}
```

- Time: O(N + M) worst case.
- Auxiliary space: O(H1 + H2).

# **7. Convert a BST into a Sorted Array**

## **Problem Statement**

Given a BST, return all its values in ascending order.

## **Input**

```javascript
[10, 5, 18, 1, 7, 21];
```

## **Output**

```javascript
[1, 5, 7, 10, 18, 21];
```

## **Optimized approach**

```javascript
function bstToSortedArray(root) {
  const result = [];

  function inorder(node) {
    if (!node) return;

    inorder(node.left);
    result.push(node.value);
    inorder(node.right);
  }

  inorder(root);

  return result;
}
```

### **Complexity**

- Time: O(N).
- Auxiliary space: O(H), excluding output.
- Output space: O(N).

**Interview takeaway:** Inorder traversal is the natural solution because BST ordering already provides sorted output.

# **8. Find All Values Within a Given Range in a BST**

## **Problem Statement**

Given a BST and a range `[low, high]`, return all values within that range in ascending order.

## **Input**

```javascript
low = 5;
high = 18;
```

## **Output**

```javascript
[5, 7, 10, 18];
```

## **Optimized approach – BST pruning**

```javascript
function rangeLookup(root, low, high) {
  const result = [];

  function dfs(node) {
    if (!node) return;

    if (node.value >= low) {
      dfs(node.left);
    }

    if (node.value >= low && node.value <= high) {
      result.push(node.value);
    }

    if (node.value <= high) {
      dfs(node.right);
    }
  }

  dfs(root);

  return result;
}
```

### **Explanation**

If the current node is smaller than `low`, its entire left subtree is also too small.

If the current node is greater than `high`, its entire right subtree is also too large.

We skip those unnecessary branches.

### **Complexity**

- Time: O(N) worst case; more precisely O(V + K), where V is the number of visited nodes and K is the number of returned values.
- Auxiliary space: O(H), excluding output.

# **9. Recover a BST Where Two Nodes Were Swapped**

## **Problem Statement**

Two node values in a BST have accidentally been swapped.

Recover the original BST without changing its structure.

## **Input**

Correct inorder:

```javascript
[1, 5, 7, 10, 18, 21];
```

Swapped inorder:

```javascript
[1, 18, 7, 10, 5, 21];
```

## **Output**

```javascript
[1, 5, 7, 10, 18, 21];
```

## **Explanation**

A valid BST's inorder traversal must be sorted.

We identify the two misplaced nodes by detecting ordering violations.

### **Optimized approach**

```javascript
function recoverBst(root) {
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
}
```

### **Why does this work?**

There are two possibilities.

**Case 1: Swapped nodes are not adjacent in inorder order.**

```plaintext
Correct:  1 5 7 10 18 21
Swapped:  1 18 7 10 5 21
```

There are two violations:

- `18 > 7`
- `10 > 5`

The misplaced nodes are `18` and `5`.

**Case 2: Swapped nodes are adjacent.**

```plaintext
Correct: 1 5 7 10
Swapped: 1 7 5 10
```

There is only one violation: `7 > 5`.

The misplaced nodes are still identified correctly.

### **Complexity**

- Time: O(N).
- Auxiliary space: O(H).

**Important:** This assumes exactly two distinct node values were swapped and the original BST had unique keys.

# **10. Implement Morris Inorder Traversal**

## **Problem Statement**

Implement inorder traversal without recursion and without an explicit stack.

The expected auxiliary space complexity is O(1).

## **Key idea**

Normally, inorder traversal requires remembering ancestors while moving down the left subtree.

Morris traversal temporarily creates a link from the inorder predecessor back to the current node.

This link is called a temporary thread.

[Morris Traversal: An Ingenious Space-Efficient Tree Traversal Algorithm | by Anudeep Balla | Medium](https://images.openai.com/static-rsc-4/o7tUrcKuBUIiQyRExqhhZVEBDITEXQx1W1KxpdJX0JErNTy6aRERpj65oAkmfOrvTlJhCNn1XGDXnoS--XC1ySInx6HpnSgc2_6K9WulVDAlp3gQngtY7lAxrlcaMbyDu2TJvrCSARiiF8rVTJXzO4XHlli1xSLlnMjo-V-SfHw?purpose=inline)

[medium.com](https://medium.com/%40anudeepballa7/morris-traversal-an-ingenious-space-efficient-tree-traversal-algorithm-49c3c6b57962?utm_source=chatgpt.com)

### **JavaScript implementation**

```javascript
function morrisInorder(root) {
  const result = [];
  let current = root;

  while (current) {
    if (!current.left) {
      result.push(current.value);
      current = current.right;
    } else {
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

        result.push(current.value);

        current = current.right;
      }
    }
  }

  return result;
}
```

### **How it works**

There are two cases:

**Case 1: Current node has no left child**

```javascript
result.push(current.value);
current = current.right;
```

We can process the node immediately.

**Case 2: Current node has a left child**

Find its inorder predecessor.

- If the predecessor's right pointer is null, create a temporary thread to the current node and move left.
- If the predecessor already points to the current node, remove the thread, process the current node, and move right.

### **Complexity**

- Time: O(N).
- Auxiliary space: O(1), excluding the output array.

**Important production consideration:** Morris traversal temporarily modifies the tree. It must restore every temporary link. Do not use it when concurrent operations or readers require the tree to remain unchanged during traversal.

# **Final comparison – All 10 problems**

| #   | Problem                 | Main technique      | Time     |
| --- | ----------------------- | ------------------- | -------- |
| 1   | Kth smallest            | Inorder             | O(H + K) |
| 2   | Kth largest             | Reverse inorder     | O(H + K) |
| 3   | Validate BST            | Range validation    | O(N)     |
| 4   | Predecessor / Successor | BST search          | O(H)     |
| 5   | Lowest Common Ancestor  | BST property        | O(H)     |
| 6   | Compare BST values      | Inorder comparison  | O(N + M) |
| 7   | BST to sorted array     | Inorder             | O(N)     |
| 8   | Range lookup            | BST pruning         | O(V + K) |
| 9   | Recover swapped BST     | Inorder violations  | O(N)     |
| 10  | Morris traversal        | Temporary threading | O(N)     |

## **Senior interview concepts to remember**

1. **Inorder traversal:** Converts BST structure into sorted order.
2. **Reverse inorder:** Provides descending order.
3. **Range validation:** Checks the entire ancestor constraint, not just the parent.
4. **BST pruning:** Avoids visiting irrelevant subtrees.
5. **Post-order vs inorder:** Post-order is useful for bottom-up calculations; inorder is useful for sorted BST operations.
6. **Morris traversal:** Trades temporary tree mutation for O(1) auxiliary space.

A useful next step is to implement these ten problems without looking at the solutions, paying particular attention to duplicate-key policies, missing targets, and skewed trees.
