***buidPreorderInOrder.md***

```js
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function buildTree(preorder, inorder) {
    // Map to store indices of inorder elements for quick lookup
    const inorderMap = new Map();
    inorder.forEach((val, idx) => inorderMap.set(val, idx));
    
    // Recursive helper function
    function buildTreeHelper(preorder, inorder, preorderStart, preorderEnd, inorderStart, inorderEnd) {
        if (preorderStart > preorderEnd || inorderStart > inorderEnd) {
            return null;
        }
        
        // Root value from preorder
        const rootValue = preorder[preorderStart];
        const root = new TreeNode(rootValue);
        
        // Find index of rootValue in inorder array
        const rootIndexInorder = inorderMap.get(rootValue);
        
        // Calculate sizes of left and right subtrees
        const leftSubtreeSize = rootIndexInorder - inorderStart;
        const rightSubtreeSize = inorderEnd - rootIndexInorder;
        
        // Recursively build left and right subtrees
        root.left = buildTreeHelper(preorder, inorder, 
                                    preorderStart + 1, preorderStart + leftSubtreeSize, 
                                    inorderStart, rootIndexInorder - 1);
        root.right = buildTreeHelper(preorder, inorder, 
                                     preorderEnd - rightSubtreeSize + 1, preorderEnd, 
                                     rootIndexInorder + 1, inorderEnd);
        
        return root;
    }
    
    // Start the recursive build
    return buildTreeHelper(preorder, inorder, 0, preorder.length - 1, 0, inorder.length - 1);
}

// Example usage:
const preorder1 = [3,9,20,15,7];
const inorder1 = [9,3,15,20,7];
console.log(buildTree(preorder1, inorder1));


/************************************************ */

function TreeNode(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
  
  function buildTree(preorder, inorder) {
    if (!preorder || !inorder) return null;
  
    const rootVal = preorder[0];
    const rootIndex = inorder.indexOf(rootVal);
  
    const leftPreorder = preorder.slice(1, rootIndex + 1);
    const rightPreorder = preorder.slice(rootIndex + 1);
    const leftInorder = inorder.slice(0, rootIndex);
    const rightInorder = inorder.slice(rootIndex + 1);
  
    const root = new TreeNode(rootVal);
    root.left = buildTree(leftPreorder, leftInorder);
    root.right = buildTree(rightPreorder, rightInorder);
  
    return root;
  }
  
  // Example usage
  const preorder = [3, 9, 20, 15, 7];
  const inorder = [9, 3, 15, 20, 7];
  const root = buildTree(preorder, inorder);
  console.log(root); // Output: TreeNode { val: 3, left: TreeNode { val: 9, left: null, right: null }, right: TreeNode { val: 20, left: TreeNode { val: 15, left: null, right: null }, right: TreeNode { val: 7, left: null, right: null } } }

  ```

  Your two versions of the `buildTree` function are both valid solutions for constructing a binary tree from its `preorder` and `inorder` traversals. Let's break down the key differences between these two solutions, highlighting the strengths and weaknesses of each.

### **Version 1: Using a Map for Faster Lookup**

```javascript
function buildTree(preorder, inorder) {
    // Map to store indices of inorder elements for quick lookup
    const inorderMap = new Map();
    inorder.forEach((val, idx) => inorderMap.set(val, idx));

    // Recursive helper function
    function buildTreeHelper(preorder, inorder, preorderStart, preorderEnd, inorderStart, inorderEnd) {
        if (preorderStart > preorderEnd || inorderStart > inorderEnd) {
            return null;
        }

        // Root value from preorder
        const rootValue = preorder[preorderStart];
        const root = new TreeNode(rootValue);

        // Find index of rootValue in inorder array
        const rootIndexInorder = inorderMap.get(rootValue);

        // Calculate sizes of left and right subtrees
        const leftSubtreeSize = rootIndexInorder - inorderStart;
        const rightSubtreeSize = inorderEnd - rootIndexInorder;

        // Recursively build left and right subtrees
        root.left = buildTreeHelper(preorder, inorder, 
                                    preorderStart + 1, preorderStart + leftSubtreeSize, 
                                    inorderStart, rootIndexInorder - 1);
        root.right = buildTreeHelper(preorder, inorder, 
                                     preorderEnd - rightSubtreeSize + 1, preorderEnd, 
                                     rootIndexInorder + 1, inorderEnd);

        return root;
    }

    // Start the recursive build
    return buildTreeHelper(preorder, inorder, 0, preorder.length - 1, 0, inorder.length - 1);
}
```

#### **How it works:**

- **`inorderMap`**: A `Map` is used to store the index of each element in the `inorder` array. This allows O(1) time complexity for lookup operations when trying to find the root's position in the `inorder` array.
- **Helper function**: A recursive helper function is used to break down the problem, passing the current subarrays for both `preorder` and `inorder`.
  - The root is determined by the first element of `preorder`.
  - The index of the root in `inorder` is found using the `inorderMap` for constant time lookups.
  - The left and right subtrees are recursively built by adjusting the indices for the next set of elements.

#### **Pros:**

- **Efficient**: The use of the `inorderMap` reduces the time complexity of finding the root’s position in the `inorder` array from O(n) to O(1), making the overall time complexity O(n).
- **Clear Recursive Structure**: The recursive function is simple and clean, which makes the algorithm easy to understand.

#### **Cons:**

- **Space Complexity**: The map takes O(n) space. This is an additional memory overhead.
- **Additional Variables**: There are several parameters passed to the recursive helper, which can be a bit difficult to track.

---

### **Version 2: Using `indexOf()` to Find the Root in `inorder`**

```javascript
function buildTree(preorder, inorder) {
    if (!preorder || !inorder) return null;

    const rootVal = preorder[0];
    const rootIndex = inorder.indexOf(rootVal);

    const leftPreorder = preorder.slice(1, rootIndex + 1);
    const rightPreorder = preorder.slice(rootIndex + 1);
    const leftInorder = inorder.slice(0, rootIndex);
    const rightInorder = inorder.slice(rootIndex + 1);

    const root = new TreeNode(rootVal);
    root.left = buildTree(leftPreorder, leftInorder);
    root.right = buildTree(rightPreorder, rightInorder);

    return root;
}
```

#### **How it works:**

- The root node is always the first element in `preorder`.
- The `indexOf()` method is used to find the root’s index in the `inorder` array.
- The arrays are then sliced into subarrays for the left and right subtrees, and recursive calls are made to build them.

#### **Pros:**

- **Simplicity**: The implementation is simpler and easier to follow, especially with fewer parameters.
- **No Extra Space for `Map`**: It doesn’t require extra space for a map, and works directly with the arrays.

#### **Cons:**

- **`indexOf()` Complexity**: The `indexOf()` method has a time complexity of O(n) for each call, so this makes the overall time complexity O(n^2) in the worst case. Each recursive call finds the root in O(n) time, leading to a quadratic time complexity.
- **Inefficiency**: For large input sizes, this can lead to performance bottlenecks, especially when dealing with deep trees.

---

### **Which version to use?**

1. **Use Version 1 (with `Map`)** when you need better performance, especially with large input sizes. This implementation has a time complexity of O(n), and while it has an additional space overhead due to the `Map`, the benefits of constant-time lookups in the `inorder` array far outweigh this for larger trees.

2. **Use Version 2 (with `indexOf()`)** if you prefer a simpler implementation and the input size is small. The quadratic time complexity might be acceptable for small trees, but it's not optimal for large trees.

---

### **Example Usage:**

For both versions, the example usage would be the same:

```javascript
const preorder = [3, 9, 20, 15, 7];
const inorder = [9, 3, 15, 20, 7];
const root = buildTree(preorder, inorder);
console.log(root); // Output: TreeNode { val: 3, left: TreeNode { val: 9, left: null, right: null }, right: TreeNode { val: 20, left: TreeNode { val: 15, left: null, right: null }, right: TreeNode { val: 7, left: null, right: null } } }
```

