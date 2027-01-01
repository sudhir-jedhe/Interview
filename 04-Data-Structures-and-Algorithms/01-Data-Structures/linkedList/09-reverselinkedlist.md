Reverse Linked List – JavaScript Code Review
Your implementations use the correct algorithms. You have shown three variations of iterative reversal and one recursive implementation.

The first iterative implementation is my recommendation for interviews because it is explicit, easy to explain, and avoids recursion stack limitations.

One important issue: you declare const reverseLinkedList multiple times in the same scope. JavaScript will throw:
SyntaxError: Identifier 'reverseLinkedList' has already been declared

Use different function names or test each implementation separately.

1. Problem Statement
   Given the head of a singly linked list, reverse the direction of all links and return the new head.
   Input
   1 → 2 → 3 → 4 → 5 → null

Output
5 → 4 → 3 → 2 → 1 → null

Explanation
Each node's next pointer must point to its previous node.

The original head becomes the tail, and the original tail becomes the new head. 2. Approach 1 – Iterative reversal (recommended)
Your first implementation is correct.
function reverseLinkedList(head) {
let prev = null;
let curr = head;

    while (curr !== null) {
        const next = curr.next;

        curr.next = prev;

        prev = curr;
        curr = next;
    }

    return prev;

}

Three pointers:
Pointer Responsibility
prev Previously processed node
curr Current node
next Saves the next unprocessed node
Dry run
Initial list:
1 → 2 → 3 → null

prev = null
curr = 1

Iteration 1

Save next, reverse current link, advance pointers.
null ← 1 2 → 3 → null
prev curr

Iteration 2
null ← 1 ← 2 3 → null
prev curr

Iteration 3
null ← 1 ← 2 ← 3
prev

Reversed
3 → 2 → 1 → null

Why do we need next?
Consider:
curr.next = prev;

This overwrites the original curr.next reference.

Without saving it first:
const next = curr.next;

we would lose access to the remaining nodes.

Complexity

- Time: O(N), each node visited once.
- Auxiliary space: O(1).
- In-place: Yes.

1.  Approach 2 – Recursive reversal
    Your recursive implementation is also correct.
    function reverseLinkedListRecursive(head) {
    if (head === null || head.next === null) {
    return head;
    }

        const newHead = reverseLinkedListRecursive(head.next);

        head.next.next = head;
        head.next = null;

        return newHead;

    }

How recursion works
Input:
1 → 2 → 3 → null

The recursive calls travel to the last node:
reverse(1)
reverse(2)
reverse(3)
return 3

Then the stack unwinds.

At node 2:
head.next.next = head;

Changes:
3 → 2

At node 1:

The same operation changes:
2 → 1

The final result:
3 → 2 → 1 → null

The line:
head.next = null;

is essential. It prevents the old forward link from creating a cycle.

Complexity

- Time: O(N).
- Auxiliary space: O(N), due to the recursion call stack.
- In-place: Yes, the existing nodes are relinked.
  Interview consideration: For a very long linked list, recursion can cause a stack overflow. Prefer the iterative implementation when input size is unknown.

1.  Approach 3 – Array destructuring
    Your third implementation is valid JavaScript.
    function reverseLinkedListDestructuring(head) {
    let node = head;
    let prev = null;

        while (node !== null) {
            [node.next, node, prev] = [
                prev,
                node.next,
                node
            ];
        }

        return prev;

    }

Why does it work?
JavaScript evaluates the right-hand side values before assigning them to the left-hand side targets.

For example:
[a, b] = [b, a];

This swaps two variables.

In your linked-list implementation, the assignments effectively perform three operations:
const next = node.next;

node.next = prev;
prev = node;
node = next;

My recommendation: Use the ordinary temporary variable implementation in interviews. It is easier to debug and explain, and avoids creating a temporary array on each iteration. 5. Approach 4 – Alternative iterative implementation
Your fourth implementation is also correct.
function reverseLinkedListAlternative(list) {
let head = null;
let node = list;

    while (node) {
        const next = node.next;

        node.next = head;
        head = node;
        node = next;
    }

    return head;

}

