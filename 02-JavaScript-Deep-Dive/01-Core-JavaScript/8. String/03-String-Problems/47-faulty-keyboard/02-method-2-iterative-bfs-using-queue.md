# Method 2: Iterative BFS (Using Queue)

### Method 2: Iterative BFS (Using Queue)

If you want to avoid potential call stack overflow on deeply skewed trees, use Breadth-First Search (BFS) with a queue. Each queue entry stores `[node, currentSum]`:

```javascript
function sumNumbersBFS(root) {
  if (!root) return 0;

  let totalSum = 0;
  const queue = [[root, root.val]];

  while (queue.length > 0) {
    const [node, currentSum] = queue.shift();

    // If it's a leaf node, add path value to total sum
    if (!node.left && !node.right) {
      totalSum += currentSum;
    }

    if (node.left) {
      queue.push([node.left, currentSum * 10 + node.left.val]);
    }
    if (node.right) {
      queue.push([node.right, currentSum * 10 + node.right.val]);
    }
  }

  return totalSum;
}

```

---

### Example Walkthrough

Consider this binary tree:

```text
    4
   / \
  9   0
 / \
5   1

```

1. **Path `4 -> 9 -> 5`:** $4 \rightarrow 49 \rightarrow 495$
2. **Path `4 -> 9 -> 1`:** $4 \rightarrow 49 \rightarrow 491$
3. **Path `4 -> 0`:** $4 \rightarrow 40$

$$\text{Total Sum} = 495 + 491 + 40 = 1026$$

---

### Complexity Analysis

| Metric               | Complexity       | Explanation                                                                                       |
| -------------------- | ---------------- | ------------------------------------------------------------------------------------------------- |
| **Time Complexity**  | $\mathcal{O}(N)$ | We visit every node in the binary tree exactly once.                                              |
| **Space Complexity** | $\mathcal{O}(H)$ | Recursive call stack uses space equal to tree height $H$ ($\log N$ for balanced, $N$ for skewed). |

In **LeetCode 112** and **LeetCode 113**, you are given the root of a binary tree and a `targetSum`. Both problems ask you to find root-to-leaf paths whose node values sum up to `targetSum`.

* **LeetCode 112 (Path Sum):** Return `true` if **at least one** root-to-leaf path equals `targetSum`, otherwise return `false`.
* **LeetCode 113 (Path Sum II):** Return **all** root-to-leaf paths where the sum equals `targetSum`.

---

## LeetCode 112: Path Sum (Boolean Check)

### Strategy: Subtraction DFS

As you traverse down the tree, subtract the current node's value from `targetSum`. When you reach a leaf node (`!node.left && !node.right`), check if the remaining `targetSum` equals `node.val`.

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
 * @param {number} targetSum
 * @return {boolean}
 */
function hasPathSum(root, targetSum) {
  if (!root) return false;

  // Base Case: Reached a leaf node
  if (!root.left && !root.right) {
    return targetSum === root.val;
  }

  // Subtract current node value and recurse on children
  const remainingSum = targetSum - root.val;
  return hasPathSum(root.left, remainingSum) || hasPathSum(root.right, remainingSum);
}

```

---

## LeetCode 113: Path Sum II (Return All Paths)

### Strategy: DFS with Backtracking

Traverse the tree while maintaining a `currentPath` array and a running sum. When you reach a leaf node whose sum equals `targetSum`, save a copy of `currentPath` into your `result` array. Use **backtracking** (`currentPath.pop()`) so the array can be reused across recursive calls.

```javascript
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number[][]}
 */
function pathSum(root, targetSum) {
  const result = [];

  function dfs(node, remainingSum, currentPath) {
    if (!node) return;

    // Choose: Add current node value to path
    currentPath.push(node.val);

    // Base Case: Leaf node check
    if (!node.left && !node.right && remainingSum === node.val) {
      result.push([...currentPath]); // Push a shallow copy of the valid path
    } else {
      // Recurse on children
      dfs(node.left, remainingSum - node.val, currentPath);
      dfs(node.right, remainingSum - node.val, currentPath);
    }

    // Backtrack: Remove current node before returning up the call stack
    currentPath.pop();
  }

  dfs(root, targetSum, []);
  return result;
}

```

---

## Example Walkthrough (LeetCode 113)

Given `targetSum = 22` and the tree:

```text
      5
     / \
    4   8
   /   / \
  11  13  4
 /  \    / \
7    2  5   1

