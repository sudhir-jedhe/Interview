# **Delete First Occurrence of a Given Key in a Linked List**

Your implementation uses the correct algorithm: **traverse the linked list, find the first matching node, and unlink it using the previous node's&#x20;**`next`**&#x20;pointer.**

It correctly handles:

- Deleting the head node.
- Deleting a middle node.
- Deleting the last node.
- Deleting only the first occurrence when duplicates exist.
- Key not found.

Let's review it and improve it for interview use.

## **1. Problem Statement**

Given the head of a singly linked list and a key, delete only the first node containing that key.

Return the updated head.

### **Input**

```plaintext
List: 1 → 2 → 3 → 5 → 2 → 10
Key: 2
```

### **Output**

```plaintext
1 → 3 → 5 → 2 → 10
```

### **Explanation**

There are two nodes containing `2`.

We delete only the first occurrence and preserve the remaining nodes' order.

## **2. Review of your implementation**

Your main logic is correct:

```javascript
if (temp != null && temp.data == key) {
  head = temp.next;
  return;
}
```

This handles deletion when the head itself contains the key.

Then:

```javascript
while (temp != null && temp.data != key) {
  prev = temp;
  temp = temp.next;
}
```

This searches for the first occurrence while tracking the previous node.

Finally:

```javascript
if (temp == null) return;

prev.next = temp.next;
```

This handles both missing keys and unlinking the matching node.

### **Improvements**

1. Use `let` and `const` instead of `var`.
2. Use strict equality (`===`) rather than loose equality (`==`).
3. Avoid global `head` when possible. Pass the head as an argument and return the updated head.
4. Declare `tnode` inside `printList()` to avoid creating an accidental global variable.
5. Optionally detach the removed node by setting `temp.next = null`.

## **3. Recommended JavaScript implementation**

Instead of using a global `head`, pass it as an argument and return the updated head.

Recommended approach

```javascript
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

function deleteFirstOccurrence(head, key) {
  if (!head) return null;

  // Case 1: The head contains the key.
  if (head.data === key) {
    const newHead = head.next;

    // Detach removed node.
    head.next = null;

    return newHead;
  }

  let current = head;

  // Find the node immediately before the matching node.
  while (current.next && current.next.data !== key) {
    current = current.next;
  }

  // Case 2: Key not found.
  if (!current.next) {
    return head;
  }

  // Case 3: Unlink the first matching node.
  const nodeToDelete = current.next;

  current.next = nodeToDelete.next;
  nodeToDelete.next = null;

  return head;
}
```

### **Example usage**

```javascript
function createList(values) {
  const dummy = new Node(0);
  let current = dummy;

  for (const value of values) {
    current.next = new Node(value);
    current = current.next;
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

let head = createList([1, 2, 3, 5, 2, 10]);

console.log("Before deletion:");
printList(head);

head = deleteFirstOccurrence(head, 2);

console.log("After deletion:");
printList(head);
```

Output:

```plaintext
Before deletion:
1 → 2 → 3 → 5 → 2 → 10

After deletion:
1 → 3 → 5 → 2 → 10
```

## **4. Dry run**

Input:

```plaintext
1 → 2 → 3 → 5 → 2 → 10
key = 2
```

Initially:

```plaintext
current = 1
```

| Step | Current node | Next node | Action        |
| ---- | ------------ | --------- | ------------- |
| 1    | 1            | 2         | Found key     |
| 2    | 1            | 3         | Unlink node 2 |

Pointer update:

```javascript
const nodeToDelete = current.next;
current.next = nodeToDelete.next;
nodeToDelete.next = null;
```

Before:

```plaintext
1 → 2 → 3 → 5 → 2 → 10
    ↑   ↑
  delete next
```

After:

```plaintext
1 → 3 → 5 → 2 → 10
```

The second occurrence of `2` remains untouched.

## **5. Important edge cases**

