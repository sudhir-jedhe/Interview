Your **Branch Sums** solution uses the correct DFS (Depth-First Search) approach. There is one small JavaScript bug and a few important interview concepts worth understanding.

## **1. Code review**

Your implementation:

```javascript
const branchSumsHelper = (tree, runningSum, sumsArray) => {
  if (!tree) return;

  newRunningSum = runningSum + tree.value;

  if (!tree.left && !tree.right) {
    sumsArray.push(newRunningSum);
    return;
  }

  branchSumsHelper(tree.left, newRunningSum, sumsArray);
  branchSumsHelper(tree.right, newRunningSum, sumsArray);
};
```

Bug

&#x20;You forgot to declare `newRunningSum` using `const` or `let`.

Correct:

```javascript
const newRunningSum = runningSum + tree.value;
```

Without declaration, JavaScript may create an unintended global variable in non-strict mode or throw a `ReferenceError` in strict mode.

## **2. Correct implementation**

```javascript
class BinaryTree {
  constructor(value) {
    this.left = null;
    this.value = value;
    this.right = null;
  }
}

const branchSums = (tree) => {
  const sums = [];

  branchSumsHelper(tree, 0, sums);

  return sums;
};

const branchSumsHelper = (tree, runningSum, sumsArray) => {
  if (!tree) return;

  const newRunningSum = runningSum + tree.value;

  // Leaf node
  if (!tree.left && !tree.right) {
    sumsArray.push(newRunningSum);
    return;
  }

  branchSumsHelper(tree.left, newRunningSum, sumsArray);
  branchSumsHelper(tree.right, newRunningSum, sumsArray);
};
```

## **3. Dry run**

Consider this binary tree:

```plaintext
          10
         /  \
        5    15
       / \     \
      2   5     22
     /
    1
```

## **Branch sum traversal**

DFS — Root to leaf paths

# **10**

Left

### **5**

### **2**

### **1**

Leaf

### **5**

Leaf

Right

### **15**

### **22**

Leaf

**Root-to-leaf paths**

- 10 → 5 → 2 → 1 = **18**
- 10 → 5 → 5 = **20**
- 10 → 15 → 22 = **47**

  **Output**

  # **[18, 20, 47]**

## **4. How recursion works**

| Node | Running sum | Action   |
| ---- | ----------- | -------- |
| 10   | 10          | Continue |
| 5    | 15          | Continue |
| 2    | 17          | Continue |
| 1    | 18          | Push 18  |
| 5    | 20          | Push 20  |
| 15   | 25          | Continue |
| 22   | 47          | Push 47  |

Important concept:

Every recursive call receives its own `runningSum` value.

When recursion returns from the left subtree, the parent's running sum is unchanged. This happens because numbers are passed by value.

## **5. Complexity analysis**

| Complexity      | Explanation          |
| --------------- | -------------------- |
| Time            | O(n)                 |
| Auxiliary space | O(h) recursion stack |
| Output space    | O(L)                 |
| Total space     | O(h + L)             |

Where:

- `n` = number of nodes.
- `h` = tree height.
- `L` = number of leaf nodes.

Your original O(n) space description is a valid worst-case upper bound for a skewed tree, but O(h + L) is more precise.

## **6. Senior JavaScript interview follow-up questions**

Try solving these variations:

**Practice questions**

6 questions

**1. Return branch sums using iterative DFS instead of recursion.**

Hide hint

Use a stack containing node and runningSum.

**2. Return only the maximum branch sum.**

Hide hint

Maintain maxSum when reaching a leaf.

**3. Return the actual root-to-leaf paths along with their sums.**

Hide hint

Carry a path array or parent references.

**4. Find whether any branch has a target sum.**

Hide hint

Use DFS and compare the accumulated sum at leaf nodes.

**5. Handle a very deep tree that could cause maximum call stack exceeded.**

Hide hint

Use iterative DFS with an explicit stack.

**6. Calculate branch sums using BFS.**

Hide hint

Use a queue containing node and accumulated sum.

**Interview takeaway:** Branch Sums is a classic example of DFS with a running aggregate. The key idea is to accumulate values while traversing and record the result only when reaching a leaf node.

Let's solve all 6 variations of **Branch Sums**, with JavaScript implementations, complexity analysis, and important interview considerations.

We'll use the same `BinaryTree` class for all examples.

