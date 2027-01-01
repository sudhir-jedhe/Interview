# **Insert Node in the Middle of a Linked List**

Your code demonstrates two approaches:

1. Calculate the linked-list length, then insert at the middle.
2. Use slow and fast pointers to find the middle in one traversal.

**The second approach is better** because it achieves O(N) time with only one traversal and O(1) auxiliary space.

## **1. Problem statement**

Given a singly linked list and a value `x`, insert a new node at the middle of the linked list.

For an even-length list, insert the new node after the first half.

For an odd-length list, insert the new node after the middle node.

### **Examples**

**Example 1**

Input:

```plaintext
1 → 2 → 4 → 5
x = 3
```

Output:

```plaintext
1 → 2 → 3 → 4 → 5
```

**Example 2**

Input:

```plaintext
5 → 10 → 4 → 32 → 16
x = 41
```

Output:

```plaintext
5 → 10 → 4 → 41 → 32 → 16
```

**Example 3**

Input:

```plaintext
1 → 2 → 3
x = 10
```

Output:

```plaintext
1 → 2 → 10 → 3
```

## **2. Approach 1: Calculate length first**

### **Explanation**

1. Traverse the list and calculate its length.
2. Calculate the insertion position.
3. Traverse again to reach the insertion node.
4. Insert the new node after it.

Formula:

\\[ count = \left\lceil \frac{N}{2} \right\rceil \\]

For a non-empty list, insert after `count` nodes.

### **JavaScript implementation**

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function insertAtMiddle(head, value) {
  const newNode = new Node(value);

  if (!head) {
    return newNode;
  }

  let length = 0;
  let current = head;

  // Calculate length.
  while (current) {
    length++;
    current = current.next;
  }

  // Number of nodes after which insertion happens.
  const count = Math.ceil(length / 2);

  current = head;

  for (let i = 1; i < count; i++) {
    current = current.next;
  }

  newNode.next = current.next;
  current.next = newNode;

  return head;
}

function printList(head) {
  const result = [];

  while (head) {
    result.push(head.data);
    head = head.next;
  }

  console.log(result.join(" -> "));
}

// Example
let head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(4);
head.next.next.next = new Node(5);

head = insertAtMiddle(head, 3);

printList(head);
```

Output:

```plaintext
1 -> 2 -> 3 -> 4 -> 5
```

**Complexity:**

- Time: O(N) — two traversals.
- Auxiliary space: O(1).

## **3. Approach 2: Slow and fast pointers (optimized)**

Recommended

### **Explanation**

Use two pointers:

- `slow` moves one node at a time.
- `fast` moves two nodes at a time.

Initialize:

```javascript
let slow = head;
let fast = head.next;
```

When the loop finishes, `slow` points to the node after which insertion should happen.

### **JavaScript implementation**

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function insertAtMiddle(head, value) {
  const newNode = new Node(value);

  // Empty list.
  if (!head) {
    return newNode;
  }

  let slow = head;
  let fast = head.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Insert after slow.
  newNode.next = slow.next;
  slow.next = newNode;

  return head;
}

function printList(head) {
  const result = [];

  while (head) {
    result.push(head.data);
    head = head.next;
  }

  console.log(result.join(" -> "));
}

// Example
let head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(4);
head.next.next.next = new Node(5);

head = insertAtMiddle(head, 3);

printList(head);
```

### **Dry run**

Input:

```plaintext
1 → 2 → 4 → 5
```

Initial pointers:

```plaintext
slow = 1
fast = 2
```

First iteration:

```plaintext
slow = 2
fast = 4
```

Next iteration cannot execute because `fast.next` is `null`.

Therefore:

```plaintext
slow = 2
```

Insert `3` after `slow`:

```plaintext
1 → 2 → 3 → 4 → 5
```

### **Why initialize fast as&#x20;**`head.next`**?**

This initialization makes `slow` point to the first half's last node for even-length lists.

| List length | `slow` ends at | Insertion |
| ----------- | -------------- | --------- |
| 1           | 1              | After 1   |
| 2           | 1              | After 1   |
| 3           | 2              | After 2   |
| 4           | 2              | After 2   |
| 5           | 3              | After 3   |
| 6           | 3              | After 3   |

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

## **4. Approach comparison**

