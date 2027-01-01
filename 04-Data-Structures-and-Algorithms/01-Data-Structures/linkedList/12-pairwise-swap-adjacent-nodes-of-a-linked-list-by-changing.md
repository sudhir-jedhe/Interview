# **Pairwise Swap Adjacent Nodes of a Linked List by Changing Pointers**

This is a classic linked-list interview problem. The important requirement is to **swap actual nodes by changing their&#x20;**`next`**&#x20;pointers**, not by swapping their data values.

## **1. Problem statement**

Given a singly linked list, swap every two adjacent nodes.

- Swap the first and second nodes.
- Swap the third and fourth nodes.
- Continue until the list ends.
- If the number of nodes is odd, leave the last node unchanged.

### **Example 1**

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7
```

**Output**

```plaintext
2 → 1 → 4 → 3 → 6 → 5 → 7
```

### **Example 2**

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6
```

**Output**

```plaintext
2 → 1 → 4 → 3 → 6 → 5
```

## **2. Review of your first implementation**

Your first implementation is correct for an ordinary acyclic singly linked list.

```javascript
function pairWiseSwap(head) {
  if (head == null || head.next == null) return head;

  var curr = head.next.next;
  var prev = head;

  head = head.next;
  head.next = prev;

  while (curr != null && curr.next != null) {
    prev.next = curr.next;
    prev = curr;

    var next = curr.next.next;
    curr.next.next = curr;
    curr = next;
  }

  prev.next = curr;

  return head;
}
```

**What is good:**

- Swaps nodes instead of values.
- Handles empty and single-node lists.
- Handles odd-length lists.
- Uses O(1) auxiliary space.
- Does not require a dummy node.

**Potential improvement:** The initial head swap is handled separately, making the implementation slightly harder to understand.

## **3. Review of your second implementation**

Your second implementation uses a dummy node, which is a cleaner approach.

However, there is an important naming issue in the pasted code:

```javascript
class Node { ... }
```

You declare `Node` twice in the same scope. If both declarations are executed together, JavaScript throws:

```plaintext
SyntaxError: Identifier 'Node' has already been declared
```

Also, your `swapPairs` function updates `list.head` rather than returning the new head. This is valid for your wrapper-object design, but returning the head is more reusable.

## **4. Recommended optimized solution – Dummy node**

Recommended interview solution

```javascript
function swapPairs(head) {
  const dummy = new Node(0);
  dummy.next = head;

  let prev = dummy;

  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = first.next;

    // First node points to the node after the pair.
    first.next = second.next;

    // Second node points to first.
    second.next = first;

    // Previous node points to second.
    prev.next = second;

    // Move to the next pair.
    prev = first;
  }

  return dummy.next;
}
```

### **5. Dry run**

Input:

```plaintext
1 → 2 → 3 → 4 → 5
```

Initial:

```plaintext
dummy → 1 → 2 → 3 → 4 → 5
prev = dummy
```

**Iteration 1**

```javascript
const first = prev.next; // 1
const second = first.next; // 2

first.next = second.next;
second.next = first;
prev.next = second;
```

Result:

```plaintext
dummy → 2 → 1 → 3 → 4 → 5
```

Move `prev` to node 1.

**Iteration 2**

```plaintext
first = 3
second = 4
```

After pointer changes:

```plaintext
dummy → 2 → 1 → 4 → 3 → 5
```

Node 5 has no pair, so it remains unchanged.

Final:

```plaintext
2 → 1 → 4 → 3 → 5
```

## **6. Complete runnable JavaScript example**

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function createLinkedList(arr) {
  let head = null;
  let tail = null;

  for (const value of arr) {
    const node = new Node(value);

    if (!head) {
      head = tail = node;
    } else {
      tail.next = node;
      tail = node;
    }
  }

  return head;
}

function swapPairs(head) {
  const dummy = new Node(0);
  dummy.next = head;

  let prev = dummy;

  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = first.next;

    first.next = second.next;
    second.next = first;
    prev.next = second;

    prev = first;
  }

  return dummy.next;
}

function printList(head) {
  const values = [];

  while (head) {
    values.push(head.data);
    head = head.next;
  }

  console.log(values.join(" → "));
}

