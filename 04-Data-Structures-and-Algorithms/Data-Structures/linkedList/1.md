# **15 LeetCode Linked List Problems – JavaScript Solutions**

Below are JavaScript solutions for all 15 problems, using the standard LeetCode function signatures. Each solution includes the key approach and time/space complexity.

**Reset progress:** All 15 problems are marked as not started.

## **Common linked list structures**

Use these structures when testing locally. LeetCode provides them automatically, so you don't need to define them when submitting.

```javascript
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class Node {
  constructor(val, next = null, random = null) {
    this.val = val;
    this.next = next;
    this.random = random;
  }
}
```

## **1. #206 – Reverse Linked List**

**Approach:** Three pointers – `prev`, `current`, and `next`.

```javascript
var reverseList = function(head) {
  let prev = null;
  let current = head;

  while (current !== null) {
    const next = current.next;

    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
};
```

**Example:** `1 → 2 → 3 → 4 → 5` becomes `5 → 4 → 3 → 2 → 1`.

- Time: O(n)
- Space: O(1)

Interview point: Save the next node before changing current.next, otherwise the remaining list becomes inaccessible.

## **2. #21 – Merge Two Sorted Lists**

**Approach:** Two pointers and a dummy node.

```javascript
var mergeTwoLists = function(list1, list2) {
  const dummy = new ListNode(-1);
  let current = dummy;

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  current.next = list1 || list2;

  return dummy.next;
};
```

- Time: O(m + n)
- Space: O(1)

**Interview point:** Reuses existing nodes instead of creating a new node for every element.

## **3. #141 – Linked List Cycle**

**Approach:** Floyd's slow and fast pointer algorithm.

```javascript
var hasCycle = function(head) {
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
};
```

- Time: O(n)
- Space: O(1)

**Interview point:** If a cycle exists, the fast pointer eventually catches the slow pointer.

## **4. #876 – Middle of the Linked List**

**Approach:** Slow pointer moves one step; fast pointer moves two steps.

```javascript
var middleNode = function(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
};
```

- Time: O(n)
- Space: O(1)

**Interview point:** For an even-length list, this returns the second middle node.

## **5. #19 – Remove Nth Node From End of List**

**Approach:** Dummy node and two pointers with an `n`-node gap.

```javascript
var removeNthFromEnd = function(head, n) {
  const dummy = new ListNode(0, head);

  let fast = dummy;
  let slow = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast.next;
  }

  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;

  return dummy.next;
};
```

- Time: O(n)
- Space: O(1)

**Interview point:** The dummy node handles removing the head without a separate condition.

## **6. #160 – Intersection of Two Linked Lists**

**Approach:** Pointer switching.

```javascript
var getIntersectionNode = function(headA, headB) {
  let a = headA;
  let b = headB;

  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }

  return a;
};
```

- Time: O(m + n)
- Space: O(1)

**Interview point:** Both pointers travel the same combined distance. Compare node references, not node values.

## **7. #234 – Palindrome Linked List**

**Approach:** Find middle, reverse second half, compare both halves.

```javascript
var isPalindrome = function(head) {
  if (!head || !head.next) return true;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Skip the middle node for odd-length lists.
  if (fast) {
    slow = slow.next;
  }

  // Reverse the second half.
  let prev = null;
  let current = slow;

  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  // Compare both halves.
  let left = head;
  let right = prev;

  while (right) {
    if (left.val !== right.val) {
      return false;
    }

    left = left.next;
    right = right.next;
  }

  return true;
};
```

- Time: O(n)
- Space: O(1)

**Interview point:** This modifies the list while checking. If the original list must remain unchanged, restore the second half before returning.

## **8. #2 – Add Two Numbers**

**Approach:** Digit-by-digit addition with carry.

```javascript
var addTwoNumbers = function(l1, l2) {
  const dummy = new ListNode(0);
  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const sum =
      (l1 ? l1.val : 0) +
      (l2 ? l2.val : 0) +
      carry;

    carry = Math.floor(sum / 10);

    current.next = new ListNode(sum % 10);
    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
};
```

**Example:**

```plaintext
l1 = 2 → 4 → 3
l2 = 5 → 6 → 4

Output = 7 → 0 → 8
```

- Time: O(max(m, n))
- Space: O(max(m, n)) for the result list.

**Interview point:** The digits are stored in reverse order, so addition starts at the least significant digit.

## **9. #24 – Swap Nodes in Pairs**

**Approach:** Dummy node and pointer rewiring.

