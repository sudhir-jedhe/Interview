# Problem Statement

   1. Faulty Keyboard
      Description
      Your laptop keyboard is faulty, and whenever you type a character 'i' on it, it reverses the string that you have written. Typing other characters works as expected.

You are given a 0-indexed string s, and you type each character of s using your faulty keyboard.

Return the final string that will be present on your laptop screen.

Example 1:

Input: s = "string"
Output: "rtsng"
Explanation:
After typing first character, the text on the screen is "s".
After the second character, the text is "st".
After the third character, the text is "str".
Since the fourth character is an 'i', the text gets reversed and becomes "rts".
After the fifth character, the text is "rtsn".
After the sixth character, the text is "rtsng".
Therefore, we return "rtsng".
Example 2:

Input: s = "poiinter"
Output: "ponter"
Explanation:
After the first character, the text on the screen is "p".
After the second character, the text is "po".
Since the third character you type is an 'i', the text gets reversed and becomes "op".
Since the fourth character you type is an 'i', the text gets reversed and becomes "po".
After the fifth character, the text is "pon".
After the sixth character, the text is "pont".
After the seventh character, the text is "ponte".
After the eighth character, the text is "ponter".
Therefore, we return "ponter".

Constraints:

1 <= s.length <= 100
s consists of lowercase English letters.
s[0] != 'i'
Solutions
Solution 1: Simulation

We directly simulate the keyboard input process, using a character array
to record the text on the screen, initially
is empty.

For each character
in string
, if
is not the character
, then we add
to the end of
; otherwise, we reverse all characters in
.

The final answer is the string composed of characters in
.

The time complexity is
, and the space complexity is
, where
is the length of string
.

```js
function finalString(s: string): string {
    const t: string[] = [];
    for (const c of s) {
        if (c === 'i') {
            t.reverse();
        } else {
            t.push(c);
        }
    }
    return t.join('');
}

All Problems
```

For **LeetCode 2810: Faulty Keyboard**, the simulation approach using an array `.reverse()` works well because $N \le 100$, leading to at most $O(N^2)$ worst-case time complexity.

However, you can optimize this to **$O(N)$ time** using a **Double-Ended Queue (Deque)**.

---

### Optimal $O(N)$ Solution: Deque / Two-Pointer State Toggle

#### Concept

Instead of physically reversing the array every time an `'i'` is encountered—which takes $O(K)$ time per reverse—we can maintain a **boolean flag (`isReversed`)** that tracks our current typing direction:

1. Maintain a **Deque** (or double-ended array).
2. Maintain `isReversed = false`.
3. Iterate through string `s`:

* If character is `'i'`: Toggle `isReversed = !isReversed`.
* If character is not `'i'`:
* If `!isReversed`: Append character to the **back** (`push`).
* If `isReversed`: Prepend character to the **front** (`unshift` / prepend).

1. At the end, if `isReversed` is `true`, reverse the final result once.

This ensures every character addition takes $O(1)$ time, yielding **$O(N)$ total time complexity**.

---

### Code Implementations

#### 1. Simulation Approach (Your Provided Solution — $O(N^2)$ Time, $O(N)$ Space)

Clean and ideal for small string constraints ($N \le 100$):

```typescript
function finalString(s: string): string {
    const res: string[] = [];

    for (const char of s) {
        if (char === 'i') {
            res.reverse();
        } else {
            res.push(char);
        }
    }

    return res.join('');
}

```

---

#### 2. Optimal Deque Approach ($O(N)$ Time, $O(N)$ Space)

```typescript
function finalStringOptimal(s: string): string {
    const front: string[] = [];
    const back: string[] = [];
    let isReversed = false;

    for (const char of s) {
        if (char === 'i') {
            isReversed = !isReversed;
        } else {
            if (isReversed) {
                front.push(char); // Acts as prepending to front
            } else {
                back.push(char);  // Acts as appending to back
            }
        }
    }

    // Combine front (reversed) and back
    const result = front.reverse().concat(back);
    
    // If the net state is reversed at the end, reverse the combined result
    return isReversed ? result.reverse().join('') : result.join('');
}

// Verification
console.log(finalStringOptimal("string"));   // "rtsng"
console.log(finalStringOptimal("poiinter")); // "ponter"

```

---

### Walkthrough of Deque Approach (`s = "string"`)

| Char  | `isReversed` | `front`      | `back`            | Description                                        |
| ----- | ------------ | ------------ | ----------------- | -------------------------------------------------- |
| `'s'` | `false`      | `[]`         | `['s']`           | Normal push to back                                |
| `'t'` | `false`      | `[]`         | `['s', 't']`      | Normal push to back                                |
| `'r'` | `false`      | `[]`         | `['s', 't', 'r']` | Normal push to back                                |
| `'i'` | `true`       | `[]`         | `['s', 't', 'r']` | Toggle `isReversed = true`                         |
| `'n'` | `true`       | `['n']`      | `['s', 't', 'r']` | `isReversed` is true $\rightarrow$ push to `front` |
| `'g'` | `true`       | `['n', 'g']` | `['s', 't', 'r']` | `isReversed` is true $\rightarrow$ push to `front` |

* **Combine:** `front.reverse()` $\rightarrow$ `['g', 'n']` concatenated with `back` $\rightarrow$ `['g', 'n', 's', 't', 'r']`
* **Final Net Flip (`isReversed = true`):** Reverse entire combined array $\rightarrow$ `['r', 't', 's', 'n', 'g']` $\rightarrow$ `"rtsng"`

---

### Complexity Comparison