---

### **Conclusion:**

- **For larger datasets**, **Version 1** is recommended due to its O(n) time complexity and efficient lookup mechanism.
- **For simpler implementations** or smaller inputs, **Version 2** is fine, but be mindful of the O(n^2) time complexity in case of large trees.

**********************

# **Construct Binary Tree from Preorder and Inorder Traversal**

Your two approaches are valid for building a binary tree when all node values are unique. However, there are some important improvements and edge cases to understand for a senior JavaScript interview.

**Problem:** Given two arrays:

- `preorder`: Root → Left → Right
- `inorder`: Left → Root → Right

Construct and return the original binary tree.

## **1. Understand the logic**

Consider:

```javascript
const preorder = [3, 9, 20, 15, 7];
const inorder = [9, 3, 15, 20, 7];
```

The first element of preorder is always the root.

**Step 1: Find the root**

# **3**

First element of preorder

**Step 2: Divide inorder**

**Left subtree**

## **[9]**

**Right subtree**

## **[15, 20, 7]**

**Step 3: Build recursively**

[LeetCode: 637. Average of Levels in Binary Tree](https://images.openai.com/static-rsc-4/VJC7CBwaZQ1CFV0TuFC_8z1iUFVHBoxiZcBhUzTxMJmWfUpSZHNwJKqQoQR3y5nzT6Nwyy6-rUe-SEOs6Rq1ROJsMdAodWyqoxPtx3mC5usGC4au-RpvQ14XwrXkKKLA_nbxN57JFm9oC2s7fkg3kg8d4A6uO-ADK8gQo4pEJ9k?purpose=inline)

[blog.salvatorelabs.com](https://blog.salvatorelabs.com/leetcode/637-average-of-levels-in-binary-tree/?utm_source=chatgpt.com)

Resulting tree structure

The important observation:

- Preorder tells us which node is the root.
- Inorder tells us which nodes belong to the left and right subtrees.

## **2. Approach 1 – Using Map and index boundaries**

O(n) time

This is your first approach. It avoids creating new arrays at every recursive call.

### **Improved implementation**

```javascript
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function buildTree(preorder, inorder) {
    if (preorder.length !== inorder.length) {
        throw new Error("Invalid traversal lengths");
    }

    const inorderMap = new Map();

    inorder.forEach((value, index) => {
        if (inorderMap.has(value)) {
            throw new Error("Duplicate values are not supported");
        }

        inorderMap.set(value, index);
    });

    let preorderIndex = 0;

    function helper(left, right) {
        if (left > right) {
            return null;
        }

        const rootValue = preorder[preorderIndex++];

        const root = new TreeNode(rootValue);

        const rootIndex = inorderMap.get(rootValue);

        if (rootIndex === undefined || rootIndex < left || rootIndex > right) {
            throw new Error("Invalid traversal sequences");
        }

        root.left = helper(left, rootIndex - 1);
        root.right = helper(rootIndex + 1, right);

        return root;
    }

    const root = helper(0, inorder.length - 1);

    if (preorderIndex !== preorder.length) {
        throw new Error("Invalid traversal sequences");
    }

    return root;
}
```

### **How does it work?**

Instead of passing six boundary parameters, we maintain one global `preorderIndex`.

Initially:

```javascript
preorderIndex = 0;
```

Every recursive call:

1. Gets the root from preorder.
2. Finds the root position in inorder using Map.
3. Builds the left subtree.
4. Builds the right subtree.

### **Dry run**

Input:

```javascript
preorder = [3, 9, 20, 15, 7];
inorder  = [9, 3, 15, 20, 7];
```

Map:

```javascript
{
    9  => 0,
    3  => 1,
    15 => 2,
    20 => 3,
    7  => 4
}
```

| Recursive call | Root | Inorder boundaries | Action              |
| -------------- | ---- | ------------------ | ------------------- |
| 1              | 3    | 0–4                | Build root          |
| 2              | 9    | 0–0                | Build left child    |
| 3              | 20   | 2–4                | Build right subtree |
| 4              | 15   | 2–2                | Build left child    |
| 5              | 7    | 4–4                | Build right child   |

Final tree:

```plaintext
        3
       / \
      9   20
         /  \
        15   7
```

**Complexity:**

- Time: O(n), expected Map lookup O(1).
- Space: O(n) for Map and tree nodes.
- Recursion stack: O(h), where h is tree height.
- Worst-case recursion depth: O(n) for a skewed tree.

## **3. Approach 2 – Using indexOf() and slice()**

This is your second implementation.

```javascript
function buildTree(preorder, inorder) {
    if (preorder.length === 0) {
        return null;
    }

    const rootValue = preorder[0];

    const rootIndex = inorder.indexOf(rootValue);

    const root = new TreeNode(rootValue);

    root.left = buildTree(
        preorder.slice(1, rootIndex + 1),
        inorder.slice(0, rootIndex)
    );

    root.right = buildTree(
        preorder.slice(rootIndex + 1),
        inorder.slice(rootIndex + 1)
    );

    return root;
}
```

### **Why is this slower?**

Every recursive call:

- Searches for the root using `indexOf()`.
- Creates new arrays using `slice()`.
- Copies elements into those arrays.

For a completely skewed tree, the work is approximately:

\\[ n+(n-1)+(n-2)+\cdots+1 \\]

\\[ =\frac{n(n+1)}{2}=O(n^2) \\]

There is also additional memory allocation from repeatedly slicing arrays.

**Complexity:**

- Time: O(n²) worst case.
- Auxiliary space: O(n²) worst case due to recursive subarray allocations.
- Recursion stack: O(n) worst case.

## **4. Approach 3 – Map with preorder and inorder boundaries**

This is another version of your first solution, retaining the boundary parameters.

```javascript
function buildTree(preorder, inorder) {
    const inorderMap = new Map();

    inorder.forEach((value, index) => {
        inorderMap.set(value, index);
    });

    function helper(
        preorderStart,
        preorderEnd,
        inorderStart,
        inorderEnd
    ) {
        if (preorderStart > preorderEnd) {
            return null;
        }

        const rootValue = preorder[preorderStart];

        const root = new TreeNode(rootValue);

        const rootIndex = inorderMap.get(rootValue);

        const leftSize = rootIndex - inorderStart;

        root.left = helper(
            preorderStart + 1,
            preorderStart + leftSize,
            inorderStart,
            rootIndex - 1
        );

        root.right = helper(
            preorderStart + leftSize + 1,
            preorderEnd,
            rootIndex + 1,
            inorderEnd
        );

        return root;
    }

    return helper(
        0,
        preorder.length - 1,
        0,
        inorder.length - 1
    );
}
```

Notice the calculation:

```javascript
const leftSize = rootIndex - inorderStart;
```

This tells us how many nodes belong to the left subtree.

Therefore:

```javascript
leftPreorderStart = preorderStart + 1;
leftPreorderEnd = preorderStart + leftSize;
```

And the right subtree begins at:

```javascript
rightPreorderStart = preorderStart + leftSize + 1;
```

This boundary-based version and the global preorder-index version are both O(n).

## **5. Approach comparison**

| Feature         | Map + global index | Map + boundaries | indexOf + slice |
| --------------- | ------------------ | ---------------- | --------------- |
| Lookup          | O(1) expected      | O(1) expected    | O(n)            |
| Array copying   | No                 | No               | Yes             |
| Time            | O(n)               | O(n)             | O(n²) worst     |
| Code complexity | Simple             | More parameters  | Simple          |
| Extra space     | O(n)               | O(n)             | O(n²) worst     |

My recommendation for interviews: understand both Map implementations. The global preorder index version has fewer parameters, while the boundary version makes the traversal ranges explicit.

## **6. Important edge cases**

### **A. Empty input**

```javascript
buildTree([], []);
// null
```

### **B. Single node**

```javascript
preorder = [5];
inorder = [5];
```

Output:

```plaintext
5
```

### **C. Completely left-skewed tree**

```javascript
preorder = [3, 2, 1];
inorder = [1, 2, 3];
```

Output:

```plaintext
    3
   /
  2
 /
1
```

### **D. Completely right-skewed tree**

```javascript
preorder = [1, 2, 3];
inorder = [1, 2, 3];
```

Output:

```plaintext
1
 \
  2
   \
    3
```

### **E. Duplicate values**

```javascript
preorder = [1, 1];
inorder = [1, 1];
```

The standard Map solution cannot uniquely identify which occurrence belongs to which subtree.

**Important:** The usual problem assumes all node values are unique. If duplicates are allowed, additional information or a defined duplicate-handling convention is needed.

### **F. Invalid traversal combinations**

```javascript
preorder = [1, 2, 3];
inorder = [3, 1, 2];
```

Not every pair of equal-length traversal arrays represents a valid binary tree. A production-quality implementation should validate the traversal consistency, not only the lengths.

## **7. Verify the constructed tree**

A good interview practice is to verify your answer by generating both traversals from the resulting tree.

```javascript
function getPreorder(root, result = []) {
    if (!root) return result;

    result.push(root.val);

    getPreorder(root.left, result);
    getPreorder(root.right, result);

    return result;
}

function getInorder(root, result = []) {
    if (!root) return result;

    getInorder(root.left, result);

    result.push(root.val);

    getInorder(root.right, result);

    return result;
}
```

Testing:

```javascript
const preorder = [3, 9, 20, 15, 7];
const inorder = [9, 3, 15, 20, 7];

const root = buildTree(preorder, inorder);

console.log(getPreorder(root));
// [3, 9, 20, 15, 7]

console.log(getInorder(root));
// [9, 3, 15, 20, 7]
```

Both should match the original inputs.

## **8. Advanced interview follow-up questions**

**Tree interview practice**

10/10 revealed

1\. Why is preorder used to identify the root?

Preorder visits the root before its left and right subtrees, so its first element is the root of the current subtree.

2\. Why do we need inorder traversal?

Inorder identifies which nodes belong to the left and right subtrees when node values are unique.

3\. Why does the Map approach achieve O(n)?

Each node is constructed once and its inorder position is looked up in expected O(1) time.

4\. Why is indexOf() + slice() O(n²) in the worst case?

Repeated searches and array copying can process a total of n + (n-1) + ... + 1 elements for a skewed tree.

5\. Can preorder and postorder uniquely construct a binary tree?

Not in general. They can be ambiguous when a node has only one child.

6\. Can inorder and postorder construct a tree?

Yes, with unique values. The last element of postorder is the root.

7\. What happens if duplicate values exist?

The value-to-index Map becomes ambiguous. Additional identifying information or a duplicate policy is needed.

8\. What is the maximum recursion depth?

O(n) for a completely skewed tree.

9\. How can you avoid recursive stack overflow?

Use an iterative construction approach with an explicit stack.

10\. How do you verify the constructed tree?

Traverse the tree again and compare its preorder and inorder traversals with the inputs.

Hide all answers

## **9. Next practical tree problems**

For senior JavaScript interview preparation, these are useful follow-up coding exercises:

1. Construct a binary tree from inorder and postorder.
2. Construct a binary tree from preorder and postorder.
3. Implement iterative preorder traversal.
4. Implement iterative inorder traversal.
5. Implement level-order traversal using a queue.
6. Find the maximum depth of a binary tree.
7. Check whether two binary trees are identical.
8. Check whether a binary tree is balanced.
9. Find the lowest common ancestor.
10. Serialize and deserialize a binary tree.

**Key takeaway:** The Map + recursive index-boundary approach is O(n) time and O(n) auxiliary space. The biggest interview insight is understanding how preorder identifies the root and inorder divides the left and right subtrees.

# **10 Advanced Binary Tree Coding Problems – JavaScript Solutions**

These are important tree problems for senior JavaScript developer interviews. We'll cover the optimal approach, code, dry runs, complexity, and common interview traps.

First, use this common `TreeNode` class for all problems:

```javascript
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

## **1. Construct a binary tree from Inorder and Postorder**

**Problem:** Given two traversals, construct the original binary tree.

- Inorder: Left → Root → Right
- Postorder: Left → Right → Root

Example:

```javascript
const inorder = [9, 3, 15, 20, 7];
const postorder = [9, 15, 7, 20, 3];
```

### **Approach: Map + reverse postorder index**

The last element of postorder is always the root.

```javascript
function buildTree(inorder, postorder) {
    if (inorder.length !== postorder.length) {
        throw new Error("Invalid traversal lengths");
    }

    const indexMap = new Map();

    inorder.forEach((value, index) => {
        if (indexMap.has(value)) {
            throw new Error("Duplicate values are not supported");
        }

        indexMap.set(value, index);
    });

    let postIndex = postorder.length - 1;

    function helper(left, right) {
        if (left > right) return null;

        const value = postorder[postIndex--];

        const root = new TreeNode(value);
        const rootIndex = indexMap.get(value);

        if (rootIndex === undefined ||
            rootIndex < left ||
            rootIndex > right) {
            throw new Error("Invalid traversal sequences");
        }

        // Build right subtree first
        root.right = helper(rootIndex + 1, right);

        // Then build left subtree
        root.left = helper(left, rootIndex - 1);

        return root;
    }

    const root = helper(0, inorder.length - 1);

    if (postIndex !== -1) {
        throw new Error("Invalid traversal sequences");
    }

    return root;
}
```

### **Dry run**

```javascript
inorder   = [9, 3, 15, 20, 7];
postorder = [9, 15, 7, 20, 3];
```

| Step | Root | Action                            |
| ---- | ---- | --------------------------------- |
| 1    | 3    | First root from reverse postorder |
| 2    | 20   | Build right subtree               |
| 3    | 7    | Build right child of 20           |
| 4    | 15   | Build left child of 20            |
| 5    | 9    | Build left subtree of 3           |

Result:

```plaintext
        3
       / \
      9   20
         /  \
        15   7
```

**Important interview question:** Why build the right subtree before the left?

Because we're consuming postorder backwards:

```plaintext
Postorder: Left → Right → Root
Reverse:   Root → Right → Left
```

Complexity:

- Time: O(n)
- Auxiliary space: O(n) for Map and recursion stack in the worst case.

## **2. Construct a binary tree from Preorder and Postorder**

**Problem:** Given preorder and postorder traversals, construct a binary tree.

- Preorder: Root → Left → Right
- Postorder: Left → Right → Root

Example:

```javascript
const preorder = [1, 2, 4, 5, 3, 6, 7];
const postorder = [4, 5, 2, 6, 7, 3, 1];
```

### **Important concept**

Unlike inorder + preorder or inorder + postorder, preorder + postorder cannot uniquely determine every binary tree.

For example:

```plaintext
    1          1
   /            \
  2              2
```

Both trees have the same preorder and postorder traversals.

However, if we assume a **full binary tree** (each node has either zero or two children), the tree can be uniquely reconstructed when values are unique.

### **Approach: Map + recursive boundaries**

This implementation constructs one valid tree by choosing the next preorder node as the left child.

```javascript
function constructFromPrePost(preorder, postorder) {
    if (preorder.length !== postorder.length) {
        throw new Error("Invalid traversal lengths");
    }

    const postMap = new Map();

    postorder.forEach((value, index) => {
        if (postMap.has(value)) {
            throw new Error("Duplicate values are not supported");
        }

        postMap.set(value, index);
    });

    let preIndex = 0;

    function helper(left, right) {
        if (left > right || preIndex >= preorder.length) {
            return null;
        }

        const root = new TreeNode(preorder[preIndex++]);

        if (left === right) {
            if (root.val !== postorder[left]) {
                throw new Error("Invalid traversal sequences");
            }
            return root;
        }

        const leftRootValue = preorder[preIndex];
        const leftRootIndex = postMap.get(leftRootValue);

        if (leftRootIndex === undefined ||
            leftRootIndex < left ||
            leftRootIndex >= right) {
            throw new Error("Invalid traversal sequences");
        }

        root.left = helper(left, leftRootIndex);

        root.right = helper(leftRootIndex + 1, right - 1);

        if (postorder[right] !== root.val) {
            throw new Error("Invalid traversal sequences");
        }

        return root;
    }

    const root = helper(0, postorder.length - 1);

    if (preIndex !== preorder.length) {
        throw new Error("Invalid traversal sequences");
    }

    return root;
}
```

For the example, the output is:

```plaintext
        1
       / \
      2   3
     / \ / \
    4  5 6  7
```

Complexity:

- Time: O(n), expected Map lookups.
- Space: O(n) for Map and recursive stack.

**Interview takeaway:** Always mention the ambiguity when reconstructing from preorder and postorder alone. This implementation chooses a left-child convention when a node has only one child.

## **3. Implement iterative preorder traversal**

**Problem:** Return the preorder traversal without recursion.

Preorder = Root → Left → Right.

Example:

```plaintext
        1
       / \
      2   3
     / \
    4   5
```

Expected output:

```javascript
[1, 2, 4, 5, 3]
```

### **Approach: Stack**

```javascript
function preorderTraversal(root) {
    if (!root) return [];

    const result = [];
    const stack = [root];

    while (stack.length > 0) {
        const node = stack.pop();

        result.push(node.val);

        // Push right first, so left is processed first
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

### **Dry run**

| Stack (top at right) | Processed     |
| -------------------- | ------------- |
| `[1]`                | —             |
| `[3, 2]`             | 1             |
| `[3, 5, 4]`          | 1, 2          |
| `[3, 5]`             | 1, 2, 4       |
| `[3]`                | 1, 2, 4, 5    |
| `[]`                 | 1, 2, 4, 5, 3 |

**Why push right before left?**

Because a stack follows LIFO (Last In, First Out). Pushing right first ensures left is popped first.

Complexity:

- Time: O(n)
- Space: O(h) auxiliary stack, O(n) worst case.

## **4. Implement iterative inorder traversal**

**Problem:** Return inorder traversal without recursion.

Inorder = Left → Root → Right.

Expected output for the same tree:

```javascript
[4, 2, 5, 1, 3]
```

### **Approach: Stack + while loop**

```javascript
function inorderTraversal(root) {
    const result = [];
    const stack = [];

    let current = root;

    while (current || stack.length > 0) {

        // Go as far left as possible
        while (current) {
            stack.push(current);
            current = current.left;
        }

        // Process the node
        current = stack.pop();

        result.push(current.val);

        // Visit the right subtree
        current = current.right;
    }

    return result;
}
```

### **Dry run**

| Operation | Current action | Result            |
| --------- | -------------- | ----------------- |
| 1         | Push 1, 2, 4   | —                 |
| 2         | Pop 4          | `[4]`             |
| 3         | Pop 2          | `[4, 2]`          |
| 4         | Visit 5        | `[4, 2, 5]`       |
| 5         | Pop 1          | `[4, 2, 5, 1]`    |
| 6         | Visit 3        | `[4, 2, 5, 1, 3]` |

Complexity:

- Time: O(n)
- Space: O(h) auxiliary stack.

**Interview question:** Why do we need a stack?

Because recursion normally uses the call stack to remember parent nodes. Here, we explicitly maintain those nodes ourselves.

## **5. Implement level-order traversal using a queue**

**Problem:** Traverse the binary tree level by level.

This is also called Breadth-First Search (BFS).

Expected output:

```javascript
[
    [1],
    [2, 3],
    [4, 5]
]
```

### **Approach: Queue**

```javascript
function levelOrder(root) {
    if (!root) return [];

    const result = [];
    const queue = [root];

    let head = 0;

    while (head < queue.length) {
        const levelSize = queue.length - head;
        const level = [];

        for (let i = 0; i < levelSize; i++) {
            const node = queue[head++];

            level.push(node.val);

            if (node.left) {
                queue.push(node.left);
            }

            if (node.right) {
                queue.push(node.right);
            }
        }

        result.push(level);
    }

    return result;
}
```

### **Dry run**

**Level 1**

1

**Level 2**

2

3

**Level 3**

4

5

Output:

```javascript
[[1], [2, 3], [4, 5]]
```

**Important optimization:** Avoid using `queue.shift()` for every element. It can require shifting the remaining array elements. A head pointer avoids that repeated work.

Complexity:

- Time: O(n)
- Space: O(n) for the queue and result.

## **6. Find the maximum depth of a binary tree**

**Problem:** Find the number of nodes along the longest root-to-leaf path.

Example:

```plaintext
        1
       / \
      2   3
     /
    4
```

Maximum depth = 3.

### **Approach 1: Recursive DFS**

```javascript
function maxDepth(root) {
    if (!root) return 0;

    const leftDepth = maxDepth(root.left);
    const rightDepth = maxDepth(root.right);

    return 1 + Math.max(leftDepth, rightDepth);
}
```

Explanation:

- Empty node has depth 0.
- Calculate left subtree depth.
- Calculate right subtree depth.
- Add 1 for the current node.

### **Approach 2: Iterative BFS**

```javascript
function maxDepthBFS(root) {
    if (!root) return 0;

    const queue = [root];
    let head = 0;
    let depth = 0;

    while (head < queue.length) {
        const levelSize = queue.length - head;

        for (let i = 0; i < levelSize; i++) {
            const node = queue[head++];

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }

        depth++;
    }

    return depth;
}
```

| Approach      | Time | Auxiliary space |
| ------------- | ---- | --------------- |
| Recursive DFS | O(n) | O(h)            |
| Iterative BFS | O(n) | O(w)            |

Here, `h` is tree height and `w` is maximum width.

## **7. Check whether two binary trees are identical**

**Problem:** Two trees are identical if:

1. Their node values match.
2. Their left subtrees are identical.
3. Their right subtrees are identical.
4. Their structures are identical.

Example:

```plaintext
Tree 1:       Tree 2:

    1             1
   / \           / \
  2   3         2   3
```

Result: `true`.

### **Approach 1: Recursive DFS**

```javascript
function isSameTree(p, q) {
    if (!p && !q) return true;

    if (!p || !q) return false;

    if (p.val !== q.val) return false;

    return (
        isSameTree(p.left, q.left) &&
        isSameTree(p.right, q.right)
    );
}
```

### **Approach 2: Iterative comparison**

```javascript
function isSameTreeIterative(p, q) {
    const stack = [[p, q]];

    while (stack.length > 0) {
        const [a, b] = stack.pop();

        if (!a && !b) continue;

        if (!a || !b) return false;

        if (a.val !== b.val) return false;

        stack.push([a.left, b.left]);
        stack.push([a.right, b.right]);
    }

    return true;
}
```

Complexity:

- Time: O(n) in the worst case, where n is the number of nodes examined.
- Space: O(h) for recursive DFS, O(n) worst case for the iterative stack.

**Interview trap:** Comparing only preorder values is insufficient. Two trees can have the same values in preorder but different structures.

## **8. Check whether a binary tree is balanced**

**Problem:** A binary tree is height-balanced if, for every node, the height difference between its left and right subtrees is at most 1.

\\[ |height(left)-height(right)| \leq 1 \\]

### **Approach 1: Optimized DFS – O(n)**

A common inefficient approach calculates subtree heights repeatedly.

Instead, calculate height and check balance in the same traversal.

```javascript
function isBalanced(root) {

    function checkHeight(node) {
        if (!node) return 0;

        const leftHeight = checkHeight(node.left);

        // -1 means unbalanced
        if (leftHeight === -1) return -1;

        const rightHeight = checkHeight(node.right);

        if (rightHeight === -1) return -1;

        if (Math.abs(leftHeight - rightHeight) > 1) {
            return -1;
        }

        return 1 + Math.max(leftHeight, rightHeight);
    }

    return checkHeight(root) !== -1;
}
```

### **Why return -1?**

We use `-1` as a special signal meaning that the current subtree is already unbalanced.

This avoids unnecessary traversal once an imbalance is discovered.

### **Complexity comparison**

| Approach                         | Time             | Reason                 |
| -------------------------------- | ---------------- | ---------------------- |
| Recalculate height at every node | O(n²) worst case | Repeated traversal     |
| Height + balance together        | O(n)             | Each node visited once |

Auxiliary recursion space: O(h).

**Senior interview takeaway:** Look for opportunities to return multiple kinds of information from one recursive traversal instead of repeatedly traversing the same subtree.

## **9. Find the Lowest Common Ancestor (LCA)**

**Problem:** Given a binary tree and two nodes `p` and `q`, find their lowest common ancestor.

The LCA is the deepest node that has both nodes as descendants. A node can be a descendant of itself.

Example:

```plaintext
          3
         / \
        5   1
       / \ / \
      6  2 0  8
        / \
       7   4
```

Examples:

- LCA of 5 and 1 = 3
- LCA of 5 and 4 = 5
- LCA of 6 and 4 = 5

### **Approach 1: Recursive DFS**

```javascript
function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) {
        return root;
    }

    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);

    if (left && right) {
        return root;
    }

    return left || right;
}
```

### **How does it work?**

There are three important conditions:

**Condition 1:**

```javascript
if (!root || root === p || root === q) {
    return root;
}
```

If we find either target node, return it.

**Condition 2:**

```javascript
if (left && right) {
    return root;
}
```

If one target is found in the left subtree and the other in the right subtree, the current node is the LCA.

**Condition 3:**

```javascript
return left || right;
```

If both targets are in the same subtree, return the result from that subtree.

### **Important assumption**

This standard solution assumes both `p` and `q` exist in the tree, as in the common interview problem.

If either node might be missing, use a version that verifies both targets exist:

```javascript
function lowestCommonAncestorChecked(root, p, q) {
    let foundP = false;
    let foundQ = false;

    function dfs(node) {
        if (!node) return null;

        const left = dfs(node.left);
        const right = dfs(node.right);

        if (node === p) foundP = true;
        if (node === q) foundQ = true;

        if (node === p || node === q) {
            return node;
        }

        if (left && right) return node;

        return left || right;
    }

    const candidate = dfs(root);

    return foundP && foundQ ? candidate : null;
}
```

Use node references (`===`), not just values, when node values might be duplicated.

Complexity:

- Time: O(n)
- Space: O(h) recursion stack.

## **10. Serialize and deserialize a binary tree**

**Problem:** Convert a binary tree into a string and reconstruct the same tree from that string.

This is useful for:

- Saving tree structures.
- Transferring trees between systems.
- Caching tree data.
- Persisting hierarchical data.

### **Approach: Preorder traversal with null markers**

We use:

- Preorder: Root → Left → Right
- `null` markers to preserve the tree structure.

Example tree:

```plaintext
        1
       / \
      2   3
         / \
        4   5
```

Serialized representation:

```plaintext
[1,2,null,null,3,4,null,null,5,null,null]
```

The `null` values tell us where left and right children are missing.

### **A. Serialize**

```javascript
function serialize(root) {
    const result = [];

    function preorder(node) {
        if (!node) {
            result.push(null);
            return;
        }

        result.push(node.val);

        preorder(node.left);
        preorder(node.right);
    }

    preorder(root);

    return JSON.stringify(result);
}
```

### **B. Deserialize**

```javascript
function deserialize(data) {
    const values = JSON.parse(data);

    let index = 0;

    function build() {
        if (index >= values.length) {
            throw new Error("Invalid serialized tree");
        }

        const value = values[index++];

        if (value === null) {
            return null;
        }

        const node = new TreeNode(value);

        node.left = build();
        node.right = build();

        return node;
    }

    const root = build();

    if (index !== values.length) {
        throw new Error("Extra values in serialized tree");
    }

    return root;
}
```

### **C. Testing**

```javascript
const root = new TreeNode(
    1,
    new TreeNode(2),
    new TreeNode(
        3,
        new TreeNode(4),
        new TreeNode(5)
    )
);

const serialized = serialize(root);

console.log(serialized);
// [1,2,null,null,3,4,null,null,5,null,null]

const reconstructed = deserialize(serialized);

console.log(isSameTree(root, reconstructed));
// true
```

### **Why are null markers important?**

Consider these two trees:

```plaintext
Tree A:       Tree B:

    1             1
   /               \
  2                 2
```

Both have the same preorder values:

```javascript
[1, 2]
```

But their structures are different.

With null markers:

```javascript
// Tree A
[1, 2, null, null, null]

// Tree B
[1, null, 2, null, null]
```

The serialized strings are different, so we can reconstruct the correct structure.

Complexity:

- Serialization time: O(n)
- Deserialization time: O(n)
- Space: O(n) for serialized data and reconstructed tree, plus O(h) recursive stack.

This implementation assumes node values are JSON-compatible integers or other JSON-safe values. For arbitrary object values, define a suitable serialization format.

# **Complete binary tree interview revision**

## **1. Complexity cheat sheet**

| #   | Problem                           | Time | Auxiliary space |
| --- | --------------------------------- | ---- | --------------- |
| 1   | Inorder + Postorder construction  | O(n) | O(n)            |
| 2   | Preorder + Postorder construction | O(n) | O(n)            |
| 3   | Iterative preorder                | O(n) | O(h)            |
| 4   | Iterative inorder                 | O(n) | O(h)            |
| 5   | Level-order traversal             | O(n) | O(n)            |
| 6   | Maximum depth                     | O(n) | O(h)            |
| 7   | Identical trees                   | O(n) | O(h)            |
| 8   | Balanced tree                     | O(n) | O(h)            |
| 9   | Lowest common ancestor            | O(n) | O(h)            |
| 10  | Serialize / deserialize           | O(n) | O(n)            |

Here:

- `n` = number of nodes.
- `h` = tree height.
- A balanced tree generally has height O(log n).
- A completely skewed tree can have height O(n).

Auxiliary space excludes the output tree, traversal results, or serialized string where applicable.

## **2. Important tree patterns to remember**

**Recursive DFS**

Maximum depth, identical trees, balanced tree, LCA.

Think: solve left and right subtrees.

**Stack**

Iterative preorder and inorder.

Think: explicitly maintain traversal state.

**Queue (BFS)**

Level-order traversal and maximum depth.

Think: process nodes level by level.

**Hash Map**

Efficient tree construction from traversals.

Think: avoid repeated indexOf searches.

**Serialization**

Preorder or level-order with null markers.

Think: preserve both values and structure.

## **3. Additional senior-level interview questions**

1. How would you perform tree traversal without recursion or an explicit stack?
2. How would you find the diameter of a binary tree?
3. How would you find the kth smallest element in a BST?
4. How would you validate whether a binary tree is a valid BST?
5. How would you find the right-side view of a binary tree?
6. How would you find the top view and bottom view?
7. How would you flatten a binary tree into a linked list?
8. How would you find the maximum path sum?
9. How would you find all nodes at distance K from a target?
10. How would you construct a BST from a sorted array?

**My recommendation:** Practice problems 1, 2, 8, 9 and 10 by writing the code from memory. They test recursive reasoning, traversal order, tree structure, and edge-case handling particularly well.

# **10 Advanced Binary Tree Interview Problems – JavaScript**

These questions cover important senior-level topics: Morris traversal, DFS, BFS, BST properties, tree views, recursion, and tree transformations.

We'll use this common node class:

```javascript
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

## **1. How would you perform tree traversal without recursion or an explicit stack?**

**Approach: Morris Traversal**

Morris traversal uses temporary modifications to the tree's pointers instead of recursion or a stack.

It achieves:

- O(n) time.
- O(1) auxiliary space.
- The original tree structure is restored after traversal completes.

### **A. Morris Inorder Traversal**

Inorder = Left → Root → Right.

```javascript
function morrisInorder(root) {
    const result = [];
    let current = root;

    while (current) {
        if (!current.left) {
            result.push(current.val);
            current = current.right;
        } else {
            let predecessor = current.left;

            // Find rightmost node in left subtree
            while (
                predecessor.right &&
                predecessor.right !== current
            ) {
                predecessor = predecessor.right;
            }

            if (!predecessor.right) {
                // Create temporary thread
                predecessor.right = current;
                current = current.left;
            } else {
                // Remove temporary thread
                predecessor.right = null;

                result.push(current.val);
                current = current.right;
            }
        }
    }

    return result;
}
```

### **How does it work?**

Consider:

```plaintext
        1
       / \
      2   3
     / \
    4   5
```

For node 1:

1. Find the rightmost node in its left subtree (node 5).
2. Temporarily connect node 5 to node 1.
3. Move to node 2.
4. Continue until reaching node 5.
5. Follow the temporary connection back to node 1.
6. Remove the connection and process node 1.

Output:

```javascript
[4, 2, 5, 1, 3]
```

### **B. Morris Preorder Traversal**

Preorder = Root → Left → Right.

```javascript
function morrisPreorder(root) {
    const result = [];
    let current = root;

    while (current) {
        if (!current.left) {
            result.push(current.val);
            current = current.right;
        } else {
            let predecessor = current.left;

            while (
                predecessor.right &&
                predecessor.right !== current
            ) {
                predecessor = predecessor.right;
            }

            if (!predecessor.right) {
                result.push(current.val);

                predecessor.right = current;
                current = current.left;
            } else {
                predecessor.right = null;
                current = current.right;
            }
        }
    }

    return result;
}
```

| Traversal        | Time | Auxiliary space |
| ---------------- | ---- | --------------- |
| Recursive DFS    | O(n) | O(h)            |
| Iterative DFS    | O(n) | O(h)            |
| Morris traversal | O(n) | O(1)            |

**Senior interview note:** Morris traversal temporarily modifies tree pointers. Avoid using it when the tree must remain observable and unchanged during traversal, or when concurrent readers may access it.

## **2. How would you find the diameter of a binary tree?**

**Problem:** Find the longest path between any two nodes in a binary tree.

The path does not necessarily pass through the root.

Example:

```plaintext
        1
       / \
      2   3
     / \
    4   5
```

Longest path:

```plaintext
4 → 2 → 1 → 3
```

Diameter = 3 edges.

### **Approach 1: Optimized DFS**

At each node:

\\[ diameter = leftHeight + rightHeight \\]

```javascript
function diameterOfBinaryTree(root) {
    let diameter = 0;

    function height(node) {
        if (!node) return 0;

        const leftHeight = height(node.left);
        const rightHeight = height(node.right);

        diameter = Math.max(
            diameter,
            leftHeight + rightHeight
        );

        return 1 + Math.max(leftHeight, rightHeight);
    }

    height(root);

    return diameter;
}
```

### **Dry run**

| Node | Left height | Right height | Diameter through node |
| ---- | ----------- | ------------ | --------------------- |
| 4    | 0           | 0            | 0                     |
| 5    | 0           | 0            | 0                     |
| 2    | 1           | 1            | 2                     |
| 3    | 0           | 0            | 0                     |
| 1    | 2           | 1            | 3                     |

Final answer: `3`.

### **Approach 2: Brute force**

Calculate the height of both subtrees at every node, then recursively calculate the diameter of each subtree.

```javascript
function diameterBruteForce(root) {
    if (!root) return 0;

    const leftHeight = getHeight(root.left);
    const rightHeight = getHeight(root.right);

    const throughRoot = leftHeight + rightHeight;

    const leftDiameter = diameterBruteForce(root.left);
    const rightDiameter = diameterBruteForce(root.right);

    return Math.max(
        throughRoot,
        leftDiameter,
        rightDiameter
    );
}

function getHeight(node) {
    if (!node) return 0;

    return 1 + Math.max(
        getHeight(node.left),
        getHeight(node.right)
    );
}
```

Complexity:

- Brute force: O(n²) worst case.
- Optimized DFS: O(n).
- Optimized auxiliary space: O(h).

**Interview takeaway:** Calculate height and diameter in one traversal instead of recalculating subtree heights.

## **3. How would you find the kth smallest element in a BST?**

**Problem:** Return the kth smallest value in a Binary Search Tree.

BST property:

```plaintext
Left subtree < Root < Right subtree
```

Example:

```plaintext
        5
       / \
      3   6
     / \
    2   4
   /
  1
```

Inorder traversal:

```javascript
[1, 2, 3, 4, 5, 6]
```

For `k = 3`, answer = `3`.

### **Approach 1: Inorder traversal with early stopping**

```javascript
function kthSmallest(root, k) {
    let count = 0;
    let answer = null;

    function inorder(node) {
        if (!node || answer !== null) return;

        inorder(node.left);

        count++;

        if (count === k) {
            answer = node.val;
            return;
        }

        inorder(node.right);
    }

    inorder(root);

    return answer;
}
```

### **Approach 2: Iterative inorder traversal**

```javascript
function kthSmallestIterative(root, k) {
    const stack = [];
    let current = root;
    let count = 0;

    while (current || stack.length > 0) {
        while (current) {
            stack.push(current);
            current = current.left;
        }

        current = stack.pop();

        count++;

        if (count === k) {
            return current.val;
        }

        current = current.right;
    }

    return null;
}
```

### **Complexity**

- Time: O(h + k) in the usual traversal analysis; worst case O(n).
- Auxiliary space: O(h).

### **Optimization for repeated queries**

If the BST has many kth-smallest queries, store the size of each subtree in every node.

```javascript
class Node {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.size = 1;
    }
}
```

Then compare `k` with the left subtree size:

- If `k === leftSize + 1`, return current node.
- If `k <= leftSize`, go left.
- Otherwise, go right with `k - leftSize - 1`.

This supports O(h) queries when subtree sizes are maintained correctly during insertions and deletions.

## **4. How would you validate whether a binary tree is a valid BST?**

**Problem:** Check whether every node satisfies the Binary Search Tree ordering rules.

Example of a valid BST:

```plaintext
        8
       / \
      3   10
     / \    \
    1   6    14
```

A common mistake is checking only the immediate children.

This tree is invalid:

```plaintext
        10
       /  \
      5    15
          /
         6
```

Although 6 is smaller than 15, it is in the right subtree of 10, so it must be greater than 10.

### **Approach 1: Recursive min/max boundaries**

```javascript
function isValidBST(root) {
    function validate(node, min, max) {
        if (!node) return true;

        if (node.val <= min || node.val >= max) {
            return false;
        }

        return (
            validate(node.left, min, node.val) &&
            validate(node.right, node.val, max)
        );
    }

    return validate(root, -Infinity, Infinity);
}
```

### **Approach 2: Inorder traversal**

A valid BST's inorder traversal must be strictly increasing if duplicate values are not allowed.

```javascript
function isValidBSTInorder(root) {
    let previous = -Infinity;

    function inorder(node) {
        if (!node) return true;

        if (!inorder(node.left)) return false;

        if (node.val <= previous) return false;

        previous = node.val;

        return inorder(node.right);
    }

    return inorder(root);
}
```

**Important:** If the tree can contain `-Infinity` as a legitimate node value, use a separate `hasPrevious` flag instead of initializing `previous` to `-Infinity`.

Complexity:

- Time: O(n)
- Auxiliary space: O(h)

**Interview question:** How would you handle duplicates?

You must define a consistent policy. For example, duplicates can be prohibited, or all duplicates can be placed on the right. The validation boundaries must match that policy.

## **5. How would you find the right-side view of a binary tree?**

**Problem:** Return the nodes visible when looking at a binary tree from the right side.

Example:

```plaintext
        1
       / \
      2   3
       \   \
        5   4
```

Expected output:

```javascript
[1, 3, 4]
```

### **Approach 1: BFS – Level-order traversal**

The last node of every level is visible from the right.

```javascript
function rightSideView(root) {
    if (!root) return [];

    const result = [];
    const queue = [root];
    let head = 0;

    while (head < queue.length) {
        const levelSize = queue.length - head;

        for (let i = 0; i < levelSize; i++) {
            const node = queue[head++];

            if (i === levelSize - 1) {
                result.push(node.val);
            }

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    return result;
}
```

### **Approach 2: DFS – Right first**

Visit the right subtree before the left subtree. The first node visited at each depth is the visible node.

```javascript
function rightSideViewDFS(root) {
    const result = [];

    function dfs(node, depth) {
        if (!node) return;

        if (depth === result.length) {
            result.push(node.val);
        }

        dfs(node.right, depth + 1);
        dfs(node.left, depth + 1);
    }

    dfs(root, 0);

    return result;
}
```

Complexity:

- Time: O(n)
- BFS auxiliary space: O(w)
- DFS auxiliary space: O(h)

Here `w` is the maximum width of the tree.

## **6. How would you find the top view and bottom view?**

**Problem:** Find the visible nodes when looking at a binary tree from above and below.

We use a concept called **horizontal distance (HD)**:

- Root has HD = 0.
- Left child has HD = parent HD - 1.
- Right child has HD = parent HD + 1.

Example:

```plaintext
          1
         / \
        2   3
       / \   \
      4   5   6
```

Horizontal distances:

| Node | HD  |
| ---- | --- |
| 4    | -2  |
| 2    | -1  |
| 1    | 0   |
| 5    | 0   |
| 3    | 1   |
| 6    | 2   |

### **A. Top view**

For each horizontal distance, choose the first node encountered in BFS.

```javascript
function topView(root) {
    if (!root) return [];

    const map = new Map();
    const queue = [[root, 0]];
    let head = 0;

    let minHD = 0;
    let maxHD = 0;

    while (head < queue.length) {
        const [node, hd] = queue[head++];

        if (!map.has(hd)) {
            map.set(hd, node.val);
        }

        minHD = Math.min(minHD, hd);
        maxHD = Math.max(maxHD, hd);

        if (node.left) {
            queue.push([node.left, hd - 1]);
        }

        if (node.right) {
            queue.push([node.right, hd + 1]);
        }
    }

    const result = [];

    for (let hd = minHD; hd <= maxHD; hd++) {
        result.push(map.get(hd));
    }

    return result;
}
```

Output:

```javascript
[4, 2, 1, 3, 6]
```

### **B. Bottom view**

For each horizontal distance, choose the deepest node.

When multiple nodes have the same depth and horizontal distance, this implementation uses the node encountered later in BFS.

```javascript
function bottomView(root) {
    if (!root) return [];

    const map = new Map();
    const queue = [[root, 0, 0]];
    let head = 0;

    let minHD = 0;
    let maxHD = 0;

    while (head < queue.length) {
        const [node, hd, depth] = queue[head++];

        const existing = map.get(hd);

        if (!existing || depth >= existing.depth) {
            map.set(hd, {
                value: node.val,
                depth
            });
        }

        minHD = Math.min(minHD, hd);
        maxHD = Math.max(maxHD, hd);

        if (node.left) {
            queue.push([node.left, hd - 1, depth + 1]);
        }

        if (node.right) {
            queue.push([node.right, hd + 1, depth + 1]);
        }
    }

    const result = [];

    for (let hd = minHD; hd <= maxHD; hd++) {
        result.push(map.get(hd).value);
    }

    return result;
}
```

Output for the example:

```javascript
[4, 2, 5, 3, 6]
```

Complexity for both:

- Time: O(n + w) = O(n)
- Space: O(n)

**Interview takeaway:** BFS is useful because nodes are processed level by level, making it straightforward to determine which node is highest or deepest at a given horizontal distance.

## **7. How would you flatten a binary tree into a linked list?**

**Problem:** Flatten the tree into a linked list following preorder traversal.

The resulting structure must satisfy:

- Every left pointer is `null`.
- Every right pointer points to the next node.
- The order is preorder.

Original:

```plaintext
        1
       / \
      2   5
     / \   \
    3   4   6
```

Expected flattened tree:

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
         \
          6
```

### **Approach 1: Reverse preorder recursion – O(n)**

Process nodes in reverse preorder: Right → Left → Root.

```javascript
function flatten(root) {
    let previous = null;

    function dfs(node) {
        if (!node) return;

        dfs(node.right);
        dfs(node.left);

        node.right = previous;
        node.left = null;

        previous = node;
    }

    dfs(root);
}
```

This modifies the original tree in place.

Complexity:

- Time: O(n)
- Auxiliary space: O(h) recursion stack.

### **Approach 2: Morris-style pointer rearrangement – O(1) space**

```javascript
function flattenIterative(root) {
    let current = root;

    while (current) {
        if (current.left) {
            let predecessor = current.left;

            while (predecessor.right) {
                predecessor = predecessor.right;
            }

            predecessor.right = current.right;
            current.right = current.left;
            current.left = null;
        }

        current = current.right;
    }
}
```

Complexity:

- Time: O(n)
- Auxiliary space: O(1)

**Important:** Both approaches mutate the original tree. If you need to preserve the original tree, create a new flattened structure instead.

## **8. How would you find the maximum path sum in a binary tree?**

**Problem:** Find the maximum sum of values along any path between two nodes.

A path:

- Can start and end at any nodes.
- Does not need to pass through the root.
- Must follow parent-child connections.
- Cannot visit the same node twice.

Example:

```plaintext
       -10
       / \
      9   20
         /  \
        15   7
```

Maximum path:

```plaintext
15 → 20 → 7
```

Answer = `15 + 20 + 7 = 42`.

### **Approach: Optimized DFS**

At every node:

1. Calculate the maximum contribution from the left subtree.
2. Calculate the maximum contribution from the right subtree.
3. Calculate the path passing through the current node.
4. Update the global maximum.
5. Return the maximum one-sided contribution to the parent.

```javascript
function maxPathSum(root) {
    if (!root) return 0;

    let maxSum = -Infinity;

    function dfs(node) {
        if (!node) return 0;

        const leftGain = Math.max(0, dfs(node.left));
        const rightGain = Math.max(0, dfs(node.right));

        // Path passing through current node
        const currentPathSum =
            node.val + leftGain + rightGain;

        maxSum = Math.max(maxSum, currentPathSum);

        // Return one-sided path to parent
        return node.val + Math.max(leftGain, rightGain);
    }

    dfs(root);

    return maxSum;
}
```

### **Dry run**

| Node | Left gain | Right gain | Current path |
| ---- | --------- | ---------- | ------------ |
| 9    | 0         | 0          | 9            |
| 15   | 0         | 0          | 15           |
| 7    | 0         | 0          | 7            |
| 20   | 15        | 7          | 42           |
| -10  | 9         | 35         | 34           |

Maximum path sum = `42`.

**Why use&#x20;**`Math.max(0, dfs(node.left))`**?**

If a subtree has a negative contribution, including it would decrease the path sum. We ignore that contribution.

**Why return only one side?**

The parent can extend a path through the current node in only one direction. Returning both sides would create a branching path, which is not allowed.

Complexity:

- Time: O(n)
- Auxiliary space: O(h)

## **9. How would you find all nodes at distance K from a target?**

**Problem:** Given a binary tree, a target node, and an integer `k`, return all node values whose shortest distance from the target is exactly `k`.

Example:

```plaintext
          3
         / \
        5   1
       / \ / \
      6  2 0  8
        / \
       7   4
```

Target = node 5, K = 2.

Expected output:

```javascript
[1, 7, 4]
```

### **Approach: Parent Map + BFS**

A binary tree normally allows movement only from parent to child.

To move in all directions, we need to know each node's parent.

**Step 1: Build parent references.**

**Step 2: Start BFS from the target.**

**Step 3: Explore left child, right child, and parent.**

**Step 4:** Stop after K levels.

```javascript
function distanceK(root, target, k) {
    if (!root || !target || k < 0) return [];

    const parentMap = new Map();

    // Build parent references
    function buildParent(node, parent) {
        if (!node) return;

        if (parent) {
            parentMap.set(node, parent);
        }

        buildParent(node.left, node);
        buildParent(node.right, node);
    }

    buildParent(root, null);

    // BFS from target
    const queue = [target];
    const visited = new Set([target]);

    let head = 0;
    let distance = 0;

    while (head < queue.length) {
        if (distance === k) {
            return queue.slice(head).map(node => node.val);
        }

        const levelSize = queue.length - head;

        for (let i = 0; i < levelSize; i++) {
            const node = queue[head++];

            const neighbors = [
                node.left,
                node.right,
                parentMap.get(node)
            ];

            for (const neighbor of neighbors) {
                if (neighbor && !visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        distance++;
    }

    return [];
}
```

### **Dry run**

Starting from node 5:

**Distance 0**

5

**Distance 1**

6

2

3

**Distance 2**

1

7

4

Output:

```javascript
[1, 7, 4]
```

Complexity:

- Time: O(n)
- Space: O(n) for parent map, queue and visited set.

**Senior interview note:** Use node references as Map and Set keys, not just node values. This prevents issues when duplicate values exist.

The implementation assumes `target` is an actual node reference in the tree.

## **10. How would you construct a BST from a sorted array?**

**Problem:** Given a sorted array, construct a height-balanced Binary Search Tree.

Example:

```javascript
const nums = [-10, -3, 0, 5, 9];
```

Expected tree:

```plaintext
         0
        / \
      -10  5
        \   \
        -3   9
```

### **Approach 1: Divide and Conquer**

Choose the middle element as the root.

- Elements before the middle become the left subtree.
- Elements after the middle become the right subtree.
- Repeat recursively.

```javascript
function sortedArrayToBST(nums) {
    function build(left, right) {
        if (left > right) return null;

        const mid = Math.floor((left + right) / 2);

        const root = new TreeNode(nums[mid]);

        root.left = build(left, mid - 1);
        root.right = build(mid + 1, right);

        return root;
    }

    return build(0, nums.length - 1);
}
```

### **Dry run**

Input:

```javascript
[-10, -3, 0, 5, 9]
```

| Step | Range | Middle | Root |
| ---- | ----- | ------ | ---- |
| 1    | 0–4   | 2      | 0    |
| 2    | 0–1   | 0      | -10  |
| 3    | 1–1   | 1      | -3   |
| 4    | 3–4   | 3      | 5    |
| 5    | 4–4   | 4      | 9    |

### **Approach 2: Iterative construction**

An iterative version can use a queue of ranges and their parent nodes.

```javascript
function sortedArrayToBSTIterative(nums) {
    if (nums.length === 0) return null;

    const mid = Math.floor(nums.length / 2);
    const root = new TreeNode(nums[mid]);

    const queue = [{
        node: root,
        left: 0,
        right: nums.length - 1
    }];

    let head = 0;

    while (head < queue.length) {
        const { node, left, right } = queue[head++];

        const currentMid = Math.floor((left + right) / 2);

        if (left <= currentMid - 1) {
            const leftMid = Math.floor(
                (left + currentMid - 1) / 2
            );

            node.left = new TreeNode(nums[leftMid]);

            queue.push({
                node: node.left,
                left,
                right: currentMid - 1
            });
        }

        if (currentMid + 1 <= right) {
            const rightMid = Math.floor(
                (currentMid + 1 + right) / 2
            );

            node.right = new TreeNode(nums[rightMid]);

            queue.push({
                node: node.right,
                left: currentMid + 1,
                right
            });
        }
    }

    return root;
}
```

Complexity:

- Time: O(n)
- Auxiliary space: O(log n) recursion stack for the recursive version, O(n) queue for the iterative version.
- Output tree space: O(n).

**Interview takeaway:** Choosing the middle element repeatedly keeps the tree height approximately O(log n).

For duplicate values, define a BST duplicate policy. The usual interview problem assumes sorted values are distinct.

# **Final revision: 10 important patterns**

| Problem                 | Main technique     | Key concept                  |
| ----------------------- | ------------------ | ---------------------------- |
| Traversal without stack | Morris             | Temporary threading          |
| Diameter                | DFS                | Height + global maximum      |
| Kth smallest            | Inorder            | BST sorted property          |
| Validate BST            | Min/max            | Range constraints            |
| Right-side view         | BFS / DFS          | Last or first node per level |
| Top/bottom view         | BFS + Map          | Horizontal distance          |
| Flatten tree            | Reverse preorder   | Previous node pointer        |
| Maximum path sum        | DFS                | One-sided gain + global path |
| Distance K              | Parent Map + BFS   | Undirected tree traversal    |
| Sorted array to BST     | Divide and conquer | Middle element               |

## **Practice challenge**

Try these questions without looking at the solutions. Select an answer to reveal the expected approach.

**Interview self-test**

10/10 revealed

1\. Which traversal uses O(1) auxiliary space?

Morris traversal. It temporarily creates and removes threaded links.

2\. Why does the diameter algorithm use leftHeight + rightHeight?

Because the longest path passing through a node combines its left and right branches. The diameter may occur at any node.

3\. Why does inorder traversal produce sorted values in a BST?

The BST ordering property puts all smaller values on the left and all larger values on the right.

4\. Why are min/max boundaries needed to validate a BST?

A node must satisfy constraints inherited from all its ancestors, not only its immediate parent.

5\. How do you get the right-side view using DFS?

Visit right before left and record the first node encountered at each depth.

6\. What information is needed for top and bottom views?

Horizontal distance and node depth; BFS helps identify the first or deepest node.

7\. Why process right before left when flattening with reverse preorder?

Reverse preorder is Right → Left → Root, allowing each node to point to the already processed next node.

8\. Why does maximum path sum return only one branch?

A parent can extend only one branch. The global answer can combine both branches at the current node.

9\. Why do we build a parent Map for distance K?

It allows BFS to move upward as well as downward from the target.

10\. Why choose the middle element when constructing a BST from a sorted array?

It divides the remaining values into similarly sized left and right subtrees, producing a balanced tree.

**Recommended next step:** Practice implementing diameter, balanced-tree validation, maximum path sum, and distance K from memory. These four problems cover several reusable DFS and BFS patterns that appear frequently in senior-level coding interviews.