```javascript
class BinaryTree {
  constructor(value) {
    this.left = null;
    this.value = value;
    this.right = null;
  }
}
```

# **1. Iterative DFS – Return all branch sums**

**Approach:** Use a stack instead of recursive function calls.

Each stack entry contains:

- Current node.
- Running sum from root to current node.

```javascript
const branchSumsIterative = (root) => {
  if (!root) return [];

  const result = [];
  const stack = [{ node: root, sum: 0 }];

  while (stack.length > 0) {
    const { node, sum } = stack.pop();

    const currentSum = sum + node.value;

    // Leaf node
    if (!node.left && !node.right) {
      result.push(currentSum);
      continue;
    }

    // Push right first to process left first
    if (node.right) {
      stack.push({
        node: node.right,
        sum: currentSum,
      });
    }

    if (node.left) {
      stack.push({
        node: node.left,
        sum: currentSum,
      });
    }
  }

  return result;
};
```

**Why push right first?**

Because stack follows LIFO (Last In, First Out).

Pushing right first ensures left gets processed first, preserving the recursive DFS output order.

Complexity:

- Time: O(n)
- Auxiliary space: O(h) average for a balanced tree; O(n) worst case.

# **2. Return only the maximum branch sum**

**Approach:** Maintain a maximum value and update it whenever we reach a leaf node.

```javascript
const maxBranchSum = (root) => {
  if (!root) return null;

  let maxSum = -Infinity;

  const dfs = (node, runningSum) => {
    if (!node) return;

    const currentSum = runningSum + node.value;

    if (!node.left && !node.right) {
      maxSum = Math.max(maxSum, currentSum);
      return;
    }

    dfs(node.left, currentSum);
    dfs(node.right, currentSum);
  };

  dfs(root, 0);

  return maxSum;
};
```

**Important interview point:**

Why initialize `maxSum` with `-Infinity` instead of `0`?

Because the tree may contain negative values.

For example:

```javascript
       -10
       /  \
     -20  -5
```

Output:

```javascript
-5;
```

Initializing with `0` would produce an incorrect result.

Complexity:

- Time: O(n)
- Auxiliary space: O(h)

# **3. Return actual root-to-leaf paths along with sums**

**Approach:** Maintain the current path and running sum.

Whenever we reach a leaf, save both.

```javascript
const branchPaths = (root) => {
  const result = [];

  const dfs = (node, path, runningSum) => {
    if (!node) return;

    const currentPath = [...path, node.value];
    const currentSum = runningSum + node.value;

    if (!node.left && !node.right) {
      result.push({
        path: currentPath,
        sum: currentSum,
      });
      return;
    }

    dfs(node.left, currentPath, currentSum);
    dfs(node.right, currentPath, currentSum);
  };

  dfs(root, [], 0);

  return result;
};
```

Example output:

```javascript
[
  {
    path: [10, 5, 2, 1],
    sum: 18,
  },
  {
    path: [10, 5, 5],
    sum: 20,
  },
  {
    path: [10, 15, 22],
    sum: 47,
  },
];
```

**Senior interview consideration:**

We use:

```javascript
const currentPath = [...path, node.value];
```

This creates a new array for each recursive call.

An alternative is to mutate one shared path using `push()` and `pop()` (backtracking), reducing intermediate array allocations.

Complexity:

- Time: O(n + total output path elements)
- Auxiliary space: O(h) for recursion and current path, excluding output.
- Output space: O(total output path elements).

# **4. Find whether any branch has a target sum**

**Approach:** Accumulate the sum and compare it with the target only at leaf nodes.

```javascript
const hasPathSum = (root, targetSum) => {
  if (!root) return false;

  const dfs = (node, runningSum) => {
    if (!node) return false;

    const currentSum = runningSum + node.value;

    if (!node.left && !node.right) {
      return currentSum === targetSum;
    }

    return dfs(node.left, currentSum) || dfs(node.right, currentSum);
  };

  return dfs(root, 0);
};
```

Example:

```javascript
console.log(hasPathSum(tree, 18)); // true
console.log(hasPathSum(tree, 20)); // true
console.log(hasPathSum(tree, 25)); // false
```

**Important edge case:**

A matching sum at an intermediate node is not sufficient. The path must end at a leaf.

Also, JavaScript's `||` short-circuits: once the left subtree returns `true`, the right subtree is not explored.

Complexity:

- Worst-case time: O(n)
- Best-case time: O(h) for a favorable early match.
- Auxiliary space: O(h).