| Criteria        | Length approach | Slow/fast approach          |
| --------------- | --------------- | --------------------------- |
| Traversals      | Two             | One                         |
| Time            | O(N)            | O(N)                        |
| Auxiliary space | O(1)            | O(1)                        |
| Implementation  | Simple          | Slightly more pointer logic |
| Recommendation  | Alternative     | Preferred                   |

## **5. Important edge cases**

| Input           | Value | Expected output     |
| --------------- | ----- | ------------------- |
| `null`          | 5     | `5`                 |
| `1`             | 2     | `1 → 2`             |
| `1 → 2`         | 3     | `1 → 3 → 2`         |
| `1 → 2 → 3`     | 4     | `1 → 2 → 4 → 3`     |
| `1 → 2 → 3 → 4` | 5     | `1 → 2 → 5 → 3 → 4` |

## **6. Senior-level interview follow-up questions**

1. How would you insert a node before the middle instead of after it?
2. How would you insert after the second middle node in an even-length list?
3. How would you insert before the second middle node?
4. How would you solve this recursively?
5. How would you insert a node into a doubly linked list?
6. How would you insert into a circular linked list?
7. How would you insert multiple nodes at the middle?
8. How would you insert into a very large linked list in one traversal?
9. How would you handle a linked list containing a cycle?
10. How would you insert at the middle without changing the existing node values or identities?

**Key interview takeaway:** The slow/fast pointer approach is the optimal standard solution: O(N) time and O(1) auxiliary space, with only one traversal.

# **Insert Node in the Middle – 10 Interview Follow-up Questions**

We will use JavaScript and preserve existing nodes wherever possible.

First, understand the middle positions:

| List length | First middle | Second middle |
| ----------- | ------------ | ------------- |
| 1           | 1            | 1             |
| 2           | 1            | 2             |
| 3           | 2            | 2             |
| 4           | 2            | 3             |
| 5           | 3            | 3             |
| 6           | 3            | 4             |

For even-length lists, there are two middle nodes. For odd-length lists, both middle positions refer to the same node.

## **1. How would you insert a node before the middle instead of after it?**

**Approach:** Use slow and fast pointers, but also maintain a `prev` pointer.

We want to insert before the first middle node.

Example:

```plaintext
Input:  1 → 2 → 3 → 4
Value:  10

Output: 1 → 10 → 2 → 3 → 4
```

### **JavaScript implementation**

```javascript
function insertBeforeMiddle(head, value) {
  const newNode = new Node(value);

  if (!head) return newNode;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // slow points to the middle.
  if (!prev) {
    newNode.next = head;
    return newNode;
  }

  prev.next = newNode;
  newNode.next = slow;

  return head;
}
```

**Dry run:**

```plaintext
1 → 2 → 3 → 4

prev = 1
slow = 2
fast = 3

Insert 10 between prev and slow:

1 → 10 → 2 → 3 → 4
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **2. How would you insert after the second middle node in an even-length list?**

For even-length lists, insert after the right-side middle node.

For odd-length lists, insert after the only middle node.

Example:

```plaintext
Input: 1 → 2 → 3 → 4
Value: 10

Output: 1 → 2 → 3 → 10 → 4
```

### **JavaScript implementation**

Initialize `fast` at `head.next`:

```javascript
function insertAfterSecondMiddle(head, value) {
  const newNode = new Node(value);

  if (!head) return newNode;

  let slow = head;
  let fast = head.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  newNode.next = slow.next;
  slow.next = newNode;

  return head;
}
```

**Important:** This is the same pointer positioning used in the original insertion problem, where insertion happens after the first half for even-length lists. Here, however, we explicitly describe the insertion as being after the second middle only if the pointer initialization is adjusted.

The above code actually inserts after the **first middle** for even lengths. To insert after the second middle, use:

```javascript
function insertAfterSecondMiddle(head, value) {
  const newNode = new Node(value);

  if (!head) return newNode;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  newNode.next = slow.next;
  slow.next = newNode;

  return head;
}
```

For even lists, this reaches the second middle. For odd lists, it reaches the single middle.

**Complexity:** O(N) time, O(1) auxiliary space.

## **3. How would you insert before the second middle node?**

This means:

- Even length: insert between the two middle nodes.
- Odd length: insert immediately before the only middle node.

Example:

```plaintext
Input: 1 → 2 → 3 → 4
Value: 10