```javascript
var swapPairs = function(head) {
  const dummy = new ListNode(0, head);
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
};
```

**Example:**

```plaintext
Input:  1 → 2 → 3 → 4
Output: 2 → 1 → 4 → 3
```

- Time: O(n)
- Space: O(1)

**Interview point:** Swap links rather than swapping node values.

## **10. #92 – Reverse Linked List II**

**Approach:** Reverse only the section between positions `left` and `right`.

```javascript
var reverseBetween = function(head, left, right) {
  if (!head || left === right) return head;

  const dummy = new ListNode(0, head);
  let prev = dummy;

  // Move to the node before left.
  for (let i = 1; i < left; i++) {
    prev = prev.next;
  }

  let current = prev.next;

  // Reverse the selected section.
  for (let i = 0; i < right - left; i++) {
    const next = current.next;

    current.next = next.next;
    next.next = prev.next;
    prev.next = next;
  }

  return dummy.next;
};
```

**Example:**

```plaintext
Input:  1 → 2 → 3 → 4 → 5
left = 2, right = 4

Output: 1 → 4 → 3 → 2 → 5
```

- Time: O(n)
- Space: O(1)

**Interview point:** This technique is called head insertion within a sublist.

## **11. #61 – Rotate List**

**Approach:** Calculate length, connect tail to head, then break at the new tail.

```javascript
var rotateRight = function(head, k) {
  if (!head || !head.next || k === 0) {
    return head;
  }

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k = k % length;

  if (k === 0) return head;

  // Temporarily create a circular list.
  tail.next = head;

  let stepsToNewTail = length - k;
  let newTail = tail;

  while (stepsToNewTail > 0) {
    newTail = newTail.next;
    stepsToNewTail--;
  }

  const newHead = newTail.next;
  newTail.next = null;

  return newHead;
};
```

**Example:**

```plaintext
Input:  1 → 2 → 3 → 4 → 5, k = 2
Output: 4 → 5 → 1 → 2 → 3
```

- Time: O(n)
- Space: O(1)

**Interview point:** Use `k % length` to avoid unnecessary rotations.

## **12. #25 – Reverse Nodes in k-Group**

**Approach:** Check whether a complete group exists, then reverse it.

```javascript
var reverseKGroup = function(head, k) {
  if (!head || k === 1) return head;

  const dummy = new ListNode(0, head);
  let groupPrev = dummy;

  while (true) {
    let kth = groupPrev;

    // Find the kth node.
    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    // Not enough nodes for a complete group.
    if (!kth) break;

    const groupNext = kth.next;

    // Reverse the current group.
    let prev = groupNext;
    let current = groupPrev.next;

    while (current !== groupNext) {
      const next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    // Reconnect the reversed group.
    const oldGroupStart = groupPrev.next;
    groupPrev.next = kth;
    groupPrev = oldGroupStart;
  }

  return dummy.next;
};
```

**Example:**

```plaintext
Input:  1 → 2 → 3 → 4 → 5, k = 2
Output: 2 → 1 → 4 → 3 → 5
```

- Time: O(n)
- Space: O(1)

**Interview point:** Leave the final group unchanged if it contains fewer than `k` nodes.

## **13. #23 – Merge k Sorted Lists**

**Approach:** Divide and conquer. Merge lists in pairs until one remains.

```javascript
var mergeKLists = function(lists) {
  if (!lists.length) return null;

  function mergeTwoLists(a, b) {
    const dummy = new ListNode(0);
    let current = dummy;

    while (a && b) {
      if (a.val <= b.val) {
        current.next = a;
        a = a.next;
      } else {
        current.next = b;
        b = b.next;
      }

      current = current.next;
    }

    current.next = a || b;

    return dummy.next;
  }

  let interval = 1;

  while (interval < lists.length) {
    for (
      let i = 0;
      i + interval < lists.length;
      i += interval * 2
    ) {
      lists[i] = mergeTwoLists(
        lists[i],
        lists[i + interval]
      );
    }

    interval *= 2;
  }

  return lists[0];
};
```

- Time: O(N log k), where N is the total number of nodes and k is the number of lists.
- Auxiliary space: O(1), excluding the existing input lists.

**Interview point:** Pairwise merging avoids repeatedly scanning all lists to find the smallest node.

## **14. #138 – Copy List with Random Pointer**

**Approach:** HashMap to map original nodes to cloned nodes.