# **5. Handle very deep trees (Stack Overflow prevention)**

**Problem:** Recursive DFS can exceed the JavaScript call stack for extremely deep trees.

**Solution:** Use iterative DFS with an explicit stack.

```javascript
const branchSumsSafe = (root) => {
  if (!root) return [];

  const result = [];
  const stack = [{ node: root, sum: 0 }];

  while (stack.length) {
    const { node, sum } = stack.pop();

    const currentSum = sum + node.value;

    if (!node.left && !node.right) {
      result.push(currentSum);
      continue;
    }

    if (node.right) {
      stack.push({
        node: node.right,
        sum: currentSum,
      });
    }

    if (node.left) {
      stack.push({
        node: node.left,
        sum: currentSum,
      });
    }
  }

  return result;
};
```

This is the same iterative DFS implementation from question 1, but the interview focus is different.

| Recursive DFS           | Iterative DFS                      |
| ----------------------- | ---------------------------------- |
| Uses call stack         | Uses explicit stack                |
| Easier to understand    | Better control over memory         |
| Can overflow call stack | Avoids recursive call-stack limits |
| Natural tree traversal  | Useful for very deep trees         |

Note: Iterative DFS avoids call-stack overflow, but it still requires memory for its explicit stack.

# **6. Calculate branch sums using BFS**

**Approach:** Use a queue instead of a stack.

BFS processes nodes level by level.

Each queue entry stores the node and its accumulated sum.

```javascript
const branchSumsBFS = (root) => {
  if (!root) return [];

  const result = [];

  const queue = [{ node: root, sum: 0 }];

  let front = 0;

  while (front < queue.length) {
    const { node, sum } = queue[front++];

    const currentSum = sum + node.value;

    if (!node.left && !node.right) {
      result.push(currentSum);
      continue;
    }

    if (node.left) {
      queue.push({
        node: node.left,
        sum: currentSum,
      });
    }

    if (node.right) {
      queue.push({
        node: node.right,
        sum: currentSum,
      });
    }
  }

  return result;
};
```

**Why use&#x20;**`front`**&#x20;instead of&#x20;**`queue.shift()`**?**

`shift()` removes the first element and may require reindexing the remaining array elements.

Using a moving index avoids repeatedly shifting the queue.

Complexity:

- Time: O(n)
- Auxiliary space: O(w), where `w` is the maximum tree width.
- Output space: O(L).

# **7. Compare all six approaches**

| Problem            | Technique             | Main data structure |
| ------------------ | --------------------- | ------------------- |
| All branch sums    | Iterative DFS         | Stack               |
| Maximum branch sum | Recursive DFS         | Recursion stack     |
| Paths and sums     | DFS + path tracking   | Array               |
| Target branch sum  | DFS + comparison      | Recursion stack     |
| Deep tree          | Iterative DFS         | Stack               |
| BFS branch sums    | Level-order traversal | Queue               |

# **8. Test all implementations**

Use this tree:

```javascript
const tree = new BinaryTree(10);

tree.left = new BinaryTree(5);
tree.right = new BinaryTree(15);

tree.left.left = new BinaryTree(2);
tree.left.right = new BinaryTree(5);

tree.left.left.left = new BinaryTree(1);

tree.right.right = new BinaryTree(22);
```

Run:

```javascript
console.log(branchSumsIterative(tree));
// [18, 20, 47]

console.log(maxBranchSum(tree));
// 47

console.log(branchPaths(tree));
// [{ path: [10, 5, 2, 1], sum: 18 },
//  { path: [10, 5, 5], sum: 20 },
//  { path: [10, 15, 22], sum: 47 }]

console.log(hasPathSum(tree, 20));
// true

console.log(branchSumsSafe(tree));
// [18, 20, 47]

console.log(branchSumsBFS(tree));
// [20, 47, 18]
```

Notice that BFS returns a different order because it processes nodes level by level, rather than following complete root-to-leaf paths.

## **9. Senior interview challenges**

These are useful next-level variations:

1. Find the minimum branch sum.
2. Return the K largest branch sums.
3. Find all paths whose sum equals a target.
4. Find the longest root-to-leaf path.
5. Find the branch with the maximum average value.
6. Return branch sums without storing all intermediate path sums.
7. Handle a tree with duplicate values and negative numbers.
8. Implement DFS using Morris traversal — discuss why it is more complicated for this problem.

