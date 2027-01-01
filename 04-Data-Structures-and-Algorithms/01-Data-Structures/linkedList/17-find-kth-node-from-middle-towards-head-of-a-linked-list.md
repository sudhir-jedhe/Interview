# **Find Kth Node from Middle Towards Head of a Linked List**

This problem asks us to find the **Kth node starting from the middle and moving towards the head** of a singly linked list.

There are two approaches:

1. Calculate the length, find the middle position, then move towards the head.
2. Use a single-pass slow/fast pointer technique.

The first implementation in your question has the right basic idea, but its middle-position calculation needs clarification for even-length lists. The second implementation has incorrect pointer conditions and should be replaced.

## **1. Problem statement**

Given a singly linked list and an integer `k`, return the value of the Kth node from the middle towards the head.

For this explanation, we will use the **second middle for even-length lists** (the conventional `slow = head`, `fast = head` approach).

### **Example 1**

Input:

```plaintext
List: 1 → 2 → 3 → 4 → 5 → 6 → 7
K = 2
```

Middle node:

```plaintext
1 → 2 → 3 → [4] → 5 → 6 → 7
```

Moving towards the head:

```plaintext
4 (middle)
3 (1st)
2 (2nd)
```

Output:

```plaintext
2
```

### **Example 2**

Input:

```plaintext
List: 7 → 8 → 9 → 10 → 11 → 12
K = 3
```

The second middle is `10`.

Moving towards the head:

```plaintext
10 (middle)
9  (1st)
8  (2nd)
7  (3rd)
```

Output:

```plaintext
7
```

## **2. Approach 1: Calculate length**

**Steps:**

1. Traverse the list and calculate its length `n`.
2. Find the middle position.
3. Calculate the target position from the head.
4. Traverse to that position and return its value.

For the second-middle convention:

\\[ middlePosition = \left\lfloor \frac{n}{2} \right\rfloor + 1 \\]

\\[ targetPosition = middlePosition - k \\]

Positions are 1-based.

### **JavaScript implementation**

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function kthNodeFromMiddle(head, k) {
  if (!Number.isInteger(k) || k <= 0) return -1;
  if (!head) return -1;

  let n = 0;
  let current = head;

  while (current) {
    n++;
    current = current.next;
  }

  const middlePosition = Math.floor(n / 2) + 1;
  const targetPosition = middlePosition - k;

  if (targetPosition < 1) return -1;

  current = head;

  for (let i = 1; i < targetPosition; i++) {
    current = current.next;
  }

  return current.data;
}

// Example
let head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(3);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(5);
head.next.next.next.next.next = new Node(6);
head.next.next.next.next.next.next = new Node(7);

console.log(kthNodeFromMiddle(head, 2)); // 2
```

**Complexity:**

- Time: O(N) — two traversals.
- Auxiliary space: O(1).

## **3. Approach 2: Single traversal using slow and fast pointers**

We can find the middle and the required preceding node in one traversal.

**Key idea:**

- `slow` finds the middle.
- `fast` moves twice as quickly.
- `result` tracks the node K positions behind `slow`.
- Move `result` only after `slow` has moved more than K times.

### **JavaScript implementation**

One-pass solution

```javascript
function kthNodeFromMiddleOnePass(head, k) {
  if (!Number.isInteger(k) || k <= 0) return -1;
  if (!head) return -1;

  let slow = head;
  let fast = head;
  let result = head;

  let slowSteps = 0;

  // Find the second middle for even-length lists.
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    slowSteps++;

    // Keep result k positions behind slow.
    if (slowSteps > k) {
      result = result.next;
    }
  }

  // The requested node would be before the head.
  if (slowSteps < k) {
    return -1;
  }

  return result.data;
}
```

### **Dry run: Example 1**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7
K = 2
```

Initial state:

```plaintext
slow   = 1
fast   = 1
result = 1
```

| Iteration | Slow | Fast | Slow steps | Result |
| --------- | ---- | ---- | ---------- | ------ |
| 1         | 2    | 3    | 1          | 1      |
| 2         | 3    | 5    | 2          | 1      |
| 3         | 4    | 7    | 3          | 2      |

Loop terminates because `fast.next` is `null`.

Final result:

```plaintext
slow   = 4 (middle)
result = 2 (answer)
```

Output:

```plaintext
2
```

### **Dry run: Example 2**

Input:

```plaintext
7 → 8 → 9 → 10 → 11 → 12
K = 3
```

| Iteration | Slow | Fast | Slow steps | Result |
| --------- | ---- | ---- | ---------- | ------ |
| 1         | 8    | 9    | 1          | 7      |
| 2         | 9    | 11   | 2          | 7      |
| 3         | 10   | null | 3          | 7      |