| Scenario             | Input     | Key | Expected output |
| -------------------- | --------- | --- | --------------- |
| Empty list           | `null`    | 2   | `null`          |
| Single-node match    | `5`       | 5   | `null`          |
| Single-node no match | `5`       | 2   | `5`             |
| Delete head          | `1→2→3`   | 1   | `2→3`           |
| Delete middle        | `1→2→3`   | 2   | `1→3`           |
| Delete tail          | `1→2→3`   | 3   | `1→2`           |
| Duplicate values     | `3→3→3→3` | 3   | `3→3→3`         |
| Key absent           | `1→2→3`   | 5   | `1→2→3`         |

## **6. Time and space complexity**

Let N be the number of nodes.

| Complexity        | Value | Explanation                  |
| ----------------- | ----- | ---------------------------- |
| Best-case time    | O(1)  | Key is at the head           |
| Worst-case time   | O(N)  | Key is at the tail or absent |
| Auxiliary space   | O(1)  | Only pointer variables       |
| List modification | O(1)  | One pointer is updated       |

The algorithm requires at most one traversal.

## **7. Alternative approach: Dummy node**

We can eliminate the special case for deleting the head by introducing a dummy node.

```javascript
function deleteFirstOccurrence(head, key) {
  const dummy = new Node(0, head);

  let current = dummy;

  while (current.next) {
    if (current.next.data === key) {
      const nodeToDelete = current.next;

      current.next = nodeToDelete.next;
      nodeToDelete.next = null;

      return dummy.next;
    }

    current = current.next;
  }

  return dummy.next;
}
```

**Why is this useful?**

The dummy node always provides a predecessor, even when the first actual node needs deletion.

Both approaches have O(N) time and O(1) auxiliary space.

My recommendation: understand both approaches. The dummy-node approach is particularly useful for problems involving deleting nodes at different positions.

## **8. Senior-level interview follow-up questions**

Try these variations:

1. How would you delete **all occurrences** of a given key?
2. How would you delete the last occurrence instead of the first?
3. How would you delete a node at a given index?
4. How would you delete a node without having access to the head?
5. How would you delete all duplicate values while preserving the first occurrence?
6. How would you delete the first matching node from a doubly linked list?
7. How would you delete a node from a circular linked list?
8. How would you implement deletion in an immutable linked list?
9. How would you delete a matching node using recursion?
10. How would you handle a linked list containing a cycle?

**Key interview takeaway:** To delete a node in a singly linked list, you generally need access to its predecessor. The essential operation is:

```javascript
previous.next = nodeToDelete.next;
```

For head deletion, update and return the new head.

# **Delete Node in a Linked List — 10 Advanced Variations**

We'll use JavaScript and the following node structure for singly linked lists:

```javascript
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}
```

Unless stated otherwise:

- Indexing is zero-based.
- We delete nodes by changing links, not by copying values.
- We preserve the relative order of remaining nodes.
- Functions return the updated head.

## **1. How would you delete all occurrences of a given key?**

**Problem:** Delete every node whose value matches the given key.

Input:

```plaintext
1 → 2 → 3 → 2 → 4 → 2
key = 2
```

Output:

```plaintext
1 → 3 → 4
```

### **Approach: Dummy node**

A dummy node handles deletion at the head and in the middle uniformly.

```javascript
function deleteAllOccurrences(head, key) {
  const dummy = new Node(0, head);

  let current = dummy;

  while (current.next) {
    if (current.next.data === key) {
      const nodeToDelete = current.next;

      current.next = nodeToDelete.next;
      nodeToDelete.next = null;
    } else {
      current = current.next;
    }
  }

  return dummy.next;
}
```

### **Dry run**

```plaintext
Original:
1 → 2 → 3 → 2 → 4 → 2

Delete first 2:
1 → 3 → 2 → 4 → 2

Delete second 2:
1 → 3 → 4 → 2

Delete third 2:
1 → 3 → 4
```

**Important:** When a node is deleted, don't advance `current`. Its new `next` node must also be checked.

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

## **2. How would you delete the last occurrence instead of the first?**

Input:

```plaintext
1 → 2 → 3 → 2 → 4 → 2
key = 2
```

Output:

```plaintext
1 → 2 → 3 → 2 → 4
```

### **Approach: Remember the last matching node and its predecessor**