Output: 1 → 2 → 10 → 3 → 4
```

### **JavaScript implementation**

```javascript
function insertBeforeSecondMiddle(head, value) {
  const newNode = new Node(value);

  if (!head) return newNode;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  if (!prev) {
    newNode.next = head;
    return newNode;
  }

  prev.next = newNode;
  newNode.next = slow;

  return head;
}
```

This implementation also inserts before the only middle for odd-length lists.

**Complexity:** O(N) time, O(1) auxiliary space.

## **4. How would you solve this recursively?**

We can recursively find the middle using a traversal counter.

The recursive function tracks the current node and its position.

```javascript
function insertAtMiddleRecursive(head, value) {
  const newNode = new Node(value);

  function findMiddle(current, count) {
    if (!current) {
      return { middleIndex: Math.ceil(count / 2) };
    }

    return findMiddle(current.next, count + 1);
  }

  const { middleIndex } = findMiddle(head, 0);

  if (!head) return newNode;

  let current = head;

  for (let i = 1; i < middleIndex; i++) {
    current = current.next;
  }

  newNode.next = current.next;
  current.next = newNode;

  return head;
}
```

This example uses recursion to calculate the length, followed by an iterative insertion.

**Complexity:**

- Time: O(N).
- Auxiliary space: O(N) recursion stack.

### **Fully recursive insertion**

We can also recursively reach the insertion position:

```javascript
function insertAtMiddleFullyRecursive(head, value) {
  if (!head) return new Node(value);

  function length(node) {
    return node ? 1 + length(node.next) : 0;
  }

  const middleIndex = Math.ceil(length(head) / 2);

  function insert(node, position) {
    if (position === middleIndex) {
      const newNode = new Node(value);
      newNode.next = node.next;
      node.next = newNode;
      return;
    }

    insert(node.next, position + 1);
  }

  insert(head, 1);

  return head;
}
```

**Interview note:** Recursion is useful for demonstrating recursive traversal, but iterative slow/fast pointers are generally preferable for production code because they avoid stack growth.

## **5. How would you insert a node into a doubly linked list?**

A doubly linked list has both `next` and `prev` pointers.

When inserting, update both directions.

Example:

```plaintext
Before:
1 ⇄ 2 ⇄ 3 ⇄ 4