**My recommendation:** Master questions 1, 3, 4, 5 and 6 first. They cover recursion, iterative traversal, backtracking, short-circuit evaluation, and queue/stack trade-offs — all valuable senior JavaScript interview concepts.

# **Branch Sums – 8 Advanced JavaScript Interview Problems**

These eight variations build on the original Branch Sums problem and cover DFS, recursion, backtracking, heaps, tree traversal, and Morris traversal.

We'll use the same binary tree structure throughout.

```javascript
class BinaryTree {
  constructor(value) {
    this.left = null;
    this.value = value;
    this.right = null;
  }
}
```

## **1. Find the minimum branch sum**

**Approach:** DFS with a running sum. Update `minSum` whenever a leaf node is reached.

```javascript
const minBranchSum = (root) => {
  if (!root) return null;

  let minSum = Infinity;

  const dfs = (node, runningSum) => {
    if (!node) return;

    const currentSum = runningSum + node.value;

    if (!node.left && !node.right) {
      minSum = Math.min(minSum, currentSum);
      return;
    }

    dfs(node.left, currentSum);
    dfs(node.right, currentSum);
  };

  dfs(root, 0);

  return minSum;
};
```

Example:

```plaintext
       10
      /  \
     5    15
    /      \
   2        22
```

Branch sums:

- 10 → 5 → 2 = 17
- 10 → 15 → 22 = 47

Output:

```javascript
17;
```

**Interview edge case:** Use `Infinity`, not `0`, because all branch sums could be negative.

Complexity: O(n) time, O(h) auxiliary space.

## **2. Return the K largest branch sums**

**Approach:** Use a Min Heap of size K.

Why a Min Heap?

We only need to retain the K largest values. The smallest of those K values should always be accessible at the heap root.

For each branch sum:

1. If heap size is less than K, insert.
2. Otherwise, compare with the smallest heap value.
3. Replace the smallest if the new value is larger.

```javascript
class MinHeap {
  constructor() {
    this.heap = [];
  }

  get size() {
    return this.heap.length;
  }

  peek() {
    return this.heap[0];
  }

  insert(value) {
    this.heap.push(value);
    this.siftUp();
  }

  remove() {
    if (!this.heap.length) return null;

    const min = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length) {
      this.heap[0] = last;
      this.siftDown();
    }

    return min;
  }

  siftUp() {
    let index = this.heap.length - 1;

    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (this.heap[parent] <= this.heap[index]) break;

      [this.heap[parent], this.heap[index]] = [
        this.heap[index],
        this.heap[parent],
      ];

      index = parent;
    }
  }

  siftDown() {
    let index = 0;

    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      let smallest = index;

      if (left < this.heap.length && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }

      if (right < this.heap.length && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }

      if (smallest === index) break;

      [this.heap[index], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[index],
      ];

      index = smallest;
    }
  }
}

const largestKBranchSums = (root, k) => {
  if (!root || !Number.isInteger(k) || k <= 0) return [];

  const minHeap = new MinHeap();

  const dfs = (node, sum) => {
    if (!node) return;

    const currentSum = sum + node.value;

    if (!node.left && !node.right) {
      if (minHeap.size < k) {
        minHeap.insert(currentSum);
      } else if (currentSum > minHeap.peek()) {
        minHeap.remove();
        minHeap.insert(currentSum);
      }

      return;
    }

    dfs(node.left, currentSum);
    dfs(node.right, currentSum);
  };

  dfs(root, 0);

  return minHeap.heap.sort((a, b) => b - a);
};
```

Example:

```javascript
const sums = [18, 20, 47, 30, 12];

console.log(largestKBranchSums(tree, 3));
```

Output:

```javascript
[47, 30, 20];
```

Complexity:

- Time: O(n log K + K log K)
- Auxiliary space: O(h + K)

**Senior interview point:** This avoids sorting all L branch sums, which would require O(L log L) time and O(L) storage.

## **3. Find all paths whose sum equals a target**

**Approach:** DFS + Backtracking.

We maintain:

- `path`: current root-to-node path.
- `runningSum`: current accumulated sum.
- `result`: matching paths.