We traverse the list once and remember the most recent match.

```javascript
function deleteLastOccurrence(head, key) {
  if (!head) return null;

  let current = head;
  let prev = null;

  let lastMatch = null;
  let lastMatchPrev = null;

  while (current) {
    if (current.data === key) {
      lastMatch = current;
      lastMatchPrev = prev;
    }

    prev = current;
    current = current.next;
  }

  // Key not found.
  if (!lastMatch) return head;

  // Last occurrence is the head.
  if (!lastMatchPrev) {
    const newHead = head.next;
    lastMatch.next = null;
    return newHead;
  }

  lastMatchPrev.next = lastMatch.next;
  lastMatch.next = null;

  return head;
}
```

### **Dry run**

```plaintext
1 → 2 → 3 → 2 → 4 → 2
    ↑       ↑       ↑
           last match
```

After traversal:

```javascript
lastMatch.data === 2;
lastMatchPrev.data === 4;
```

Unlink:

```javascript
lastMatchPrev.next = lastMatch.next;
```

Result:

```plaintext
1 → 2 → 3 → 2 → 4
```

**Complexity:** O(N) time, O(1) auxiliary space.

## **3. How would you delete a node at a given index?**

Assume zero-based indexing.

Input:

```plaintext
List: 10 → 20 → 30 → 40 → 50
Index: 2
```

Output:

```plaintext
10 → 20 → 40 → 50
```

### **Implementation**

```javascript
function deleteAtIndex(head, index) {
  if (!Number.isInteger(index) || index < 0) {
    return head;
  }

  const dummy = new Node(0, head);
  let current = dummy;

  // Move to the predecessor of the target index.
  for (let i = 0; i < index; i++) {
    if (!current.next) {
      return head;
    }

    current = current.next;
  }

  if (!current.next) {
    return head;
  }

  const nodeToDelete = current.next;

  current.next = nodeToDelete.next;
  nodeToDelete.next = null;

  return dummy.next;
}
```

### **Dry run**

```plaintext
Index:  0     1     2     3     4
       10 →  20 →  30 →  40 →  50
                       ↑
                    Delete
```

The predecessor is `20`.

```javascript
current.next = current.next.next;
```

Result:

```plaintext
10 → 20 → 40 → 50
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

**Edge cases:** Negative index, empty list, index zero, index equal to length, and index greater than length.

## **4. How would you delete a node without having access to the head?**

This is the classic **Delete Node in a Linked List** problem.

You receive only the node to delete, not the head or its predecessor.

### **Approach: Copy successor's data**

Input:

```plaintext
10 → 20 → 30 → 40
          ↑
       Given node
```

Output:

```plaintext
10 → 20 → 40
```

We cannot directly unlink node `30` because we don't know its predecessor (`20`).

Instead:

1. Copy the next node's data into the given node.
2. Skip the next node.

```javascript
function deleteNodeWithoutHead(node) {
  if (!node || !node.next) {
    return false;
  }

  const nextNode = node.next;

  node.data = nextNode.data;
  node.next = nextNode.next;

  nextNode.next = null;

  return true;
}
```

### **Example**

Before:

```plaintext
10 → 20 → 30 → 40
          ↑     ↑
        target  next
```

After copying:

```plaintext
10 → 20 → 40 → 40
          ↑
        target
```

After unlinking the successor:

```plaintext
10 → 20 → 40
```

**Important limitation:** You cannot use this technique to delete the tail node because it has no successor.

**Identity caveat:** The given node object remains in the list, but its data changes. The successor object is unlinked. External references to either object can still exist.

**Complexity:** O(1) time and O(1) auxiliary space.

## **5. How would you delete all duplicate values while preserving the first occurrence?**

Input:

```plaintext
1 → 2 → 3 → 2 → 4 → 3 → 5
```

Output:

```plaintext
1 → 2 → 3 → 4 → 5
```

We retain the first occurrence of each value and remove subsequent occurrences.

### **Approach: Set**

Use a `Set` to remember values already encountered.

```javascript
function removeDuplicates(head) {
  const seen = new Set();

  const dummy = new Node(0, head);
  let current = dummy;

  while (current.next) {
    const value = current.next.data;

    if (seen.has(value)) {
      const duplicate = current.next;

      current.next = duplicate.next;
      duplicate.next = null;
    } else {
      seen.add(value);
      current = current.next;
    }
  }

  return dummy.next;
}
```

### **Dry run**

```plaintext
Input: 1 → 2 → 3 → 2 → 4 → 3 → 5