let head = createLinkedList([1, 2, 3, 4, 5, 6, 7]);

console.log("Before:");
printList(head);

head = swapPairs(head);

console.log("After:");
printList(head);
```

Output:

```plaintext
Before:
1 → 2 → 3 → 4 → 5 → 6 → 7

After:
2 → 1 → 4 → 3 → 6 → 5 → 7
```

## **7. Complexity analysis**

| Metric          | Complexity               |
| --------------- | ------------------------ |
| Time            | O(N)                     |
| Auxiliary space | O(1)                     |
| Extra nodes     | O(1) – dummy node only   |
| Recursion       | Not used                 |
| Mutation        | Changes node connections |

Each pair is processed exactly once.

## **8. Alternative: Without a dummy node**

This version handles the first pair separately.

```javascript
function swapPairsWithoutDummy(head) {
  if (!head || !head.next) return head;

  let first = head;
  let second = head.next;

  // Update the new head.
  head = second;

  let prev = null;

  while (first && second) {
    const next = second.next;

    second.next = first;
    first.next = next;

    if (prev) {
      prev.next = second;
    }

    prev = first;

    first = next;
    second = first?.next ?? null;
  }

  return head;
}
```

Both approaches have O(N) time and O(1) auxiliary space.

The dummy-node approach is generally easier to maintain because it avoids special handling of the first pair.

## **9. Important interview follow-up questions**

1. Swap adjacent nodes recursively.
2. Swap nodes in groups of K.
3. Swap only alternate pairs.
4. Swap first and last nodes.
5. Swap nodes at positions K and N-K.
6. Swap nodes without using a dummy node.
7. Swap nodes in a doubly linked list.
8. Swap nodes in a circular linked list.
9. Swap nodes while preserving the original list.
10. Handle duplicate values and prove that node identities are preserved.

## **10. Key pointer transformation to remember**

The entire problem depends on correctly changing these three connections:

**Before**

```plaintext
prev → first → second → next
```

**After**

```plaintext
prev → second → first → next
```

**Three pointer updates**

```javascript
first.next = second.next;
second.next = first;
prev.next = second;
```

**Senior interview tip:** Always explain why you save `second.next` before reconnecting nodes. Losing that reference can disconnect the remaining list.

# **Pairwise Node Swapping – 10 Advanced Linked List Variations**

All solutions below use **pointer manipulation rather than swapping node values**, unless a variation explicitly requires preserving the original list by creating a copy.

## **Common node classes and utilities**

```javascript
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

class DoublyNode {
  constructor(data, next = null, prev = null) {
    this.data = data;
    this.next = next;
    this.prev = prev;
  }
}

function createList(values) {
  const dummy = new Node(0);
  let tail = dummy;

  for (const value of values) {
    tail.next = new Node(value);
    tail = tail.next;
  }

  return dummy.next;
}

function printList(head) {
  const result = [];

  while (head) {
    result.push(head.data);
    head = head.next;
  }

  console.log(result.join(" → "));
}
```

## **1. Swap adjacent nodes recursively**

**Problem:** Swap every two adjacent nodes using recursion.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
```

**Output**

```plaintext
2 → 1 → 4 → 3 → 5
```

**Implementation**

```javascript
function swapPairsRecursive(head) {
  if (!head || !head.next) {
    return head;
  }

  const first = head;
  const second = head.next;

  // Recursively process the remaining list.
  first.next = swapPairsRecursive(second.next);

  // Swap the current pair.
  second.next = first;

  return second;
}
```

**Explanation**

```plaintext
swapPairs(1 → 2 → 3 → 4)

Swap 1 and 2
    swapPairs(3 → 4)

Swap 3 and 4
    swapPairs(null)

Return:
2 → 1 → 4 → 3
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N) recursion stack.

## **2. Swap nodes in groups of K**

**Problem:** Reverse the order of nodes in each complete group of K. Leave an incomplete final group unchanged.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7
K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 6 → 5 → 4 → 7
```

This is a group reversal, not merely swapping pairs.

**Implementation**