```javascript
const findPathsWithTargetSum = (root, targetSum) => {
  const result = [];
  const path = [];

  const dfs = (node, runningSum) => {
    if (!node) return;

    path.push(node.value);

    const currentSum = runningSum + node.value;

    if (!node.left && !node.right) {
      if (currentSum === targetSum) {
        result.push([...path]);
      }
    } else {
      dfs(node.left, currentSum);
      dfs(node.right, currentSum);
    }

    // Backtracking
    path.pop();
  };

  dfs(root, 0);

  return result;
};
```

Example:

```javascript
findPathsWithTargetSum(tree, 18);
```

Output:

```javascript
[[10, 5, 2, 1]];
```

**How backtracking works:**

## **Path tracking**

1. **Visit 10**

   path = [10]

2. **Visit 5**

   path = [10, 5]

3. **Visit 2**

   path = [10, 5, 2]

4. **Visit 1**

   path = [10, 5, 2, 1] → match

5. **Return from node 1**

   pop() removes 1.

6. **Explore another branch**

   The path is restored to [10, 5, 2] before moving back up.

Complexity:

- Time: O(n + total output path elements).
- Auxiliary space: O(h), excluding output.

## **4. Find the longest root-to-leaf path**

**Approach:** DFS with path tracking.

We compare path lengths whenever we reach a leaf.

```javascript
const longestBranch = (root) => {
  if (!root) return [];

  let longestPath = [];
  const currentPath = [];

  const dfs = (node) => {
    if (!node) return;

    currentPath.push(node.value);

    if (!node.left && !node.right) {
      if (currentPath.length > longestPath.length) {
        longestPath = [...currentPath];
      }
    } else {
      dfs(node.left);
      dfs(node.right);
    }

    currentPath.pop();
  };

  dfs(root);

  return longestPath;
};
```

Example:

```plaintext
        10
       /  \
      5    15
     /
    2
   /
  1
```

Output:

```javascript
[10, 5, 2, 1];
```

If two paths have the same length, this implementation returns the first one encountered in left-to-right DFS order.

Complexity:

- Time: O(n + h) for path copying.
- Auxiliary space: O(h), excluding output.

## **5. Find the branch with the maximum average value**

**Approach:** DFS with two running variables:

- `runningSum`: sum of values along the current path.
- `runningLength`: number of nodes along the current path.

At every leaf, calculate the average and compare it with the maximum average.

Here, average means the arithmetic mean of all node values on a root-to-leaf path.

```javascript
const maxAverageBranch = (root) => {
  if (!root) return null;

  let best = null;

  const dfs = (node, runningSum, runningLength) => {
    if (!node) return;

    const currentSum = runningSum + node.value;
    const currentLength = runningLength + 1;

    if (!node.left && !node.right) {
      const average = currentSum / currentLength;

      if (!best || average > best.average) {
        best = {
          sum: currentSum,
          length: currentLength,
          average,
        };
      }

      return;
    }

    dfs(node.left, currentSum, currentLength);
    dfs(node.right, currentSum, currentLength);
  };

  dfs(root, 0, 0);

  return best;
};
```

Example:

```plaintext
        10
       /  \
      5    15
     /      \
    2        22
```

Calculations:

| Branch       | Sum | Length | Average |
| ------------ | --- | ------ | ------- |
| 10 → 5 → 2   | 17  | 3      | 5.67    |
| 10 → 15 → 22 | 47  | 3      | 15.67   |

Output:

```javascript
{
  sum: 47,
  length: 3,
  average: 15.6666666667
}
```

**Senior interview optimization:**

You don't need to divide every time.

To compare two averages:

\\[ \frac{a}{b} > \frac{c}{d} \\]

Compare:

\\[ a \times d > c \times b \\]

For integer values, this can avoid floating-point rounding during comparisons. Be mindful of JavaScript's `Number.MAX_SAFE_INTEGER` when using multiplication.

Complexity:

- Time: O(n)
- Auxiliary space: O(h)

## **6. Return branch sums without storing all intermediate path sums**

**Approach:** Streaming DFS.

Instead of collecting all branch sums in an array, process each sum immediately using a callback.

```javascript
const forEachBranchSum = (root, callback) => {
  if (!root) return;

  const dfs = (node, runningSum) => {
    const currentSum = runningSum + node.value;

    if (!node.left && !node.right) {
      callback(currentSum);
      return;
    }

    if (node.left) {
      dfs(node.left, currentSum);
    }

    if (node.right) {
      dfs(node.right, currentSum);
    }
  };

  dfs(root, 0);
};
```

Usage:

