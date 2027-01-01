# **Move Last M Elements to the Front of a Linked List**

This problem is a **linked-list rotation**: move the last `m` nodes to the beginning while preserving their relative order.

Your examples:

**Example 1**

```plaintext
Input:  4 → 5 → 6 → 1 → 2 → 3
m = 3

Output: 1 → 2 → 3 → 4 → 5 → 6
```

**Example 2**

```plaintext
Input:  0 → 1 → 2 → 3 → 4 → 5
m = 4

Output: 2 → 3 → 4 → 5 → 0 → 1
```

## **1. Review of your implementation**

Your code uses recursion and global variables (`first`, `last`, `length`) to rotate the list.

The basic idea is:

1. Find the node that will become the new head.
2. Disconnect the list before that node.
3. Connect the original tail to the original head.
4. Update the head.

However, the implementation has several problems:

- **Global state:** `first`, `last`, and `length` make the function difficult to reuse.
- **Recursion:** It uses O(N) call-stack space and can overflow for a large list.
- **Head handling:** JavaScript passes the head reference by value. Reassigning `head` inside `moveToFront` does not update `start`.
- **Edge cases:** It does not properly handle `m = 0`, `m >= length`, or an empty list.
- **DOM dependency:** `document.write()` makes the example browser-specific. Use `console.log()` for general JavaScript.

A simpler iterative implementation avoids these issues.

## **2. Optimized iterative solution**

Recommended approach

```javascript
function moveLastMToFront(head, m) {
  if (!Number.isInteger(m) || m < 0) {
    throw new RangeError("m must be a non-negative integer");
  }

  if (!head || !head.next || m === 0) {
    return head;
  }

  // Find length and original tail.
  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  // Normalize rotations larger than the list length.
  m = m % length;

  if (m === 0) return head;

  // Find the new tail.
  let newTail = head;

  for (let i = 1; i < length - m; i++) {
    newTail = newTail.next;
  }

  // The node after newTail becomes the new head.
  const newHead = newTail.next;

  // Connect original tail to original head.
  tail.next = head;

  // Break the list at the new tail.
  newTail.next = null;

  return newHead;
}
```

## **3. Dry run**

Input:

```plaintext
0 → 1 → 2 → 3 → 4 → 5 → null

m = 4
```

**Step 1: Find length and tail**

```plaintext
length = 6
tail = 5
```

**Step 2: Calculate new tail position**

\\[ newTailIndex = length - m - 1 \\]

\\[ = 6 - 4 - 1 = 1 \\]

Therefore:

```plaintext
newTail = 1
newHead = 2
```

**Step 3: Connect original tail to original head**

```plaintext
0 → 1 → 2 → 3 → 4 → 5
↑                   |
└───────────────────┘
```

**Step 4: Break the connection after node 1**

```plaintext
2 → 3 → 4 → 5 → 0 → 1 → null
```

Final output:

```plaintext
2 → 3 → 4 → 5 → 0 → 1
```

## **4. Complete runnable example**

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

function printList(head) {
  const result = [];

  while (head) {
    result.push(head.data);
    head = head.next;
  }

  console.log(result.join(" → "));
}