```javascript
function reverseKGroup(head, k) {
  if (!Number.isInteger(k) || k < 1) {
    throw new RangeError("K must be a positive integer");
  }

  if (!head || k === 1) return head;

  const dummy = new Node(0, head);
  let groupPrev = dummy;

  while (true) {
    let kth = groupPrev;

    // Check whether a complete group exists.
    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    if (!kth) break;

    const groupNext = kth.next;

    let prev = groupNext;
    let current = groupPrev.next;

    while (current !== groupNext) {
      const next = current.next;

      current.next = prev;
      prev = current;
      current = next;
    }

    const oldGroupHead = groupPrev.next;

    groupPrev.next = kth;
    groupPrev = oldGroupHead;
  }

  return dummy.next;
}
```

**Dry run**

```plaintext
Original:
1 → 2 → 3 → 4 → 5 → 6 → 7

Group 1:
3 → 2 → 1

Group 2:
6 → 5 → 4

Remaining:
7

Final:
3 → 2 → 1 → 6 → 5 → 4 → 7
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **3. Swap only alternate pairs**

**Problem:** Swap the first pair, skip the second pair, swap the third pair, and continue.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8
```

**Output**

```plaintext
2 → 1 → 3 → 4 → 6 → 5 → 7 → 8
```

**Implementation**

```javascript
function swapAlternatePairs(head) {
  const dummy = new Node(0, head);
  let prev = dummy;

  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = first.next;

    first.next = second.next;
    second.next = first;
    prev.next = second;

    // Move beyond the swapped pair.
    prev = first;

    // Skip the next pair, if present.
    if (prev.next) {
      prev = prev.next;
    }
  }

  return dummy.next;
}
```

**Explanation**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8

Swap 1, 2:
2 → 1 → 3 → 4 → 5 → 6 → 7 → 8

Skip 3, 4.

Swap 5, 6:
2 → 1 → 3 → 4 → 6 → 5 → 7 → 8

Skip 7, 8.
```

**Complexity:** O(N) time, O(1) auxiliary space.

**Complexity:** O(N) time, O(1) auxiliary space.

## **4. Swap the first and last nodes**

**Problem:** Swap the actual first and last nodes without changing their values.

**Input**

```plaintext
10 → 20 → 30 → 40 → 50
```

**Output**

```plaintext
50 → 20 → 30 → 40 → 10
```

**Implementation**

```javascript
function swapFirstLast(head) {
  if (!head || !head.next) return head;

  let prevLast = null;
  let last = head;

  // Find the last node and its predecessor.
  while (last.next) {
    prevLast = last;
    last = last.next;
  }

  // Special case: exactly two nodes.
  if (prevLast === head) {
    last.next = head;
    head.next = null;
    return last;
  }

  const second = head.next;

  // Reconnect the last node at the beginning.
  last.next = second;

  // Reconnect the original head at the end.
  prevLast.next = head;
  head.next = null;

  return last;
}
```

**Dry run**

```plaintext
Original:
10 → 20 → 30 → 40 → 50

Save:
second = 20
prevLast = 40
last = 50

Reconnect:
50 → 20 → 30 → 40 → 10
```

**Edge cases**

- Empty list: return `null`.
- One node: return unchanged.
- Two nodes: swap directly.
- Duplicate values: still swap node identities.

**Complexity:** O(N) time, O(1) auxiliary space.

## **5. Swap nodes at positions K and N-K**

**Problem:** Swap nodes at positions K and N-K, using 1-based positions.

For clarity, if N = 6 and K = 2, the positions are 2 and 4.

**Input**

```plaintext
10 → 20 → 30 → 40 → 50 → 60
K = 2
N = 6
```

**Output**

```plaintext
10 → 40 → 30 → 20 → 50 → 60
```

We swap node references, not values.

**Implementation**

```javascript
function swapNodesAtPositions(head, k, j) {
  if (!Number.isInteger(k) || !Number.isInteger(j) || k < 1 || j < 1) {
    throw new RangeError("Positions must be positive integers");
  }

  if (k === j) return head;

  // Ensure k is the earlier position.
  if (k > j) {
    [k, j] = [j, k];
  }

  const dummy = new Node(0, head);

  let prevK = dummy;
  let prevJ = dummy;

  // Find predecessor of position k.
  for (let i = 1; i < k; i++) {
    prevK = prevK.next;

    if (!prevK) {
      throw new RangeError("Position exceeds list length");
    }
  }

  // Find predecessor of position j.
  for (let i = 1; i < j; i++) {
    prevJ = prevJ.next;

    if (!prevJ) {
      throw new RangeError("Position exceeds list length");
    }
  }

  const nodeK = prevK.next;
  const nodeJ = prevJ.next;

  if (!nodeK || !nodeJ) {
    throw new RangeError("Position exceeds list length");
  }

  // Adjacent nodes need special handling.
  if (nodeK.next === nodeJ) {
    prevK.next = nodeJ;
    nodeK.next = nodeJ.next;
    nodeJ.next = nodeK;
  } else {
    const nextK = nodeK.next;
    const nextJ = nodeJ.next;

    prevK.next = nodeJ;
    nodeJ.next = nextK;

    prevJ.next = nodeK;
    nodeK.next = nextJ;
  }

  return dummy.next;
}
```

**Dry run**

```plaintext
Original:
10 → 20 → 30 → 40 → 50 → 60