Here, head represents the reversed portion of the list.

This is logically equivalent to the first iterative approach:
First implementation Fourth implementation
prev head
curr node
next next
prev = curr head = node
curr = next node = next
There is no algorithmic advantage to one over the other. 6. Comparison of approaches
Approach Time Auxiliary space Recommendation
Iterative with three pointers O(N) O(1) Best choice
Recursive O(N) O(N) Useful recursion practice
Array destructuring O(N) O(1) auxiliary Less readable
Alternative iterative O(N) O(1) Equally good
Note: The destructuring version creates a temporary array per iteration, so its actual allocation overhead is higher even though its auxiliary algorithmic space remains O(1). 7. Edge cases to test
// Empty list
reverseLinkedList(null);
// null

// Single node
// 1 → null
// 1 → null

// Two nodes
// 1 → 2 → null
// 2 → 1 → null

// Multiple nodes
// 1 → 2 → 3 → 4 → null
// 4 → 3 → 2 → 1 → null

Complete runnable test
class Node {
constructor(val, next = null) {
this.val = val;
this.next = next;
}
}

function reverseLinkedList(head) {
let prev = null;
let curr = head;

    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    return prev;

}

function fromArray(arr) {
const dummy = new Node(0);
let current = dummy;

    for (const value of arr) {
        current.next = new Node(value);
        current = current.next;
    }

    return dummy.next;

}

function toArray(head) {
const result = [];

    while (head) {
        result.push(head.val);
        head = head.next;
    }

    return result;

}

const input = fromArray([1, 2, 3, 4, 5]);

const reversed = reverseLinkedList(input);

console.log(toArray(reversed));
// [5, 4, 3, 2, 1]

1. Senior-level interview observations
   These are important points interviewers may ask after the basic solution.

Q1. Does this create new nodes?

No. It modifies the existing next pointers. The original node objects are reused.

Q2. Does it modify the original linked list?

Yes. Reversal is in-place.

If another variable references the original head, that variable still points to the original head node, which is now the tail.

Q3. Can you reverse the list twice?

Yes.
const first = reverseLinkedList(head);
const second = reverseLinkedList(first);

The second reversal restores the original order.

Q4. How would you reverse a linked list without modifying the original?

Create new nodes while traversing the original list.
function reverseCopy(head) {
let result = null;

    while (head) {
        result = new Node(head.val, result);
        head = head.next;
    }

    return result;

}

- Time: O(N).
- Auxiliary/output space: O(N).
- Original list remains unchanged.
  Q5. What happens if the linked list contains a cycle?

The ordinary iterative and recursive implementations assume an acyclic list. With a cycle, the iterative implementation may never terminate.

Use Floyd's cycle detection algorithm before reversing if cyclic input is possible. 9. Advanced follow-up questions
Try these next:

1. How would you reverse a linked list between positions left and right?
2. How would you reverse nodes in groups of K?
3. How would you reverse alternate groups of K nodes?
4. How would you reverse a doubly linked list?
5. How would you reverse a circular linked list?
6. How would you reverse a linked list using recursion without a global variable?
7. How would you reverse only the first K nodes?
8. How would you reverse a linked list in pairs (1→2→3→4 becomes 2→1→4→3)?
9. How would you reverse a linked list while preserving the original list?
10. How would you detect and handle a cycle before reversing?
    Interview recommendation: Master the three-pointer iterative technique first. It is one of the most important linked-list patterns because the same pointer manipulation appears in list merging, node deletion, sublist reversal, and group reversal.

# **Reverse Linked List – 10 Advanced JavaScript Variations**

We'll use a singly linked list unless a question specifies otherwise.

First, the common node structure:

```javascript
class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}
```

## **1. Reverse a linked list between positions&#x20;**`left`**&#x20;and&#x20;**`right`

**Problem statement**