Seen: {1}
Seen: {1, 2}
Seen: {1, 2, 3}

Second 2: delete
Seen: {1, 2, 3, 4}

Second 3: delete
Seen: {1, 2, 3, 4, 5}

Output: 1 → 2 → 3 → 4 → 5
```

### **Alternative: Without extra space**

Use two pointers. For each node, scan all subsequent nodes and remove duplicates.

```javascript
function removeDuplicatesWithoutSet(head) {
  let current = head;

  while (current) {
    let runner = current;

    while (runner.next) {
      if (runner.next.data === current.data) {
        const duplicate = runner.next;

        runner.next = duplicate.next;
        duplicate.next = null;
      } else {
        runner = runner.next;
      }
    }

    current = current.next;
  }

  return head;
}
```

| Approach         | Time          | Auxiliary space |
| ---------------- | ------------- | --------------- |
| Set              | O(N) expected | O(N)            |
| Nested traversal | O(N²)         | O(1)            |

**Interview takeaway:** Use a Set when memory is available. Use nested traversal when constant auxiliary space is required.

## **6. How would you delete the first matching node from a doubly linked list?**

A doubly linked list contains both `next` and `prev` references.

```javascript
class DoublyNode {
  constructor(data, next = null, prev = null) {
    this.data = data;
    this.next = next;
    this.prev = prev;
  }
}
```

Input:

```plaintext
10 ⇄ 20 ⇄ 30 ⇄ 40
key = 30
```

Output:

```plaintext
10 ⇄ 20 ⇄ 40
```

### **Implementation**

```javascript
function deleteFirstDoubly(head, key) {
  let current = head;

  while (current && current.data !== key) {
    current = current.next;
  }

  if (!current) return head;

  // Update previous node.
  if (current.prev) {
    current.prev.next = current.next;
  } else {
    // Deleting the head.
    head = current.next;
  }

  // Update next node.
  if (current.next) {
    current.next.prev = current.prev;
  }

  // Detach deleted node.
  current.prev = null;
  current.next = null;

  return head;
}
```

### **Pointer updates**

Suppose we delete `30`:

Before:

```plaintext
10 ⇄ 20 ⇄ 30 ⇄ 40
```

Update:

```javascript
current.prev.next = current.next;
current.next.prev = current.prev;
```

After:

```plaintext
10 ⇄ 20 ⇄ 40
```

### **Edge cases**

- Empty list.
- Delete head: update `head`.
- Delete tail: update previous node's `next`.
- Delete middle: update both directions.
- Key not found: return original head.

**Complexity:** O(N) time, O(1) auxiliary space.

If you already have a reference to the node, unlinking it is O(1).

## **7. How would you delete a node from a circular linked list?**

In a circular linked list, the last node points back to the head.

```plaintext
1 → 2 → 3 → 4
↑           |
└───────────┘
```

We need to avoid using `null` as the termination condition.

### **Implementation: Delete first occurrence**

```javascript
function deleteFirstCircular(head, key) {
  if (!head) return null;

  let current = head;
  let prev = null;

  do {
    if (current.data === key) {
      // Only one node.
      if (current.next === current) {
        current.next = null;
        return null;
      }

      // Deleting the head.
      if (current === head) {
        let tail = head;

        while (tail.next !== head) {
          tail = tail.next;
        }

        head = head.next;
        tail.next = head;

        current.next = null;

        return head;
      }

      // Deleting a non-head node.
      prev.next = current.next;
      current.next = null;

      return head;
    }

    prev = current;
    current = current.next;
  } while (current !== head);

  // Key not found.
  return head;
}
```

### **Example**

Delete `1`:

```plaintext
Before:
1 → 2 → 3 → 4
↑           |
└───────────┘