```javascript
forEachBranchSum(tree, (sum) => {
  console.log(sum);
});
```

Output:

```plaintext
18
20
47
```

We can also calculate the maximum branch sum without storing every branch sum.

```javascript
const maxBranchSumStreaming = (root) => {
  if (!root) return null;

  let maxSum = -Infinity;

  forEachBranchSum(root, (sum) => {
    maxSum = Math.max(maxSum, sum);
  });

  return maxSum;
};
```

**Why is this useful?**

Imagine a binary tree with millions of nodes and a large number of leaf nodes.

If you only need the maximum sum, storing every branch sum is unnecessary.

| Approach                    | Additional output storage |
| --------------------------- | ------------------------- |
| Standard branch sums        | O(L)                      |
| Streaming callback          | O(1)                      |
| Maximum sum using streaming | O(1)                      |

The recursive traversal still uses O(h) call-stack space.

Important distinction: If the caller requires an actual array containing all branch sums, storing those results cannot be avoided. Streaming avoids retaining them when the caller doesn't need them.

## **7. Handle duplicate values and negative numbers**

**Problem:** A binary tree may contain duplicate values and negative values.

Example:

```plaintext
          5
         / \
       -3   -3
       /     \
      5       5
     /         \
   -10         -10
```

Expected branch sums:

- 5 → -3 → 5 → -10 = -3
- 5 → -3 → 5 → -10 = -3

Output:

```javascript
[-3, -3];
```

The original Branch Sums algorithm already supports both duplicates and negative numbers.

```javascript
const branchSumsWithDuplicates = (root) => {
  const result = [];

  const dfs = (node, sum) => {
    if (!node) return;

    const currentSum = sum + node.value;

    if (!node.left && !node.right) {
      result.push(currentSum);
      return;
    }

    dfs(node.left, currentSum);
    dfs(node.right, currentSum);
  };

  dfs(root, 0);

  return result;
};
```

**Important interview considerations**

1. Never use a `Set` if duplicate branch sums must be preserved.
2. Never initialize maximum branch sum with `0`.
3. Never initialize minimum branch sum with `0`.
4. Check leaf nodes using both children.
5. Don't confuse a node's value with its identity.

For example:

```javascript
const root = new BinaryTree(5);

root.left = new BinaryTree(-3);
root.right = new BinaryTree(-3);
```

Both child nodes have the same value, but they are separate tree nodes and represent separate branches.

The correct output must preserve both results.

Complexity:

- Time: O(n)
- Auxiliary space: O(h)
- Output space: O(L)

## **8. Implement DFS using Morris Traversal**

**Approach:** Morris Traversal uses temporary links (threads) between nodes to traverse a binary tree without recursion or an explicit stack.

Normally, DFS uses:

- Recursion stack: O(h)
- Explicit stack: O(h)

Morris Traversal aims to achieve O(1) auxiliary traversal space by temporarily modifying the tree.