Reverse only the nodes between positions `left` and `right` (1-indexed).

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
left = 2
right = 4
```

**Output**

```plaintext
1 → 4 → 3 → 2 → 5
```

**Approach:** Use a dummy node and head-insertion technique.

```javascript
function reverseBetween(head, left, right) {
  if (!head || left === right) return head;

  const dummy = new Node(0, head);
  let prev = dummy;

  // Move to the node before left
  for (let i = 1; i < left; i++) {
    if (!prev.next) return head;
    prev = prev.next;
  }

  let current = prev.next;

  // Move nodes after current to the front of the sublist
  for (let i = 0; i < right - left; i++) {
    if (!current.next) return head;

    const next = current.next;

    current.next = next.next;
    next.next = prev.next;
    prev.next = next;
  }

  return dummy.next;
}
```

**Dry run**

```plaintext
Initial:
1 → 2 → 3 → 4 → 5

Move 3 before 2:
1 → 3 → 2 → 4 → 5

Move 4 before 3:
1 → 4 → 3 → 2 → 5
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Important:** This implementation assumes valid positions. For production code, validate `left >= 1`, `right >= left`, and that `right` does not exceed the list length before modifying the list. Otherwise, an invalid range could leave a partially modified list.

## **2. Reverse nodes in groups of K**

**Problem statement**

