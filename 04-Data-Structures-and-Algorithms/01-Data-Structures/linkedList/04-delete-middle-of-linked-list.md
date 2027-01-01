# **Delete Middle Node of a Linked List**

Your implementation uses the **Slow and Fast Pointer (Tortoise and Hare)** technique. The algorithm is correct for deleting the middle node, with a few JavaScript improvements worth making.

## **1. Problem Statement**

Given the head of a singly linked list, delete its middle node and return the modified head.

For an even-length list, delete the **second middle node**.

## **2. Examples**

**Example 1: Odd number of nodes**

```plaintext
Input:  1 → 2 → 3 → 4 → 5

Output: 1 → 2 → 4 → 5
```

Explanation: The middle node is `3`, so we remove it.

**Example 2: Even number of nodes**

```plaintext
Input:  1 → 2 → 3 → 4 → 5 → 6

Output: 1 → 2 → 3 → 5 → 6
```

Explanation: The two middle nodes are `3` and `4`. We delete the second middle node, `4`.

**Example 3: Single node**

```plaintext
Input:  1

Output: null
```

Explanation: Deleting the only node produces an empty list.

## **3. Review of your implementation**

Algorithm correct

Your important logic is:

```javascript
while (fast_ptr != null && fast_ptr.next != null) {
  fast_ptr = fast_ptr.next.next;
  prev = slow_ptr;
  slow_ptr = slow_ptr.next;
}

prev.next = slow_ptr.next;
```

### **How it works**

- `slow_ptr` moves one node at a time.
- `fast_ptr` moves two nodes at a time.
- `prev` tracks the node before `slow_ptr`.
- When `fast_ptr` reaches the end, `slow_ptr` points to the middle node.
- `prev.next = slow_ptr.next` removes that middle node from the list.

### **Improvements**

1. Use `=== null` instead of loose equality.
2. Use `const` or `let` instead of `var`.
3. Declare `temp` inside `newNode()`.
4. Avoid `document.write()`; use `console.log()` for JavaScript testing.
5. Optionally detach the deleted node by setting its `next` to `null`.

## **4. Recommended optimized implementation**

O(N) time · O(1) space

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function deleteMiddle(head) {
  // Empty or single-node list.
  if (!head || !head.next) {
    return null;
  }

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Remove middle node.
  prev.next = slow.next;

  // Optional: detach removed node.
  slow.next = null;

  return head;
}

function printList(head) {
  const result = [];

  while (head) {
    result.push(head.data);
    head = head.next;
  }

  console.log(result.join(" → ") + " → null");
}

// Create linked list.
const head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(3);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(5);

printList(head);

const updatedHead = deleteMiddle(head);

printList(updatedHead);
```

Output:

```plaintext
1 → 2 → 3 → 4 → 5 → null

1 → 2 → 4 → 5 → null
```

## **5. Dry run**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → null
```

Initial pointers:

```plaintext
slow = 1
fast = 1
prev = null
```

| Iteration | Slow | Fast | Previous |
| --------- | ---- | ---- | -------- |
| Initial   | 1    | 1    | null     |
| 1         | 2    | 3    | 1        |
| 2         | 3    | 5    | 2        |

Now `fast.next === null`, so the loop stops.

Current state:

```plaintext
1 → 2 → 3 → 4 → 5
     ↑   ↑
    prev slow
```

Delete the middle:

```javascript
prev.next = slow.next;
```

This changes:

```plaintext
2.next = 4
```

Final list:

```plaintext
1 → 2 → 4 → 5 → null
```

## **6. Why does the algorithm delete the second middle node?**

Consider an even-length list:

```plaintext
1 → 2 → 3 → 4 → 5 → 6
```

Dry run:

| Iteration | Slow | Fast | Previous |
| --------- | ---- | ---- | -------- |
| Initial   | 1    | 1    | null     |
| 1         | 2    | 3    | 1        |
| 2         | 3    | 5    | 2        |
| 3         | 4    | null | 3        |

The loop stops when `fast` becomes `null`.

Therefore:

```javascript
slow.data === 4;
```

The second middle node is deleted.

If the requirement were to delete the first middle node (`3`), we would need a slightly different pointer initialization or loop condition.

## **7. Alternative approaches**

### **Approach A: Count nodes first**

First traverse the list to calculate its length. Then traverse again to find the predecessor of the middle node.

```javascript
function deleteMiddle(head) {
  if (!head || !head.next) return null;

  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  const middleIndex = Math.floor(length / 2);

  current = head;

  for (let i = 0; i < middleIndex - 1; i++) {
    current = current.next;
  }

  const middle = current.next;
  current.next = middle.next;
  middle.next = null;

  return head;
}
```