function moveLastMToFront(head, m) {
  if (!Number.isInteger(m) || m < 0) {
    throw new RangeError("Invalid m");
  }

  if (!head || !head.next || m === 0) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  m %= length;

  if (m === 0) return head;

  let newTail = head;

  for (let i = 1; i < length - m; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  tail.next = head;
  newTail.next = null;

  return newHead;
}

// Test 1
let head1 = createLinkedList([4, 5, 6, 1, 2, 3]);

head1 = moveLastMToFront(head1, 3);

printList(head1);
// 1 → 2 → 3 → 4 → 5 → 6

// Test 2
let head2 = createLinkedList([0, 1, 2, 3, 4, 5]);

head2 = moveLastMToFront(head2, 4);

printList(head2);
// 2 → 3 → 4 → 5 → 0 → 1
```

## **5. Complexity analysis**

| Metric          | Complexity | Explanation                      |
| --------------- | ---------- | -------------------------------- |
| Time            | O(N)       | Find length, then find new tail  |
| Auxiliary space | O(1)       | Only a few pointers              |
| Extra nodes     | O(1)       | Existing nodes are reused        |
| Mutation        | In-place   | Changes existing `next` pointers |

## **6. Alternative approaches**

| Approach                        | Time | Space | Notes                          |
| ------------------------------- | ---- | ----- | ------------------------------ |
| Recursion                       | O(N) | O(N)  | Similar to your implementation |
| Iterative, find length          | O(N) | O(1)  | Recommended                    |
| Circular linking + two pointers | O(N) | O(1)  | Useful rotation pattern        |

## **7. Senior interview follow-up questions**

Try solving these variations:

1. Move the first M nodes to the end.
2. Rotate the linked list to the right by K positions.
3. Rotate the linked list to the left by K positions.
4. Rotate a doubly linked list by K positions.
5. Rotate a circular linked list by K positions.
6. Rotate without calculating the length first.
7. Handle negative K values (left rotation).
8. Rotate a list containing duplicate values.
9. Perform multiple rotations efficiently.
10. Rotate a linked list without modifying the original list.

**Important interview distinction:** This is not reversal. Rotation preserves the relative order of all nodes; it only changes where the list starts.

The key pattern is:

```javascript
tail.next = head;
newTail.next = null;

return newHead;
```

This pattern is useful in linked-list rotation, circular-list operations, and queue implementations.

# **Linked List Rotation – 10 Interview Variations**

These problems build on the previous **Move Last M Elements to the Front** problem.

The key distinction:

- **Right rotation:** Move the last K nodes to the front.
- **Left rotation:** Move the first K nodes to the end.
- **Rotation preserves node order:** It changes the starting point, not the relative order of nodes.

We'll use this common node class:

```javascript
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}
```

## **1. Move the first M nodes to the end**

**Problem statement:** Move the first M nodes to the end of a singly linked list.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6
M = 3
```

**Output**

```plaintext
4 → 5 → 6 → 1 → 2 → 3
```

**Implementation**

```javascript
function moveFirstMToEnd(head, m) {
  if (!Number.isInteger(m) || m < 0) {
    throw new RangeError("M must be a non-negative integer");
  }

  if (!head || m === 0) return head;

  let tail = head;
  let length = 1;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  m %= length;

  if (m === 0) return head;

  let newTail = head;

  for (let i = 1; i < m; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  tail.next = head;
  newTail.next = null;

  return newHead;
}
```

**Explanation**

```plaintext
Original:
1 → 2 → 3 → 4 → 5 → 6

Split:
1 → 2 → 3
4 → 5 → 6

Connect:
4 → 5 → 6 → 1 → 2 → 3
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **2. Rotate linked list to the right by K positions**

**Problem statement:** Move the last K nodes to the beginning.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
K = 2
```

**Output**

```plaintext
4 → 5 → 1 → 2 → 3
```

**Implementation**

```javascript
function rotateRight(head, k) {
  if (!Number.isInteger(k) || k < 0) {
    throw new RangeError("K must be a non-negative integer");
  }

  if (!head || !head.next || k === 0) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) return head;

  let newTail = head;

  for (let i = 1; i < length - k; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  tail.next = head;
  newTail.next = null;

  return newHead;
}
```

**Dry run**

```plaintext
1 → 2 → 3 → 4 → 5
K = 2

Length = 5
New tail position = 5 - 2 = 3

New tail = 3
New head = 4

Result:
4 → 5 → 1 → 2 → 3
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **3. Rotate linked list to the left by K positions**

**Problem statement:** Move the first K nodes to the end.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
K = 2
```

**Output**

```plaintext
3 → 4 → 5 → 1 → 2
```

**Implementation**

```javascript
function rotateLeft(head, k) {
  if (!Number.isInteger(k) || k < 0) {
    throw new RangeError("K must be a non-negative integer");
  }

  if (!head || !head.next || k === 0) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) return head;

  let newTail = head;

  for (let i = 1; i < k; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  tail.next = head;
  newTail.next = null;

  return newHead;
}
```

**Dry run**

