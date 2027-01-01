# **Make the Middle Node the Head of a Linked List**

Your implementation uses the **Slow and Fast Pointer** technique to find the middle node, then moves that node to the beginning without creating or deleting any nodes.

The core idea is correct for lists containing at least two nodes, but your code has an important edge-case bug.

## **1. Problem Statement**

Given a singly linked list, move its middle node to the head of the list.

- Odd-length list: move the only middle node.
- Even-length list: move the second middle node.
- Preserve the relative order of all remaining nodes.

## **2. Examples**

**Example 1: Odd number of nodes**

```plaintext
Input:
1 → 2 → 3 → 4 → 5

Output:
3 → 1 → 2 → 4 → 5
```

Explanation: The middle node is `3`. Move it to the head.

**Example 2: Even number of nodes**

```plaintext
Input:
1 → 2 → 3 → 4 → 5 → 6

Output:
4 → 1 → 2 → 3 → 5 → 6
```

Explanation: The second middle node (`4`) becomes the head.

## **3. Review of your implementation**

Your important logic is:

```javascript
while (two_node != null && two_node.next != null) {
  prev = one_node;

  two_node = two_node.next.next;
  one_node = one_node.next;
}

prev.next = prev.next.next;
one_node.next = head;
head = one_node;
```

### **How it works**

- `one_node` moves one step.
- `two_node` moves two steps.
- `prev` stores the previous node of `one_node`.
- When the loop finishes, `one_node` points to the second middle node for even-length lists, or the only middle for odd-length lists.
- Remove the middle node from its original position.
- Insert it before the current head.

Edge-case bug

Your implementation doesn't handle a single-node list.

For a single-node list:

```plaintext
1 → null
```

The loop never executes, so `prev` remains `null`.

This statement throws an error:

```javascript
prev.next = prev.next.next;
```

You should handle lists with fewer than two nodes.

Also, `one_node`, `two_node`, `prev`, and `new_node` are undeclared variables. Use `let` or `const`.

## **4. Recommended optimized implementation**