[Morris Traversal: An Ingenious Space-Efficient Tree Traversal Algorithm | by Anudeep Balla | Medium](https://images.openai.com/static-rsc-4/o7tUrcKuBUIiQyRExqhhZVEBDITEXQx1W1KxpdJX0JErNTy6aRERpj65oAkmfOrvTlJhCNn1XGDXnoS--XC1ySInx6HpnSgc2_6K9WulVDAlp3gQngtY7lAxrlcaMbyDu2TJvrCSARiiF8rVTJXzO4XHlli1xSLlnMjo-V-SfHw?purpose=inline)

[medium.com](https://medium.com/%40anudeepballa7/morris-traversal-an-ingenious-space-efficient-tree-traversal-algorithm-49c3c6b57962?utm_source=chatgpt.com)

### **How Morris Traversal works**

1. Start at the root.
2. If the current node has no left child, move right.
3. Otherwise, find the rightmost node in its left subtree (inorder predecessor).
4. Create a temporary link from that predecessor to the current node.
5. Traverse the left subtree.
6. When the temporary link is encountered again, remove it and move to the right subtree.

### **Why Branch Sums are more complicated**

Morris traversal is straightforward for visiting nodes, but Branch Sums requires maintaining the path from root to the current node.

Consider:

```plaintext
        10
       /  \
      5    15
     /      \
    2        22
```

When visiting node `15`, we need to know that its parent path sum is `10`.

Unlike recursive DFS, Morris traversal does not automatically preserve the parent call's running sum.

We need additional bookkeeping to associate each node with its root-to-node sum.

### **Implementation: Morris traversal with prefix-sum tracking**

The following implementation uses:

- Morris threading for traversal.
- A `Map` to store each node's root-to-node sum.
- A `Set` to track active temporary threads.

```javascript
const branchSumsMorris = (root) => {
  if (!root) return [];

  const result = [];

  // Root-to-node prefix sums
  const prefixSums = new Map();
  prefixSums.set(root, root.value);

  // Tracks nodes whose right pointers are temporary threads
  const threads = new Set();

  let current = root;

  while (current) {
    if (!current.left) {
      // Leaf node
      if (!current.right) {
        result.push(prefixSums.get(current));
      }

      // Assign prefix sum to a real right child
      if (current.right && !threads.has(current)) {
        prefixSums.set(
          current.right,
          prefixSums.get(current) + current.right.value,
        );
      }

      current = current.right;
    } else {
      // Find inorder predecessor
      let predecessor = current.left;

      while (predecessor.right && predecessor.right !== current) {
        predecessor = predecessor.right;
      }

      if (!predecessor.right) {
        // First visit: create temporary thread

        prefixSums.set(
          current.left,
          prefixSums.get(current) + current.left.value,
        );

        predecessor.right = current;
        threads.add(predecessor);

        current = current.left;
      } else {
        // Second visit: remove temporary thread

        predecessor.right = null;
        threads.delete(predecessor);

        // Assign prefix sum to the real right child
        if (current.right && !threads.has(current)) {
          prefixSums.set(
            current.right,
            prefixSums.get(current) + current.right.value,
          );
        }

        current = current.right;
      }
    }
  }

  return result;
};
```

Example:

```javascript
console.log(branchSumsMorris(tree));

// [18, 20, 47]
```

**Important:** This is a modified Morris traversal, not the conventional O(1)-space Morris algorithm.

The `Map` stores prefix sums for nodes, requiring O(n) space. The `Set` tracks active threads, requiring O(h) space.

Therefore:

| Complexity               | Value |
| ------------------------ | ----- |
| Time                     | O(n)  |
| Prefix sum storage       | O(n)  |
| Active thread tracking   | O(h)  |
| Recursion stack          | O(1)  |
| Explicit traversal stack | O(1)  |

Morris traversal temporarily modifies the tree. The implementation restores the temporary links during normal completion. It should not be interrupted midway if the original tree structure must remain intact.

**Interview takeaway:** Morris traversal is an interesting advanced technique, but ordinary iterative DFS is generally a better engineering choice for Branch Sums.

# **10. Final complexity comparison**

| Problem                  | Time          | Auxiliary space |
| ------------------------ | ------------- | --------------- |
| Minimum branch sum       | O(n)          | O(h)            |
| K largest branch sums    | O(n log K)    | O(h + K)        |
| Target sum paths         | O(n + output) | O(h)            |
| Longest branch           | O(n + h)      | O(h)            |
| Maximum average          | O(n)          | O(h)            |
| Streaming branch sums    | O(n)          | O(h)            |
| Duplicates and negatives | O(n)          | O(h)            |
| Morris with prefix Map   | O(n)          | O(n)            |

# **11. Important senior interview follow-up questions**

These are the concepts I would expect you to explain during a senior JavaScript interview.

| Topic           | Interview question                                                   |
| --------------- | -------------------------------------------------------------------- |
| DFS             | Why is DFS suitable for root-to-leaf problems?                       |
| Backtracking    | Why do we use `push()` and `pop()`?                                  |
| Heap            | Why use a Min Heap for K largest values?                             |
| Negative values | Why initialize maximum with `-Infinity`?                             |
| Complexity      | Why is recursion space O(h), not always O(n)?                        |
| Streaming       | Can we calculate the maximum without storing all branch sums?        |
| Morris          | Why does Morris traversal temporarily modify the tree?               |
| JavaScript      | What happens when recursion exceeds the call-stack limit?            |
| Optimization    | How would you process a tree containing millions of nodes?           |
| Correctness     | How do you guarantee that only leaf nodes contribute to branch sums? |

**One particularly important distinction to remember:**

- `O(n)` means visiting all nodes.
- `O(h)` means memory proportional to tree height.
- `O(L)` means storing all leaf results.
- `O(K)` means storing only the K largest results.

These distinctions are frequently tested in senior-level DSA interviews.