```plaintext
1 → 2 → 3 → 4 → 5

K = 2

Split:
1 → 2
3 → 4 → 5

Connect:
3 → 4 → 5 → 1 → 2
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **4. Rotate a doubly linked list by K positions**

**Problem statement:** Rotate a doubly linked list to the right by K positions, maintaining correct `next` and `prev` pointers.

**Input**

```plaintext
null ← 1 ⇄ 2 ⇄ 3 ⇄ 4 ⇄ 5 → null
K = 2
```

**Output**

```plaintext
null ← 4 ⇄ 5 ⇄ 1 ⇄ 2 ⇄ 3 → null
```

**Implementation**

```javascript
function rotateDoublyRight(head, k) {
  if (!Number.isInteger(k) || k < 0) {
    throw new RangeError("K must be a non-negative integer");
  }

  if (!head || !head.next || k === 0) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) return head;

  // Find the new head.
  let newHead = head;

  for (let i = 0; i < length - k; i++) {
    newHead = newHead.next;
  }

  const newTail = newHead.prev;

  // Join the original tail to the original head.
  tail.next = head;
  head.prev = tail;

  // Break the list at the new boundary.
  newTail.next = null;
  newHead.prev = null;

  return newHead;
}
```

**Explanation**

```plaintext
Original:
1 ⇄ 2 ⇄ 3 ⇄ 4 ⇄ 5

New head = 4
New tail = 3

Connect:
5.next = 1
1.prev = 5

Break:
3.next = null
4.prev = null

Result:
4 ⇄ 5 ⇄ 1 ⇄ 2 ⇄ 3
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **5. Rotate a circular linked list by K positions**

**Problem statement:** Change the starting node of a circular linked list by rotating it to the right K positions.

In a circular list, the last node already points to the head. Therefore, we only need to return a different head reference.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
↑               |
└───────────────┘

K = 2
```

**Output**

```plaintext
4 → 5 → 1 → 2 → 3
↑               |
└───────────────┘
```

**Implementation**

```javascript
function rotateCircularRight(head, k) {
  if (!Number.isInteger(k) || k < 0) {
    throw new RangeError("K must be a non-negative integer");
  }

  if (!head || head.next === head || k === 0) {
    return head;
  }

  let length = 1;
  let tail = head;

  while (tail.next !== head) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) return head;

  let newHead = head;

  for (let i = 0; i < length - k; i++) {
    newHead = newHead.next;
  }

  return newHead;
}
```

**Important:** This implementation does not change any links. The circular structure remains intact; only the returned head changes.

**Complexity:** O(N) time, O(1) auxiliary space.

## **6. Rotate without calculating the length first**

**Problem statement:** Rotate a singly linked list to the right by K positions without first traversing it to calculate its length.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
K = 2
```

**Output**

```plaintext
4 → 5 → 1 → 2 → 3
```

**Approach: Circular linking + two pointers**

1. Find the original tail and connect it to the head.
2. Move a fast pointer K steps around the circle.
3. If it returns to the head, K is a multiple of the list length.
4. Otherwise, move slow and fast together until fast reaches the original tail.
5. The node after slow becomes the new head.

**Implementation**

```javascript
function rotateRightWithoutLength(head, k) {
  if (!Number.isInteger(k) || k < 0) {
    throw new RangeError("K must be a non-negative integer");
  }

  if (!head || !head.next || k === 0) return head;

  // Find tail and make the list circular.
  let tail = head;

  while (tail.next) {
    tail = tail.next;
  }

  tail.next = head;

  let slow = head;
  let fast = head;

  // Move fast K positions.
  for (let i = 0; i < k; i++) {
    fast = fast.next;
  }

  // K is a multiple of the list length.
  if (fast === head) {
    tail.next = null;
    return head;
  }

  // Find the new tail.
  while (fast.next !== head) {
    slow = slow.next;
    fast = fast.next;
  }

  const newHead = slow.next;

  slow.next = null;

  return newHead;
}
```

**Complexity:**

- Time: O(N + K) in the worst case, because the fast pointer advances K steps.
- Auxiliary space: O(1).

This avoids a separate length calculation, but it is not necessarily faster than the standard O(N) length-based solution when K is very large.

## **7. Handle negative K values (left rotation)**