```javascript
var copyRandomList = function(head) {
  if (!head) return null;

  const map = new Map();

  let current = head;

  // First pass: create cloned nodes.
  while (current) {
    map.set(current, new Node(current.val));
    current = current.next;
  }

  // Second pass: connect next and random pointers.
  current = head;

  while (current) {
    const clonedNode = map.get(current);

    clonedNode.next = current.next
      ? map.get(current.next)
      : null;

    clonedNode.random = current.random
      ? map.get(current.random)
      : null;

    current = current.next;
  }

  return map.get(head);
};
```

- Time: O(n)
- Space: O(n)

**Interview point:** Use original node references as Map keys, not node values, because different nodes can have identical values.

## **15. #146 – LRU Cache**

**Approach:** HashMap + doubly linked list.

- Map provides O(1) lookup.
- Doubly linked list maintains usage order.
- Most recently used node goes near the head.
- Least recently used node stays near the tail.

```javascript
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

var LRUCache = function(capacity) {
  this.capacity = capacity;
  this.cache = new Map();

  this.head = new Node(0, 0);
  this.tail = new Node(0, 0);

  this.head.next = this.tail;
  this.tail.prev = this.head;
};

LRUCache.prototype.remove = function(node) {
  node.prev.next = node.next;
  node.next.prev = node.prev;
};

LRUCache.prototype.insertAtHead = function(node) {
  node.next = this.head.next;
  node.prev = this.head;

  this.head.next.prev = node;
  this.head.next = node;
};

LRUCache.prototype.get = function(key) {
  if (!this.cache.has(key)) {
    return -1;
  }

  const node = this.cache.get(key);

  this.remove(node);
  this.insertAtHead(node);

  return node.value;
};

LRUCache.prototype.put = function(key, value) {
  if (this.cache.has(key)) {
    const existingNode = this.cache.get(key);

    this.remove(existingNode);
    this.cache.delete(key);
  }

  const newNode = new Node(key, value);

  this.cache.set(key, newNode);
  this.insertAtHead(newNode);

  if (this.cache.size > this.capacity) {
    const lruNode = this.tail.prev;

    this.remove(lruNode);
    this.cache.delete(lruNode.key);
  }
};
```

- `get()`: O(1)
- `put()`: O(1)
- Space: O(capacity)

**Interview point:** A singly linked list is not sufficient for O(1) deletion of an arbitrary node. A doubly linked list provides direct access to both neighboring nodes.

# **Complexity summary**

| #   | Problem                  | Time               | Auxiliary space    |
| --- | ------------------------ | ------------------ | ------------------ |
| 206 | Reverse Linked List      | O(n)               | O(1)               |
| 21  | Merge Two Sorted Lists   | O(m+n)             | O(1)               |
| 141 | Linked List Cycle        | O(n)               | O(1)               |
| 876 | Middle of Linked List    | O(n)               | O(1)               |
| 19  | Remove Nth From End      | O(n)               | O(1)               |
| 160 | Intersection             | O(m+n)             | O(1)               |
| 234 | Palindrome               | O(n)               | O(1)               |
| 2   | Add Two Numbers          | O(max(m,n))        | O(max(m,n)) result |
| 24  | Swap Nodes in Pairs      | O(n)               | O(1)               |
| 92  | Reverse Linked List II   | O(n)               | O(1)               |
| 61  | Rotate List              | O(n)               | O(1)               |
| 25  | Reverse Nodes in k-Group | O(n)               | O(1)               |
| 23  | Merge k Sorted Lists     | O(N log k)         | O(1)               |
| 138 | Copy Random Pointer      | O(n)               | O(n)               |
| 146 | LRU Cache                | O(1) per operation | O(capacity)        |

# **Practice progress – reset**

**Your practice checklist**

# **0/15**

**#206** – Reverse Linked List

**#21** – Merge Two Sorted Lists

**#141** – Linked List Cycle

**#876** – Middle of the Linked List

**#19** – Remove Nth Node From End

**#160** – Intersection of Two Linked Lists

**#234** – Palindrome Linked List

**#2** – Add Two Numbers

**#24** – Swap Nodes in Pairs

**#92** – Reverse Linked List II

**#61** – Rotate List

**#25** – Reverse Nodes in k-Group

**#23** – Merge k Sorted Lists

**#138** – Copy List with Random Pointer

**#146** – LRU Cache

Reset progress

**Senior interview recommendation:** Focus especially on #19, #160, #234, #92, #25, #23, #138, and #146. These test pointer manipulation, edge cases, and data-structure design.