K = 2
J = N - K = 4

nodeK = 20
nodeJ = 40

After swapping:
10 → 40 → 30 → 20 → 50 → 60
```

**Important edge cases**

- K = N-K: same node, no operation.
- Adjacent positions: use the special pointer handling.
- K = 1: the head may change.
- Invalid positions: throw an error.

**Complexity:** O(N) time, O(1) auxiliary space.

## **6. Swap nodes without using a dummy node**

**Problem:** Implement pairwise swapping without creating a dummy node.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
```

**Output**

```plaintext
2 → 1 → 4 → 3 → 5
```

**Implementation**

```javascript
function swapPairsWithoutDummy(head) {
  if (!head || !head.next) return head;

  // First pair determines the new head.
  let first = head;
  let second = head.next;

  head = second;

  let prev = null;

  while (first && second) {
    const nextPair = second.next;

    // Swap current pair.
    second.next = first;
    first.next = nextPair;

    // Connect previous pair.
    if (prev) {
      prev.next = second;
    }

    // First becomes the tail of this pair.
    prev = first;

    // Move to the next pair.
    first = nextPair;
    second = first ? first.next : null;
  }

  return head;
}
```

**Dry run**

```plaintext
1 → 2 → 3 → 4 → 5

First pair:
2 → 1

Second pair:
4 → 3

Remaining:
5

Result:
2 → 1 → 4 → 3 → 5
```

**Complexity:** O(N) time, O(1) auxiliary space.

**Interview comparison**

| Approach      | Advantage                  |
| ------------- | -------------------------- |
| Dummy node    | Simpler pointer management |
| No dummy node | No extra node allocation   |

## **7. Swap nodes in a doubly linked list**

**Problem:** Swap adjacent nodes in a doubly linked list while maintaining both `next` and `prev`.

**Input**

```plaintext
null ← 1 ⇄ 2 ⇄ 3 ⇄ 4 ⇄ 5 → null
```

**Output**

```plaintext
null ← 2 ⇄ 1 ⇄ 4 ⇄ 3 ⇄ 5 → null
```

**Implementation**

```javascript
function swapDoublyPairs(head) {
  let current = head;

  while (current && current.next) {
    const first = current;
    const second = first.next;

    const before = first.prev;
    const after = second.next;

    // Connect previous node to second.
    second.prev = before;
    if (before) {
      before.next = second;
    } else {
      head = second;
    }

    // Connect second to first.
    second.next = first;
    first.prev = second;

    // Connect first to the remaining list.
    first.next = after;
    if (after) {
      after.prev = first;
    }

    // Move to the next pair.
    current = after;
  }

  return head;
}
```

**Dry run**

```plaintext
Original:
1 ⇄ 2 ⇄ 3 ⇄ 4

After first swap:
2 ⇄ 1 ⇄ 3 ⇄ 4

After second swap:
2 ⇄ 1 ⇄ 4 ⇄ 3
```

**Important:** Both forward and backward connections must remain correct.

For every adjacent pair, verify:

```javascript
second.next === first;
first.prev === second;
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **8. Swap nodes in a circular linked list**

**Problem:** Swap adjacent nodes while preserving the circular connection.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 1
```

**Output**

```plaintext
2 → 1 → 4 → 3 → 5 → 2
```

**Implementation**