**Problem statement:** Support both positive and negative rotations:

- Positive K: rotate right.
- Negative K: rotate left.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5

K = 2   // Right rotation
K = -2  // Left rotation
```

**Output**

```plaintext
K = 2:
4 → 5 → 1 → 2 → 3

K = -2:
3 → 4 → 5 → 1 → 2
```

**Implementation**

```javascript
function rotateList(head, k) {
  if (!Number.isSafeInteger(k)) {
    throw new RangeError("K must be a safe integer");
  }

  if (!head || !head.next || k === 0) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  // Normalize positive and negative rotations.
  const rightSteps = ((k % length) + length) % length;

  if (rightSteps === 0) return head;

  let newTail = head;

  for (let i = 1; i < length - rightSteps; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  tail.next = head;
  newTail.next = null;

  return newHead;
}
```

**Why this formula?**

\\[ rightSteps = ((K \bmod N) + N) \bmod N \\]

For N = 5:

| K   | Normalized right rotation |
| --- | ------------------------- |
| 2   | 2                         |
| -2  | 3                         |
| 5   | 0                         |
| -5  | 0                         |
| 7   | 2                         |
| -7  | 3                         |

**Complexity:** O(N) time, O(1) auxiliary space.

## **8. Rotate a list containing duplicate values**

**Problem statement:** Rotate a list containing duplicate values without losing or duplicating any nodes.

**Input**

```plaintext
10 → 20 → 10 → 30 → 20
K = 2
```

**Output**

```plaintext
30 → 20 → 10 → 20 → 10
```

**Implementation**

Use the same `rotateRight` implementation from problem 2.

```javascript
const head = createLinkedList([10, 20, 10, 30, 20]);

const result = rotateRight(head, 2);

printList(result);
```

**Important interview concept:**

Linked lists contain nodes, not just values. Two nodes may have the same value but still be different objects.

```javascript
const a = new Node(10);
const b = new Node(10);

console.log(a.data === b.data); // true
console.log(a === b); // false
```

Rotation should manipulate node references, not compare values.

**Complexity:** O(N) time, O(1) auxiliary space.

## **9. Perform multiple rotations efficiently**

**Problem statement:** Given a linked list and multiple rotation operations, calculate the final list efficiently.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5

Rotations:
Right 2
Right 3
Left 1
```

**Output**

```plaintext
1 → 2 → 3 → 4 → 5
```

Why? The net rotation is:

\\[ 2 + 3 - 1 = 4 \\]

A right rotation by 4 on a list of length 5 is equivalent to a left rotation by 1.

### **Approach A: Combine rotations before changing pointers**

If only the final result is needed, combine all rotations and perform one actual rotation.

```javascript
function rotateMultiple(head, rotations) {
  if (!head || !head.next || rotations.length === 0) {
    return head;
  }

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  // Positive = right, negative = left.
  let total = 0n;

  for (const k of rotations) {
    if (typeof k !== "bigint" && !Number.isSafeInteger(k)) {
      throw new RangeError("Invalid rotation");
    }

    total += BigInt(k);
  }

  const rightSteps = Number(
    ((total % BigInt(length)) + BigInt(length)) % BigInt(length),
  );

  if (rightSteps === 0) return head;

  let newTail = head;

  for (let i = 1; i < length - rightSteps; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  tail.next = head;
  newTail.next = null;

  return newHead;
}
```

Example:

```javascript
let head = createLinkedList([1, 2, 3, 4, 5]);

head = rotateMultiple(head, [2, 3, -1]);

printList(head);

// 1 → 2 → 3 → 4 → 5
```

**Complexity:**

- Time: O(N + Q), where Q is the number of rotations.
- Auxiliary space: O(1), excluding the input rotation array.

### **Approach B: Efficient repeated rotations**

If you need to retrieve the list's current head after every rotation, maintain an array of node references.

```javascript
function createRotationManager(head) {
  const nodes = [];

  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  let offset = 0;
  const length = nodes.length;

  return {
    rotateRight(k) {
      if (!Number.isSafeInteger(k)) {
        throw new RangeError("Invalid rotation");
      }

      if (length === 0) return null;

      const steps = ((k % length) + length) % length;

      offset = (offset - steps + length) % length;

      return nodes[offset];
    },

    rotateLeft(k) {
      if (!Number.isSafeInteger(k)) {
        throw new RangeError("Invalid rotation");
      }

      if (length === 0) return null;

      const steps = ((k % length) + length) % length;

      offset = (offset + steps) % length;

      return nodes[offset];
    },
  };
}
```

**Trade-off:** This approach provides O(1) rotation calculations after O(N) preprocessing, but the original linked-list pointers are not physically rearranged. It maintains a logical head offset.

## **10. Rotate a linked list without modifying the original list**

**Problem statement:** Create a rotated copy of the linked list while preserving the original list.

**Input**

```plaintext
Original:
1 → 2 → 3 → 4 → 5

K = 2
```

**Output**

```plaintext
New list:
4 → 5 → 1 → 2 → 3

Original remains:
1 → 2 → 3 → 4 → 5
```

**Implementation**

```javascript
function rotateRightCopy(head, k) {
  if (!Number.isSafeInteger(k) || k < 0) {
    throw new RangeError("K must be non-negative");
  }

  if (!head) return null;

  const values = [];

  let current = head;

  while (current) {
    values.push(current.data);
    current = current.next;
  }

  const length = values.length;
  const steps = k % length;

  if (steps === 0) {
    return createLinkedList(values);
  }

  const rotatedValues = [
    ...values.slice(length - steps),
    ...values.slice(0, length - steps),
  ];

  return createLinkedList(rotatedValues);
}
```

**Example**

```javascript
const original = createLinkedList([1, 2, 3, 4, 5]);

const rotated = rotateRightCopy(original, 2);

printList(original);
// 1 → 2 → 3 → 4 → 5

printList(rotated);
// 4 → 5 → 1 → 2 → 3
```

**Complexity:**

- Time: O(N)
- Auxiliary/output space: O(N)

This copies the node values into new nodes. If `data` contains objects, the copy is shallow: the object references are shared.

# **11. Final complexity comparison**

| #   | Variation                         | Time     | Auxiliary space |
| --- | --------------------------------- | -------- | --------------- |
| 1   | Move first M to end               | O(N)     | O(1)            |
| 2   | Rotate right                      | O(N)     | O(1)            |
| 3   | Rotate left                       | O(N)     | O(1)            |
| 4   | Rotate doubly linked list         | O(N)     | O(1)            |
| 5   | Rotate circular linked list       | O(N)     | O(1)            |
| 6   | Rotate without length calculation | O(N + K) | O(1)            |
| 7   | Handle negative K                 | O(N)     | O(1)            |
| 8   | Handle duplicate values           | O(N)     | O(1)            |
| 9   | Multiple rotations                | O(N + Q) | O(1)            |
| 10  | Rotate without modifying original | O(N)     | O(N)            |

# **12. Important senior-level interview follow-ups**

These are the concepts an interviewer may explore beyond the basic implementations:

1. **Node identity:** How do you prove rotation doesn't create or lose nodes?
2. **Large K:** How do you avoid unnecessary rotations when K is much larger than N?
3. **Negative K:** Why does JavaScript's `%` operator require normalization?
4. **Circular lists:** Can you rotate by changing only the head pointer?
5. **Concurrency:** What happens if another operation reads the list while pointers are being changed?
6. **Doubly linked lists:** Which four boundary pointers must be updated?
7. **Immutability:** What is the difference between copying node references and creating new nodes?
8. **Repeated operations:** When should you use a circular list or an array-backed rotation manager?

## **Key formulas to memorize**

For a list of length N:

| Operation                            | Effective movement  |
| ------------------------------------ | ------------------- |
| Right rotation                       | `K % N`             |
| Left rotation                        | `K % N`             |
| Negative K as right rotation         | `((K % N) + N) % N` |
| Right rotation new tail (zero-based) | `N - K - 1`         |
| Left rotation new tail (zero-based)  | `K - 1`             |

**Most important takeaway:** Right rotation, left rotation, and moving nodes to the front or end are all variations of the same linked-list operation: identify a split point, reconnect the tail, and break the new boundary.