```

1. Path `[5, 4, 11, 2]`: Sum = $5 + 4 + 11 + 2 = 22$ $\rightarrow$ Valid! Added to `result`.
2. Path `[5, 8, 4, 5]`: Sum = $5 + 8 + 4 + 5 = 22$ $\rightarrow$ Valid! Added to `result`.

**Output:** `[[5, 4, 11, 2], [5, 8, 4, 5]]`

---

## Complexity Analysis

| Problem          | Time Complexity          | Space Complexity | Reason                                                                             |
| ---------------- | ------------------------ | ---------------- | ---------------------------------------------------------------------------------- |
| **LeetCode 112** | $\mathcal{O}(N)$         | $\mathcal{O}(H)$ | Visits each node once. Stack space is equal to tree height $H$.                    |
| **LeetCode 113** | $\mathcal{O}(N \cdot H)$ | $\mathcal{O}(H)$ | Visits each node once. Copying a valid path at a leaf takes $\mathcal{O}(H)$ time. |

In **LeetCode 437: Path Sum III**, you are given the root of a binary tree and a `targetSum`. You need to find the number of paths where the sum of the values along the path equals `targetSum`.

Unlike LeetCode 112 and 113, the path **does not need to start at the root** or **end at a leaf**, but it must go downwards (parent to child).

---

### Key Intuition: Prefix Sums on Trees

A **Prefix Sum** represents the sum of node values from the root down to the current node.

If $P_A$ is the prefix sum from the root to node $A$, and $P_B$ is the prefix sum from the root to an ancestor node $B$, then the sum of the path between $B$ and $A$ is:

$$\text{Path Sum} = P_A - P_B$$

To find a path that sums to `targetSum`:

$$P_A - P_B = \text{targetSum} \implies P_B = P_A - \text{targetSum}$$

While running a DFS traversal:

1. Maintain a running `currentSum` (prefix sum from root to current node).
2. Look up in a Hash Map (`prefixMap`) how many times `currentSum - targetSum` has appeared above us in the current tree branch.
3. Record `currentSum` in the map, recurse down to children, and **backtrack** (decrement count in map) when returning up the call stack so paths from other branches don't interfere.

---

### Step-by-Step JavaScript Implementation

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
 * @param {number} targetSum
 * @return {number}
 */
function pathSum(root, targetSum) {
  // Map stores { prefixSum: count }
  const prefixMap = new Map();
  
  // Base case: A prefix sum of 0 has occurred once (represents a path starting directly at root)
  prefixMap.set(0, 1);

  function dfs(node, currentSum) {
    if (!node) return 0;

    // Update running prefix sum
    currentSum += node.val;

    // Count paths that end at the current node and sum to targetSum
    const neededPrefixSum = currentSum - targetSum;
    let validPaths = prefixMap.get(neededPrefixSum) || 0;

    // Add current prefix sum to the hash map for child nodes to use
    prefixMap.set(currentSum, (prefixMap.get(currentSum) || 0) + 1);

    // Recursively count paths in left and right subtrees
    validPaths += dfs(node.left, currentSum);
    validPaths += dfs(node.right, currentSum);

    // Backtrack: Remove current prefix sum so it doesn't affect parallel branches
    prefixMap.set(currentSum, prefixMap.get(currentSum) - 1);

    return validPaths;
  }

  return dfs(root, 0);
}

```

---

### Visualizing the Prefix Sum Lookup

Consider path `10 -> 5 -> 3`:

```text
       10  (Prefix Sum = 10)
      /
     5     (Prefix Sum = 15)
    /
   3       (Prefix Sum = 18)

```

* At Node `3` (`currentSum = 18`), if `targetSum = 8`:
* We check for `neededPrefixSum = 18 - 8 = 10`.
* `prefixMap` contains `10` (from node `10`), so the path `5 -> 3` equals `8`!

---

### Complexity Analysis

| Approach                  | Time Complexity      | Space Complexity     | Explanation                                              |
| ------------------------- | -------------------- | -------------------- | -------------------------------------------------------- |
| **Naive Double DFS**      | $\mathcal{O}(N^2)$   | $\mathcal{O}(H)$     | Starts a new DFS traversal at every node.                |
| **Prefix Sum + Hash Map** | **$\mathcal{O}(N)$** | **$\mathcal{O}(N)$** | Visits each node once with $\mathcal{O}(1)$ map lookups. |

* **Time Complexity:** $\mathcal{O}(N)$ because every node is visited exactly once, and map operations take constant time.
* **Space Complexity:** $\mathcal{O}(N)$ worst-case for the hash map and recursion stack (skewed tree), or $\mathcal{O}(H)$ for balanced trees.
q

To build a **high-performance Deque** in JavaScript/TypeScript, you must avoid using `Array.prototype.shift()` or `Array.prototype.unshift()`. Standard array prepending operations take $\mathcal{O}(N)$ time because every subsequent element must be re-indexed in memory.

A production-ready Deque achieves **true $\mathcal{O}(1)$ time complexity** for all push and pop operations at both ends using a **Circular Ring Buffer** backed by fixed-size array chunks.

---

### Key Architectural Concepts