After:
1 ⇄ 2 ⇄ 10 ⇄ 3 ⇄ 4
```

### **JavaScript implementation**

```javascript
class DoublyNode {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

function insertAtMiddleDLL(head, value) {
  const newNode = new DoublyNode(value);

  if (!head) return newNode;

  let slow = head;
  let fast = head.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  const nextNode = slow.next;

  newNode.prev = slow;
  newNode.next = nextNode;

  slow.next = newNode;

  if (nextNode) {
    nextNode.prev = newNode;
  }

  return head;
}
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **6. How would you insert into a circular linked list?**

In a circular linked list, the last node points back to the head.

Example:

```plaintext
1 → 2 → 3 → 4
↑           ↓
└───────────┘
```

We must stop traversal when we reach the head again.

### **JavaScript implementation**

```javascript
function insertAtMiddleCircular(head, value) {
  const newNode = new Node(value);

  if (!head) {
    newNode.next = newNode;
    return newNode;
  }

  let slow = head;
  let fast = head.next;

  while (fast !== head && fast.next !== head) {
    slow = slow.next;
    fast = fast.next.next;

    if (!fast) {
      throw new Error("Invalid circular list");
    }
  }

  newNode.next = slow.next;
  slow.next = newNode;

  return head;
}
```

For a valid circular list, this finds the insertion position using slow and fast pointers.

**Complexity:** O(N) time, O(1) auxiliary space.

## **7. How would you insert multiple nodes at the middle?**

Suppose we want to insert three values:

```plaintext
Original:
1 → 2 → 3 → 4

Values:
10, 20, 30
```

Expected output:

```plaintext
1 → 2 → 10 → 20 → 30 → 3 → 4
```

Find the insertion position once, build the new chain, and connect it.

### **JavaScript implementation**

```javascript
function insertMultipleAtMiddle(head, values) {
  if (!values.length) return head;

  let dummy = new Node(0);
  dummy.next = head;

  let slow = dummy;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let first = null;
  let tail = null;

  for (const value of values) {
    const node = new Node(value);

    if (!first) {
      first = node;
    } else {
      tail.next = node;
    }

    tail = node;
  }

  tail.next = slow.next;
  slow.next = first;

  return dummy.next;
}
```

**Complexity:**

- Time: O(N + K), where K is the number of inserted nodes.
- Auxiliary space: O(1) excluding the K newly created nodes.

## **8. How would you insert into a very large linked list in one traversal?**

Use slow and fast pointers.

The slow pointer identifies the insertion location while the fast pointer traverses at twice the speed.

```javascript
function insertAtMiddleOnePass(head, value) {
  const newNode = new Node(value);

  if (!head) return newNode;

  let slow = head;
  let fast = head.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  newNode.next = slow.next;
  slow.next = newNode;

  return head;
}
```

**Complexity:**

- Time: O(N), one traversal.
- Auxiliary space: O(1).

**Senior-level consideration:** For a linked list stored remotely or accessed through a streaming interface, the same traversal is useful, but the insertion itself must also account for synchronization and concurrent modifications.

## **9. How would you handle a linked list containing a cycle?**

First detect the cycle using Floyd's cycle detection algorithm.

Do not run ordinary middle insertion directly on a cyclic list because the traversal might never terminate.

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

We can reject cyclic input:

```javascript
function safeInsertAtMiddle(head, value) {
  if (hasCycle(head)) {
    throw new Error("Cannot insert into a cyclic list");
  }

  return insertAtMiddleOnePass(head, value);
}
```

**Complexity:**

- Cycle detection: O(N) time, O(1) space.
- Insertion: O(N) time, O(1) space.

Alternatively, if the requirement is to insert into a cyclic list while preserving its cycle, first define the desired cycle semantics, then find the cycle length and insertion position.

## **10. How would you insert at the middle without changing existing node values or identities?**

This is achieved by creating exactly one new node and changing only the necessary `next` references.

```javascript
function insertPreservingNodes(head, value) {
  const newNode = new Node(value);

  if (!head) return newNode;

  let slow = head;
  let fast = head.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  newNode.next = slow.next;
  slow.next = newNode;

  return head;
}
```

Example:

```plaintext
Before:

A → B → C → D

After:

A → B → X → C → D
```

- A, B, C and D are the exact same objects.
- Their `data` values remain unchanged.
- Only B's `next` reference changes.
- X is the newly allocated node.

### **Verify node identity**

```javascript
const a = new Node(1);
const b = new Node(2);
const c = new Node(3);
const d = new Node(4);

a.next = b;
b.next = c;
c.next = d;

const originalNodes = [a, b, c, d];

const result = insertPreservingNodes(a, 10);

let current = result;
const finalNodes = [];

while (current) {
  finalNodes.push(current);
  current = current.next;
}

console.log(finalNodes[0] === originalNodes[0]); // true
console.log(finalNodes[1] === originalNodes[1]); // true
console.log(finalNodes[3] === originalNodes[2]); // true
console.log(finalNodes[4] === originalNodes[3]); // true
```

**Complexity:** O(N) time, O(1) auxiliary space.

# **Final interview revision**

| Question                | Main technique                  | Time     | Space                 |
| ----------------------- | ------------------------------- | -------- | --------------------- |
| 1. Before middle        | Slow, fast, previous            | O(N)     | O(1)                  |
| 2. After second middle  | Slow and fast                   | O(N)     | O(1)                  |
| 3. Before second middle | Slow, fast, previous            | O(N)     | O(1)                  |
| 4. Recursive            | Recursion                       | O(N)     | O(N)                  |
| 5. Doubly linked list   | Update both pointers            | O(N)     | O(1)                  |
| 6. Circular list        | Circular slow/fast traversal    | O(N)     | O(1)                  |
| 7. Multiple nodes       | Find position + chain insertion | O(N + K) | O(1) excluding output |
| 8. One traversal        | Slow and fast                   | O(N)     | O(1)                  |
| 9. Cycle handling       | Floyd's algorithm               | O(N)     | O(1)                  |
| 10. Preserve identities | Pointer manipulation            | O(N)     | O(1)                  |

**Important distinction for interviews:** Questions 2 and 3 depend on what you mean by middle in an even-length list. Always clarify whether the interviewer means the first middle or the second middle before implementing.