Complexity:

- Time: O(N), two traversals.
- Auxiliary space: O(1).

### **Approach B: Recursive approach**

```javascript
function deleteMiddleRecursive(head) {
  if (!head || !head.next) {
    return null;
  }

  let length = 0;

  function count(node) {
    if (!node) return 0;
    return 1 + count(node.next);
  }

  length = count(head);

  const middleIndex = Math.floor(length / 2);

  function remove(node, index) {
    if (index === middleIndex - 1) {
      const removed = node.next;
      node.next = removed.next;
      removed.next = null;
      return;
    }

    remove(node.next, index + 1);
  }

  remove(head, 0);

  return head;
}
```

Complexity:

- Time: O(N).
- Auxiliary space: O(N) due to recursion.

The slow/fast pointer approach is generally preferable because it needs only one traversal and constant auxiliary space.

## **8. Edge cases to test**

| Input                   | Expected output     |
| ----------------------- | ------------------- |
| `null`                  | `null`              |
| `1`                     | `null`              |
| `1 → 2`                 | `1`                 |
| `1 → 2 → 3`             | `1 → 3`             |
| `1 → 2 → 3 → 4`         | `1 → 2 → 4`         |
| `1 → 2 → 3 → 4 → 5`     | `1 → 2 → 4 → 5`     |
| `1 → 2 → 3 → 4 → 5 → 6` | `1 → 2 → 3 → 5 → 6` |

## **9. Senior-level interview follow-up questions**

1. How would you delete the **first middle node** instead of the second?
2. How would you delete the middle node without maintaining a `prev` pointer?
3. How would you find the middle node without deleting it?
4. How would you delete the middle node in a circular linked list?
5. How would you handle a doubly linked list?
6. How would you delete the middle node in a very large linked list without knowing its length?
7. What happens if another variable references the deleted middle node?
8. How would you implement this operation for an immutable linked list?

**Key interview takeaway:** The slow/fast pointer technique finds the middle in O(N) time and O(1) auxiliary space. Maintaining `prev` is essential because a singly linked list requires access to the predecessor to unlink a node.

# **Delete Middle Node — 8 Senior-Level Interview Follow-ups**

We'll use a singly linked list unless otherwise specified.

One important convention:

- Odd length: there is one middle node.
- Even length: there are two middle nodes.
- **First middle:** `Math.floor((N - 1) / 2)`.
- **Second middle:** `Math.floor(N / 2)`.

For example:

```plaintext
1 → 2 → 3 → 4 → 5 → 6

First middle:  3
Second middle: 4
```

## **1. How would you delete the first middle node instead of the second?**

**Approach:** Use slow and fast pointers, but adjust the loop condition so that `slow` stops at the first middle node.

### **JavaScript implementation**

```javascript
function deleteFirstMiddle(head) {
  if (!head || !head.next) return null;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast.next && fast.next.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // For even length, slow is the first middle.
  // For odd length, slow is the only middle.
  if (prev === null) {
    // Two-node list: first middle is the head.
    return head.next;
  }

  prev.next = slow.next;
  slow.next = null;

  return head;
}
```

### **Dry run**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → 6
```

| Iteration | Slow | Fast |
| --------- | ---- | ---- |
| Initial   | 1    | 1    |
| 1         | 2    | 3    |
| 2         | 3    | 5    |

Loop stops because `fast.next.next` is `null`.

Delete node `3`:

```plaintext
1 → 2 → 4 → 5 → 6
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **2. How would you delete the middle node without maintaining a&#x20;**`prev`**&#x20;pointer?**

**Answer:** You cannot normally unlink a node in a singly linked list without accessing its predecessor.

However, there is an alternative: copy the next node's data into the middle node and bypass the next node.

### **Implementation**

```javascript
function deleteMiddleWithoutPrev(head) {
  if (!head || !head.next) return null;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Copy successor's data.
  slow.data = slow.next.data;

  // Skip successor.
  const removed = slow.next;
  slow.next = removed.next;
  removed.next = null;

  return head;
}
```

**Important limitation:** This works when the chosen middle node has a successor.

For even-length lists, the second middle has a successor, so this approach works.

For odd-length lists, the middle also has a successor unless it is the tail. For a single-node list, it cannot work.

### **Identity consideration**

Suppose:

```plaintext
1 → 2 → 3 → 4 → 5
```

The middle node is `3`.

After the operation:

```plaintext
1 → 2 → 4 → 5
```

The original node object containing `3` now contains `4`. The original node object containing `4` is bypassed.

**Complexity:** O(N) time, O(1) auxiliary space.