1. **Circular Ring Buffer:** Wraps `head` and `tail` pointers around a fixed-capacity buffer using bitwise modulo indexing (`index & (capacity - 1)`).
2. **Dynamic Resizing (Power-of-Two Capacity):** Keeping the capacity as a power of 2 ($16, 32, 64, \dots$) allows bitwise masking (`i & (mask)`) instead of slow modulo arithmetic (`i % capacity`).
3. **Double-Ended Access:** Supports `pushFront`, `popFront`, `pushBack`, and `popBack` in amortized $\mathcal{O}(1)$ time.

---

### High-Performance TypeScript Implementation

```typescript
export class Deque<T> {
  private buffer: (T | undefined)[];
  private head: number = 0;
  private tail: number = 0;
  private capacity: number;
  private mask: number;

  constructor(initialCapacity: number = 16) {
    // Round capacity up to the nearest power of 2
    let cap = 1;
    while (cap < Math.max(16, initialCapacity)) {
      cap <<= 1;
    }
    this.capacity = cap;
    this.mask = cap - 1;
    this.buffer = new Array(cap);
  }

  /** Current number of elements in the deque */
  get size(): number {
    return (this.tail - this.head) & this.mask;
  }

  /** Checks if the deque is empty */
  get isEmpty(): boolean {
    return this.head === this.tail;
  }

  /** Adds an element to the back (right) - O(1) */
  pushBack(item: T): void {
    this.buffer[this.tail] = item;
    this.tail = (this.tail + 1) & this.mask;
    if (this.tail === this.head) {
      this.resize(this.capacity << 1);
    }
  }

  /** Adds an element to the front (left) - O(1) */
  pushFront(item: T): void {
    this.head = (this.head - 1) & this.mask;
    this.buffer[this.head] = item;
    if (this.head === this.tail) {
      this.resize(this.capacity << 1);
    }
  }

  /** Removes and returns the element from the front (left) - O(1) */
  popFront(): T | undefined {
    if (this.isEmpty) return undefined;

    const item = this.buffer[this.head];
    this.buffer[this.head] = undefined; // Help Garbage Collection
    this.head = (this.head + 1) & this.mask;

    // Shrink buffer if usage drops below 25% to save memory
    if (this.size < (this.capacity >> 2) && this.capacity > 16) {
      this.resize(this.capacity >> 1);
    }

    return item;
  }

  /** Removes and returns the element from the back (right) - O(1) */
  popBack(): T | undefined {
    if (this.isEmpty) return undefined;

    this.tail = (this.tail - 1) & this.mask;
    const item = this.buffer[this.tail];
    this.buffer[this.tail] = undefined; // Help Garbage Collection

    // Shrink buffer if usage drops below 25%
    if (this.size < (this.capacity >> 2) && this.capacity > 16) {
      this.resize(this.capacity >> 1);
    }

    return item;
  }

  /** Inspects the front element without removing it */
  peekFront(): T | undefined {
    return this.isEmpty ? undefined : this.buffer[this.head];
  }

  /** Inspects the back element without removing it */
  peekBack(): T | undefined {
    return this.isEmpty ? undefined : this.buffer[(this.tail - 1) & this.mask];
  }

  /** Clears the deque */
  clear(): void {
    this.head = 0;
    this.tail = 0;
    this.buffer.fill(undefined);
  }

  /** Internal method to re-allocate buffer when full/empty */
  private resize(newCapacity: number): void {
    const currentSize = this.size;
    const newBuffer = new Array<T | undefined>(newCapacity);

    for (let i = 0; i < currentSize; i++) {
      newBuffer[i] = this.buffer[(this.head + i) & this.mask];
    }

    this.buffer = newBuffer;
    this.head = 0;
    this.tail = currentSize;
    this.capacity = newCapacity;
    this.mask = newCapacity - 1;
  }
}

```

---

### Performance Comparison

| Operation                   | Standard JS Array (`shift` / `unshift`)        | Circular Ring Buffer Deque                       |
| --------------------------- | ---------------------------------------------- | ------------------------------------------------ |
| **`pushBack` / `push**`     | Amortized $\mathcal{O}(1)$                     | Amortized $\mathcal{O}(1)$                       |
| **`popBack` / `pop**`       | $\mathcal{O}(1)$                               | $\mathcal{O}(1)$                                 |
| **`pushFront` / `unshift**` | **$\mathcal{O}(N)$** (Re-indexes entire array) | **$\mathcal{O}(1)$** (Bitwise pointer decrement) |
| **`popFront` / `shift**`    | **$\mathcal{O}(N)$** (Re-indexes entire array) | **$\mathcal{O}(1)$** (Bitwise pointer increment) |

---

### Usage Example

```typescript
const deque = new Deque<number>();

deque.pushBack(10);
deque.pushBack(20);
deque.pushFront(5);  // Deque state: [5, 10, 20]

console.log(deque.peekFront()); // 5
console.log(deque.peekBack());  // 20

console.log(deque.popFront());  // 5
console.log(deque.popBack());   // 20
console.log(deque.popFront());  // 10
console.log(deque.isEmpty);     // true

```