```javascript
function swapCircularPairs(head) {
  if (!head || head.next === head) return head;

  // Find the original tail.
  let tail = head;

  while (tail.next !== head) {
    tail = tail.next;
  }

  const dummy = new Node(0);
  dummy.next = head;

  let prev = dummy;
  let current = head;

  while (current !== head || prev === dummy) {
    const first = current;
    const second = first.next;

    // A lone remaining node must stay unchanged.
    if (second === head) break;

    const nextPair = second.next;

    prev.next = second;
    second.next = first;
    first.next = nextPair;

    prev = first;
    current = nextPair;

    // Stop after processing the original tail.
    if (current === head) break;
  }

  head = dummy.next;

  // Restore circularity.
  tail.next = head;

  return head;
}
```

**Dry run**

```plaintext
Original:
1 → 2 → 3 → 4 → 5 → 1

Swap 1, 2:
2 → 1 → 3 → 4 → 5 → 2

Swap 3, 4:
2 → 1 → 4 → 3 → 5 → 2
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **9. Swap nodes while preserving the original list**

**Problem:** Create a new linked list with adjacent nodes swapped, leaving the original list and its connections unchanged.

**Input**

```plaintext
Original:
1 → 2 → 3 → 4 → 5
```

**Output**

```plaintext
New list:
2 → 1 → 4 → 3 → 5

Original:
1 → 2 → 3 → 4 → 5
```

There are two possible interpretations:

- Preserve the original node connections but create new nodes.
- Preserve the original nodes themselves and return a different view. The latter is not a physically independent linked list.

Here we'll create new nodes.

**Implementation**

```javascript
function swapPairsCopy(head) {
  const dummy = new Node(0);
  let tail = dummy;

  let current = head;

  while (current && current.next) {
    const first = current;
    const second = current.next;

    // Create new nodes in swapped order.
    tail.next = new Node(second.data);
    tail = tail.next;

    tail.next = new Node(first.data);
    tail = tail.next;

    current = second.next;
  }

  // Copy any remaining unpaired node.
  if (current) {
    tail.next = new Node(current.data);
  }

  return dummy.next;
}
```

**Dry run**

```plaintext
Original:
1 → 2 → 3 → 4 → 5

Read pair 1, 2:
Create 2 → 1

Read pair 3, 4:
Create 4 → 3

Read remaining 5:
Create 5

Result:
2 → 1 → 4 → 3 → 5
```

**Complexity:**

- Time: O(N)
- Auxiliary/output space: O(N)
- Original list: unchanged.
- New nodes: N.

Note: If `data` contains objects, this is a shallow copy. The new nodes share references to those objects.

## **10. Handle duplicate values and prove node identities are preserved**

**Problem:** Swap adjacent nodes even when their values are identical, and prove that no node is lost, duplicated, or replaced.

**Input**

```plaintext
10 → 20 → 10 → 20 → 10
```

**Output**

```plaintext
20 → 10 → 20 → 10 → 10
```

The important point is that the two nodes containing `10` are different objects.

### **Implementation**

We can reuse the optimized `swapPairs` function from problem 1's previous discussion.

```javascript
function swapPairs(head) {
  const dummy = new Node(0, head);
  let prev = dummy;

  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = first.next;

    first.next = second.next;
    second.next = first;
    prev.next = second;

    prev = first;
  }

  return dummy.next;
}
```

### **Verify node identity**

```javascript
const a = new Node(10);
const b = new Node(20);
const c = new Node(10);
const d = new Node(20);
const e = new Node(10);

a.next = b;
b.next = c;
c.next = d;
d.next = e;

const originalNodes = [a, b, c, d, e];

const newHead = swapPairs(a);

const resultNodes = [];
let current = newHead;

while (current) {
  resultNodes.push(current);
  current = current.next;
}

console.log(resultNodes.map((node) => node.data));
// [20, 10, 20, 10, 10]

console.log(originalNodes.every((node) => resultNodes.includes(node)));
// true
```

For a more efficient identity check in a test, use a `Set`:

```javascript
const originalSet = new Set(originalNodes);