Reverse every group of K nodes.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8
K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 6 → 5 → 4 → 7 → 8
```

The remaining group containing fewer than K nodes stays unchanged.

**Implementation**

```javascript
function reverseKGroup(head, k) {
  if (!head || k <= 1) return head;

  const dummy = new Node(0, head);
  let groupPrev = dummy;

  while (true) {
    let kth = groupPrev;

    // Check whether a complete group exists
    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    if (!kth) break;

    const groupNext = kth.next;

    let prev = groupNext;
    let curr = groupPrev.next;

    // Reverse the group
    while (curr !== groupNext) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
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
1 → 2 → 3 → 4 → 5 → 6 → 7

K = 3

3 → 2 → 1 → 6 → 5 → 4 → 7
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Interview point:** The key is checking whether a complete group exists before reversing it.

## **3. Reverse alternate groups of K nodes**

**Problem statement**

Reverse one group of K nodes, skip the next K nodes, and repeat.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9
K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 4 → 5 → 6 → 9 → 8 → 7
```

**Implementation**

```javascript
function reverseAlternateKGroup(head, k) {
  if (!head || k <= 1) return head;

  let current = head;
  let prev = null;
  let shouldReverse = true;

  while (current) {
    if (shouldReverse) {
      const groupTail = current;
      let prevNode = null;
      let count = 0;

      while (current && count < k) {
        const next = current.next;

        current.next = prevNode;
        prevNode = current;
        current = next;

        count++;
      }

      groupTail.next = current;

      if (!prev) {
        head = prevNode;
      } else {
        prev.next = prevNode;
      }

      prev = groupTail;
    } else {
      // Skip the next K nodes
      let count = 0;

      while (current && count < k) {
        prev = current;
        current = current.next;
        count++;
      }
    }

    shouldReverse = !shouldReverse;
  }

  return head;
}
```

**Dry run**

```plaintext
Original:
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9

Reverse first 3:
3 → 2 → 1

Skip next 3:
4 → 5 → 6

Reverse next 3:
9 → 8 → 7

Final:
3 → 2 → 1 → 4 → 5 → 6 → 9 → 8 → 7
```

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

## **4. Reverse a doubly linked list**

**Problem statement**

Each node has both `next` and `prev` pointers. Reverse the list while maintaining both links.

**Input**

```plaintext
null ← 1 ⇄ 2 ⇄ 3 → null
```

**Output**

```plaintext
null ← 3 ⇄ 2 ⇄ 1 → null
```

**Implementation**

```javascript
class DoublyNode {
  constructor(val, next = null, prev = null) {
    this.val = val;
    this.next = next;
    this.prev = prev;
  }
}

function reverseDoublyLinkedList(head) {
  let current = head;
  let newHead = null;

  while (current) {
    const next = current.next;

    // Swap the two links
    current.next = current.prev;
    current.prev = next;

    newHead = current;
    current = next;
  }

  return newHead;
}
```

**How it works:**

For each node, swap `next` and `prev`.

```plaintext
Before:
1.next = 2
1.prev = null

After:
1.next = null
1.prev = 2
```

At the end, `newHead` points to the original tail.

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

**Important:** Save the original `next` before swapping. Otherwise, traversal would follow the reversed link.

## **5. Reverse a circular linked list**

**Problem statement**

Reverse a circular singly linked list while keeping its circular property.

**Input**

```plaintext
1 → 2 → 3 → 4
↑           |
└───────────┘
```

**Output**

```plaintext
4 → 3 → 2 → 1
↑           |
└───────────┘
```

**Implementation**

```javascript
function reverseCircularList(head) {
  if (!head || head.next === head) {
    return head;
  }

  // Find the original tail
  let tail = head;

  while (tail.next !== head) {
    tail = tail.next;
  }

  let prev = tail;
  let current = head;

  do {
    const next = current.next;

    current.next = prev;

    prev = current;
    current = next;
  } while (current !== head);

  return prev;
}
```

**Dry run**

Original:

```plaintext
1 → 2 → 3 → 1
```

Initially, `prev` is the original tail (`3`).

After reversing:

```plaintext
3 → 2 → 1 → 3
```

The circular connection is preserved.

**Why use&#x20;**`do...while`**?**

A circular list has no `null` termination. We stop when we return to the original head.

**Complexity**

- Time: O(N), including tail discovery.
- Auxiliary space: O(1).

## **6. Reverse a linked list using recursion without a global variable**

You already implemented the standard recursive approach in your original code. Here is another version that explicitly passes the previous node as an argument.

**Implementation**

```javascript
function reverseRecursive(head, prev = null) {
  if (!head) {
    return prev;
  }

  const next = head.next;

  head.next = prev;

  return reverseRecursive(next, head);
}
```

**Example**

```javascript
const head = new Node(1, new Node(2, new Node(3)));

const reversed = reverseRecursive(head);
```

Output:

```plaintext
3 → 2 → 1 → null
```

**How it works**

The recursive call carries two pieces of information:

- `head`: current node.
- `prev`: already reversed portion.

```plaintext
reverse(1, null)
reverse(2, 1)
reverse(3, 2)
reverse(null, 3)
```

The base case returns `3`, the new head.

**Complexity**

- Time: O(N).
- Auxiliary space: O(N), due to recursion.

**Interview point:** JavaScript does not guarantee tail-call optimization, so this recursive version can still overflow the call stack for large lists.

## **7. Reverse only the first K nodes**

**Problem statement**

Reverse the first K nodes and leave the remaining nodes unchanged.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 4 → 5
```

**Implementation**

```javascript
function reverseFirstK(head, k) {
  if (!head || k <= 1) {
    return head;
  }

  let prev = null;
  let current = head;
  let count = 0;

  while (current && count < k) {
    const next = current.next;

    current.next = prev;
    prev = current;
    current = next;

    count++;
  }

  // Original head becomes the tail
  head.next = current;

  return prev;
}
```

**Dry run**

```plaintext
Original:
1 → 2 → 3 → 4 → 5

Reverse first 3:
3 → 2 → 1

Attach remaining:
3 → 2 → 1 → 4 → 5
```

If K is greater than the list length, this implementation reverses the entire list.

**Complexity**

- Time: O(min(N, K)).
- Auxiliary space: O(1).

## **8. Reverse a linked list in pairs**

**Problem statement**

Swap every two adjacent nodes by changing their links.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
```

**Output**

```plaintext
2 → 1 → 4 → 3 → 5
```

The last node remains unchanged if the number of nodes is odd.

**Implementation**

```javascript
function swapPairs(head) {
  const dummy = new Node(0, head);
  let prev = dummy;

  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = first.next;

    // Reverse the pair
    first.next = second.next;
    second.next = first;
    prev.next = second;

    // Move to the next pair
    prev = first;
  }

  return dummy.next;
}
```

**Dry run**

```plaintext
Initial:
1 → 2 → 3 → 4 → 5

First pair:
2 → 1 → 3 → 4 → 5

Second pair:
2 → 1 → 4 → 3 → 5
```

**Why use a dummy node?**

The first pair changes the head. The dummy node makes this case easier to handle without separate head logic.

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).

## **9. Reverse a linked list while preserving the original**

**Problem statement**

Return a reversed copy without modifying the original linked list.

**Input**

```plaintext
Original:
1 → 2 → 3 → null
```

**Output**

```plaintext
Original:
1 → 2 → 3 → null

New list:
3 → 2 → 1 → null
```

**Implementation**

```javascript
function reverseCopy(head) {
  let reversed = null;

  while (head) {
    reversed = new Node(head.val, reversed);
    head = head.next;
  }

  return reversed;
}
```

**How it works**

Each original value is copied into a new node at the front of the new list.

```plaintext
Read 1: 1 → null

Read 2: 2 → 1 → null

Read 3: 3 → 2 → 1 → null
```

**Complexity**

- Time: O(N).
- Auxiliary/output space: O(N).
- Original list: unchanged.

**Important distinction:**

| Operation         | Existing nodes reused? | Original modified? |
| ----------------- | ---------------------- | ------------------ |
| In-place reversal | Yes                    | Yes                |
| Copy reversal     | No                     | No                 |

This is useful when implementing immutable data structures or when multiple consumers need the original list.

If nodes contain nested object values, this implementation copies the value references, not deeply cloned objects.

## **10. Detect and handle a cycle before reversing**

**Problem statement**

Consider a linked list containing a cycle:

```plaintext
1 → 2 → 3 → 4
        ↑     |
        └─────┘
```

The normal reversal algorithm expects the list to end with `null`.

If a cycle exists, the traversal may never terminate.

### **Step 1: Detect a cycle using Floyd's algorithm**

Use slow and fast pointers:

```javascript
function detectCycleStart(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      break;
    }
  }

  // No cycle
  if (!fast || !fast.next) {
    return null;
  }

  // Find the cycle entry
  slow = head;

  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow;
}
```

This returns the node where the cycle begins, or `null` if there is no cycle.

### **Step 2: Remove the cycle**

```javascript
function removeCycle(head) {
  const cycleStart = detectCycleStart(head);

  if (!cycleStart) {
    return head;
  }

  let current = cycleStart;

  // Find the last node inside the cycle
  while (current.next !== cycleStart) {
    current = current.next;
  }

  current.next = null;

  return head;
}
```

### **Step 3: Reverse the resulting linear list**

```javascript
function reverseSafe(head) {
  removeCycle(head);

  let prev = null;
  let current = head;

  while (current) {
    const next = current.next;

    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}
```

**Complexity**

- Cycle detection: O(N).
- Cycle removal: O(N) worst case.
- Reversal: O(N).
- Total time: O(N).
- Auxiliary space: O(1).

**Important interview distinction:**

There are two different requirements:

1. Reverse a circular linked list while preserving circularity (question 5).
2. Remove an arbitrary cycle and then reverse the resulting linear list (question 10).

Do not accidentally treat these as the same operation.

## **11. Comparison of all 10 variations**

| Problem                      | Time        | Auxiliary space |
| ---------------------------- | ----------- | --------------- |
| Reverse between positions    | O(N)        | O(1)            |
| Reverse groups of K          | O(N)        | O(1)            |
| Reverse alternate groups     | O(N)        | O(1)            |
| Reverse doubly linked list   | O(N)        | O(1)            |
| Reverse circular linked list | O(N)        | O(1)            |
| Recursive reversal           | O(N)        | O(N)            |
| Reverse first K nodes        | O(min(N,K)) | O(1)            |
| Reverse pairs                | O(N)        | O(1)            |
| Immutable reversal           | O(N)        | O(N) output     |
| Detect cycle and reverse     | O(N)        | O(1)            |

## **12. Additional edge cases interviewers expect**

- Empty list.
- Single-node list.
- Two-node list.
- Odd number of nodes.
- Even number of nodes.
- K = 1.
- K greater than list length.
- Invalid left/right positions.
- Cycle beginning at the head.
- Cycle beginning in the middle.
- Circular list containing only one node.
- Original node references retained elsewhere.

One correction worth remembering for question 1: validate the requested range before changing any links. That way, invalid input cannot leave the original list partially reversed.

## **13. Practice progression**

I recommend mastering these in this order:

1. Reverse entire linked list.
2. Reverse first K nodes.
3. Reverse between positions.
4. Swap nodes in pairs.
5. Reverse K groups.
6. Reverse alternate K groups.
7. Reverse doubly linked list.
8. Reverse circular linked list.
9. Recursive reversal.
10. Cycle detection and safe reversal.

**Most important pattern:** Save the next node before changing a link. Nearly every in-place linked-list reversal problem builds on this technique.

# **Linked List Reversal – 10 Interview Problems with Solutions**

Here is a consolidated JavaScript practice guide covering all 10 problems, with problem statements, examples, implementations, dry runs, and complexity.

## **Common Node Classes**

```javascript
class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

class DoublyNode {
  constructor(val, next = null, prev = null) {
    this.val = val;
    this.next = next;
    this.prev = prev;
  }
}
```

## **1. Reverse entire linked list**

Fundamental pattern

**Problem:** Reverse all nodes in a singly linked list.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → null
```

**Output**

```plaintext
5 → 4 → 3 → 2 → 1 → null
```

**Implementation**

```javascript
function reverseLinkedList(head) {
  let prev = null;
  let current = head;

  while (current) {
    const next = current.next;

    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}
```

**Dry run**

```plaintext
Initial:  1 → 2 → 3 → null

Step 1:   null ← 1    2 → 3
Step 2:   null ← 1 ← 2    3
Step 3:   null ← 1 ← 2 ← 3

Result:   3 → 2 → 1 → null
```

**Complexity:** Time O(N), auxiliary space O(1).

## **2. Reverse first K nodes**

**Problem:** Reverse the first K nodes and keep the remaining nodes unchanged.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 4 → 5
```

**Implementation**

```javascript
function reverseFirstK(head, k) {
  if (!head || k <= 1) return head;

  let prev = null;
  let current = head;
  let count = 0;

  while (current && count < k) {
    const next = current.next;

    current.next = prev;
    prev = current;
    current = next;

    count++;
  }

  head.next = current;

  return prev;
}
```

**Dry run**

```plaintext
1 → 2 → 3 → 4 → 5

Reverse:
3 → 2 → 1

Attach remaining:
3 → 2 → 1 → 4 → 5
```

**Complexity:** Time O(min(N,K)), auxiliary space O(1).

## **3. Reverse between positions**

**Problem:** Reverse nodes from position `left` to `right` (1-indexed).

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
left = 2
right = 4
```

**Output**

```plaintext
1 → 4 → 3 → 2 → 5
```

**Implementation**

```javascript
function reverseBetween(head, left, right) {
  if (left < 1 || right < left) {
    throw new RangeError("Invalid positions");
  }

  const dummy = new Node(0, head);
  let prev = dummy;

  for (let i = 1; i < left; i++) {
    if (!prev.next) {
      throw new RangeError("Position exceeds list length");
    }

    prev = prev.next;
  }

  let current = prev.next;

  if (!current) {
    throw new RangeError("Position exceeds list length");
  }

  for (let i = 0; i < right - left; i++) {
    if (!current.next) {
      throw new RangeError("Position exceeds list length");
    }

    const next = current.next;

    current.next = next.next;
    next.next = prev.next;
    prev.next = next;
  }

  return dummy.next;
}
```

**Dry run**

```plaintext
1 → 2 → 3 → 4 → 5

Move 3 before 2:
1 → 3 → 2 → 4 → 5

Move 4 before 3:
1 → 4 → 3 → 2 → 5
```

**Complexity:** Time O(N), auxiliary space O(1).

The dummy node simplifies reversing from position 1.

## **4. Swap nodes in pairs**

**Problem:** Swap every two adjacent nodes without changing their values.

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

**Dry run**

```plaintext
1 → 2 → 3 → 4 → 5

Swap 1 and 2:
2 → 1 → 3 → 4 → 5

Swap 3 and 4:
2 → 1 → 4 → 3 → 5
```

**Complexity:** Time O(N), auxiliary space O(1).

## **5. Reverse nodes in groups of K**

**Problem:** Reverse every complete group of K nodes. Leave an incomplete final group unchanged.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7
K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 6 → 5 → 4 → 7
```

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
1 → 2 → 3 → 4 → 5 → 6 → 7

Group 1:
3 → 2 → 1

Group 2:
6 → 5 → 4

Remaining:
7

Result:
3 → 2 → 1 → 6 → 5 → 4 → 7
```

**Complexity:** Time O(N), auxiliary space O(1).

## **6. Reverse alternate groups of K**

**Problem:** Reverse the first K nodes, skip the next K nodes, and repeat.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9
K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 4 → 5 → 6 → 9 → 8 → 7
```

**Implementation**

```javascript
function reverseAlternateKGroup(head, k) {
  if (!Number.isInteger(k) || k < 1) {
    throw new RangeError("K must be a positive integer");
  }

  if (!head || k === 1) return head;

  let current = head;
  let prev = null;
  let reverse = true;

  while (current) {
    if (reverse) {
      const groupTail = current;
      let groupPrev = null;
      let count = 0;

      while (current && count < k) {
        const next = current.next;

        current.next = groupPrev;
        groupPrev = current;
        current = next;

        count++;
      }

      groupTail.next = current;

      if (prev) {
        prev.next = groupPrev;
      } else {
        head = groupPrev;
      }

      prev = groupTail;
    } else {
      let count = 0;

      while (current && count < k) {
        prev = current;
        current = current.next;
        count++;
      }
    }

    reverse = !reverse;
  }

  return head;
}
```

**Dry run**

```plaintext
Original:
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9

Reverse first 3:
3 → 2 → 1

Skip next 3:
4 → 5 → 6

Reverse next 3:
9 → 8 → 7

Final:
3 → 2 → 1 → 4 → 5 → 6 → 9 → 8 → 7
```

**Complexity:** Time O(N), auxiliary space O(1).

## **7. Reverse doubly linked list**

**Problem:** Reverse a doubly linked list by swapping each node's `next` and `prev` pointers.

**Input**

```plaintext
null ← 1 ⇄ 2 ⇄ 3 → null
```

**Output**

```plaintext
null ← 3 ⇄ 2 ⇄ 1 → null
```

**Implementation**

```javascript
function reverseDoublyLinkedList(head) {
  let current = head;
  let newHead = null;

  while (current) {
    const next = current.next;

    current.next = current.prev;
    current.prev = next;

    newHead = current;
    current = next;
  }

  return newHead;
}
```

**Dry run**

```plaintext
Original:

1.next = 2
1.prev = null

After swap:

1.next = null
1.prev = 2
```

Continue until the original tail becomes the new head.

**Complexity:** Time O(N), auxiliary space O(1).

## **8. Reverse circular linked list**

**Problem:** Reverse a circular singly linked list while maintaining its circular connection.

**Input**

```plaintext
1 → 2 → 3 → 4
↑           |
└───────────┘
```

**Output**

```plaintext
4 → 3 → 2 → 1
↑           |
└───────────┘
```

**Implementation**

```javascript
function reverseCircularList(head) {
  if (!head || head.next === head) {
    return head;
  }

  let tail = head;

  while (tail.next !== head) {
    tail = tail.next;
  }

  let prev = tail;
  let current = head;

  do {
    const next = current.next;

    current.next = prev;
    prev = current;
    current = next;
  } while (current !== head);

  return prev;
}
```

**Dry run**

```plaintext
Original:
1 → 2 → 3 → 4 → 1

Reversed:
4 → 3 → 2 → 1 → 4
```

**Complexity:** Time O(N), auxiliary space O(1).

## **9. Recursive reversal**

**Problem:** Reverse a singly linked list using recursion without a global variable.

**Input**

```plaintext
1 → 2 → 3 → null
```

**Output**

```plaintext
3 → 2 → 1 → null
```

**Implementation**

```javascript
function reverseRecursive(head, prev = null) {
  if (!head) {
    return prev;
  }

  const next = head.next;

  head.next = prev;

  return reverseRecursive(next, head);
}
```

**Dry run**

```plaintext
reverse(1, null)
    reverse(2, 1)
        reverse(3, 2)
            reverse(null, 3)

Return 3
```

**Complexity:** Time O(N), auxiliary space O(N).

JavaScript does not guarantee tail-call optimization, so recursion may overflow for large lists.

## **10. Cycle detection and safe reversal**

**Problem:** Detect a cycle, remove it if present, and reverse the resulting linear list.

### **Step 1: Detect cycle**

```javascript
function detectCycleStart(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      break;
    }
  }

  if (!fast || !fast.next) {
    return null;
  }

  slow = head;

  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow;
}
```

### **Step 2: Remove cycle**

```javascript
function removeCycle(head) {
  const cycleStart = detectCycleStart(head);

  if (!cycleStart) return head;

  let current = cycleStart;

  while (current.next !== cycleStart) {
    current = current.next;
  }

  current.next = null;

  return head;
}
```

### **Step 3: Reverse safely**

```javascript
function reverseSafe(head) {
  removeCycle(head);

  let prev = null;
  let current = head;

  while (current) {
    const next = current.next;

    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}
```

**Example**

```plaintext
Input:
1 → 2 → 3 → 4
        ↑     |
        └─────┘

Remove cycle:
1 → 2 → 3 → 4 → null

Reverse:
4 → 3 → 2 → 1 → null
```

**Complexity:** Time O(N), auxiliary space O(1).

# **11. Complexity comparison**

| #   | Problem                      | Time        | Auxiliary space |
| --- | ---------------------------- | ----------- | --------------- |
| 1   | Reverse entire list          | O(N)        | O(1)            |
| 2   | Reverse first K              | O(min(N,K)) | O(1)            |
| 3   | Reverse between positions    | O(N)        | O(1)            |
| 4   | Swap pairs                   | O(N)        | O(1)            |
| 5   | Reverse K groups             | O(N)        | O(1)            |
| 6   | Reverse alternate K groups   | O(N)        | O(1)            |
| 7   | Reverse doubly list          | O(N)        | O(1)            |
| 8   | Reverse circular list        | O(N)        | O(1)            |
| 9   | Recursive reversal           | O(N)        | O(N)            |
| 10  | Cycle detection and reversal | O(N)        | O(1)            |

# **12. Interview practice checklist**

**Practice progress**

# **0/10**

1\. Reverse entire linked list

2\. Reverse first K nodes

3\. Reverse between positions

4\. Swap nodes in pairs

5\. Reverse nodes in K groups

6\. Reverse alternate K groups

7\. Reverse doubly linked list

8\. Reverse circular linked list

9\. Recursive reversal

10\. Cycle detection and safe reversal

Reset progress

## **13. Five concepts to remember for senior interviews**

1. **Pointer preservation:** Save `next` before changing `current.next`.
2. **Dummy node:** Simplifies operations that might change the head.
3. **Group boundaries:** Always identify the node before and after the group.
4. **Node identity:** Relinking nodes is different from swapping their values.
5. **Input assumptions:** Validate K, positions, and cycles before performing operations when required.

The most valuable pattern to master is:

```javascript
const next = current.next;
current.next = prev;
prev = current;
current = next;
```

This four-line pointer transformation is the foundation for almost every in-place linked-list reversal problem.