Final result:

```plaintext
slow   = 10 (second middle)
result = 7
```

Output:

```plaintext
7
```

**Complexity:**

- Time: O(N), one traversal.
- Auxiliary space: O(1).

## **4. Why is the second implementation in your question incorrect?**

There are several problems.

**Problem 1: Incorrect null condition**

```javascript
if (head_ref.next == null && head_ref.next == null)
```

Both conditions check the same property. It should check the appropriate fast-pointer boundaries.

**Problem 2: Incorrect pointer movement**

```javascript
head_ref.next = head_ref.next.next.next;
```

This modifies the actual linked list instead of moving a traversal pointer.

Use:

```javascript
fast = fast.next.next;
```

**Problem 3: Incorrect loop condition**

```javascript
while (head_ref.next == null && head_ref.next.next == null)
```

This condition is logically incorrect and can cause invalid property access.

**Problem 4: Incorrect head handling**

Your `push()` function does not return the updated head. JavaScript passes the reference value into the function; assigning to the local parameter does not update the caller's variable.

Correct implementation:

```javascript
function push(head, value) {
  const node = new Node(value);
  node.next = head;
  return node;
}

let head = null;

head = push(head, 7);
head = push(head, 6);
head = push(head, 5);
```

## **5. Important edge cases**

Using the second-middle convention:

| Input                   | K   | Expected |
| ----------------------- | --- | -------- |
| `null`                  | 1   | -1       |
| `1`                     | 1   | -1       |
| `1 → 2`                 | 1   | 1        |
| `1 → 2 → 3`             | 1   | 1        |
| `1 → 2 → 3 → 4`         | 1   | 2        |
| `1 → 2 → 3 → 4 → 5`     | 2   | 2        |
| `1 → 2 → 3 → 4 → 5 → 6` | 3   | 1        |
| `1 → 2 → 3`             | 5   | -1       |
| `1 → 2 → 3`             | 0   | -1       |

## **6. Alternative: Return the node instead of its value**

In interviews, returning the actual node is often more useful than returning only its data.

```javascript
function kthNodeFromMiddleNode(head, k) {
  if (!Number.isInteger(k) || k <= 0) return null;
  if (!head) return null;

  let slow = head;
  let fast = head;
  let result = head;
  let steps = 0;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    steps++;

    if (steps > k) {
      result = result.next;
    }
  }

  return steps >= k ? result : null;
}
```

Usage:

```javascript
const node = kthNodeFromMiddleNode(head, 2);

console.log(node ? node.data : -1);
```

This allows you to manipulate the returned node without searching for it again.

## **7. Approach comparison**

| Approach             | Time | Auxiliary space | Traversals |
| -------------------- | ---- | --------------- | ---------- |
| Calculate length     | O(N) | O(1)            | 2          |
| Slow/fast + result   | O(N) | O(1)            | 1          |
| Store nodes in array | O(N) | O(N)            | 1          |

**Recommended:** Slow/fast pointers with a delayed result pointer.

## **8. Senior-level interview follow-up questions**

1. How would you find the Kth node from the middle towards the tail?
2. How would you find the Kth node from the middle without calculating the length?
3. How would you handle even-length lists using the first middle instead of the second middle?
4. How would you return the actual node instead of its value?
5. How would you solve this recursively?
6. How would you handle negative values and duplicate node values?
7. How would you solve this for a doubly linked list?
8. How would you handle a circular linked list?
9. How would you detect a cycle before finding the required node?
10. Can you solve this using a sliding window or queue, and compare its space complexity with the two-pointer approach?

**Key interview takeaway:** The clever part is maintaining a delayed pointer. While `slow` finds the middle, `result` follows it with a gap of K nodes. This gives O(N) time, O(1) auxiliary space, and only one traversal.

# **Kth Node from Middle – 10 Interview Follow-ups**

We’ll use the same convention as the previous solution:

- Positions are **1-based**.
- For an even-length list, use the **second middle** by default.
- `K = 1` means the node immediately before or after the middle, depending on the direction.
- The middle node itself is not counted.

Example:

```plaintext
Linked List: 10 → 20 → 30 → 40 → 50 → 60 → 70
                         ↑
                       Middle
```

- Kth towards head, K = 2 → `20`
- Kth towards tail, K = 2 → `60`

## **1. Find the Kth node from the middle towards the tail**

**Approach:** Find the middle using slow and fast pointers, then move another pointer K positions forward from the middle.