console.log(
  resultNodes.length === originalNodes.length &&
    resultNodes.every((node) => originalSet.has(node)),
);
// true
```

### **Mathematical proof of identity preservation**

Let the original list be:

\\[ L = [n_1,n_2,n_3,n_4,\ldots,n_N] \\]

After pairwise swapping:

\\[ L' = [n_2,n_1,n_4,n_3,\ldots] \\]

For every complete pair:

\\[ (n\_{2i-1},n\_{2i}) \rightarrow (n\_{2i},n\_{2i-1}) \\]

Each pair is simply a permutation of its original two nodes.

Therefore:

1. Every original node appears exactly once.
2. No new data-bearing node is created.
3. No original node is discarded.
4. Every pair retains its original membership.
5. An unpaired final node remains in its original position.

Thus, the resulting list contains exactly the same node objects as the original list, in a different order.

**Complexity:** O(N) time and O(1) auxiliary space for the swapping algorithm.

# **11. Important corrections and edge cases**

There are two pointer details worth correcting in the earlier implementations.

### **A. Correct alternate-pair swapping**

The earlier implementation skipped only one node after swapping, rather than skipping the next complete pair.

Use this corrected version:

```javascript
function swapAlternatePairs(head) {
  const dummy = new Node(0, head);
  let prev = dummy;

  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = first.next;

    first.next = second.next;
    second.next = first;
    prev.next = second;

    // Move past the swapped pair.
    prev = first;

    // Skip the next complete pair.
    if (prev.next) {
      prev = prev.next;

      if (prev.next) {
        prev = prev.next;
      }
    }
  }

  return dummy.next;
}
```

For `1 → 2 → 3 → 4 → 5 → 6 → 7 → 8`:

```plaintext
Swap: 1, 2
Skip: 3, 4
Swap: 5, 6
Skip: 7, 8

Result:
2 → 1 → 3 → 4 → 6 → 5 → 7 → 8
```

### **B. Simplify circular linked-list swapping**

The earlier circular implementation has a tail-pointer issue for even-length lists: after swapping the final pair, the original tail may no longer be the new tail.

A safer solution is to temporarily convert the circular list into a linear list, swap pairs, and restore circularity.

```javascript
function swapCircularPairs(head) {
  if (!head || head.next === head) return head;

  // Find the original tail.
  let tail = head;

  while (tail.next !== head) {
    tail = tail.next;
  }

  // Temporarily make the list linear.
  tail.next = null;

  // Swap adjacent nodes.
  const newHead = swapPairs(head);

  // Find the new tail.
  let newTail = newHead;

  while (newTail.next) {
    newTail = newTail.next;
  }

  // Restore circularity.
  newTail.next = newHead;

  return newHead;
}
```

This handles both even and odd list lengths.

# **12. Complexity comparison**

| #   | Variation                     | Time | Auxiliary space |
| --- | ----------------------------- | ---- | --------------- |
| 1   | Recursive pair swap           | O(N) | O(N)            |
| 2   | Swap/reverse K groups         | O(N) | O(1)            |
| 3   | Alternate pair swap           | O(N) | O(1)            |
| 4   | Swap first and last           | O(N) | O(1)            |
| 5   | Swap positions K and N-K      | O(N) | O(1)            |
| 6   | Without dummy node            | O(N) | O(1)            |
| 7   | Doubly linked list            | O(N) | O(1)            |
| 8   | Circular linked list          | O(N) | O(1)            |
| 9   | Preserve original list        | O(N) | O(N)            |
| 10  | Duplicate values and identity | O(N) | O(1)            |

# **13. Senior interview takeaways**

The most important concepts from these ten variations:

1. **Node identity:** Compare objects using `===`, not their data values.
2. **Dummy nodes:** Simplify head-changing operations.
3. **Adjacent swaps:** Handle adjacent nodes separately when swapping arbitrary positions.
4. **Doubly linked lists:** Maintain both `next` and `prev`.
5. **Circular lists:** Restore the circular connection using the actual new tail.
6. **Recursion:** Understand the O(N) call-stack cost.
7. **Immutability:** Creating new nodes is different from rearranging existing nodes.
8. **Large lists:** Prefer iterative O(N)/O(1) algorithms.

**My recommendation:** Master problems 1, 2, 5, 7, and 8 particularly well. They cover the pointer manipulation patterns that appear repeatedly in senior-level linked-list interviews.