**Interview takeaway:** This avoids maintaining `prev`, but it does not physically remove the original target node. It changes the target's data and bypasses its successor.

## **3. How would you find the middle node without deleting it?**

Simply use slow and fast pointers without maintaining `prev`.

### **Implementation**

```javascript
function findMiddle(head) {
  if (!head) return null;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

This returns the second middle node for even-length lists.

Example:

```plaintext
1 → 2 → 3 → 4 → 5 → 6
```

Output:

```plaintext
4
```

### **Find the first middle instead**

```javascript
function findFirstMiddle(head) {
  if (!head) return null;

  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

Output for the same list:

```plaintext
3
```

| Method            | Odd length  | Even length   |
| ----------------- | ----------- | ------------- |
| `findMiddle`      | Only middle | Second middle |
| `findFirstMiddle` | Only middle | First middle  |

**Complexity:** O(N) time, O(1) auxiliary space.

## **4. How would you delete the middle node in a circular linked list?**

A circular linked list has no `null` at its end.

```plaintext
1 → 2 → 3 → 4 → 5
↑               |
└───────────────┘
```

Therefore, we cannot use the ordinary loop condition:

```javascript
while (fast && fast.next)
```

Instead, we must detect when the fast pointer reaches the head again.

### **Implementation: Delete the second middle**

```javascript
function deleteMiddleCircular(head) {
  if (!head) return null;

  // Single-node circular list.
  if (head.next === head) {
    head.next = null;
    return null;
  }

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast.next !== head && fast.next.next !== head) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Remove middle node.
  prev.next = slow.next;

  // If deleting the head, update head.
  if (slow === head) {
    head = slow.next;
  }

  slow.next = null;

  return head;
}
```

### **Example**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → back to 1
```

Output:

```plaintext
1 → 2 → 4 → 5 → back to 1
```

**Complexity:** O(N) time, O(1) auxiliary space.

**Important:** This implementation assumes a valid circular singly linked list with at least one node and uses the second-middle convention.

## **5. How would you handle a doubly linked list?**

A doubly linked list has:

```javascript
node.prev;
node.next;
```

We need to update both directions when removing the middle node.

### **Node structure**

```javascript
class DoublyNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}
```

### **Implementation**

```javascript
function deleteMiddleDoubly(head) {
  if (!head) return null;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Update previous node.
  if (slow.prev) {
    slow.prev.next = slow.next;
  } else {
    head = slow.next;
  }

  // Update next node.
  if (slow.next) {
    slow.next.prev = slow.prev;
  }

  // Detach removed node.
  slow.prev = null;
  slow.next = null;

  return head;
}
```

### **Example**

Before:

```plaintext
10 ⇄ 20 ⇄ 30 ⇄ 40 ⇄ 50
```

After:

```plaintext
10 ⇄ 20 ⇄ 40 ⇄ 50
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

The advantage of a doubly linked list is that once the middle node is found, both neighboring nodes can be updated directly.

## **6. How would you delete the middle node in a very large linked list without knowing its length?**

**Answer:** Use the slow and fast pointer technique.

This is particularly useful because we don't need to calculate the list length first.

```javascript
function deleteMiddle(head) {
  if (!head || !head.next) return null;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  prev.next = slow.next;
  slow.next = null;

  return head;
}
```

### **Why is this efficient?**

The fast pointer travels approximately twice as quickly as the slow pointer.

When the fast pointer reaches the end, the slow pointer has reached the middle.

| Technique          | Traversals | Time | Auxiliary space |
| ------------------ | ---------- | ---- | --------------- |
| Count then delete  | 2          | O(N) | O(1)            |
| Slow/fast pointers | 1          | O(N) | O(1)            |

**Senior-level consideration:** If the linked list is stored on disk or accessed over a network, pointer traversal can involve expensive I/O. The O(N) complexity remains, but actual latency depends on how nodes are stored and accessed.

## **7. What happens if another variable references the deleted middle node?**

This is an important JavaScript object-identity question.

Consider:

```javascript
const node1 = new Node(1);
const node2 = new Node(2);
const node3 = new Node(3);
const node4 = new Node(4);
const node5 = new Node(5);

node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;

const externalReference = node3;
```

Now delete the middle node using:

```javascript
node2.next = node3.next;
node3.next = null;
```

The list becomes:

```plaintext
1 → 2 → 4 → 5
```

But:

```javascript
console.log(externalReference.data); // 3
console.log(externalReference.next); // null
```

The external reference still points to the original node containing `3`.

### **Why?**

JavaScript does not immediately destroy objects when they are removed from a data structure.