```javascript
function kthNodeFromMiddleToTail(head, k) {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return -1;
  }

  let slow = head;
  let fast = head;

  // Find the second middle
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Move K nodes towards the tail, excluding middle
  let current = slow;

  for (let i = 0; i < k; i++) {
    if (!current.next) return -1;
    current = current.next;
  }

  return current.data;
}

const head = {
  data: 10,
  next: {
    data: 20,
    next: {
      data: 30,
      next: {
        data: 40,
        next: {
          data: 50,
          next: {
            data: 60,
            next: { data: 70, next: null },
          },
        },
      },
    },
  },
};

console.log(kthNodeFromMiddleToTail(head, 2)); // 60
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)

## **2. Find the Kth node from the middle without calculating length**

We can solve both directions using slow/fast pointers and a delayed pointer.

### **A. Towards head**

```javascript
function kthNodeFromMiddleToHead(head, k) {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return -1;
  }

  let slow = head;
  let fast = head;
  let result = head;
  let steps = 0;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    steps++;

    if (steps > k) {
      result = result.next;
    }
  }

  if (steps < k) return -1;

  return result.data;
}
```

### **B. Towards tail**

```javascript
function kthNodeFromMiddleToTail(head, k) {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return -1;
  }

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let result = slow;

  for (let i = 0; i < k; i++) {
    if (!result.next) return -1;
    result = result.next;
  }

  return result.data;
}
```

Both approaches use O(1) auxiliary space and do not calculate the list length.

## **3. Handle even-length lists using the first middle**

For an even-length list:

```plaintext
10 → 20 → 30 → 40 → 50 → 60
      ↑
  First middle
```

The first middle is at position:

\\[ \text{middlePosition} = \lceil N/2 \rceil \\]

We can find it with:

```javascript
function findFirstMiddle(head) {
  if (!head) return null;

  let slow = head;
  let fast = head.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

To find the Kth node towards the head:

```javascript
function kthFromFirstMiddleToHead(head, k) {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return -1;
  }

  let slow = head;
  let fast = head.next;
  let result = head;
  let steps = 0;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    steps++;

    if (steps > k) {
      result = result.next;
    }
  }

  if (steps < k) return -1;

  return result.data;
}
```

For finding the Kth node towards the tail, first find the first middle and move K nodes forward.

**Important:** Changing the middle convention changes the answer for even-length lists.

## **4. Return the actual node instead of its value**

Returning the node is preferable when the caller needs to modify its links or inspect other properties.

```javascript
function kthNodeFromMiddleToHeadNode(head, k) {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return null;
  }

  let slow = head;
  let fast = head;
  let result = head;
  let steps = 0;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    steps++;

    if (steps > k) {
      result = result.next;
    }
  }

  if (steps < k) return null;

  return result;
}
```

Usage:

```javascript
const node = kthNodeFromMiddleToHeadNode(head, 2);

console.log(node ? node.data : null);
```

- Valid result: returns the original node reference.
- Invalid K: returns `null`.
- Time: O(N)
- Space: O(1)

## **5. Solve recursively**

We can first recursively find the list length, then calculate the target position.

```javascript
function getLength(head) {
  if (!head) return 0;

  return 1 + getLength(head.next);
}

function kthNodeFromMiddleRecursive(head, k) {
  if (!Number.isInteger(k) || k <= 0) {
    return null;
  }

  const length = getLength(head);

  // Second middle for even-length lists
  const middlePosition = Math.floor(length / 2) + 1;

  const targetPosition = middlePosition - k;

  if (targetPosition < 1) return null;

  function findNode(node, position) {
    if (!node) return null;
    if (position === 1) return node;

    return findNode(node.next, position - 1);
  }

  return findNode(head, targetPosition);
}
```

Example:

```plaintext
10 → 20 → 30 → 40 → 50 → 60 → 70

Middle = 40
K = 2
Target = 20
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(N) due to recursion stack.

**Trade-off:** Recursion is concise, but iterative two-pointer solutions are generally preferable for very large lists because they avoid stack overflow.

## **6. Handle negative values and duplicate node values**

No special handling is required.

The algorithm operates on **node positions**, not node values.

Example:

```plaintext
-10 → 20 → -10 → 40 → 20 → 60 → 70
```

The second middle is `40`.

For K = 2 towards the head, the answer is the node containing `20` at position 2.

Notice that duplicate values can make value-based identification ambiguous.

**Senior-level recommendation:** Return the actual node reference when duplicate values are possible. Do not search for a node by comparing only its data.

## **7. Solve for a doubly linked list**

A doubly linked list contains both `next` and `prev` pointers.

```javascript
class DoublyNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}
```

We can find the middle using `next` pointers and then move in either direction.

```javascript
function kthFromMiddleDoubly(head, k, direction = "head") {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return null;
  }

  let slow = head;
  let fast = head;

  // Find second middle
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let current = slow;

  for (let i = 0; i < k; i++) {
    if (direction === "head") {
      current = current.prev;
    } else if (direction === "tail") {
      current = current.next;
    } else {
      return null;
    }

    if (!current) return null;
  }

  return current;
}
```

Usage:

```javascript
const node = kthFromMiddleDoubly(head, 2, "head");
console.log(node?.data);
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)