O(N) time · O(1) space

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function makeMiddleHead(head) {
  // Empty or single-node list.
  if (!head || !head.next) {
    return head;
  }

  let slow = head;
  let fast = head;
  let prev = null;

  // Find second middle (or only middle).
  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Remove middle from its current position.
  prev.next = slow.next;

  // Move middle to head.
  slow.next = head;
  head = slow;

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

// Create list: 1 → 2 → 3 → 4 → 5
const head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(3);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(5);

console.log("Before:");
printList(head);

const newHead = makeMiddleHead(head);

console.log("After:");
printList(newHead);
```

Output:

```plaintext
Before:
1 → 2 → 3 → 4 → 5

After:
3 → 1 → 2 → 4 → 5
```

Notice that we return the new head because the head reference changes.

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

The loop stops because `fast.next` is `null`.

Now:

```plaintext
prev = 2
slow = 3
```

### **Step 1: Remove middle from its original position**

```javascript
prev.next = slow.next;
```

This changes:

```plaintext
2.next = 4
```

List:

```plaintext
1 → 2 → 4 → 5
```

### **Step 2: Insert middle at the beginning**

```javascript
slow.next = head;
head = slow;
```

Final list:

```plaintext
3 → 1 → 2 → 4 → 5
```

## **6. Why does it select the second middle for even-length lists?**

Consider:

```plaintext
1 → 2 → 3 → 4 → 5 → 6
```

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

After moving `4` to the beginning:

```plaintext
4 → 1 → 2 → 3 → 5 → 6
```

## **7. Alternative: Move the first middle node to the head**

If the interviewer asks for the first middle instead of the second, change the loop condition.

```javascript
function makeFirstMiddleHead(head) {
  if (!head || !head.next) return head;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast.next && fast.next.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  if (prev === null) {
    // First middle is already the head.
    return head;
  }

  prev.next = slow.next;
  slow.next = head;

  return slow;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5 → 6

Output:
3 → 1 → 2 → 4 → 5 → 6
```

## **8. Complexity analysis**

Let N be the number of nodes.

| Operation       | Complexity |
| --------------- | ---------- |
| Find middle     | O(N)       |
| Remove middle   | O(1)       |
| Insert at head  | O(1)       |
| Total time      | O(N)       |
| Auxiliary space | O(1)       |

**Important:** We are changing existing `next` pointers. We are not creating new nodes or copying node data.

## **9. Edge cases**

| Input                   | Expected output         |
| ----------------------- | ----------------------- |
| `null`                  | `null`                  |
| `1`                     | `1`                     |
| `1 → 2`                 | `2 → 1`                 |
| `1 → 2 → 3`             | `2 → 1 → 3`             |
| `1 → 2 → 3 → 4`         | `3 → 1 → 2 → 4`         |
| `1 → 2 → 3 → 4 → 5`     | `3 → 1 → 2 → 4 → 5`     |
| `1 → 2 → 3 → 4 → 5 → 6` | `4 → 1 → 2 → 3 → 5 → 6` |

## **10. Senior-level interview follow-up questions**

1. How would you move the **first middle node** to the head?
2. How would you move the middle node to the tail instead?
3. How would you move the middle node to the head without changing any node's data?
4. How would you perform this operation in a doubly linked list?
5. How would you implement this for a circular linked list?
6. How would you move the middle node to the head in an immutable linked list?
7. What happens to external references pointing to the original head and middle nodes?
8. Can you perform this operation in one traversal without knowing the list length?

**Key interview takeaway:** This problem combines two linked-list operations: finding the middle using slow/fast pointers and repositioning a node by changing its links. Always return the new head because the original head may no longer be the first node.

# **Move Middle Node in a Linked List — 8 Interview Variations**

We'll use a singly linked list as the baseline and assume:

- Odd length: select the only middle.
- Even length: select the second middle unless explicitly asked for the first.
- Preserve the relative order of all other nodes.
- Move the actual node, not just its data.

## **1. How would you move the first middle node to the head?**

For an even-length list, the first middle is different from the second middle.

Example:

```plaintext
Input:  1 → 2 → 3 → 4 → 5 → 6
Output: 3 → 1 → 2 → 4 → 5 → 6
```

### **Implementation**

```javascript
function moveFirstMiddleToHead(head) {
  if (!head || !head.next) return head;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast.next && fast.next.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // If first middle is already the head.
  if (!prev) return head;

  // Remove middle from its current position.
  prev.next = slow.next;

  // Insert it at the beginning.
  slow.next = head;

  return slow;
}
```

### **Dry run**

```plaintext
1 → 2 → 3 → 4 → 5 → 6

slow = 3
prev = 2

Remove 3:
1 → 2 → 4 → 5 → 6

Insert 3 at head:
3 → 1 → 2 → 4 → 5 → 6
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **2. How would you move the middle node to the tail instead?**

We first find the middle node and its predecessor.

Then:

1. Remove the middle node from its current position.
2. Traverse to the end of the remaining list.
3. Attach the middle node at the tail.

Example:

```plaintext
Input:  1 → 2 → 3 → 4 → 5
Output: 1 → 2 → 4 → 5 → 3
```

### **Implementation**

```javascript
function moveMiddleToTail(head) {
  if (!head || !head.next) return head;

  let slow = head;
  let fast = head;
  let prev = null;

  // Find second middle.
  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Remove middle.
  prev.next = slow.next;
  slow.next = null;

  // Find tail of remaining list.
  let tail = head;

  while (tail.next) {
    tail = tail.next;
  }

  // Append middle.
  tail.next = slow;

  return head;
}
```

### **Example**

```plaintext
Original:
1 → 2 → 3 → 4 → 5

After removing middle:
1 → 2 → 4 → 5

After appending middle:
1 → 2 → 4 → 5 → 3
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

We use two traversals, but the overall complexity remains O(N).

## **3. How would you move the middle node to the head without changing any node's data?**

This is exactly what pointer manipulation is designed for.

We must physically detach the middle node and reconnect it before the original head.

```javascript
function moveMiddleToHead(head) {
  if (!head || !head.next) return head;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  prev.next = slow.next;
  slow.next = head;

  return slow;
}
```

### **Verify node identity**

```javascript
const originalHead = head;

// Suppose the middle node is 3.
const middleNode = head.next.next;

const newHead = moveMiddleToHead(head);

console.log(newHead === middleNode); // true
console.log(newHead.data); // 3
console.log(newHead.next === originalHead); // true
```

The actual node object moves. No payload copying occurs.

**Complexity:** O(N) time, O(1) auxiliary space.

## **4. How would you perform this operation in a doubly linked list?**

A doubly linked list has two references:

```javascript
node.prev;
node.next;
```

Moving a node requires updating both directions.

Example:

```plaintext
10 ⇄ 20 ⇄ 30 ⇄ 40 ⇄ 50

Move 30 to head:

30 ⇄ 10 ⇄ 20 ⇄ 40 ⇄ 50
```

### **Implementation**

```javascript
function moveMiddleToHeadDoubly(head) {
  if (!head || !head.next) return head;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Detach middle node.
  if (slow.prev) {
    slow.prev.next = slow.next;
  }

  if (slow.next) {
    slow.next.prev = slow.prev;
  }

  // Insert middle before current head.
  slow.prev = null;
  slow.next = head;
  head.prev = slow;

  return slow;
}
```

### **Important pointer updates**

| Operation                  | Pointer update               |
| -------------------------- | ---------------------------- |
| Detach middle              | `slow.prev.next = slow.next` |
| Fix successor              | `slow.next.prev = slow.prev` |
| Set new head's previous    | `slow.prev = null`           |
| Connect old head           | `head.prev = slow`           |
| Connect middle to old head | `slow.next = head`           |

**Complexity:** O(N) time, O(1) auxiliary space.

The actual movement after finding the middle is O(1).

## **5. How would you implement this for a circular linked list?**

A circular linked list does not terminate with `null`.

Instead:

```plaintext
1 → 2 → 3 → 4 → 5
↑               |
└───────────────┘
```

We need to:

1. Find the middle.
2. Find its predecessor.
3. Remove the middle.
4. Insert it before the head.
5. Preserve the circular connection.

### **Implementation**

```javascript
function moveMiddleToHeadCircular(head) {
  if (!head || head.next === head) return head;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast.next !== head && fast.next.next !== head) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // For two nodes, the second middle is the tail.
  if (!prev) {
    let tail = head.next;
    head.next = tail.next;
    tail.next = head;
    return tail;
  }

  // Find the original tail.
  let tail = fast.next === head ? fast : fast.next;

  // Remove middle.
  prev.next = slow.next;

  // Move middle before head.
  tail.next = slow;
  slow.next = head;

  return slow;
}
```

### **Example**

```plaintext
Original:
1 → 2 → 3 → 4 → 5 → back to 1

After:
3 → 1 → 2 → 4 → 5 → back to 3
```

**Complexity:** O(N) time, O(1) auxiliary space.

The special case for two nodes is necessary because the second middle is already the tail.

## **6. How would you move the middle node to the head in an immutable linked list?**

In an immutable linked list, existing nodes cannot be modified.

We create a new prefix and reuse the original suffix.

This is called **structural sharing**.

Example:

```plaintext
Original:
1 → 2 → 3 → 4 → 5

New:
3 → 1 → 2 → 4 → 5
```

### **Implementation**

```javascript
class ImmutableNode {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
    Object.freeze(this);
  }
}