After:
2 → 3 → 4
↑       |
└───────┘
```

### **Important cases**

| Case                     | Result                    |
| ------------------------ | ------------------------- |
| Empty list               | `null`                    |
| Single node matching key | `null`                    |
| Head matches             | Update head and tail link |
| Middle matches           | Update predecessor        |
| Tail matches             | Update predecessor        |
| Key absent               | Original circular list    |

**Complexity:** O(N) time and O(1) auxiliary space.

Notice that finding the tail when deleting the head requires another traversal in this implementation. The total complexity is still O(N).

## **8. How would you implement deletion in an immutable linked list?**

In an immutable linked list, we cannot modify existing nodes.

Instead, we create new nodes for the prefix before the deleted node and reuse the unchanged suffix.

This technique is called **structural sharing**.

Input:

```plaintext
1 → 2 → 3 → 4 → 5
key = 3
```

Output:

```plaintext
1 → 2 → 4 → 5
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

function deleteFirstImmutable(head, key) {
  if (!head) return null;

  const prefix = [];
  let current = head;

  // Find the first matching node.
  while (current && current.data !== key) {
    prefix.push(current.data);
    current = current.next;
  }

  // Key not found: return original list.
  if (!current) return head;

  // Reuse the suffix after the deleted node.
  let newHead = current.next;

  // Rebuild the prefix.
  for (let i = prefix.length - 1; i >= 0; i--) {
    newHead = new ImmutableNode(prefix[i], newHead);
  }

  return newHead;
}
```

### **Visual explanation**

```plaintext
Original:
1 → 2 → 3 → 4 → 5
        ↑
      Delete
```

We rebuild the prefix:

```plaintext
New nodes:
1' → 2'
```

We reuse the suffix:

```plaintext
4 → 5
```

Final:

```plaintext
1' → 2' → 4 → 5
```

### **Complexity**

| Metric                  | Complexity |
| ----------------------- | ---------- |
| Time                    | O(N)       |
| Auxiliary space         | O(N)       |
| New nodes               | O(K)       |
| Original nodes modified | 0          |

Here, K is the number of nodes before the matching node.

**Important:** If the first node matches, we can return `head.next` directly without allocating any nodes. If the key is absent, we return the original head.

## **9. How would you delete a matching node using recursion?**

Recursion naturally handles the linked-list structure.

At each node:

1. Check whether the current node contains the key.
2. If yes, return its next node.
3. Otherwise, recursively delete from the remaining list.
4. Connect the current node to the returned list.

### **Implementation**

```javascript
function deleteFirstRecursive(head, key) {
  if (!head) return null;

  // Found the first occurrence.
  if (head.data === key) {
    const newHead = head.next;

    head.next = null;

    return newHead;
  }

  head.next = deleteFirstRecursive(head.next, key);

  return head;
}
```

### **Dry run**

Input:

```plaintext
1 → 2 → 3 → 2 → 5
key = 2
```

Recursive calls:

```plaintext
delete(1)
  delete(2)