The doubly linked list makes movement in either direction convenient after finding the middle.

## **8. Handle a circular linked list**

A circular linked list has no `null` at the end.

```plaintext
10 → 20 → 30 → 40 → 50
↑                   ↓
└───────────────────┘
```

We must first determine the number of nodes to avoid infinite traversal.

```javascript
function getCircularLength(head) {
  if (!head) return 0;

  let length = 1;
  let current = head.next;

  while (current !== head) {
    if (!current) return -1;
    length++;
    current = current.next;
  }

  return length;
}

function kthFromCircularMiddle(head, k, direction = "head") {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return null;
  }

  const n = getCircularLength(head);

  if (n <= 0 || k >= Math.floor(n / 2) + 1) {
    return null;
  }

  // Second middle for even-length lists
  const middlePosition = Math.floor(n / 2) + 1;

  let targetPosition;

  if (direction === "head") {
    targetPosition = middlePosition - k;
  } else if (direction === "tail") {
    targetPosition = middlePosition + k;
  } else {
    return null;
  }

  if (targetPosition < 1 || targetPosition > n) {
    return null;
  }

  let current = head;

  for (let i = 1; i < targetPosition; i++) {
    current = current.next;
  }

  return current;
}
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)

This version treats the circular list as a linear sequence beginning at `head`. It does not wrap around when the requested target is outside that sequence.

## **9. Detect a cycle before finding the required node**

For a list expected to be linear, Floyd's Cycle Detection Algorithm can validate the structure first.

```javascript
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}
```

Combine cycle detection with the Kth-node function:

```javascript
function safeKthFromMiddle(head, k) {
  if (hasCycle(head)) {
    throw new Error("Cycle detected in linked list");
  }

  return kthNodeFromMiddleToHeadNode(head, k);
}
```

**Complexity**

- Cycle detection: O(N)
- Finding target: O(N)
- Total: O(N)
- Auxiliary space: O(1)

Floyd's algorithm does not modify the original list.

## **10. Sliding window or queue vs two pointers**

A queue can store the entire list and provide easy index-based access.

### **Queue approach**

```javascript
function kthFromMiddleUsingQueue(head, k) {
  if (!head || !Number.isInteger(k) || k <= 0) {
    return null;
  }

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  const n = nodes.length;
  const middlePosition = Math.floor(n / 2) + 1;
  const targetPosition = middlePosition - k;

  if (targetPosition < 1) return null;

  return nodes[targetPosition - 1];
}
```

### **Sliding-window alternative**

A fixed-size sliding window is not particularly useful here because the target depends on the middle of the entire list. We need either the list length or a traversal-based strategy.

### **Complexity comparison**

| Approach                  | Time | Auxiliary space |
| ------------------------- | ---- | --------------- |
| Slow/fast pointers        | O(N) | O(1)            |
| Length + second traversal | O(N) | O(1)            |
| Recursive                 | O(N) | O(N)            |
| Queue / array             | O(N) | O(N)            |

**Best choice:** Use slow/fast pointers for a standard singly linked list. It gives linear time and constant auxiliary space without storing nodes.

## **Final interview summary**

| Question                 | Recommended approach            | Time | Space |
| ------------------------ | ------------------------------- | ---- | ----- |
| 1. Towards tail          | Middle + forward traversal      | O(N) | O(1)  |
| 2. Without length        | Slow/fast + delayed pointer     | O(N) | O(1)  |
| 3. First middle          | Adjust fast pointer start       | O(N) | O(1)  |
| 4. Return node           | Return node reference           | O(N) | O(1)  |
| 5. Recursive             | Recursive length + lookup       | O(N) | O(N)  |
| 6. Negative / duplicates | Position-based traversal        | O(N) | O(1)  |
| 7. Doubly linked         | Middle + prev/next              | O(N) | O(1)  |
| 8. Circular              | Count nodes + indexed traversal | O(N) | O(1)  |
| 9. Cycle detection       | Floyd's algorithm               | O(N) | O(1)  |
| 10. Queue                | Store node references           | O(N) | O(N)  |

**Important interview distinction:** For an even-length list, always state whether you use the first or second middle. That single choice changes the target node and can cause otherwise correct solutions to fail test cases.