function moveMiddleToHeadImmutable(head) {
  if (!head || !head.next) return head;

  const prefix = [];

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    prefix.push(slow.data);
    slow = slow.next;
    fast = fast.next.next;
  }

  // Reuse the suffix after the middle.
  let newHead = slow.next;

  // Place the old prefix after the middle.
  for (let i = prefix.length - 1; i >= 0; i--) {
    newHead = new ImmutableNode(prefix[i], newHead);
  }

  // Create the new middle node as the head.
  return new ImmutableNode(slow.data, newHead);
}
```

### **Complexity**

| Metric                  | Complexity |
| ----------------------- | ---------- |
| Time                    | O(N)       |
| Auxiliary space         | O(N)       |
| New nodes               | O(N)       |
| Original nodes modified | 0          |

**Important:** This version rebuilds the prefix and creates a new middle node. It preserves values and ordering, not node identities.

## **7. What happens to external references pointing to the original head and middle nodes?**

This is an important JavaScript reference concept.

Suppose:

```javascript
const originalHead = head;
const middleNode = head.next.next;

const newHead = moveMiddleToHead(head);
```

After moving the middle node:

```plaintext
New list:
3 → 1 → 2 → 4 → 5
```

The external references still point to the same objects.

```javascript
console.log(originalHead.data); // 1
console.log(middleNode.data); // 3

console.log(newHead === middleNode); // true
console.log(newHead.next === originalHead); // true
```

### **What changed?**

| Reference         | Result                          |
| ----------------- | ------------------------------- |
| `originalHead`    | Still references node 1         |
| `middleNode`      | Still references node 3         |
| `newHead`         | References node 3               |
| `middleNode.next` | Now points to the original head |

No node object was destroyed or recreated.

### **Important distinction**

Moving a node changes its position in the linked structure, not its JavaScript identity.

If some external code expects the original head to remain the head, that assumption is now invalid.

## **8. Can you perform this operation in one traversal without knowing the list length?**

**Answer:** Yes. Slow and fast pointers allow us to find the middle and its predecessor in one traversal.

We don't need to calculate the list length first.

### **Implementation**

```javascript
function moveMiddleToHead(head) {
  if (!head || !head.next) return head;

  let slow = head;
  let fast = head;
  let prev = null;

  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Detach middle.
  prev.next = slow.next;

  // Move middle to head.
  slow.next = head;

  return slow;
}
```

### **Why is this one traversal?**

Both pointers move through the same linked list during the same loop.

The fast pointer moves twice as quickly as the slow pointer.

When the fast pointer reaches the end, the slow pointer is at the middle.

We already have `prev`, so no additional traversal is needed.

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).
- Traversals: One.

# **Final comparison**

| Question             | Main technique              | Time             | Auxiliary space |
| -------------------- | --------------------------- | ---------------- | --------------- |
| First middle to head | Adjust loop condition       | O(N)             | O(1)            |
| Middle to tail       | Detach and append           | O(N)             | O(1)            |
| Move without copying | Pointer manipulation        | O(N)             | O(1)            |
| Doubly linked list   | Update both pointers        | O(N)             | O(1)            |
| Circular linked list | Circular termination checks | O(N)             | O(1)            |
| Immutable list       | Rebuild prefix              | O(N)             | O(N)            |
| External references  | Object identity             | O(1) observation | O(1)            |
| One traversal        | Slow/fast pointers          | O(N)             | O(1)            |

## **Important interview distinction**

There are three different operations:

1. **Move a node:** Change its links while preserving its identity.
2. **Copy node data:** Keep the node object but replace its value.
3. **Create a new immutable list:** Allocate replacement nodes and potentially share unchanged nodes.

These operations can produce similar printed output, but their effects on object identity, external references, and memory allocation are different.