```

At node `2`, the key matches.

Return:

```plaintext
3 → 2 → 5
```

The previous call reconnects node `1`:

```plaintext
1 → 3 → 2 → 5
```

The second occurrence remains.

### **Complexity**

- Time: O(N).
- Auxiliary space: O(N) due to recursion.
- Output space: O(1) new nodes; this implementation modifies existing links.

**Interview note:** Recursion is elegant, but iteration is preferable for very long linked lists because JavaScript has a finite call-stack limit.

## **10. How would you handle a linked list containing a cycle?**

A cyclic linked list can cause an infinite loop if we use ordinary traversal:

```javascript
while (current) {
  current = current.next;
}
```

Because a cyclic list never reaches `null`.

We should first detect the cycle.

### **Approach: Floyd's Cycle Detection**

Use two pointers:

- Slow moves one node at a time.
- Fast moves two nodes at a time.
- If they meet, a cycle exists.

```javascript
function detectCycle(head) {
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

### **Example**

```plaintext
1 → 2 → 3 → 4 → 5
        ↑       |
        └───────┘
```

The pointers eventually meet, indicating a cycle.

### **Option A: Reject cyclic input**

If the problem expects an ordinary singly linked list, the simplest safe policy is to detect a cycle and reject the input.

```javascript
function deleteFirstSafe(head, key) {
  if (detectCycle(head)) {
    throw new Error("Cannot process a cyclic linked list");
  }

  return deleteFirstOccurrence(head, key);
}
```

### **Option B: Remove the cycle, then delete**

If the requirement is to convert the input into a linear list and delete the first matching node, we can break the cycle first.

```javascript
function removeCycle(head) {
  if (!head) return false;

  let slow = head;
  let fast = head;

  // Detect cycle.
  do {
    if (!fast || !fast.next) {
      return false;
    }

    slow = slow.next;
    fast = fast.next.next;
  } while (slow !== fast);

  // Find cycle entry.
  slow = head;

  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
  }

  const cycleStart = slow;

  // Find the node that points back to cycleStart.
  let tail = cycleStart;

  while (tail.next !== cycleStart) {
    tail = tail.next;
  }

  // Break cycle.
  tail.next = null;

  return true;
}

function deleteFromPossiblyCyclicList(head, key) {
  removeCycle(head);

  return deleteFirstOccurrence(head, key);
}
```

### **Example**

Before:

```plaintext
1 → 2 → 3 → 4 → 5
        ↑       |
        └───────┘
```

After removing the cycle:

```plaintext
1 → 2 → 3 → 4 → 5 → null
```

Now ordinary deletion is safe.

**Complexity:**

- Cycle detection: O(N) time, O(1) space.
- Finding cycle entry and breaking it: O(N) time, O(1) space.
- Deletion: O(N) time, O(1) space.
- Overall: O(N) time, O(1) auxiliary space.

**Important:** Breaking a cycle changes the original structure. If the caller needs to preserve the cycle, reject the input or implement deletion with a bounded traversal instead. Also, a cyclic list has no natural tail, so operations such as "delete the last occurrence" need an explicit definition.

# **Final comparison — All 10 variations**

| #   | Variation              | Technique            | Time          | Auxiliary space |
| --- | ---------------------- | -------------------- | ------------- | --------------- |
| 1   | Delete all occurrences | Dummy node           | O(N)          | O(1)            |
| 2   | Delete last occurrence | Track last match     | O(N)          | O(1)            |
| 3   | Delete by index        | Dummy + traversal    | O(N)          | O(1)            |
| 4   | Delete without head    | Copy successor       | O(1)          | O(1)            |
| 5   | Remove duplicates      | Set                  | O(N) expected | O(N)            |
| 6   | Doubly linked list     | Update prev and next | O(N)          | O(1)            |
| 7   | Circular linked list   | Circular traversal   | O(N)          | O(1)            |
| 8   | Immutable linked list  | Rebuild prefix       | O(N)          | O(N)            |
| 9   | Recursive deletion     | Recursive traversal  | O(N)          | O(N)            |
| 10  | Cyclic linked list     | Floyd's algorithm    | O(N)          | O(1)            |

## **Important patterns to remember**

**1. Dummy node**

Simplifies head deletion and insertion.

```javascript
const dummy = new Node(0, head);
```

**2. Previous pointer**

Essential when deleting a node from a singly linked list.

```javascript
prev.next = current.next;
```

**3. Fast and slow pointers**

Useful for cycle detection, middle-node problems, and other linked-list patterns.

```javascript
slow = slow.next;
fast = fast.next.next;
```

**4. Set**

Useful for tracking previously encountered values.

```javascript
if (seen.has(value)) {
  // Delete duplicate
}
```

**5. Structural sharing**

Useful for immutable data structures without modifying existing nodes.

**Senior interview takeaway:** Always clarify whether the requirement is to remove the first occurrence, last occurrence, all occurrences, or duplicates. Also clarify whether node identity must be preserved, whether mutation is allowed, and whether the list is guaranteed to be acyclic. These constraints can change the implementation significantly.