An object remains accessible while a reachable reference points to it.

### **Compare the two techniques**

| Operation                    | Physical target node unlinked?    | Target data changed? |
| ---------------------------- | --------------------------------- | -------------------- |
| `prev.next = target.next`    | Yes                               | No                   |
| Copy successor and bypass it | No, successor is unlinked instead | Yes                  |

**Interview takeaway:** Removing a node from a linked list and making an object eligible for garbage collection are two different operations.

## **8. How would you implement this operation for an immutable linked list?**

In an immutable linked list, we cannot modify existing nodes.

Instead, we create a new list that excludes the middle node.

This technique is called **structural sharing**.

### **Example**

Original:

```plaintext
1 → 2 → 3 → 4 → 5
```

New:

```plaintext
1 → 2 → 4 → 5
```

The original remains unchanged.

### **Implementation**

```javascript
class ImmutableNode {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;

    Object.freeze(this);
  }
}

function deleteMiddleImmutable(head) {
  if (!head) return null;

  const nodes = [];

  let current = head;

  // Collect node references.
  while (current) {
    nodes.push(current);
    current = current.next;
  }

  const middleIndex = Math.floor(nodes.length / 2);

  // Remove middle from the reference array.
  nodes.splice(middleIndex, 1);

  // Rebuild the list backward.
  let newHead = null;

  for (let i = nodes.length - 1; i >= 0; i--) {
    newHead = new ImmutableNode(nodes[i].data, newHead);
  }

  return newHead;
}
```

### **Usage**

```javascript
const n5 = new ImmutableNode(5);
const n4 = new ImmutableNode(4, n5);
const n3 = new ImmutableNode(3, n4);
const n2 = new ImmutableNode(2, n3);
const n1 = new ImmutableNode(1, n2);

const newHead = deleteMiddleImmutable(n1);
```

Result:

```plaintext
Original: 1 → 2 → 3 → 4 → 5
New:      1 → 2 → 4 → 5
```

### **Can we optimize structural sharing?**

Yes. We don't need to rebuild the entire list.

We can rebuild only the prefix before the deleted node, then connect it to the original suffix after the deleted node.

```javascript
function deleteMiddleImmutableOptimized(head) {
  if (!head || !head.next) return null;

  let slow = head;
  let fast = head;
  let prev = null;

  const prefix = [];

  while (fast && fast.next) {
    prefix.push(slow.data);

    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Reuse the original suffix.
  let newHead = slow.next;

  // Rebuild only the prefix.
  for (let i = prefix.length - 1; i >= 0; i--) {
    newHead = new ImmutableNode(prefix[i], newHead);
  }

  return newHead;
}
```

This implementation assumes that the original nodes are immutable and that sharing their suffix is safe.

### **Complexity**

| Metric                  | Basic implementation | Optimized implementation |
| ----------------------- | -------------------- | ------------------------ |
| Time                    | O(N)                 | O(N)                     |
| Auxiliary space         | O(N)                 | O(N)                     |
| New nodes               | O(N)                 | O(N/2)                   |
| Original list modified? | No                   | No                       |
| Suffix shared?          | No                   | Yes                      |

# **Final revision table**

| Question              | Main concept                       |
| --------------------- | ---------------------------------- |
| 1. First middle       | Adjust fast-pointer loop condition |
| 2. Without `prev`     | Copy successor and bypass it       |
| 3. Find middle        | Slow and fast pointers             |
| 4. Circular list      | Stop when fast reaches head        |
| 5. Doubly linked list | Update `prev` and `next`           |
| 6. Very large list    | One-pass slow/fast pointers        |
| 7. External reference | Object remains accessible          |
| 8. Immutable list     | Rebuild prefix and share suffix    |

## **Practice: Test your understanding**

**Four interview questions**

**1. For an even-length list of 8 nodes, what is the second middle node's position (1-based)?**

4

5

3

6

**2. Why can't ordinary singly linked-list deletion unlink a node using only its pointer?**

Because JavaScript objects are immutable

Because we need the predecessor's next pointer

Because slow and fast pointers are required

Because linked lists cannot contain duplicates

**3. After physically unlinking a node, what happens to an external reference to it?**

It automatically becomes null

It points to the successor

It still references the detached object

It throws an exception

**4. What is the main benefit of structural sharing?**

It makes every operation O(1)

It reuses unchanged immutable nodes

It mutates the original list

It eliminates all memory allocation

Check answers

**Most important interview concept:** Slow/fast pointers solve the middle-finding problem. The actual deletion depends on the data structure: singly linked lists need the predecessor, doubly linked lists have both neighbors, and immutable lists require creating replacement nodes.