| Solution                            | Time Complexity | Auxiliary Space | Best For                          |
| ----------------------------------- | --------------- | --------------- | --------------------------------- |
| **Array `.reverse()` (Simulation)** | $O(N^2)$        | $O(N)$          | Short strings ($N \le 100$)       |
| **Deque / Pointer Toggle**          | **$O(N)$**      | **$O(N)$**      | Large scale inputs ($N \ge 10^5$) |

In **LeetCode 988: Smallest String Starting From Leaf**, you are given the root of a binary tree where each node contains an integer from `0` to `25` representing characters `'a'` through `'z'` (`0 -> 'a'`, `1 -> 'b'`, ..., `25 -> 'z'`).

You need to find the **lexicographically smallest string** that starts at any leaf node and ends at the root.

---

### Key Difference: Root-to-Leaf vs. Leaf-to-Root

* Standard tree paths go **Root $\rightarrow$ Leaf** (e.g., `"ab"` vs `"ba"`).
* Here, strings are constructed **Leaf $\rightarrow$ Root**.
* Because strings are built backwards, a smaller character at the leaf produces a lexicographically smaller result overall.
* **Important:** If one path is a prefix of another (e.g., `"ab"` vs `"aba"`), the shorter string `"ab"` is lexicographically smaller.

---

### DFS Depth-First Search Solution ($O(N \cdot H)$ Time)

We traverse the tree from root to leaf using Depth-First Search (DFS). At each step:

1. Convert the node's integer value to its character representation using `String.fromCharCode(97 + val)`.
2. Prepend the current character to our path accumulator string (`char + currentPath`).
3. When reaching a **leaf node** (both `left` and `right` are `null`), compare the leaf-to-root path string against our global minimum string and update it.

#### JavaScript / TypeScript Implementation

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
 * @return {string}
 */
function smallestFromLeaf(root) {
  let smallest = null;

  function dfs(node, currentPath) {
    if (!node) return;

    // Convert node value (0-25) to character ('a'-'z')
    const char = String.fromCharCode(97 + node.val);
    
    // Construct path from Leaf -> Root by prepending
    const newPath = char + currentPath;

    // If it's a leaf node, compare with global smallest
    if (!node.left && !node.right) {
      if (smallest === null || newPath < smallest) {
        smallest = newPath;
      }
      return;
    }

    // Traverse left and right children
    dfs(node.left, newPath);
    dfs(node.right, newPath);
  }

  dfs(root, "");
  return smallest;
}

```

---

### Example Walkthrough

Consider a tree structured as:

```text
      2 (c)
     /   \
   1(b)   0(a)
   / \    / \
 0(a) 1(b) 0(a) 1(b)

```

1. **Leaf `0` (leftmost):** Path built = `'a'` $\rightarrow$ `'b'` $\rightarrow$ `'c'` = `"abc"`
2. **Leaf `1` (second):** Path built = `'b'` $\rightarrow$ `'b'` $\rightarrow$ `'c'` = `"bbc"`
3. **Leaf `0` (third):** Path built = `'a'` $\rightarrow$ `'a'` $\rightarrow$ `'c'` = `"aac"`
4. **Leaf `1` (rightmost):** Path built = `'b'` $\rightarrow$ `'a'` $\rightarrow$ `'c'` = `"bac"`

**Comparison:** `"aac"` < `"abc"` < `"bac"` < `"bbc"`

**Result:** `"aac"`

---

### Memory-Optimized DFS with Array & Backtracking

If $N$ is large, string prepending `char + currentPath` creates a new string at every node, using $O(H^2)$ memory per path where $H$ is tree height.

We can pass an array, push characters going down, and reverse the path only at leaf nodes:

```javascript
function smallestFromLeafOptimized(root) {
  let smallest = null;

  function dfs(node, path) {
    if (!node) return;

    path.push(String.fromCharCode(97 + node.val));

    // If leaf node, reverse current path to get Leaf -> Root
    if (!node.left && !node.right) {
      const leafToRoot = [...path].reverse().join('');
      if (smallest === null || leafToRoot < smallest) {
        smallest = leafToRoot;
      }
    } else {
      dfs(node.left, path);
      dfs(node.right, path);
    }

    // Backtrack
    path.pop();
  }

  dfs(root, []);
  return smallest;
}

```

---

### Complexity Analysis

| Metric               | Complexity               | Explanation                                                                                                                                                           |
| -------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Time Complexity**  | $\mathcal{O}(N \cdot H)$ | We visit all $N$ nodes. At each of the $L$ leaf nodes, string construction/comparison takes $O(H)$ time where $H$ is the tree height ($\log N$ balanced, $N$ skewed). |
| **Space Complexity** | $\mathcal{O}(H)$         | Call stack depth equals tree height $H$.                                                                                                                              |

In **LeetCode 129: Sum Root to Leaf Numbers**, you are given the root of a binary tree containing digits from `0` to `9`. Each root-to-leaf path represents a number (for example, the path `1 -> 2 -> 3` represents `123`). You need to return the **total sum of all root-to-leaf numbers**.

---

### Key Concept: Positional Number Accumulation

As you move down the tree from parent to child, you shift the current accumulated number to the left by multiplying by `10` and adding the child's value:

$$\text{currentNum} = \text{currentNum} \times 10 + \text{node.val}$$

For example, along the path `1 -> 2 -> 3`:

1. **At Node `1`:** $\text{currentNum} = 1$
2. **At Node `2`:** $\text{currentNum} = 1 \times 10 + 2 = 12$
3. **At Node `3`:** $\text{currentNum} = 12 \times 10 + 3 = 123$

---

