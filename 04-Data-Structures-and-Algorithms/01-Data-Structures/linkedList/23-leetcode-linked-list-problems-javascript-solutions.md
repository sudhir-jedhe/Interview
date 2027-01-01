# **Review: 15 LeetCode Linked List Problems – JavaScript**

Your collection covers the most important linked-list interview patterns. Most of the implementations are correct for LeetCode's stated constraints.

However, there are a few important improvements, particularly around **restoring modified lists, input validation, node identity, and testing all solutions together**.

I'll review the implementations and highlight the corrections worth making.

## **1. Overall code review**

Mostly correct

| #   | Problem                  | Review            | Important observation             |
| --- | ------------------------ | ----------------- | --------------------------------- |
| 206 | Reverse Linked List      | Correct           | Standard iterative solution       |
| 21  | Merge Two Sorted Lists   | Correct           | Reuses existing nodes             |
| 141 | Linked List Cycle        | Correct           | Floyd's algorithm                 |
| 876 | Middle of Linked List    | Correct           | Returns second middle             |
| 19  | Remove Nth From End      | Needs validation  | Assumes valid `n`                 |
| 160 | Intersection             | Correct           | Compares references               |
| 234 | Palindrome               | Needs improvement | Does not restore original list    |
| 2   | Add Two Numbers          | Correct           | Creates a new result list         |
| 24  | Swap Nodes in Pairs      | Correct           | Correct pointer rewiring          |
| 92  | Reverse Linked List II   | Correct           | Assumes valid positions           |
| 61  | Rotate List              | Correct           | Assumes nonnegative `k`           |
| 25  | Reverse Nodes in k-Group | Correct           | Assumes `k >= 1`                  |
| 23  | Merge k Sorted Lists     | Correct           | Modifies input array              |
| 138 | Copy Random Pointer      | Correct           | Map preserves node identity       |
| 146 | LRU Cache                | Correct           | Standard Map + doubly linked list |

## **2. Important corrections**

### **#19 – Remove Nth Node From End**

Your solution assumes that `n` is valid and does not exceed the list length.

A defensive implementation:

```javascript
var removeNthFromEnd = function (head, n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new RangeError("n must be a positive integer");
  }

  const dummy = new ListNode(0, head);

  let fast = dummy;
  let slow = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast.next;

    if (!fast) {
      throw new RangeError("n exceeds list length");
    }
  }

  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;

  return dummy.next;
};
```

Complexity: O(N) time, O(1) auxiliary space.

### **#234 – Palindrome Linked List**

This is the most important correction in your collection.

Your solution reverses the second half but never restores it.

For example:

```plaintext
Original:
1 → 2 → 2 → 1

After reversing the second half:
1 → 2 → 1 → 2
```

The palindrome check works, but the original list structure is modified.

If the interviewer asks you to preserve the original linked list, restore the second half.

**Improved implementation:**

```javascript
var isPalindrome = function (head) {
  if (!head || !head.next) return true;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  if (fast) {
    slow = slow.next;
  }

  // Reverse second half.
  let prev = null;
  let current = slow;

  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  const secondHalf = prev;

  let left = head;
  let right = secondHalf;
  let result = true;

  while (right) {
    if (left.val !== right.val) {
      result = false;
      break;
    }

    left = left.next;
    right = right.next;
  }

  // Restore the original second half.
  current = secondHalf;
  prev = null;

  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return result;
};
```

Complexity:

- Time: O(N), with a constant number of passes.
- Auxiliary space: O(1).
- Original list structure is restored.

**Interview point:** Restoring the list is especially important when the input structure is shared with other parts of an application.

### **#23 – Merge k Sorted Lists**

Your divide-and-conquer implementation is correct.

One important detail:

```javascript
lists[i] = mergeTwoLists(lists[i], lists[i + interval]);
```

This modifies the input `lists` array.

If the interviewer requires the original array to remain unchanged, copy the array first:

```javascript
var mergeKLists = function (lists) {
  if (!lists.length) return null;

  lists = [...lists];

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

  for (let interval = 1; interval < lists.length; interval *= 2) {
    for (let i = 0; i + interval < lists.length; i += interval * 2) {
      lists[i] = mergeTwoLists(lists[i], lists[i + interval]);
    }
  }

  return lists[0];
};
```

Note that copying the array protects its ordering, but the actual linked-list nodes are still reused and rewired.

Complexity:

- Time: O(N log K).
- Auxiliary space: O(K) for the copied array.
- Without copying: O(1) auxiliary space, excluding input and reused nodes.

### **#138 – Copy List with Random Pointer**

Your implementation is correct and uses the standard two-pass approach.

The important detail is:

```javascript
map.set(current, new Node(current.val));
```

The Map key is the original node reference, not its value.

This matters because two different nodes can have the same value.

**Alternative: O(1) auxiliary space**

An advanced interview variation uses interleaving:

1. Insert each clone immediately after its original node.
2. Assign random pointers using `original.random.next`.
3. Separate the original and cloned lists.

```javascript
var copyRandomList = function (head) {
  if (!head) return null;

  // Step 1: Insert cloned nodes.
  let current = head;

  while (current) {
    const clone = new Node(current.val);

    clone.next = current.next;
    current.next = clone;

    current = clone.next;
  }

  // Step 2: Assign random pointers.
  current = head;

  while (current) {
    const clone = current.next;

    clone.random = current.random ? current.random.next : null;

    current = clone.next;
  }

  // Step 3: Separate original and cloned lists.
  const dummy = new Node(0);
  let cloneTail = dummy;

  current = head;

  while (current) {
    const clone = current.next;
    const nextOriginal = clone.next;

    current.next = nextOriginal;

    cloneTail.next = clone;
    cloneTail = clone;

    current = nextOriginal;
  }

  return dummy.next;
};
```

| Approach     | Time | Auxiliary space |
| ------------ | ---- | --------------- |
| Map          | O(N) | O(N)            |
| Interleaving | O(N) | O(1)            |

The interleaving approach temporarily modifies the original list, but restores its original `next` structure during separation.

### **#146 – LRU Cache**

Your implementation is correct for the usual LeetCode constraints.

One improvement: avoid using the generic class name `Node` when combining all solutions in one JavaScript file. It can conflict with the `Node` class used by #138.

Use `LRUNode` instead.

Also, LeetCode guarantees a positive capacity. For a reusable implementation, validate it:

```javascript
if (!Number.isInteger(capacity) || capacity < 1) {
  throw new RangeError("Capacity must be positive");
}
```

Your LRU operations have the expected complexities:

- `get`: O(1) average.
- `put`: O(1) average.
- Space: O(capacity).

## **3. Other important edge cases**

| Problem | Edge case to test                                |
| ------- | ------------------------------------------------ |
| #206    | Empty list and single node                       |
| #21     | One list empty; duplicate values                 |
| #141    | Self-loop; cycle at head                         |
| #876    | Even number of nodes                             |
| #19     | Remove head; `n = list length`                   |
| #160    | No intersection; same head                       |
| #234    | Odd/even length; mismatch; restore list          |
| #2      | Final carry; unequal lengths                     |
| #24     | Odd length; one node                             |
| #92     | Reverse from head; reverse entire list           |
| #61     | `k = 0`; `k` multiple of length                  |
| #25     | `k = 1`; incomplete final group                  |
| #23     | Empty array; empty individual lists              |
| #138    | Null random; self-random; duplicate values       |
| #146    | Capacity 1; update existing key; repeated access |

## **4. Important JavaScript integration issue**

Your solutions are intended for separate LeetCode submissions. If you combine all 15 into one JavaScript file, watch out for duplicate class declarations.

For example:

```javascript
class Node {
  // Used in #138
}

class Node {
  // Used in #146
}
```

This produces:

```plaintext
SyntaxError: Identifier 'Node' has already been declared
```

Use distinct names:

```javascript
class RandomListNode {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.random = null;
  }
}

class LRUNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}
```

For LeetCode submissions, keep the platform's expected class and function signatures.

## **5. Alternative approaches worth knowing**

| Problem | Main approach            | Alternative                                 |
| ------- | ------------------------ | ------------------------------------------- |
| #206    | Iterative reversal       | Recursive reversal                          |
| #21     | Two-pointer merge        | Recursive merge                             |
| #141    | Floyd's algorithm        | Set of visited nodes                        |
| #876    | Slow/fast pointers       | Count then traverse                         |
| #19     | Two pointers             | Count then traverse                         |
| #160    | Pointer switching        | Length alignment                            |
| #234    | Reverse second half      | Array comparison                            |
| #23     | Divide and conquer       | Min heap                                    |
| #138    | HashMap                  | Interleaving nodes                          |
| #146    | Map + doubly linked list | Built-in Map plus custom ordering structure |

## **6. Recommended practice order**

For interview preparation, I'd group these problems by the underlying technique:

**Level 1 – Pointer fundamentals**

Build confidence with basic pointer movement.

1. \#206 – Reverse Linked List
2. \#21 – Merge Two Sorted Lists
3. \#141 – Linked List Cycle
4. \#876 – Middle of Linked List
5. \#160 – Intersection of Two Linked Lists

**Level 2 – Pointer manipulation**

Practice dummy nodes and reconnecting links.

6\. #19 – Remove Nth Node From End\
7\. #24 – Swap Nodes in Pairs\
8\. #92 – Reverse Linked List II\
9\. #61 – Rotate List\
10\. #25 – Reverse Nodes in k-Group

**Level 3 – Advanced linked lists**

Combine multiple techniques and data structures.

11\. #234 – Palindrome Linked List\
12\. #2 – Add Two Numbers\
13\. #23 – Merge k Sorted Lists\
14\. #138 – Copy List with Random Pointer\
15\. #146 – LRU Cache

## **7. Interactive practice tracker**

You can use this checklist to track your progress during practice.

**Linked List Progress**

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

**My main recommendation:** Don't just memorize these 15 solutions. For each problem, practise explaining why the pointer movement works, draw the links before and after every mutation, and test empty, single-node, odd-length, and even-length lists. That is what makes the difference in senior-level interviews.

# **Complete Linked List Interview Preparation – 15 LeetCode Problems**

We will cover all 15 problems in your three levels, using JavaScript.

For each problem, we'll cover the problem statement, input/output, explanation, brute-force approach, optimized solution, dry run, complexity, edge cases, alternatives, and senior-level interview questions.

# **Level 1 – Pointer Fundamentals**

## **1. LeetCode #206 – Reverse Linked List**

Easy

Three pointers

### **Problem statement**

Given the head of a singly linked list, reverse the linked list and return its new head.

### **Input**

```plaintext
1 → 2 → 3 → 4 → 5 → null
```

### **Output**

```plaintext
5 → 4 → 3 → 2 → 1 → null
```

### **Explanation**

Every node's `next` pointer must point to its previous node instead of its next node.

### **Approach 1: Brute force – using an array**

Store all node references in an array, then reconnect them in reverse order.

```javascript
function reverseList(head) {
  if (!head) return null;

  const nodes = [];

  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  for (let i = nodes.length - 1; i > 0; i--) {
    nodes[i].next = nodes[i - 1];
  }

  nodes[0].next = null;

  return nodes[nodes.length - 1];
}
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(N)

### **Approach 2: Optimized – iterative three pointers**

Use three pointers:

- `prev`: previous node.
- `current`: node being processed.
- `next`: saves the next node before changing the link.

```javascript
function reverseList(head) {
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

### **Dry run**

Initial list:

```plaintext
1 → 2 → 3 → null

prev = null
current = 1
```

**Pointer movement**

1. **Iteration 1**

   Save `2`, point `1` to `null`.

   `prev = 1`, `current = 2`

2. **Iteration 2**

   Save `3`, point `2` to `1`.

   `prev = 2`, `current = 3`

3. **Iteration 3**

   Save `null`, point `3` to `2`.

   `prev = 3`, `current = null`

**Final result**

`3 → 2 → 1 → null`

### **Complexity**

| Metric          | Complexity |
| --------------- | ---------- |
| Time            | O(N)       |
| Auxiliary space | O(1)       |
| In-place        | Yes        |

### **Alternative: Recursive solution**

```javascript
function reverseList(head) {
  if (!head || !head.next) return head;

  const newHead = reverseList(head.next);

  head.next.next = head;
  head.next = null;

  return newHead;
}
```

- Time: O(N)
- Auxiliary space: O(N) recursion stack.
- Iterative is generally preferable for very long lists because recursion can overflow the call stack.

### **Edge cases**

| Input            | Expected output             |
| ---------------- | --------------------------- |
| `null`           | `null`                      |
| `1 → null`       | `1 → null`                  |
| `1 → 2`          | `2 → 1`                     |
| `1 → 2 → 3`      | `3 → 2 → 1`                 |
| Duplicate values | Reverse node order normally |

### **Senior-level follow-up questions**

**1. Can you reverse a linked list without using extra space?**

Yes. Use the iterative three-pointer approach. Auxiliary space is O(1).

**2. Can you reverse a linked list recursively?**

Yes. Reverse the remaining list first, then reconnect the current node using `head.next.next = head`.

**3. How would you reverse a doubly linked list?**

Swap each node's `next` and `prev` references, then return the original tail.

**4. How would you reverse only the first K nodes?**

Stop after K nodes and set the original head's `next` to the remaining list.

**5. What happens if you forget to save&#x20;**`current.next`**?**

You lose access to the remaining nodes after overwriting the current link.

**6. Can you reverse a linked list in groups of K?**

Yes. Reverse each complete group and reconnect the groups. This is LeetCode #25.

**7. Can you reverse a circular linked list?**

Yes, but you must preserve the circular connection and correctly identify the new tail.

**8. What is the difference between iterative and recursive reversal?**

Both take O(N) time. Iterative uses O(1) auxiliary space; recursive uses O(N) stack space.

**9. Does reversing a linked list require swapping node values?**

No. It changes links, not values.

**10. How do you verify that no nodes were lost?**

Count nodes before and after reversal and verify that every original node is reachable exactly once.

## **2. LeetCode #21 – Merge Two Sorted Lists**

Easy

Dummy node + two pointers

### **Problem statement**

Given two sorted linked lists, merge them into one sorted linked list.

### **Input**

```plaintext
list1 = 1 → 2 → 4
list2 = 1 → 3 → 4
```

### **Output**

```plaintext
1 → 1 → 2 → 3 → 4 → 4
```

### **Explanation**

Compare the current nodes of both lists and attach the smaller node to the result.

### **Approach 1: Brute force – collect and sort values**

```javascript
function mergeTwoLists(list1, list2) {
  const values = [];

  while (list1) {
    values.push(list1.val);
    list1 = list1.next;
  }

  while (list2) {
    values.push(list2.val);
    list2 = list2.next;
  }

  values.sort((a, b) => a - b);

  const dummy = new ListNode(0);
  let tail = dummy;

  for (const value of values) {
    tail.next = new ListNode(value);
    tail = tail.next;
  }

  return dummy.next;
}
```

- Time: O(N log N), where N is the total number of nodes.
- Auxiliary space: O(N), excluding the returned list.

### **Approach 2: Optimized – dummy node**

```javascript
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }

    tail = tail.next;
  }

  tail.next = list1 || list2;

  return dummy.next;
}
```

### **Dry run**

```plaintext
list1: 1 → 2 → 4
list2: 1 → 3 → 4
```

| Comparison | Selected | Merged result         |
| ---------- | -------- | --------------------- |
| 1 vs 1     | list1    | 1                     |
| 2 vs 1     | list2    | 1 → 1                 |
| 2 vs 3     | list1    | 1 → 1 → 2             |
| 4 vs 3     | list2    | 1 → 1 → 2 → 3         |
| 4 vs 4     | list1    | 1 → 1 → 2 → 3 → 4     |
| Remaining  | list2    | 1 → 1 → 2 → 3 → 4 → 4 |

### **Complexity**

- Time: O(N + M)
- Auxiliary space: O(1)
- Reuses existing nodes.

### **Alternative: Recursive solution**

```javascript
function mergeTwoLists(list1, list2) {
  if (!list1) return list2;
  if (!list2) return list1;

  if (list1.val <= list2.val) {
    list1.next = mergeTwoLists(list1.next, list2);
    return list1;
  }

  list2.next = mergeTwoLists(list1, list2.next);
  return list2;
}
```

Time O(N + M), recursion stack O(N + M) in the worst case.

### **Edge cases**

- Both lists are empty.
- One list is empty.
- Both lists contain one node.
- Duplicate values.
- Negative values.
- Lists have significantly different lengths.

### **Senior-level follow-up questions**

1. How do you merge two lists without creating new nodes? Reuse the existing nodes.
2. How do you preserve the original input lists? Create new nodes instead of rewiring them.
3. How do you merge lists in descending order? Reverse the comparison.
4. How do you merge two doubly linked lists? Maintain both `next` and `prev`.
5. How do you merge K sorted lists? Use divide and conquer or a min heap.
6. What happens when values are equal? Either node can be selected; `<=` preserves list1 precedence.
7. Can you implement this recursively? Yes, as shown above.
8. What if the lists share nodes? Ordinary merging may create cycles or duplicate traversal; shared-tail handling is needed.
9. How do you handle very large lists? Prefer iterative merging to avoid recursion stack usage.
10. What is the benefit of a dummy node? It removes special handling for the first result node.

## **3. LeetCode #141 – Linked List Cycle**

Easy

Floyd's cycle detection

### **Problem statement**

Determine whether a linked list contains a cycle.

### **Input**

```plaintext
3 → 2 → 0 → -4
    ↑         |
    └─────────┘
```

### **Output**

```plaintext
true
```

### **Approach 1: Brute force – Set**

```javascript
function hasCycle(head) {
  const visited = new Set();

  let current = head;

  while (current) {
    if (visited.has(current)) return true;

    visited.add(current);
    current = current.next;
  }

  return false;
}
```

- Time: O(N) expected.
- Auxiliary space: O(N).

### **Approach 2: Optimized – fast and slow pointers**

```javascript
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) return true;
  }

  return false;
}
```

### **Explanation**

- Slow moves one node at a time.
- Fast moves two nodes at a time.
- If there is a cycle, fast eventually catches slow.
- If there is no cycle, fast reaches `null`.

### **Dry run**

```plaintext
3 → 2 → 0 → -4
    ↑         |
    └─────────┘
```

| Iteration | Slow | Fast |
| --------- | ---- | ---- |
| Initial   | 3    | 3    |
| 1         | 2    | 0    |
| 2         | 0    | 2    |
| 3         | -4   | -4   |

They meet, so the result is `true`.

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Senior-level follow-up questions**

1. How do you find the cycle's starting node? Reset one pointer to head after the meeting; move both one step at a time.
2. How do you calculate cycle length? Keep one pointer fixed and move another until it returns.
3. What if the list has one node pointing to itself? The algorithm returns true.
4. Can you solve it without modifying nodes? Yes, Floyd's algorithm doesn't modify the list.
5. What is the difference between Floyd's algorithm and Set? Floyd uses O(1) extra space.
6. Can the fast pointer move three steps? Yes, but the meeting and entry arguments must be adjusted; two steps are standard.
7. What if the linked list is empty? Return false.
8. Can this detect cycles in a graph? Not generally; Floyd's algorithm applies to a single successor chain.
9. Why does the algorithm guarantee a meeting? Relative speed is one node per iteration inside the cycle.
10. Can you find the cycle entry and length in one solution? Yes, use the meeting point, then find entry and count the cycle.

## **4. LeetCode #876 – Middle of the Linked List**

Easy

Fast & slow pointers

### **Problem statement**

Given the head of a singly linked list, return the middle node.

If there are two middle nodes, return the second one.

### **Input and output**

```plaintext
Input:  1 → 2 → 3 → 4 → 5
Output: 3 → 4 → 5

Input:  1 → 2 → 3 → 4 → 5 → 6
Output: 4 → 5 → 6
```

### **Approach 1: Brute force – count nodes**

```javascript
function middleNode(head) {
  let count = 0;
  let current = head;

  while (current) {
    count++;
    current = current.next;
  }

  let middle = Math.floor(count / 2);
  current = head;

  while (middle > 0) {
    current = current.next;
    middle--;
  }

  return current;
}
```

- Time: O(N)
- Auxiliary space: O(1)

### **Approach 2: Optimized – slow and fast pointers**

```javascript
function middleNode(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

### **Dry run**

```plaintext
1 → 2 → 3 → 4 → 5 → 6
```

| Iteration | Slow | Fast |
| --------- | ---- | ---- |
| Initial   | 1    | 1    |
| 1         | 2    | 3    |
| 2         | 3    | 5    |
| 3         | 4    | null |

The slow pointer returns node `4`.

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Edge cases**

- Empty list: returns `null`.
- One node: returns that node.
- Two nodes: returns the second node.
- Odd length: returns the single middle.
- Even length: returns the second middle.

### **Senior-level follow-ups**

1. How do you return the first middle? Use `while (fast.next && fast.next.next)` and return slow.
2. How do you find the middle in one traversal? Use slow and fast pointers.
3. How do you find the Kth node from the end? Maintain a K-node gap between two pointers.
4. How do you find the middle of a circular list? A termination condition is required because ordinary fast/slow traversal never reaches null.
5. Can you find the middle without modifying the list? Yes, the algorithm only reads pointers.
6. What happens with an even number of nodes? Slow reaches the second middle.
7. What is the time complexity? O(N).
8. What is the auxiliary space complexity? O(1).
9. Can this technique detect a cycle? Yes, with a different meeting condition.
10. How is this technique used in merge sort? Find the middle, split the list, and recursively sort both halves.

## **5. LeetCode #160 – Intersection of Two Linked Lists**

Easy

Pointer switching

### **Problem statement**

Given two singly linked lists, return the node at which they intersect. If they do not intersect, return `null`.

Intersection means the same node reference, not merely equal values.

### **Input**

```plaintext
A: 4 → 1
         ↘
           8 → 4 → 5
         ↗
B:     5 → 6 → 1
```

### **Output**

```plaintext
Node with value 8
```

### **Approach 1: Brute force – nested traversal**

```javascript
function getIntersectionNode(headA, headB) {
  let a = headA;

  while (a) {
    let b = headB;

    while (b) {
      if (a === b) return a;
      b = b.next;
    }

    a = a.next;
  }

  return null;
}
```

- Time: O(N × M)
- Auxiliary space: O(1)

### **Approach 2: Optimized – pointer switching**

```javascript
function getIntersectionNode(headA, headB) {
  let a = headA;
  let b = headB;

  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }

  return a;
}
```

### **Explanation**

Pointer A traverses:

```plaintext
List A + List B
```

Pointer B traverses:

```plaintext
List B + List A
```

Both traverse the same combined distance. Therefore, they either meet at the intersection or both reach `null`.

### **Complexity**

- Time: O(N + M)
- Auxiliary space: O(1)

### **Edge cases**

- Both lists empty.
- One list empty.
- No intersection.
- Intersection at the head.
- Intersection at the last node.
- Lists have different lengths.
- Both heads refer to the same node.

### **Senior-level follow-ups**

1. Why compare node references instead of values? Different nodes can contain equal values.
2. Can you solve it using a Set? Yes, store nodes from list A and traverse B.
3. Can you solve it using lengths? Calculate both lengths, align the longer list, then move together.
4. What if there is no intersection? Both pointers eventually become null.
5. Does this algorithm modify either list? No.
6. What if the lists contain cycles? The standard algorithm assumes acyclic lists; cyclic intersections need separate handling.
7. What is the complexity? O(N + M) time and O(1) auxiliary space.
8. Why does pointer switching work? Both pointers traverse equal total distances before comparing again.
9. Can intersection occur at multiple nodes? For two acyclic singly linked lists, their shared portion starts at one node and continues to the same tail.
10. What if the lists have different lengths? Pointer switching automatically compensates for the difference.

# **Level 2 – Pointer Manipulation**

## **6. LeetCode #19 – Remove Nth Node From End of List**

Medium

Dummy node + two pointers

### **Problem statement**

Remove the Nth node from the end of a linked list and return the head.

### **Input and output**

```plaintext
Input:
1 → 2 → 3 → 4 → 5
n = 2

Output:
1 → 2 → 3 → 5
```

### **Approach 1: Brute force – two traversals**

```javascript
function removeNthFromEnd(head, n) {
  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  if (n < 1 || n > length) return head;

  const dummy = new ListNode(0, head);
  current = dummy;

  for (let i = 0; i < length - n; i++) {
    current = current.next;
  }

  current.next = current.next.next;

  return dummy.next;
}
```

- Time: O(N)
- Auxiliary space: O(1)

### **Approach 2: Optimized – one traversal after initialization**

```javascript
function removeNthFromEnd(head, n) {
  if (!Number.isInteger(n) || n <= 0) return head;

  const dummy = new ListNode(0, head);

  let fast = dummy;
  let slow = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast.next;
    if (!fast) return head;
  }

  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;

  return dummy.next;
}
```

### **Dry run**

```plaintext
1 → 2 → 3 → 4 → 5
n = 2
```

Advance fast by two nodes, then move both pointers together.

When fast reaches node 5:

```plaintext
slow = node 3
fast = node 5
```

Remove the next node after slow:

```javascript
slow.next = slow.next.next;
```

Result:

```plaintext
1 → 2 → 3 → 5
```

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Edge cases**

- Remove the head (`n === length`).
- Remove the last node (`n === 1`).
- Single-node list.
- Empty list.
- Invalid `n`.
- `n` greater than list length.

### **Senior-level follow-ups**

1. Why use a dummy node? It simplifies removing the head.
2. Can you solve it with one traversal? Yes, use two pointers separated by N nodes.
3. What if N equals list length? The dummy node allows the head to be removed.
4. What if N is greater than the length? Validate it and return the unchanged list.
5. Can you delete a node without knowing its predecessor? Only by copying successor data and bypassing the successor, and only when a successor exists.
6. Can you remove all occurrences of a value? Traverse with a dummy node and bypass matching nodes.
7. How do you remove the Kth node from the beginning? Traverse to its predecessor and reconnect links.
8. Can this be implemented recursively? Yes, return the node count while unwinding recursion.
9. What is the space complexity of recursion? O(N) stack.
10. Why is the fast pointer advanced first? It establishes the gap so slow stops at the predecessor of the target.

## **7. LeetCode #24 – Swap Nodes in Pairs**

Medium

Pointer rewiring

### **Problem statement**

Swap every two adjacent nodes and return the new head.

Do not swap node values; swap the actual nodes.

### **Input and output**

```plaintext
Input:  1 → 2 → 3 → 4
Output: 2 → 1 → 4 → 3
```

### **Approach 1: Brute force – swap values**

```javascript
function swapPairs(head) {
  let current = head;

  while (current && current.next) {
    [current.val, current.next.val] = [current.next.val, current.val];

    current = current.next.next;
  }

  return head;
}
```

- Time: O(N)
- Auxiliary space: O(1)
- Limitation: changes values rather than node positions.

### **Approach 2: Optimized – swap nodes**

```javascript
function swapPairs(head) {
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
}
```

### **Dry run**

Before:

```plaintext
dummy → 1 → 2 → 3 → 4
```

After the first swap:

```plaintext
dummy → 2 → 1 → 3 → 4
```

After the second swap:

```plaintext
dummy → 2 → 1 → 4 → 3
```

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Edge cases**

- Empty list.
- One node.
- Two nodes.
- Odd number of nodes.
- Even number of nodes.

### **Senior-level follow-ups**

1. Can you swap nodes without swapping values? Yes, rewire `next` pointers.
2. Can you implement it recursively? Recursively swap the first two and process the remaining list.
3. What happens with an odd number of nodes? The last node remains unchanged.
4. Why use a dummy node? The new head may change.
5. Can you swap pairs in a doubly linked list? Update both previous and next references.
6. Can you swap only nodes with even values? Traverse in pairs and apply a condition.
7. Can you swap every K nodes? Use group reversal.
8. What is the complexity? O(N) time and O(1) auxiliary space iteratively.
9. What if duplicate values exist? Node references determine the swap, not values.
10. How do you avoid losing nodes? Save the required successor references before reconnecting.

## **8. LeetCode #92 – Reverse Linked List II**

Medium

Partial reversal

### **Problem statement**

Given positions `left` and `right`, reverse the nodes between those positions, using 1-based indexing.

### **Input and output**

```plaintext
Input:
1 → 2 → 3 → 4 → 5
left = 2
right = 4

Output:
1 → 4 → 3 → 2 → 5
```

### **Approach 1: Brute force – array of node references**

```javascript
function reverseBetween(head, left, right) {
  if (!head || left === right) return head;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  if (left < 1 || right > nodes.length || left > right) {
    return head;
  }

  let i = left - 1;
  let j = right - 1;

  while (i < j) {
    [nodes[i], nodes[j]] = [nodes[j], nodes[i]];
    i++;
    j--;
  }

  const dummy = new ListNode(0);
  let tail = dummy;

  for (const node of nodes) {
    tail.next = node;
    tail = node;
  }

  tail.next = null;

  return dummy.next;
}
```

- Time: O(N)
- Auxiliary space: O(N)

### **Approach 2: Optimized – head insertion**

```javascript
function reverseBetween(head, left, right) {
  if (!head || left === right) return head;

  const dummy = new ListNode(0, head);
  let prev = dummy;

  for (let i = 1; i < left; i++) {
    prev = prev.next;
  }

  let current = prev.next;

  for (let i = 0; i < right - left; i++) {
    const next = current.next;

    current.next = next.next;
    next.next = prev.next;
    prev.next = next;
  }

  return dummy.next;
}
```

### **Dry run**

```plaintext
1 → 2 → 3 → 4 → 5
left = 2, right = 4
```

Initial:

```plaintext
1 → 2 → 3 → 4 → 5
```

Move 3 before 2:

```plaintext
1 → 3 → 2 → 4 → 5
```

Move 4 before 3:

```plaintext
1 → 4 → 3 → 2 → 5
```

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Edge cases**

- `left === right`.
- Reverse entire list.
- Reverse from position 1.
- Reverse the final two nodes.
- Single-node list.
- Invalid positions.

### **Senior-level follow-ups**

1. Can you reverse a sublist in O(1) space? Yes, head insertion.
2. How do you reverse from the head to position K? Set `left = 1`.
3. How do you reverse the final K nodes? Find the starting position and use partial reversal.
4. Can you reverse a doubly linked sublist? Swap both link directions.
5. What is the role of the dummy node? It handles reversal beginning at the head.
6. Can you implement it recursively? Yes, using a recursive sublist reversal helper.
7. What if `right` exceeds list length? Validate bounds before modifying links.
8. Does the algorithm change node values? No.
9. Can this be used for K-group reversal? Yes, repeatedly reverse groups of K.
10. Why is head insertion efficient? Every iteration moves one node to the front of the current sublist in O(1).

## **9. LeetCode #61 – Rotate List**

Medium

Circular linked list

### **Problem statement**

Rotate the linked list to the right by K positions.

### **Input and output**

```plaintext
Input:
1 → 2 → 3 → 4 → 5
k = 2

Output:
4 → 5 → 1 → 2 → 3
```

### **Approach 1: Brute force – rotate one position repeatedly**

```javascript
function rotateRight(head, k) {
  if (!head || !head.next || k <= 0) return head;

  let length = 0;
  let node = head;

  while (node) {
    length++;
    node = node.next;
  }

  k %= length;

  while (k > 0) {
    let current = head;

    while (current.next.next) {
      current = current.next;
    }

    const last = current.next;
    current.next = null;
    last.next = head;
    head = last;

    k--;
  }

  return head;
}
```

- Time: O(N × K) in the worst case.
- Auxiliary space: O(1).

### **Approach 2: Optimized – circular connection**

```javascript
function rotateRight(head, k) {
  if (!head || !head.next || k === 0) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) return head;

  tail.next = head;

  let steps = length - k;
  let newTail = tail;

  while (steps > 0) {
    newTail = newTail.next;
    steps--;
  }

  const newHead = newTail.next;
  newTail.next = null;

  return newHead;
}
```

### **Dry run**

```plaintext
1 → 2 → 3 → 4 → 5
k = 2
```

Length = 5.

```plaintext
k = 2 % 5 = 2
newTail position = 5 - 2 = 3
```

Create circle:

```plaintext
1 → 2 → 3 → 4 → 5
↑                 |
└─────────────────┘
```

Break after node 3:

```plaintext
4 → 5 → 1 → 2 → 3
```

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Edge cases**

- Empty list.
- One node.
- `k = 0`.
- `k` is a multiple of length.
- `k` greater than length.
- Negative `k` should be rejected or explicitly defined.

### **Senior-level follow-ups**

1. Why calculate `k % length`? Rotating by the list length returns the original list.
2. Why make the list circular? It makes reconnection straightforward.
3. How do you avoid leaving a cycle? Break the new tail's `next` reference.
4. Can you rotate left instead? Convert left rotation to right rotation using `length - k % length`.
5. What if K is extremely large? Modulo keeps the traversal bounded.
6. Can this be implemented with an array? Yes, but requires O(N) extra space.
7. What happens for a single-node list? The node remains unchanged.
8. Why locate the tail first? The tail is needed to create the circular connection.
9. Can you rotate a doubly linked list? Yes, reconnect both forward and backward pointers.
10. What is the optimized complexity? O(N) time and O(1) auxiliary space.

## **10. LeetCode #25 – Reverse Nodes in k-Group**

Hard

Group reversal

### **Problem statement**

Reverse every group of K nodes. If the final group contains fewer than K nodes, leave it unchanged.

### **Input and output**

```plaintext
Input:
1 → 2 → 3 → 4 → 5
k = 2

Output:
2 → 1 → 4 → 3 → 5
```

### **Approach 1: Brute force – array of node references**

```javascript
function reverseKGroup(head, k) {
  if (k <= 1 || !head) return head;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  for (let i = 0; i + k <= nodes.length; i += k) {
    let left = i;
    let right = i + k - 1;

    while (left < right) {
      [nodes[left], nodes[right]] = [nodes[right], nodes[left]];

      left++;
      right--;
    }
  }

  const dummy = new ListNode(0);
  let tail = dummy;

  for (const node of nodes) {
    tail.next = node;
    tail = node;
  }

  tail.next = null;

  return dummy.next;
}
```

- Time: O(N)
- Auxiliary space: O(N)

### **Approach 2: Optimized – in-place group reversal**

```javascript
function reverseKGroup(head, k) {
  if (k <= 1 || !head) return head;

  const dummy = new ListNode(0, head);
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

### **Dry run**

```plaintext
1 → 2 → 3 → 4 → 5
k = 2
```

First group:

```plaintext
2 → 1 → 3 → 4 → 5
```

Second group:

```plaintext
2 → 1 → 4 → 3 → 5
```

Last group has only one node, so it remains unchanged.

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Edge cases**

- `k = 1`: unchanged.
- `k = list length`: reverse entire list.
- `k` greater than length: unchanged.
- Empty list.
- Incomplete final group.
- Exactly divisible list length.

### **Senior-level follow-ups**

1. How do you reverse only complete groups? Check that K nodes exist before reversing.
2. How do you reverse the incomplete final group too? Remove the complete-group check and reverse the remaining nodes.
3. Can you solve this recursively? Yes, reverse K nodes and recursively process the rest.
4. What is the recursive space complexity? O(N/K) recursion frames.
5. Can you do it without a dummy node? Yes, but head reconnection requires special handling.
6. What if K is zero? Reject it; the standard algorithm requires K ≥ 1.
7. Can you reverse alternating groups? Add a flag and skip every alternate group.
8. How do you preserve node values? Rewire node references instead of swapping values.
9. What is the time complexity? O(N).
10. Why check the group size first? It prevents accidentally reversing an incomplete final group.

# **Level 3 – Advanced Linked Lists**

## **11. LeetCode #234 – Palindrome Linked List**

Easy

Middle + reverse

### **Problem statement**

Determine whether a singly linked list reads the same forward and backward.

### **Input and output**

```plaintext
Input:  1 → 2 → 2 → 1
Output: true

Input:  1 → 2
Output: false
```

### **Approach 1: Brute force – array**

```javascript
function isPalindrome(head) {
  const values = [];

  let current = head;

  while (current) {
    values.push(current.val);
    current = current.next;
  }

  let left = 0;
  let right = values.length - 1;

  while (left < right) {
    if (values[left] !== values[right]) return false;

    left++;
    right--;
  }

  return true;
}
```

- Time: O(N)
- Auxiliary space: O(N)

### **Approach 2: Optimized – reverse second half**

```javascript
function isPalindrome(head) {
  if (!head || !head.next) return true;

  // Find the end of the first half.
  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Reverse second half.
  let secondHalf = reverse(slow.next);

  let first = head;
  let second = secondHalf;
  let result = true;

  while (second) {
    if (first.val !== second.val) {
      result = false;
      break;
    }

    first = first.next;
    second = second.next;
  }

  // Restore original list.
  slow.next = reverse(secondHalf);

  return result;
}

function reverse(head) {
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

### **Explanation**

Three steps:

1. Find the middle of the list.
2. Reverse the second half.
3. Compare both halves, then restore the original list.

### **Dry run**

```plaintext
1 → 2 → 2 → 1
```

After reversing the second half:

```plaintext
First half:  1 → 2
Second half: 1 → 2
```

Compare:

```plaintext
1 === 1
2 === 2
```

Result: `true`.

The original list is restored.

### **Complexity**

| Metric          | Complexity |
| --------------- | ---------- |
| Time            | O(N)       |
| Auxiliary space | O(1)       |
| List restored   | Yes        |

### **Edge cases**

- Empty list.
- Single node.
- Two identical nodes.
- Two different nodes.
- Odd-length list.
- Even-length list.
- Mismatch at first comparison.
- Mismatch near the end.

### **Senior-level follow-up questions**

1. Can you solve it without an array? Yes, reverse the second half.
2. Why find the middle first? It separates the two portions to compare.
3. Why reverse the second half? A singly linked list cannot traverse backward.
4. Should the original list be restored? Prefer restoring it when the function is expected not to mutate its input.
5. What is the space complexity? O(1) auxiliary space.
6. How do you handle odd-length lists? Exclude the middle node from comparison.
7. Can you solve it recursively? Yes, with recursion and a front pointer, but stack space is O(N).
8. What if the list contains duplicates? Compare values normally.
9. Can you use a doubly linked list? Yes, compare from both ends.
10. What if another process reads the list while it is temporarily reversed? Concurrent access would require synchronization or a non-mutating approach.

## **12. LeetCode #2 – Add Two Numbers**

Medium

Carry handling

### **Problem statement**

Two non-empty linked lists represent two non-negative integers. Digits are stored in reverse order.

Add the numbers and return the result as a linked list.

### **Input and output**

```plaintext
Input:
l1 = 2 → 4 → 3
l2 = 5 → 6 → 4

Output:
7 → 0 → 8
```

Explanation:

```plaintext
342 + 465 = 807
```

### **Approach 1: Brute force – convert to numbers**

```javascript
function addTwoNumbers(l1, l2) {
  function toBigInt(head) {
    let result = 0n;
    let place = 1n;

    while (head) {
      result += BigInt(head.val) * place;
      place *= 10n;
      head = head.next;
    }

    return result;
  }

  let sum = toBigInt(l1) + toBigInt(l2);

  const dummy = new ListNode(0);
  let tail = dummy;

  if (sum === 0n) return dummy;

  while (sum > 0n) {
    tail.next = new ListNode(Number(sum % 10n));
    tail = tail.next;
    sum /= 10n;
  }

  return dummy.next;
}
```

- Time: O(N + M) for conversion and result construction, with additional big-integer arithmetic costs.
- Auxiliary space: depends on the BigInt representation and output size.
- Not suitable for arbitrary precision performance guarantees.

### **Approach 2: Optimized – digit-by-digit addition**

```javascript
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;

  let carry = 0;

  while (l1 || l2 || carry) {
    const x = l1 ? l1.val : 0;
    const y = l2 ? l2.val : 0;

    const sum = x + y + carry;

    carry = Math.floor(sum / 10);

    tail.next = new ListNode(sum % 10);
    tail = tail.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
}
```

### **Dry run**

```plaintext
l1 = 2 → 4 → 3
l2 = 5 → 6 → 4
```

| Position | Calculation | Digit | Carry |
| -------- | ----------- | ----- | ----- |
| 1        | 2 + 5       | 7     | 0     |
| 2        | 4 + 6       | 0     | 1     |
| 3        | 3 + 4 + 1   | 8     | 0     |

Result:

```plaintext
7 → 0 → 8
```

### **Complexity**

- Time: O(max(N, M))
- Auxiliary space: O(1), excluding the output list.
- Output space: O(max(N, M) + 1).

### **Edge cases**

- Both numbers are zero.
- Different list lengths.
- Final carry.
- One list is empty, if supported by the implementation.
- Long lists.
- Invalid digit values outside 0–9.

### **Senior-level follow-up questions**

1. How do you add numbers when digits are stored forward? Reverse the lists or use stacks.
2. How do you handle different list lengths? Treat missing digits as zero.
3. Why use a dummy node? It simplifies result construction.
4. What happens when the final carry is nonzero? Create one additional node.
5. Can you solve it without modifying input lists? Yes, this implementation does not modify them.
6. How do you add three linked-list numbers? Maintain a carry and sum all available digits.
7. Can you support bases other than 10? Replace division and modulo by the chosen base.
8. What if the numbers have millions of digits? Process nodes directly without converting to native numbers.
9. Why is JavaScript Number unsuitable for very large integers? It cannot exactly represent every integer beyond `Number.MAX_SAFE_INTEGER`.
10. How would you subtract two numbers represented by lists? Compare magnitudes, then subtract digit-by-digit with borrowing.

## **13. LeetCode #23 – Merge k Sorted Lists**

Hard

Divide & conquer / Min heap

### **Problem statement**

Given an array of K sorted linked lists, merge them into one sorted linked list.

### **Input and output**

```plaintext
Input:

[
  1 → 4 → 5,
  1 → 3 → 4,
  2 → 6
]

Output:

1 → 1 → 2 → 3 → 4 → 4 → 5 → 6
```

### **Approach 1: Brute force – collect and sort**

```javascript
function mergeKLists(lists) {
  const values = [];

  for (let node of lists) {
    while (node) {
      values.push(node.val);
      node = node.next;
    }
  }

  values.sort((a, b) => a - b);

  const dummy = new ListNode(0);
  let tail = dummy;

  for (const value of values) {
    tail.next = new ListNode(value);
    tail = tail.next;
  }

  return dummy.next;
}
```

- Time: O(N log N)
- Auxiliary space: O(N), excluding output nodes.

### **Approach 2: Optimized – divide and conquer**

Merge lists in pairs, repeatedly reducing the number of lists.

```javascript
function mergeKLists(lists) {
  if (!lists.length) return null;

  let interval = 1;

  while (interval < lists.length) {
    for (let i = 0; i + interval < lists.length; i += interval * 2) {
      lists[i] = mergeTwoLists(lists[i], lists[i + interval]);
    }

    interval *= 2;
  }

  return lists[0];
}

function mergeTwoLists(a, b) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }

    tail = tail.next;
  }

  tail.next = a || b;

  return dummy.next;
}
```

### **Dry run**

```plaintext
L1 = 1 → 4 → 5
L2 = 1 → 3 → 4
L3 = 2 → 6
```

First round:

```plaintext
Merge L1 + L2

1 → 1 → 3 → 4 → 4 → 5
```

Second round:

```plaintext
Merge previous result + L3

1 → 1 → 2 → 3 → 4 → 4 → 5 → 6
```

### **Complexity**

Let N be the total number of nodes and K the number of lists.

- Time: O(N log K)
- Auxiliary space: O(1) for iterative merging, excluding the input array and reused nodes.
- The implementation mutates the `lists` array.

### **Alternative: Min heap**

Maintain the smallest current node from every list in a min heap.

```javascript
class MinHeap {
  constructor() {
    this.data = [];
  }

  push(node) {
    this.data.push(node);

    let i = this.data.length - 1;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (this.data[parent].val <= this.data[i].val) break;

      [this.data[parent], this.data[i]] = [this.data[i], this.data[parent]];

      i = parent;
    }
  }

  pop() {
    if (!this.data.length) return null;

    const min = this.data[0];
    const last = this.data.pop();

    if (this.data.length) {
      this.data[0] = last;

      let i = 0;

      while (true) {
        const left = i * 2 + 1;
        const right = i * 2 + 2;

        let smallest = i;

        if (
          left < this.data.length &&
          this.data[left].val < this.data[smallest].val
        ) {
          smallest = left;
        }

        if (
          right < this.data.length &&
          this.data[right].val < this.data[smallest].val
        ) {
          smallest = right;
        }

        if (smallest === i) break;

        [this.data[i], this.data[smallest]] = [
          this.data[smallest],
          this.data[i],
        ];

        i = smallest;
      }
    }

    return min;
  }

  get size() {
    return this.data.length;
  }
}

function mergeKListsHeap(lists) {
  const heap = new MinHeap();

  for (const node of lists) {
    if (node) heap.push(node);
  }

  const dummy = new ListNode(0);
  let tail = dummy;

  while (heap.size) {
    const node = heap.pop();

    tail.next = node;
    tail = node;

    if (node.next) {
      heap.push(node.next);
    }
  }

  tail.next = null;

  return dummy.next;
}
```

- Time: O(N log K)
- Auxiliary space: O(K).

### **Edge cases**

- Empty array.
- All lists empty.
- One list.
- Lists with duplicates.
- Lists with negative values.
- Uneven list lengths.
- Very large K.

### **Senior-level follow-up questions**

1. Why use divide and conquer? Each level processes all nodes, and there are O(log K) levels.
2. Why use a min heap? It efficiently identifies the smallest available node.
3. Which approach is better when K is very large? A min heap is often convenient.
4. What is the heap complexity? O(N log K) time and O(K) auxiliary space.
5. Can you merge lists sequentially? Yes, but it can take O(NK) in an unfavorable arrangement.
6. Does divide and conquer modify the input array? Yes, this implementation updates its entries.
7. How do you preserve the original array? Use `const work = [...lists]` and merge into `work`.
8. What if two nodes have equal values? Either ordering is valid; a stable tie-breaker can use an insertion sequence.
9. Can this be parallelized? Independent pairs can be merged concurrently, provided ownership of nodes is managed.
10. What if the lists share nodes? Standard merging assumes disjoint lists; shared nodes require deduplication or special handling to avoid cycles.

## **14. LeetCode #138 – Copy List with Random Pointer**

Medium

HashMap + node references

### **Problem statement**

Each node contains:

- `val`
- `next`
- `random`

The random pointer can point to any node in the list or `null`.

Create a deep copy of the entire list.

### **Input and output**

```plaintext
Original:

Node 1: next → 2, random → 2
Node 2: next → 3, random → 1
Node 3: next → null, random → 3

Output:

A completely separate list with equivalent next/random relationships.
```

### **Node definition**

```javascript
class Node {
  constructor(val, next = null, random = null) {
    this.val = val;
    this.next = next;
    this.random = random;
  }
}
```

### **Approach 1: Brute force – two passes with searching**

Create all cloned nodes, then search the clone list to locate each random target.

- Time: O(N²)
- Auxiliary space: O(N) for the cloned list.

### **Approach 2: Optimized – HashMap**

```javascript
function copyRandomList(head) {
  if (!head) return null;

  const map = new Map();

  let current = head;

  // Pass 1: Create clone nodes.
  while (current) {
    map.set(current, new Node(current.val));
    current = current.next;
  }

  // Pass 2: Connect next and random.
  current = head;

  while (current) {
    const clone = map.get(current);

    clone.next = current.next ? map.get(current.next) : null;

    clone.random = current.random ? map.get(current.random) : null;

    current = current.next;
  }

  return map.get(head);
}
```

### **Dry run**

Original:

```plaintext
A → B → C

A.random = C
B.random = A
C.random = B
```

First pass creates:

```plaintext
Map:
A → A'
B → B'
C → C'
```

Second pass connects:

```plaintext
A' → B' → C'

A'.random = C'
B'.random = A'
C'.random = B'
```

The copied nodes do not share references with the original nodes.

### **Complexity**

- Time: O(N) expected.
- Auxiliary space: O(N) for the Map.
- Output: O(N) cloned nodes.

### **Alternative: O(1) auxiliary space using interleaving**

```javascript
function copyRandomList(head) {
  if (!head) return null;

  // Step 1: Interleave copied nodes.
  let current = head;

  while (current) {
    const clone = new Node(current.val);

    clone.next = current.next;
    current.next = clone;

    current = clone.next;
  }

  // Step 2: Assign random pointers.
  current = head;

  while (current) {
    if (current.random) {
      current.next.random = current.random.next;
    }

    current = current.next.next;
  }

  // Step 3: Separate original and copied lists.
  const dummy = new Node(0);
  let copyTail = dummy;

  current = head;

  while (current) {
    const clone = current.next;

    current.next = clone.next;

    copyTail.next = clone;
    copyTail = clone;

    current = current.next;
  }

  return dummy.next;
}
```

- Time: O(N).
- Auxiliary space: O(1), excluding the copied output.
- Important: Temporarily modifies the original list, then restores its `next` links.

### **Edge cases**

- Empty list.
- Single node.
- Random points to itself.
- Random points to null.
- Random points forward.
- Random points backward.
- Multiple nodes share the same random target.

### **Senior-level follow-up questions**

1. Why use a Map? It maps original node identity to its clone.
2. Why not map by node value? Different nodes may contain the same value.
3. What is a deep copy? A copy whose internal node references point to copied nodes.
4. Can you do this in O(1) auxiliary space? Yes, interleave copied nodes.
5. Does the interleaving solution modify the original list? Temporarily, but it restores the original `next` links.
6. What if random points to itself? The Map or interleaving approach handles it.
7. What if random points outside the next-chain list? The usual problem guarantees random pointers reference nodes in the list or null. Otherwise, additional graph traversal is required.
8. What is the difference between shallow and deep copy? Shallow copies can retain references to original nodes; deep copies recreate the connected structure.
9. Can this technique copy a graph? A Map plus graph traversal can clone arbitrary graph structures.
10. Why use object identity? Node references uniquely identify objects even when their values are equal.

## **15. LeetCode #146 – LRU Cache**

Medium

HashMap + doubly linked list

### **Problem statement**

Design an LRU (Least Recently Used) cache with:

- `get(key)`: Return the value if it exists; otherwise return `-1`.
- `put(key, value)`: Insert or update a value.
- When capacity is exceeded, remove the least recently used entry.

Both operations should run in O(1) average time.

### **Example**

```javascript
const cache = new LRUCache(2);

cache.put(1, 10);
cache.put(2, 20);

cache.get(1); // 10

cache.put(3, 30); // Evicts key 2

cache.get(2); // -1
cache.get(3); // 30
```

### **Approach 1: Brute force – array**

Use an array to maintain usage order.

```javascript
class LRUCacheArray {
  constructor(capacity) {
    this.capacity = capacity;
    this.items = [];
  }

  get(key) {
    const index = this.items.findIndex((item) => item.key === key);

    if (index === -1) return -1;

    const [item] = this.items.splice(index, 1);
    this.items.unshift(item);

    return item.value;
  }

  put(key, value) {
    const index = this.items.findIndex((item) => item.key === key);

    if (index !== -1) {
      this.items.splice(index, 1);
    }

    this.items.unshift({ key, value });

    if (this.items.length > this.capacity) {
      this.items.pop();
    }
  }
}
```

- Get: O(N).
- Put: O(N).
- Auxiliary space: O(C).

### **Approach 2: Optimized – HashMap + doubly linked list**

Use:

- HashMap: direct access to nodes.
- Doubly linked list: O(1) removal and insertion.

Ordering:

```plaintext
HEAD ⇄ Most Recently Used ⇄ ... ⇄ Least Recently Used ⇄ TAIL
```

### **JavaScript implementation**

```javascript
class LRUNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 0) {
      throw new Error("Capacity must be a non-negative integer");
    }

    this.capacity = capacity;
    this.map = new Map();

    this.head = new LRUNode(0, 0);
    this.tail = new LRUNode(0, 0);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  addToFront(node) {
    node.prev = this.head;
    node.next = this.head.next;

    this.head.next.prev = node;
    this.head.next = node;
  }

  moveToFront(node) {
    this.remove(node);
    this.addToFront(node);
  }

  get(key) {
    if (!this.map.has(key)) return -1;

    const node = this.map.get(key);

    this.moveToFront(node);

    return node.value;
  }

  put(key, value) {
    if (this.capacity === 0) return;

    if (this.map.has(key)) {
      const node = this.map.get(key);

      node.value = value;
      this.moveToFront(node);

      return;
    }

    const node = new LRUNode(key, value);

    this.map.set(key, node);
    this.addToFront(node);

    if (this.map.size > this.capacity) {
      const lru = this.tail.prev;

      this.remove(lru);
      this.map.delete(lru.key);
    }
  }
}
```

### **Dry run**

Capacity = 2.

| Operation    | Cache order: MRU → LRU |
| ------------ | ---------------------- |
| `put(1, 10)` | 1                      |
| `put(2, 20)` | 2 → 1                  |
| `get(1)`     | 1 → 2                  |
| `put(3, 30)` | 3 → 1                  |
| `get(2)`     | Not found              |
| `get(3)`     | 3 → 1                  |

Key `2` was evicted because it was the least recently used.

### **Complexity**

| Operation    | Complexity   |
| ------------ | ------------ |
| get          | O(1) average |
| put          | O(1) average |
| remove node  | O(1)         |
| add to front | O(1)         |
| Space        | O(C)         |

### **Edge cases**

- Capacity zero.
- Capacity one.
- Updating an existing key.
- Accessing an existing key changes recency.
- Getting a missing key.
- Repeated eviction.
- Keys with different data types.

### **Senior-level follow-up questions**

1. Why use a doubly linked list? It supports O(1) removal when the node reference is known.
2. Why use a HashMap? It provides expected O(1) lookup.
3. Why not use a singly linked list? Removing an arbitrary node requires its predecessor.
4. What happens when capacity is zero? Every put is ignored.
5. What happens when an existing key is updated? Update its value and mark it most recently used.
6. How do you implement LFU instead of LRU? Track access frequency and maintain frequency-based ordering.
7. How would you make the cache thread-safe? Use appropriate synchronization around map and list mutations.
8. How do you add TTL expiration? Store expiration timestamps and remove expired entries on access or via periodic cleanup.
9. How would you persist cache entries? Use an external store or durable storage, with a strategy for restoring usage order.
10. How do you monitor cache performance? Track hits, misses, evictions, size, and operation latency.

# **Final Revision – All 15 Problems at a Glance**

## **Complexity comparison**

| #   | Problem                   | Optimized time | Auxiliary space |
| --- | ------------------------- | -------------- | --------------- |
| 206 | Reverse Linked List       | O(N)           | O(1)            |
| 21  | Merge Two Sorted Lists    | O(N + M)       | O(1)            |
| 141 | Linked List Cycle         | O(N)           | O(1)            |
| 876 | Middle of Linked List     | O(N)           | O(1)            |
| 160 | Intersection of Two Lists | O(N + M)       | O(1)            |
| 19  | Remove Nth From End       | O(N)           | O(1)            |
| 24  | Swap Nodes in Pairs       | O(N)           | O(1)            |
| 92  | Reverse Linked List II    | O(N)           | O(1)            |
| 61  | Rotate List               | O(N)           | O(1)            |
| 25  | Reverse Nodes in K-Group  | O(N)           | O(1)            |
| 234 | Palindrome Linked List    | O(N)           | O(1)            |
| 2   | Add Two Numbers           | O(max(N,M))    | O(1)\*          |
| 23  | Merge K Sorted Lists      | O(N log K)     | O(1)\*          |
| 138 | Copy Random List          | O(N)           | O(N)\*          |
| 146 | LRU Cache                 | O(1) average   | O(C)            |

\*Excludes output storage. #138's O(N) is for the Map-based solution; interleaving uses O(1) auxiliary space. #23's O(1) excludes the input array and reused nodes.

## **Essential patterns to remember**

**Pattern 1 – Three pointers**

\#206, #92, #25

`prev`, `current`, `next`

**Pattern 2 – Fast and slow pointers**

\#141, #876, #234

Detect cycles, find middle, find palindrome halves.

**Pattern 3 – Dummy node**

\#21, #19, #24, #23, #2

Simplifies head insertion, deletion and result construction.

**Pattern 4 – Two pointers with a gap**

\#19, #160

Find a target relative to the end or align two lists.

**Pattern 5 – HashMap**

\#138, #146

Map node identity to copies; map keys to cache nodes.

**Pattern 6 – Doubly linked list**

\#146

O(1) insertion and deletion with known node references.

## **Important implementation reminders**

1. Save `current.next` before changing links.
2. Use dummy nodes when the head might change.
3. Compare linked-list nodes using reference equality when checking intersections.
4. Check whether a complete group exists before reversing it.
5. Restore the original list after temporary modifications when required.
6. Handle empty lists and single-node lists.
7. Avoid recursive solutions for extremely long lists if stack depth is a concern.
8. Rename generic node classes when combining implementations into one JavaScript file, for example `ListNode`, `RandomListNode`, and `LRUNode`.

**Recommended next practice:** Implement all 15 from memory without looking at the solutions, then solve their edge cases and variations. This will help build the pointer-manipulation skills expected in senior JavaScript interviews.

# **140 Linked List Senior Interview Follow-up Questions – Complete Answers**

These questions cover all 15 LeetCode problems. I'll expand the answers beyond one-line definitions, including important JavaScript implementations, pointer diagrams, edge cases and complexity.

To keep the explanations readable, I'll organize them into seven batches of 20 questions. Here is **Batch 1: Questions 1–20**, covering merging, cycle detection and cycle-entry identification.

# **Batch 1 – Questions 1–20**

## **A. Merge Two Sorted Lists (#21)**

### **1. How do you merge two lists without creating new nodes?**

Reuse the existing nodes and change their `next` references.

```javascript
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (l1 && l2) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }

    tail = tail.next;
  }

  tail.next = l1 || l2;

  return dummy.next;
}
```

Example:

```plaintext
L1: 1 → 3 → 5
L2: 2 → 4 → 6

Result: 1 → 2 → 3 → 4 → 5 → 6
```

- Time: O(N + M)
- Auxiliary space: O(1)
- New nodes created: Only the dummy node.

### **2. How do you preserve the original input lists?**

Create a new linked list instead of reusing the original nodes.

```javascript
function mergeTwoListsCopy(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (l1 && l2) {
    if (l1.val <= l2.val) {
      tail.next = new ListNode(l1.val);
      l1 = l1.next;
    } else {
      tail.next = new ListNode(l2.val);
      l2 = l2.next;
    }

    tail = tail.next;
  }

  while (l1) {
    tail.next = new ListNode(l1.val);
    tail = tail.next;
    l1 = l1.next;
  }

  while (l2) {
    tail.next = new ListNode(l2.val);
    tail = tail.next;
    l2 = l2.next;
  }

  return dummy.next;
}
```

- Time: O(N + M)
- Auxiliary space: O(N + M) for the newly created result.

**Interview point:** Reusing nodes is an in-place merge; creating new nodes preserves the original lists.

### **3. How do you merge lists in descending order?**

Change the comparison operator.

```javascript
function mergeDescending(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (l1 && l2) {
    if (l1.val >= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }

    tail = tail.next;
  }

  tail.next = l1 || l2;

  return dummy.next;
}
```

Input:

```plaintext
L1: 9 → 5 → 1
L2: 8 → 4 → 2
```

Output:

```plaintext
9 → 8 → 5 → 4 → 2 → 1
```

Complexity: O(N + M) time and O(1) auxiliary space.

### **4. How do you merge two doubly linked lists?**

Maintain both `next` and `prev` pointers.

```javascript
function mergeDoublyLists(l1, l2) {
  const dummy = new DoublyNode(0);
  let tail = dummy;

  while (l1 && l2) {
    let selected;

    if (l1.val <= l2.val) {
      selected = l1;
      l1 = l1.next;
    } else {
      selected = l2;
      l2 = l2.next;
    }

    tail.next = selected;
    selected.prev = tail;

    tail = selected;
  }

  const remaining = l1 || l2;

  tail.next = remaining;

  if (remaining) {
    remaining.prev = tail;
  }

  const result = dummy.next;

  if (result) {
    result.prev = null;
  }

  return result;
}
```

Node structure:

```javascript
class DoublyNode {
  constructor(val) {
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}
```

**Important:** Both directions must remain consistent:

```plaintext
A.next === B
B.prev === A
```

Complexity: O(N + M) time and O(1) auxiliary space.

### **5. How do you merge K sorted lists?**

Two common approaches:

- Divide and conquer: merge pairs repeatedly.
- Min heap: repeatedly extract the smallest available node.

**Min heap approach:**

```plaintext
Initially:
L1 head = 1
L2 head = 2
L3 head = 3

Heap: [1, 2, 3]

Extract 1, insert its next node.
Extract 2, insert its next node.
Continue until heap is empty.
```

Complexity:

- Time: O(N log K).
- Auxiliary space: O(K).

### **6. What happens when values are equal?**

Either node can be selected because both produce a valid sorted list.

```javascript
if (l1.val <= l2.val)
```

This gives precedence to list1 when values are equal.

Using `<` instead gives precedence to list2.

For a stable merge, consistently choose the node from the earlier input list when values are equal.

### **7. Can you implement merging recursively?**

Yes.

```javascript
function mergeTwoLists(l1, l2) {
  if (!l1) return l2;
  if (!l2) return l1;

  if (l1.val <= l2.val) {
    l1.next = mergeTwoLists(l1.next, l2);
    return l1;
  }

  l2.next = mergeTwoLists(l1, l2.next);
  return l2;
}
```

Complexity:

- Time: O(N + M).
- Auxiliary space: O(N + M) worst-case recursion stack.

The iterative approach is safer for extremely long lists.

### **8. What if the lists share nodes?**

Consider:

```plaintext
L1: 1 → 3 → 5
          ↘
            7 → 9
          ↗
L2:     2 → 7 → 9
```

The two lists share the same node containing `7`.

A normal merge assumes the input lists are disjoint. Reusing shared nodes without checking can cause duplicate references or cycles.

One solution is to detect the intersection first and merge only the disjoint prefixes, then attach the common suffix once.

```javascript
function getIntersection(a, b) {
  let p = a;
  let q = b;

  while (p !== q) {
    p = p ? p.next : b;
    q = q ? q.next : a;
  }

  return p;
}
```

For two sorted lists with a shared suffix, merge their prefixes and attach the shared suffix once.

### **9. How do you handle very large lists?**

Use iterative merging rather than recursive merging.

Reasons:

- Avoid recursion stack overflow.
- Use O(1) auxiliary space.
- Reuse existing nodes.
- Process nodes sequentially.

For very large datasets that cannot fit in memory, use external sorting or merge sorted chunks from external storage.

### **10. What is the benefit of a dummy node?**

A dummy node eliminates special handling for the first node.

Without a dummy node, you must separately determine which list provides the initial head.

With a dummy node:

```javascript
const dummy = new ListNode(0);
let tail = dummy;

// Append nodes.

return dummy.next;
```

The dummy is not part of the returned result.

## **B. Linked List Cycle (#141)**

### **11. How do you find the cycle's starting node?**

Use Floyd's cycle detection algorithm.

First, find where slow and fast pointers meet. Then reset one pointer to the head and move both one step at a time.

```javascript
function detectCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      let entry = head;

      while (entry !== slow) {
        entry = entry.next;
        slow = slow.next;
      }

      return entry;
    }
  }

  return null;
}
```

**Why does this work?**

Let:

- `a` = distance from head to cycle entry.
- `b` = distance from cycle entry to meeting point.
- `C` = cycle length.

At the meeting point, the fast pointer has travelled twice as far as the slow pointer.

Therefore:

\\[ 2(a+b)=a+b+kC \\]

Simplifying:

\\[ a+b=kC \\]

So:

\\[ a=kC-b \\]

This means moving from the meeting point by distance `a` reaches the cycle entry, wrapping around the cycle as necessary.

Complexity: O(N) time and O(1) auxiliary space.

### **12. How do you calculate cycle length?**

First detect a meeting point, then keep one pointer fixed and move another until it returns to that point.

```javascript
function cycleLength(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      let length = 1;
      let current = slow.next;

      while (current !== slow) {
        length++;
        current = current.next;
      }

      return length;
    }
  }

  return 0;
}
```

Example:

```plaintext
1 → 2 → 3 → 4 → 5
        ↑       |
        └───────┘
```

Cycle nodes:

```plaintext
3 → 4 → 5 → 3
```

Cycle length = 3.

Complexity: O(N) time and O(1) auxiliary space.

### **13. What if the list has one node pointing to itself?**

The algorithm detects the cycle immediately.

```javascript
const node = new ListNode(10);
node.next = node;

console.log(hasCycle(node)); // true
```

Slow and fast both start at the same node. After moving, both still reference that node.

### **14. Can you solve it without modifying nodes?**

Yes. Floyd's algorithm does not change any node references.

```javascript
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) return true;
  }

  return false;
}
```

The algorithm only reads and follows pointers.

### **15. What is the difference between Floyd's algorithm and Set?**

| Feature           | Floyd                 | Set           |
| ----------------- | --------------------- | ------------- |
| Time              | O(N)                  | O(N) expected |
| Auxiliary space   | O(1)                  | O(N)          |
| Modifies list     | No                    | No            |
| Detects cycle     | Yes                   | Yes           |
| Finds cycle entry | Yes, with extra steps | Yes           |

Set-based implementation:

```javascript
function hasCycle(head) {
  const visited = new Set();

  while (head) {
    if (visited.has(head)) return true;

    visited.add(head);
    head = head.next;
  }

  return false;
}
```

Floyd is preferred when memory efficiency matters.

### **16. Can the fast pointer move three steps?**

Yes, for detecting whether a cycle exists.

```javascript
function hasCycleThreeSteps(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next.next;

    if (slow === fast) return true;
  }

  return false;
}
```

The relative speed is now two nodes per iteration inside the cycle.

It still eventually detects a cycle because the relative position advances by two modulo the cycle length. However, the standard cycle-entry reset technique needs adjustment for this speed ratio.

Two-step fast movement is simpler and more commonly used.

### **17. What if the linked list is empty?**

Return false.

```javascript
function hasCycle(head) {
  if (!head) return false;

  // Continue with Floyd's algorithm.
}
```

An empty linked list cannot contain a cycle.

### **18. Can this detect cycles in a graph?**

Not for a general graph.

Floyd's algorithm works naturally when every node has exactly one outgoing successor, as in a linked list or a deterministic state-transition sequence.

A graph can have multiple outgoing edges. Use DFS with a recursion-stack state, or a graph-specific cycle detection algorithm.

For a directed graph, three states are commonly used:

```plaintext
0 = unvisited
1 = currently visiting
2 = fully processed
```

Finding an edge to a currently visiting node indicates a cycle.

### **19. Why does the algorithm guarantee a meeting?**

Inside a cycle:

- Slow moves one step per iteration.
- Fast moves two steps per iteration.
- Fast gains one position per iteration relative to slow.

The cycle has a finite number of nodes.

Therefore, the relative distance eventually becomes zero modulo the cycle length, meaning the pointers meet.

### **20. Can you find the cycle entry and length in one solution?**

Yes. First find the meeting point, then calculate the entry and cycle length.

```javascript
function analyzeCycle(head) {
  let slow = head;
  let fast = head;

  // Step 1: Find meeting point.
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      // Step 2: Find cycle entry.
      let entry = head;

      while (entry !== slow) {
        entry = entry.next;
        slow = slow.next;
      }

      // Step 3: Find cycle length.
      let length = 1;
      let current = entry.next;

      while (current !== entry) {
        length++;
        current = current.next;
      }

      return {
        hasCycle: true,
        entry,
        length,
      };
    }
  }

  return {
    hasCycle: false,
    entry: null,
    length: 0,
  };
}
```

Complexity:

- Time: O(N).
- Auxiliary space: O(1).

## **Batch 1 – Key concepts to remember**

| Concept              | Problem | Important technique        |
| -------------------- | ------- | -------------------------- |
| Reuse existing nodes | #21     | Pointer rewiring           |
| Preserve input       | #21     | Create copied nodes        |
| Descending merge     | #21     | Reverse comparison         |
| Doubly linked merge  | #21     | Maintain `prev` and `next` |
| Merge K lists        | #23     | Heap / divide and conquer  |
| Cycle detection      | #141    | Floyd's algorithm          |
| Cycle entry          | #141    | Reset one pointer          |
| Cycle length         | #141    | One complete loop          |
| Memory optimization  | #141    | O(1) auxiliary space       |

**Next batch:** Questions 21–40 — Middle of Linked List (#876) and Intersection of Two Linked Lists (#160), including first-middle variations, length alignment, shared nodes and cyclic intersections.

# **Batch 2: Questions 21–40**

## **#876 Middle of the Linked List and #160 Intersection of Two Linked Lists**

# **Part 1: Middle of the Linked List (#876)**

### **21. How would you return the first middle node instead of the second middle node?**

**Approach:** Use slow and fast pointers, but change the loop condition.

- `slow` moves one step.
- `fast` moves two steps.
- Stop when `fast.next` or `fast.next.next` is unavailable.

```javascript
function middleNodeFirst(head) {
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

Example:

```plaintext
1 → 2 → 3 → 4 → 5 → 6

First middle: 3
Second middle: 4
```

**Complexity:** O(N) time, O(1) auxiliary space.

### **22. How would you find the middle in a single traversal?**

Use the slow and fast pointer technique.

```javascript
function findMiddle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

**Why does it work?**

When `fast` reaches the end, it has travelled twice as far as `slow`. Therefore, `slow` is at the middle.

**Complexity:** O(N) time, O(1) space.

### **23. How would you find the Kth node from the end using the middle-finding technique?**

Use two pointers separated by K nodes.

```javascript
function kthFromEnd(head, k) {
  if (!head || k <= 0) return null;

  let slow = head;
  let fast = head;

  for (let i = 0; i < k; i++) {
    if (!fast) return null;
    fast = fast.next;
  }

  while (fast) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow;
}
```

Example:

```plaintext
List: 10 → 20 → 30 → 40 → 50
K = 2

Output: 40
```

**Complexity:** O(N) time, O(1) space.

### **24. How would you find the middle of a circular linked list?**

A circular list has no `null` termination, so the standard middle-finding loop cannot be used directly.

First, determine the cycle length, then calculate the middle relative to the designated head.

```javascript
function circularMiddle(head) {
  if (!head) return null;

  let length = 1;
  let current = head.next;

  while (current !== head) {
    length++;
    current = current.next;
  }

  let steps = Math.floor(length / 2);
  current = head;

  while (steps-- > 0) {
    current = current.next;
  }

  return current;
}
```

For an even-sized circular list, this returns the second middle.

**Complexity:** O(N) time, O(1) space.

**Important interview point:** A circular list does not have a universally defined middle unless a starting node and traversal direction are specified.

### **25. How would you find the middle without modifying the original linked list?**

The standard slow/fast pointer algorithm already does this.

```javascript
function middleWithoutModification(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

No node links or values are changed.

**Complexity:** O(N) time, O(1) auxiliary space.

### **26. How would you handle an even-length linked list?**

There are two possible interpretations:

- First middle: return the earlier middle node.
- Second middle: return the later middle node.

**First middle:**

```javascript
function firstMiddle(head) {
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

**Second middle:**

```javascript
function secondMiddle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

Example:

```plaintext
1 → 2 → 3 → 4

First middle:  2
Second middle: 3
```

### **27. What is the time complexity of finding the middle?**

**O(N)**.

The fast pointer visits approximately half the nodes, moving two nodes per iteration.

Although the loop runs approximately N/2 times, Big-O complexity ignores constant factors:

\\[ O(N/2) = O(N) \\]

### **28. What is the auxiliary space complexity?**

**O(1)**.

Only two pointers are maintained:

```javascript
let slow = head;
let fast = head;
```

No additional array, Set, or recursion stack is required.

### **29. How would you detect a cycle while finding the middle?**

Use the same slow and fast pointers.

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

**Why does it work?**

If a cycle exists, the fast pointer eventually catches the slow pointer inside the cycle.

If no cycle exists, the fast pointer reaches `null`.

**Complexity:** O(N) time, O(1) space.

### **30. How would you use the middle-finding technique to implement Merge Sort on a linked list?**

Merge Sort divides the list into two halves, recursively sorts them, and merges the sorted halves.

**Implementation:**

```javascript
function mergeSort(head) {
  if (!head || !head.next) {
    return head;
  }

  // Find the first middle.
  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Split into two lists.
  const secondHalf = slow.next;
  slow.next = null;

  // Recursively sort both halves.
  const left = mergeSort(head);
  const right = mergeSort(secondHalf);

  return mergeSorted(left, right);
}

function mergeSorted(left, right) {
  const dummy = { val: 0, next: null };
  let tail = dummy;

  while (left && right) {
    if (left.val <= right.val) {
      tail.next = left;
      left = left.next;
    } else {
      tail.next = right;
      right = right.next;
    }

    tail = tail.next;
  }

  tail.next = left || right;

  return dummy.next;
}
```

**Example:**

```plaintext
Input:
4 → 2 → 1 → 3

Split:
4 → 2
1 → 3

Sort:
2 → 4
1 → 3

Merge:
1 → 2 → 3 → 4
```

**Complexity:**

- Time: O(N log N)
- Auxiliary space: O(log N) recursion stack
- Stable: Yes, because equal values choose the left node first.

Merge Sort is particularly useful for linked lists because it does not require random access.

# **Part 2: Intersection of Two Linked Lists (#160)**

### **31. How would you compare node references instead of node values?**

Two linked lists intersect when they share the **same node object**, not merely nodes containing equal values.

Use strict reference equality:

```javascript
function getIntersectionNode(headA, headB) {
  let a = headA;
  let b = headB;

  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }

  return a;
}
```

Example:

```plaintext
List A: 1 → 2 ─┐
               ├→ 8 → 9
List B: 3 → 4 ─┘
```

Both lists reference the same node containing `8`.

```javascript
a === b; // true
```

Comparing `a.val === b.val` would be incorrect because different nodes can have equal values.

**Complexity:** O(N + M) time, O(1) space.

### **32. How would you solve intersection using a Set?**

Store every node from the first list in a Set.

Then traverse the second list and check whether each node already exists.

```javascript
function intersectionUsingSet(headA, headB) {
  const visited = new Set();

  let current = headA;

  while (current) {
    visited.add(current);
    current = current.next;
  }

  current = headB;

  while (current) {
    if (visited.has(current)) {
      return current;
    }

    current = current.next;
  }

  return null;
}
```

**Complexity:**

- Time: O(N + M) expected
- Auxiliary space: O(N)

**Trade-off:** Easy to understand, but uses additional memory.

### **33. How would you solve intersection using the length-alignment technique?**

Calculate both list lengths.

Advance the pointer of the longer list by the difference in lengths.

Then move both pointers together until they reference the same node.

```javascript
function getLength(head) {
  let length = 0;

  while (head) {
    length++;
    head = head.next;
  }

  return length;
}

function intersectionByLength(headA, headB) {
  let lenA = getLength(headA);
  let lenB = getLength(headB);

  let a = headA;
  let b = headB;

  while (lenA > lenB) {
    a = a.next;
    lenA--;
  }

  while (lenB > lenA) {
    b = b.next;
    lenB--;
  }

  while (a !== b) {
    a = a.next;
    b = b.next;
  }

  return a;
}
```

**Example:**

```plaintext
A: 1 → 2 → 3 → 8 → 9
B:       4 → 8 → 9
```

Lengths:

```plaintext
A = 5
B = 3
Difference = 2
```

Advance A by two nodes:

```plaintext
A: 3 → 8 → 9
B: 4 → 8 → 9
```

Move both pointers until they meet at node `8`.

**Complexity:** O(N + M) time, O(1) space.

### **34. How would you handle two lists that do not intersect?**

The pointer-switching approach naturally handles this.

```javascript
function getIntersectionNode(headA, headB) {
  let a = headA;
  let b = headB;

  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }

  return a;
}
```

When there is no intersection:

```plaintext
A: 1 → 2 → null
B: 3 → 4 → null
```

Both pointers eventually become `null` at the same time.

Output:

```javascript
null;
```

**Complexity:** O(N + M) time, O(1) space.

### **35. How would you find the intersection without modifying either linked list?**

Use pointer switching or length alignment.

Neither algorithm changes:

- Node values.
- `next` references.
- List structure.

```javascript
function intersectionReadOnly(headA, headB) {
  let p1 = headA;
  let p2 = headB;

  while (p1 !== p2) {
    p1 = p1 ? p1.next : headB;
    p2 = p2 ? p2.next : headA;
  }

  return p1;
}
```

**Complexity:** O(N + M) time, O(1) auxiliary space.

### **36. How would you handle intersection when one or both linked lists contain cycles?**

The ordinary pointer-switching algorithm assumes both lists are acyclic.

For cyclic lists, first identify each cycle's entry node using Floyd's algorithm.

There are three important cases:

1. One list is cyclic and the other is acyclic: they cannot share a node. If they shared a node, the second list would also eventually enter the cycle.
2. Both are cyclic with different, disjoint cycles: no intersection.
3. Both are cyclic and share a cycle: they intersect somewhere on that cycle.

Here is a helper to detect the cycle entry:

```javascript
function getCycleEntry(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      slow = head;

      while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
      }

      return slow;
    }
  }

  return null;
}
```

For two lists with cycle entries:

```javascript
function cyclicListsIntersect(headA, headB) {
  const entryA = getCycleEntry(headA);
  const entryB = getCycleEntry(headB);

  if (!entryA || !entryB) {
    return null;
  }

  // Check whether both entries belong to the same cycle.
  let current = entryA;

  do {
    if (current === entryB) {
      return entryA;
    }

    current = current.next;
  } while (current !== entryA);

  return null;
}
```

This helper returns `entryA` when both lists share a cycle. It does not necessarily find the earliest shared node before the cycle.

**Senior-level detail:** If the cycle entries are identical, you can align the lengths of the prefixes before the cycle and search for an earlier shared node. If the entries differ but belong to the same cycle, there is no unique first intersection on the cycle without an additional convention.

### **37. What is the optimal time and space complexity?**

For two acyclic linked lists:

| Approach                     | Time              | Auxiliary space |
| ---------------------------- | ----------------- | --------------- |
| Brute force nested traversal | O(N × M)          | O(1)            |
| Set                          | O(N + M) expected | O(N)            |
| Length alignment             | O(N + M)          | O(1)            |
| Pointer switching            | O(N + M)          | O(1)            |

**Optimal practical solution:** Pointer switching.

### **38. Why does the two-pointer switching approach work?**

Suppose:

- List A has length `N`.
- List B has length `M`.
- Their shared suffix has length `C`.

Pointer A travels:

```plaintext
A + B
```

Pointer B travels:

```plaintext
B + A
```

Both travel the same total distance:

\\[ N + M \\]

Therefore, they arrive at the intersection together.

If there is no intersection, both eventually reach `null`.

This handles different list lengths without explicitly calculating them.

### **39. What happens if the lists share multiple nodes?**

In singly linked lists, once two lists intersect, their remaining suffix must be identical.

Example:

```plaintext
A: 1 → 2 ─┐
          ├→ 8 → 9 → 10
B: 3 → 4 ─┘
```

Shared nodes:

```plaintext
8 → 9 → 10
```

The first common node is `8`.

Why?

Because every node has only one `next` reference. Once both lists point to the same node, they must follow the same remaining path.

### **40. How does pointer switching handle lists of different lengths?**

It compensates for the difference by making each pointer traverse both lists.

Example:

```plaintext
A: 1 → 2 → 3 → 8 → 9
B: 4 → 8 → 9
```

Pointer A:

```plaintext
1 → 2 → 3 → 8 → 9 → 4 → 8
```

Pointer B:

```plaintext
4 → 8 → 9 → 1 → 2 → 3 → 8
```

Both reach the shared node `8` after traversing an equal total distance.

**Implementation:**

```javascript
function getIntersectionNode(headA, headB) {
  let p1 = headA;
  let p2 = headB;

  while (p1 !== p2) {
    p1 = p1 === null ? headB : p1.next;
    p2 = p2 === null ? headA : p2.next;
  }

  return p1;
}
```

## **Batch 2: Interview revision**

| Problem           | Optimal technique       | Time       | Auxiliary space |
| ----------------- | ----------------------- | ---------- | --------------- |
| #876 Middle       | Slow and fast pointers  | O(N)       | O(1)            |
| #876 First middle | Adjusted loop condition | O(N)       | O(1)            |
| #876 Kth from end | Two pointers with gap K | O(N)       | O(1)            |
| #876 Merge Sort   | Split + merge           | O(N log N) | O(log N)        |
| #160 Intersection | Pointer switching       | O(N + M)   | O(1)            |

**Next batch: Questions 41–60 — Remove Nth Node From End (#19) and Swap Nodes in Pairs (#24).**

# **Batch 3: Questions 41–60**

## **#19 Remove Nth Node From End and #24 Swap Nodes in Pairs**

# **Part 1: Remove Nth Node From End (#19)**

### **41. How would you remove the Nth node from the end in one traversal?**

Use two pointers with a gap of `n` nodes.

A dummy node handles deletion of the head.

```javascript
function removeNthFromEnd(head, n) {
  if (n <= 0) return head;

  const dummy = { val: 0, next: head };

  let slow = dummy;
  let fast = dummy;

  // Move fast n steps ahead.
  for (let i = 0; i < n; i++) {
    if (!fast.next) return head; // Invalid n
    fast = fast.next;
  }

  // Move both pointers.
  while (fast.next) {
    slow = slow.next;
    fast = fast.next;
  }

  // Delete target node.
  slow.next = slow.next.next;

  return dummy.next;
}
```

Example:

```plaintext
Input:  1 → 2 → 3 → 4 → 5
n = 2

Output: 1 → 2 → 3 → 5
```

**Complexity:** O(N) time, O(1) auxiliary space.

### **42. How would you remove all occurrences of a given value?**

Use a dummy node and traverse the entire list.

```javascript
function removeAll(head, target) {
  const dummy = { val: 0, next: head };

  let current = dummy;

  while (current.next) {
    if (current.next.val === target) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:  1 → 2 → 3 → 2 → 4 → 2
Target: 2

Output: 1 → 3 → 4
```

**Important:** When deleting, do not advance `current`. Its new `next` might also be a target.

**Complexity:** O(N) time, O(1) space.

### **43. How would you remove the first occurrence instead of the Nth node?**

Traverse until the first matching node is found, then bypass it.

```javascript
function removeFirst(head, target) {
  const dummy = { val: 0, next: head };

  let current = dummy;

  while (current.next) {
    if (current.next.val === target) {
      current.next = current.next.next;
      break;
    }

    current = current.next;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:  1 → 2 → 3 → 2 → 4
Target: 2

Output: 1 → 3 → 2 → 4
```

**Complexity:** O(N) time, O(1) space.

### **44. How would you delete a node at a given index?**

Assume the index is zero-based.

```javascript
function deleteAtIndex(head, index) {
  if (index < 0) return head;

  const dummy = { val: 0, next: head };
  let current = dummy;

  for (let i = 0; i < index; i++) {
    if (!current.next) return head;
    current = current.next;
  }

  if (!current.next) return head;

  current.next = current.next.next;

  return dummy.next;
}
```

Example:

```plaintext
Input:  10 → 20 → 30 → 40
Index:  2

Output: 10 → 20 → 40
```

**Complexity:** O(N) time, O(1) space.

### **45. How would you delete a node without having access to the head?**

Copy the next node's value into the current node, then bypass the next node.

```javascript
function deleteNode(node) {
  if (!node || !node.next) {
    throw new Error("Cannot delete this node");
  }

  node.val = node.next.val;
  node.next = node.next.next;
}
```

Example:

```plaintext
Before:
1 → 2 → 3 → 4

Given node:
2

After:
1 → 3 → 4
```

**Limitation:** This cannot delete the actual tail node because there is no next node to copy.

Also, this changes the value stored in the supplied node rather than physically removing that node object.

**Complexity:** O(1) time, O(1) space.

### **46. How would you remove the Nth node from the end recursively?**

Use recursion to calculate each node's position from the end.

```javascript
function removeNthRecursive(head, n) {
  let position = 0;

  function remove(node) {
    if (!node) return null;

    node.next = remove(node.next);

    position++;

    if (position === n) {
      return node.next;
    }

    return node;
  }

  if (n <= 0) return head;

  return remove(head);
}
```

Example:

```plaintext
Input: 1 → 2 → 3 → 4 → 5
n = 2

Output: 1 → 2 → 3 → 5
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N) recursion stack.

**Trade-off:** Elegant, but iterative two-pointer logic is safer for very long lists because recursion can exceed the JavaScript call stack.

### **47. How would you handle deleting the head node?**

A dummy node eliminates the special case.

```javascript
function deleteHead(head) {
  const dummy = { val: 0, next: head };

  dummy.next = dummy.next ? dummy.next.next : null;

  return dummy.next;
}
```

Example:

```plaintext
Before: 10 → 20 → 30
After:  20 → 30
```

**Complexity:** O(1) time, O(1) space.

### **48. How would you handle invalid values of N?**

Define the behavior explicitly.

Possible invalid cases:

- `n <= 0`
- `n > list length`
- Empty linked list
- Non-integer `n`

A defensive implementation:

```javascript
function removeNthFromEndSafe(head, n) {
  if (!Number.isInteger(n) || n <= 0) {
    return head;
  }

  const dummy = { val: 0, next: head };

  let slow = dummy;
  let fast = dummy;

  for (let i = 0; i < n; i++) {
    if (!fast.next) return head;
    fast = fast.next;
  }

  while (fast.next) {
    slow = slow.next;
    fast = fast.next;
  }

  slow.next = slow.next.next;

  return dummy.next;
}
```

This implementation leaves the original list unchanged when `n` is invalid.

### **49. How would you remove the Nth node from the end of a doubly linked list?**

Update both `next` and `prev` references.

```javascript
function removeNthFromEndDLL(head, n) {
  if (!head || !Number.isInteger(n) || n <= 0) {
    return head;
  }

  let current = head;

  // Find length.
  let length = 0;

  while (current) {
    length++;
    current = current.next;
  }

  if (n > length) return head;

  // Position from beginning.
  let steps = length - n;

  current = head;

  while (steps-- > 0) {
    current = current.next;
  }

  if (current.prev) {
    current.prev.next = current.next;
  } else {
    head = current.next;
  }

  if (current.next) {
    current.next.prev = current.prev;
  }

  return head;
}
```

**Complexity:** O(N) time, O(1) space.

**Important:** If the node is the head, update the head reference. If it is the tail, its previous node becomes the new tail.

### **50. How would you remove multiple Nth positions efficiently?**

If multiple positions are measured from the original end, first calculate the list length and convert each position to a zero-based index from the beginning.

For multiple deletions, use a Set of target indices and traverse once.

```javascript
function removeMultipleFromEnd(head, positions) {
  let length = 0;

  for (let current = head; current; current = current.next) {
    length++;
  }

  const indices = new Set();

  for (const n of positions) {
    if (Number.isInteger(n) && n > 0 && n <= length) {
      indices.add(length - n);
    }
  }

  const dummy = { val: 0, next: head };
  let current = dummy;
  let index = 0;

  while (current.next) {
    if (indices.has(index)) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }

    index++;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:  10 → 20 → 30 → 40 → 50
Positions from end: [1, 3]

Deleted: 30, 50

Output: 10 → 20 → 40
```

**Complexity:**

- Time: O(N + K), where K is the number of requested positions.
- Auxiliary space: O(K).

# **Part 2: Swap Nodes in Pairs (#24)**

### **51. How would you swap nodes in pairs without using an auxiliary array?**

Use pointer manipulation with a dummy node.

```javascript
function swapPairs(head) {
  const dummy = { val: 0, next: head };

  let previous = dummy;

  while (previous.next && previous.next.next) {
    const first = previous.next;
    const second = first.next;

    first.next = second.next;
    second.next = first;
    previous.next = second;

    previous = first;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4

Output:
2 → 1 → 4 → 3
```

**Complexity:** O(N) time, O(1) space.

### **52. Can you physically rearrange nodes instead of swapping values?**

Yes. The previous implementation physically changes `next` references.

For example:

```javascript
first.next = second.next;
second.next = first;
previous.next = second;
```

It does not swap `val` properties.

This is important when:

- Node values are immutable.
- Nodes contain additional metadata.
- Node identity must be preserved.

### **53. How would you handle an odd-length linked list?**

The final unpaired node remains unchanged.

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5

Output:
2 → 1 → 4 → 3 → 5
```

The loop condition ensures that two nodes exist before swapping:

```javascript
while (previous.next && previous.next.next)
```

Therefore, the final node is never accessed as part of an incomplete pair.

### **54. How would you solve pair swapping for a doubly linked list?**

Update both `next` and `prev` references.

```javascript
function swapPairsDLL(head) {
  if (!head || !head.next) return head;

  let current = head;
  let newHead = head.next;

  while (current && current.next) {
    const first = current;
    const second = first.next;
    const before = first.prev;
    const after = second.next;

    // Connect previous section to second.
    second.prev = before;

    if (before) {
      before.next = second;
    }

    // Swap pair.
    second.next = first;
    first.prev = second;

    // Connect pair to remaining list.
    first.next = after;

    if (after) {
      after.prev = first;
    }

    // Move to next pair.
    current = after;
  }

  newHead.prev = null;

  return newHead;
}
```

Example:

```plaintext
Before:
1 ⇄ 2 ⇄ 3 ⇄ 4

After:
2 ⇄ 1 ⇄ 4 ⇄ 3
```

**Complexity:** O(N) time, O(1) space.

### **55. Can you implement pair swapping recursively?**

Yes.

```javascript
function swapPairsRecursive(head) {
  if (!head || !head.next) {
    return head;
  }

  const first = head;
  const second = head.next;

  first.next = swapPairsRecursive(second.next);

  second.next = first;

  return second;
}
```

Example:

```plaintext
1 → 2 → 3 → 4

2 → 1 → 4 → 3
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N/2), which is O(N), due to recursion.

**Trade-off:** Recursive implementation is concise, but iterative swapping avoids recursion overhead.

### **56. How would you prove the resulting node order mathematically?**

For a list of N nodes, group nodes into pairs:

\\[ (1,2), (3,4), (5,6), \ldots \\]

For every complete pair `(a, b)`, the transformation is:

\\[ (a,b) \rightarrow (b,a) \\]

The resulting sequence is:

\\[ (2,1), (4,3), (6,5), \ldots \\]

If N is odd, the final node has no partner and remains unchanged.

The algorithm preserves every node exactly once, so it neither loses nor duplicates nodes.

### **57. What happens if the linked list contains duplicate values?**

The algorithm still works because it swaps node references rather than comparing values.

Example:

```plaintext
Input:
1 → 1 → 2 → 2

Output:
1 → 1 → 2 → 2
```

Although the visible values look unchanged, the node objects have been swapped.

This distinction matters when node identity is important.

### **58. How would you preserve the original linked list?**

Create a new list rather than changing the original node references.

```javascript
function swapPairsCopy(head) {
  const dummy = { val: 0, next: null };
  let tail = dummy;

  let current = head;

  while (current && current.next) {
    const first = current;
    const second = current.next;

    tail.next = { val: second.val, next: null };
    tail = tail.next;

    tail.next = { val: first.val, next: null };
    tail = tail.next;

    current = second.next;
  }

  if (current) {
    tail.next = { val: current.val, next: null };
  }

  return dummy.next;
}
```

Example:

```plaintext
Original:
1 → 2 → 3 → 4

New list:
2 → 1 → 4 → 3
```

The original nodes remain untouched.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N)

**Important:** This copies values, not arbitrary node metadata. For a general-purpose deep copy, copy all required fields.

### **59. Can you perform the operation in O(1) auxiliary space?**

Yes. The iterative pointer-based implementation uses only:

- `dummy`
- `previous`
- `first`
- `second`

No additional collection or recursion is needed.

**Complexity:** O(N) time, O(1) auxiliary space.

### **60. How would you swap nodes in groups of K instead of pairs?**

Use a helper that reverses exactly K nodes, but only after confirming that a complete group exists.

```javascript
function reverseKGroup(head, k) {
  if (k <= 1 || !head) return head;

  const dummy = { val: 0, next: head };
  let groupPrevious = dummy;

  while (true) {
    // Find the Kth node.
    let kth = groupPrevious;

    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    // Incomplete group: leave it unchanged.
    if (!kth) break;

    const groupNext = kth.next;

    // Reverse current group.
    let previous = groupNext;
    let current = groupPrevious.next;

    while (current !== groupNext) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }

    // Connect reversed group.
    const oldGroupHead = groupPrevious.next;

    groupPrevious.next = kth;
    groupPrevious = oldGroupHead;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5
K = 3

Output:
3 → 2 → 1 → 4 → 5
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

For K = 2, this is equivalent to swapping nodes in pairs.

## **Batch 3: Interview revision**

| Problem                    | Optimal technique     | Time | Auxiliary space |
| -------------------------- | --------------------- | ---- | --------------- |
| #19 Remove Nth from end    | Two pointers + dummy  | O(N) | O(1)            |
| #19 Remove all occurrences | Dummy + traversal     | O(N) | O(1)            |
| #19 Recursive removal      | Recursion             | O(N) | O(N)            |
| #24 Swap pairs             | Pointer rearrangement | O(N) | O(1)            |
| #24 Recursive swap         | Recursion             | O(N) | O(N)            |
| #24 Swap groups of K       | Group reversal        | O(N) | O(1)            |

**Senior-level points to remember:**

1. Dummy nodes simplify head deletion and pair swapping.
2. Always validate input such as `n` and `k`.
3. Distinguish swapping node values from swapping node references.
4. Recursive solutions can overflow the JavaScript call stack on very long lists.
5. For doubly linked lists, update both `next` and `prev` references.

**Next batch: Questions 61–80 — Reverse Linked List II (#92) and Rotate List (#61).**

# **Batch 4: Questions 61–80**

## **#92 Reverse Linked List II and #61 Rotate List**

# **Part 1: Reverse Linked List II (#92)**

### **61. How would you reverse a linked list between positions&#x20;**`left`**&#x20;and&#x20;**`right`**?**

Use the **in-place head-insertion technique**.

- Move to the node immediately before `left`.
- Repeatedly take the next node and move it to the beginning of the selected section.
- Continue until the section is reversed.

```javascript
function reverseBetween(head, left, right) {
  if (!head || left === right) return head;

  if (left < 1 || right < left) return head;

  const dummy = { val: 0, next: head };
  let before = dummy;

  // Move before the reversal section.
  for (let i = 1; i < left; i++) {
    if (!before.next) return head;
    before = before.next;
  }

  const current = before.next;

  // Move nodes to the front of the section.
  for (let i = 0; i < right - left; i++) {
    if (!current.next) return head;

    const moving = current.next;

    current.next = moving.next;
    moving.next = before.next;
    before.next = moving;
  }

  return dummy.next;
}
```

**Example:**

```plaintext
Input:
1 → 2 → 3 → 4 → 5

left = 2
right = 4

Output:
1 → 4 → 3 → 2 → 5
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

### **62. How would you reverse a sublist without modifying nodes outside the range?**

Use pointer manipulation only inside the selected range.

The previous implementation preserves all nodes outside the range and changes only the links necessary to reverse the selected section.

```javascript
function reverseRange(head, left, right) {
  const dummy = { val: 0, next: head };
  let before = dummy;

  for (let i = 1; i < left; i++) {
    before = before.next;
  }

  let current = before.next;

  for (let i = 0; i < right - left; i++) {
    const moving = current.next;

    current.next = moving.next;
    moving.next = before.next;
    before.next = moving;
  }

  return dummy.next;
}
```

Example:

```plaintext
Before:
1 → 2 → 3 → 4 → 5

Reverse positions 2–4:

After:
1 → 4 → 3 → 2 → 5
```

Nodes `1` and `5` remain in their original positions.

**Complexity:** O(N) time, O(1) space.

### **63. How would you reverse a sublist recursively?**

First skip nodes until reaching the starting position. Then reverse the required number of nodes recursively.

```javascript
function reverseBetweenRecursive(head, left, right) {
  let successor = null;

  function reverseFirstN(node, n) {
    if (n === 1) {
      successor = node.next;
      return node;
    }

    const newHead = reverseFirstN(node.next, n - 1);

    node.next.next = node;
    node.next = successor;

    return newHead;
  }

  function reverseFrom(node, start, end) {
    if (start === 1) {
      return reverseFirstN(node, end);
    }

    node.next = reverseFrom(node.next, start - 1, end - 1);

    return node;
  }

  if (!head || left < 1 || right < left) return head;

  return reverseFrom(head, left, right);
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N) worst case due to recursion.

**Trade-off:** Useful for understanding recursion, but iterative reversal is generally safer in JavaScript.

### **64. How would you reverse a sublist using a stack?**

Store the selected nodes in a stack, then reconnect them in reverse order.

```javascript
function reverseBetweenStack(head, left, right) {
  const dummy = { val: 0, next: head };
  let before = dummy;

  for (let i = 1; i < left; i++) {
    if (!before.next) return head;
    before = before.next;
  }

  const stack = [];
  let current = before.next;

  for (let i = left; i <= right; i++) {
    if (!current) return head;

    stack.push(current);
    current = current.next;
  }

  while (stack.length) {
    const node = stack.pop();

    before.next = node;
    before = node;
  }

  before.next = current;

  return dummy.next;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(right − left + 1)

**Trade-off:** Easier to understand, but uses extra memory.

### **65. How would you reverse a sublist in a doubly linked list?**

A doubly linked list requires updating both `next` and `prev`.

One simple approach is to reverse the links of every node in the selected range.

```javascript
function reverseBetweenDLL(head, left, right) {
  if (!head || left === right) return head;

  let current = head;

  for (let i = 1; i < left; i++) {
    if (!current) return head;
    current = current.next;
  }

  let start = current;
  let end = current;

  for (let i = left; i < right; i++) {
    if (!end.next) return head;
    end = end.next;
  }

  const before = start.prev;
  const after = end.next;

  current = start;

  while (current !== after) {
    const next = current.next;

    current.next = current.prev;
    current.prev = next;

    current = next;
  }

  // Reconnect the reversed section.
  start.next = after;

  if (after) {
    after.prev = start;
  }

  end.prev = before;

  if (before) {
    before.next = end;
  } else {
    head = end;
  }

  return head;
}
```

**Complexity:** O(N) time, O(1) space.

### **66. How would you reverse a sublist if&#x20;**`left`**&#x20;and&#x20;**`right`**&#x20;are given as node references?**

Instead of positions, use the node references to identify the range.

Assume `start` and `end` belong to the same singly linked list, and `end` is reachable from `start`.

```javascript
function reverseBetweenNodes(head, start, end) {
  if (!head || !start || !end || start === end) {
    return head;
  }

  let before = null;
  let current = head;

  while (current && current !== start) {
    before = current;
    current = current.next;
  }

  if (!current) return head;

  // Confirm end is reachable from start.
  let check = start;

  while (check && check !== end) {
    check = check.next;
  }

  if (!check) return head;

  const after = end.next;

  let previous = after;
  current = start;

  while (current !== after) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }

  if (before) {
    before.next = end;
  } else {
    head = end;
  }

  return head;
}
```

**Complexity:** O(N) time, O(1) space.

### **67. How would you reverse multiple sublists in one linked list?**

Suppose the input contains non-overlapping ranges.

Process ranges in ascending order, adjusting positions carefully because earlier reversals do not change list length.

```javascript
function reverseMultipleRanges(head, ranges) {
  for (const [left, right] of ranges) {
    head = reverseBetween(head, left, right);
  }

  return head;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5 → 6 → 7

Ranges:
[2, 3], [5, 7]

After first range:
1 → 3 → 2 → 4 → 5 → 6 → 7

After second range:
1 → 3 → 2 → 4 → 7 → 6 → 5
```

**Complexity:** O(K × N), where K is the number of ranges.

For many ranges, a more efficient solution may require processing the list once and handling all range boundaries together.

### **68. How would you handle invalid&#x20;**`left`**&#x20;and&#x20;**`right`**&#x20;positions?**

Define clear input rules:

- `left` must be at least 1.
- `right` must be greater than or equal to `left`.
- `right` must not exceed list length.
- Both positions should be integers.

A defensive implementation:

```javascript
function reverseBetweenSafe(head, left, right) {
  if (
    !Number.isInteger(left) ||
    !Number.isInteger(right) ||
    left < 1 ||
    right < left
  ) {
    return head;
  }

  const dummy = { val: 0, next: head };
  let before = dummy;

  for (let i = 1; i < left; i++) {
    if (!before.next) return head;
    before = before.next;
  }

  const current = before.next;

  if (!current) return head;

  for (let i = 0; i < right - left; i++) {
    if (!current.next) return head;

    const moving = current.next;

    current.next = moving.next;
    moving.next = before.next;
    before.next = moving;
  }

  return dummy.next;
}
```

This returns the original head for invalid ranges.

### **69. Can you reverse a sublist in O(1) auxiliary space?**

Yes. The iterative head-insertion algorithm uses only a fixed number of pointers.

```javascript
function reverseBetweenConstantSpace(head, left, right) {
  const dummy = { val: 0, next: head };
  let before = dummy;

  for (let i = 1; i < left; i++) {
    before = before.next;
  }

  let current = before.next;

  for (let i = 0; i < right - left; i++) {
    const moving = current.next;

    current.next = moving.next;
    moving.next = before.next;
    before.next = moving;
  }

  return dummy.next;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

No array, stack, or recursion is needed.

### **70. How would you prove that sublist reversal preserves all nodes?**

Let the original list be divided into three parts:

\\[ A \rightarrow B \rightarrow C \\]

Where:

- A is the prefix before the selected range.
- B is the selected range.
- C is the suffix after the selected range.

The operation changes:

\\[ A \rightarrow B \rightarrow C \\]

Into:

\\[ A \rightarrow reverse(B) \rightarrow C \\]

Every node in B is visited exactly once and its `next` reference is redirected.

No node is created or removed, and A and C remain connected to the reversed range.

Therefore:

- Every original node remains reachable.
- No node is duplicated.
- No node is lost.
- The prefix and suffix retain their original order.

# **Part 2: Rotate List (#61)**

### **71. How would you rotate a linked list to the right by K positions?**

First calculate the length, then connect the tail to the head to form a temporary circle.

Find the new tail and break the circle.

```javascript
function rotateRight(head, k) {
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

  // Temporarily create a circle.
  tail.next = head;

  let stepsToNewTail = length - k - 1;
  let newTail = head;

  while (stepsToNewTail-- > 0) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  // Break the circle.
  newTail.next = null;

  return newHead;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5
k = 2

Output:
4 → 5 → 1 → 2 → 3
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

### **72. How would you rotate the list to the left instead of the right?**

For left rotation, the first K nodes move to the end.

```javascript
function rotateLeft(head, k) {
  if (!head || !head.next || k === 0) {
    return head;
  }

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) return head;

  tail.next = head;

  let newTail = head;

  for (let i = 1; i < k; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  newTail.next = null;

  return newHead;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5
k = 2

Output:
3 → 4 → 5 → 1 → 2
```

**Complexity:** O(N) time, O(1) space.

### **73. How would you rotate a list when K is greater than its length?**

Use modulo.

\\[ effectiveK = K \bmod N \\]

Example:

```plaintext
List length = 5
K = 12

Effective rotation:
12 % 5 = 2
```

Therefore, rotating by 12 positions is equivalent to rotating by 2 positions.

The standard implementation handles this:

```javascript
k = k % length;
```

**Complexity:** O(N) time, O(1) space.

### **74. How would you rotate a linked list without creating a circular connection?**

Use the length to locate the new head and reconnect the two sections.

```javascript
function rotateRightWithoutCycle(head, k) {
  if (!head || !head.next || k === 0) return head;

  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  k %= length;

  if (k === 0) return head;

  let splitPosition = length - k - 1;
  let newTail = head;

  while (splitPosition-- > 0) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;
  newTail.next = null;

  let tail = newHead;

  while (tail.next) {
    tail = tail.next;
  }

  tail.next = head;

  return newHead;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

This version makes two traversals instead of temporarily forming a cycle.

### **75. How would you rotate a doubly linked list?**

Update both `next` and `prev` references.

```javascript
function rotateRightDLL(head, k) {
  if (!head || !head.next || k === 0) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) return head;

  // Form a circular doubly linked list.
  tail.next = head;
  head.prev = tail;

  let newTail = head;

  for (let i = 0; i < length - k - 1; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;

  // Break the circular connections.
  newTail.next = null;
  newHead.prev = null;

  return newHead;
}
```

Example:

```plaintext
Before:
1 ⇄ 2 ⇄ 3 ⇄ 4 ⇄ 5

After rotating right by 2:
4 ⇄ 5 ⇄ 1 ⇄ 2 ⇄ 3
```

**Complexity:** O(N) time, O(1) space.

### **76. How would you rotate a linked list multiple times efficiently?**

If all rotations are in the same direction, combine their counts.

For right rotations:

\\[ totalRotation = (k_1 + k_2 + \cdots + k_m) \bmod N \\]

```javascript
function rotateMultiple(head, rotations) {
  if (!head) return head;

  let length = 0;

  for (let current = head; current; current = current.next) {
    length++;
  }

  let total = 0;

  for (const k of rotations) {
    total = (total + (k % length)) % length;
  }

  return rotateRight(head, total);
}
```

Example:

```plaintext
Rotations: [2, 3, 4]
Length: 5

Total:
(2 + 3 + 4) % 5 = 4
```

Instead of rotating three times, rotate once by four positions.

**Complexity:** O(N + M), where M is the number of rotations.

### **77. How would you rotate the list when K is negative?**

Define negative K as rotation in the opposite direction.

For example:

- Positive K: rotate right.
- Negative K: rotate left.

Convert the direction into an equivalent right rotation:

\\[ rightK = ((K \bmod N) + N) \bmod N \\]

```javascript
function rotateWithNegativeK(head, k) {
  if (!head || !head.next) return head;

  let length = 0;

  for (let current = head; current; current = current.next) {
    length++;
  }

  const rightK = ((k % length) + length) % length;

  return rotateRight(head, rightK);
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5

k = -2

Equivalent left rotation by 2:

Output:
3 → 4 → 5 → 1 → 2
```

**Complexity:** O(N) time, O(1) space.

### **78. How would you rotate a list without modifying the original?**

Create a new list in rotated order.

```javascript
function rotateRightCopy(head, k) {
  if (!head) return null;

  const values = [];

  for (let current = head; current; current = current.next) {
    values.push(current.val);
  }

  const n = values.length;
  k %= n;

  const rotated = [...values.slice(n - k), ...values.slice(0, n - k)];

  const dummy = { val: 0, next: null };
  let tail = dummy;

  for (const value of rotated) {
    tail.next = { val: value, next: null };
    tail = tail.next;
  }

  return dummy.next;
}
```

Example:

```plaintext
Original:
1 → 2 → 3 → 4 → 5

New list:
4 → 5 → 1 → 2 → 3
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N)

The original list remains unchanged.

### **79. How would you rotate a very large linked list efficiently?**

Use an iterative algorithm and avoid:

- Recursion.
- Converting the entire list into an array.
- Creating unnecessary node objects.

The standard rotation algorithm requires:

1. One traversal to calculate length and find the tail.
2. A modulo operation.
3. One traversal to find the new tail.
4. One pointer update to break the temporary circle.

```javascript
function rotateLargeList(head, k) {
  if (!head || !head.next) return head;

  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k = k % length;

  if (k === 0) return head;

  tail.next = head;

  let newTail = head;

  for (let i = 0; i < length - k - 1; i++) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;
  newTail.next = null;

  return newHead;
}
```

**Complexity:** O(N) time, O(1) auxiliary space.

### **80. How would you prove that linked-list rotation preserves the original node order?**

Suppose the original list is:

\\[ A \rightarrow B \\]

Where:

- A contains the first `N-K` nodes.
- B contains the final K nodes.

Right rotation produces:

\\[ B \rightarrow A \\]

The internal order of A and B is unchanged.

Example:

```plaintext
Original:
1 → 2 → 3 → 4 → 5

A:
1 → 2 → 3

B:
4 → 5

Rotated:
4 → 5 → 1 → 2 → 3
```

Every node remains present exactly once. Only the connection between the two sections changes.

## **Batch 4: Interview revision**

| Problem                | Optimal technique             | Time     | Auxiliary space      |
| ---------------------- | ----------------------------- | -------- | -------------------- |
| #92 Reverse sublist    | Head insertion                | O(N)     | O(1)                 |
| #92 Recursive reversal | Recursion                     | O(N)     | O(N)                 |
| #92 Stack reversal     | Stack                         | O(N)     | O(N)                 |
| #61 Rotate right       | Temporary circular connection | O(N)     | O(1)                 |
| #61 Rotate left        | Find new head and break       | O(N)     | O(1)                 |
| #61 Multiple rotations | Combine with modulo           | O(N + M) | O(1) excluding input |

**Senior-level points to remember:**

1. Dummy nodes simplify reversal when the range begins at the head.
2. Always validate `left` and `right` before pointer manipulation.
3. Use modulo to avoid unnecessary rotations.
4. If you temporarily create a cycle, always break it before returning.
5. For doubly linked lists, update both directions.
6. Prefer iterative solutions for very large linked lists.

**Next batch: Questions 81–100 — Reverse Nodes in K-Group (#25) and Palindrome Linked List (#234).**

# **Batch 5: Questions 81–100**

## **#25 Reverse Nodes in K-Group and #234 Palindrome Linked List**

# **Part 1: Reverse Nodes in K-Group (#25)**

### **81. How would you reverse nodes in groups of K?**

Use an iterative approach:

1. Find the Kth node.
2. If fewer than K nodes remain, leave them unchanged.
3. Reverse the current group.
4. Connect the reversed group to the previous group.
5. Continue.

```javascript
function reverseKGroup(head, k) {
  if (!head || k <= 1) return head;

  const dummy = { val: 0, next: head };
  let groupPrev = dummy;

  while (true) {
    // Find the Kth node.
    let kth = groupPrev;

    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    // Not enough nodes: leave remaining nodes unchanged.
    if (!kth) break;

    const groupNext = kth.next;

    // Reverse the group.
    let prev = groupNext;
    let current = groupPrev.next;

    while (current !== groupNext) {
      const next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    // Reconnect the group.
    const oldGroupHead = groupPrev.next;

    groupPrev.next = kth;
    groupPrev = oldGroupHead;
  }

  return dummy.next;
}
```

**Example:**

```plaintext
Input:
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8

K = 3

Output:
3 → 2 → 1 → 6 → 5 → 4 → 7 → 8
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

### **82. How would you reverse groups of K while preserving the remaining incomplete group?**

Check that K nodes exist before reversing.

```javascript
function reverseKGroupSafe(head, k) {
  if (!head || k <= 1) return head;

  const dummy = { val: 0, next: head };
  let groupPrev = dummy;

  while (true) {
    let kth = groupPrev;

    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    if (!kth) break;

    const groupNext = kth.next;

    let previous = groupNext;
    let current = groupPrev.next;

    while (current !== groupNext) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }

    const oldHead = groupPrev.next;
    groupPrev.next = kth;
    groupPrev = oldHead;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5

K = 2

Output:
2 → 1 → 4 → 3 → 5
```

The final node remains unchanged.

### **83. How would you reverse groups of K recursively?**

Reverse the first K nodes, then recursively process the remaining list.

```javascript
function reverseKGroupRecursive(head, k) {
  if (!head || k <= 1) return head;

  // Check whether K nodes exist.
  let check = head;

  for (let i = 0; i < k; i++) {
    if (!check) return head;
    check = check.next;
  }

  // Reverse first K nodes.
  let previous = null;
  let current = head;

  for (let i = 0; i < k; i++) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }

  // Connect the reversed group to the remaining groups.
  head.next = reverseKGroupRecursive(current, k);

  return previous;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N/K) recursion stack.

**Trade-off:** Recursive code is concise, but the iterative implementation avoids stack growth.

### **84. How would you reverse groups of K without using a dummy node?**

Track the previous group's tail and the new head explicitly.

```javascript
function reverseKGroupWithoutDummy(head, k) {
  if (!head || k <= 1) return head;

  let newHead = null;
  let groupPrev = null;
  let current = head;

  while (current) {
    let kth = current;

    for (let i = 1; i < k && kth; i++) {
      kth = kth.next;
    }

    if (!kth) break;

    const groupNext = kth.next;

    let previous = groupNext;
    let node = current;

    while (node !== groupNext) {
      const next = node.next;
      node.next = previous;
      previous = node;
      node = next;
    }

    if (!newHead) {
      newHead = kth;
    }

    if (groupPrev) {
      groupPrev.next = kth;
    }

    groupPrev = current;
    current = groupNext;
  }

  if (!newHead) return head;

  return newHead;
}
```

**Complexity:** O(N) time, O(1) space.

**Trade-off:** Avoids a dummy node but requires additional handling for the first group.

### **85. How would you reverse groups of K in a doubly linked list?**

Update both `next` and `prev` pointers.

```javascript
function reverseKGroupDLL(head, k) {
  if (!head || k <= 1) return head;

  let current = head;
  let newHead = null;
  let previousGroupTail = null;

  while (current) {
    let kth = current;

    for (let i = 1; i < k && kth; i++) {
      kth = kth.next;
    }

    if (!kth) break;

    const groupNext = kth.next;
    let node = current;
    let previous = groupNext;

    while (node !== groupNext) {
      const next = node.next;

      node.next = previous;
      node.prev = next;

      previous = node;
      node = next;
    }

    const oldGroupHead = current;

    if (!newHead) {
      newHead = kth;
    }

    if (previousGroupTail) {
      previousGroupTail.next = kth;
      kth.prev = previousGroupTail;
    } else {
      kth.prev = null;
    }

    oldGroupHead.next = groupNext;

    if (groupNext) {
      groupNext.prev = oldGroupHead;
    }

    previousGroupTail = oldGroupHead;
    current = groupNext;
  }

  if (!newHead) return head;

  return newHead;
}
```

**Complexity:** O(N) time, O(1) space.

### **86. How would you reverse alternate groups of K nodes?**

Reverse the first K nodes, leave the next K nodes unchanged, and repeat.

```javascript
function reverseAlternateKGroup(head, k) {
  if (!head || k <= 1) return head;

  let current = head;
  let previous = null;
  let shouldReverse = true;

  while (current) {
    if (shouldReverse) {
      let groupTail = current;
      let count = 0;

      let prev = null;
      let node = current;

      while (node && count < k) {
        const next = node.next;
        node.next = prev;
        prev = node;
        node = next;
        count++;
      }

      if (!previous) {
        head = prev;
      } else {
        previous.next = prev;
      }

      groupTail.next = node;
      previous = groupTail;
      current = node;
    } else {
      let count = 0;

      while (current && count < k) {
        previous = current;
        current = current.next;
        count++;
      }
    }

    shouldReverse = !shouldReverse;
  }

  return head;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9
K = 3

Output:
3 → 2 → 1 → 4 → 5 → 6 → 9 → 8 → 7
```

**Complexity:** O(N) time, O(1) space.

### **87. How would you reverse groups of K only when the group contains distinct values?**

Check each group for duplicates before reversing it.

```javascript
function reverseDistinctGroups(head, k) {
  if (!head || k <= 1) return head;

  const dummy = { val: 0, next: head };
  let groupPrev = dummy;

  while (true) {
    let kth = groupPrev;

    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    if (!kth) break;

    const groupNext = kth.next;
    const values = new Set();

    let node = groupPrev.next;
    let distinct = true;

    while (node !== groupNext) {
      if (values.has(node.val)) {
        distinct = false;
        break;
      }

      values.add(node.val);
      node = node.next;
    }

    if (!distinct) {
      groupPrev = kth;
      continue;
    }

    let previous = groupNext;
    let current = groupPrev.next;

    while (current !== groupNext) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }

    const oldHead = groupPrev.next;
    groupPrev.next = kth;
    groupPrev = oldHead;
  }

  return dummy.next;
}
```

**Complexity:**

- Time: O(N) expected.
- Auxiliary space: O(K) for the Set.

### **88. How would you reverse groups of K when K is greater than the list length?**

If fewer than K nodes exist, leave the list unchanged.

```javascript
function reverseKGroup(head, k) {
  if (!head || k <= 1) return head;

  const dummy = { val: 0, next: head };
  let groupPrev = dummy;

  while (true) {
    let kth = groupPrev;

    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    if (!kth) break;

    const groupNext = kth.next;
    let previous = groupNext;
    let current = groupPrev.next;

    while (current !== groupNext) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }

    const oldHead = groupPrev.next;
    groupPrev.next = kth;
    groupPrev = oldHead;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:
1 → 2 → 3

K = 5

Output:
1 → 2 → 3
```

**Complexity:** O(N) time, O(1) space.

### **89. How would you reverse groups of K using an array?**

Store nodes in an array, then reconnect each complete group in reverse order.

```javascript
function reverseKGroupArray(head, k) {
  if (!head || k <= 1) return head;

  const nodes = [];

  for (let current = head; current; current = current.next) {
    nodes.push(current);
  }

  for (let i = 0; i + k <= nodes.length; i += k) {
    const group = nodes.slice(i, i + k).reverse();

    for (let j = 0; j < group.length - 1; j++) {
      group[j].next = group[j + 1];
    }

    group[group.length - 1].next = nodes[i + k] || null;

    if (i === 0) {
      head = group[0];
    }
  }

  return head;
}
```

**Complexity:**

- Time: O(N) expected.
- Auxiliary space: O(N).

**Trade-off:** Simple conceptually, but the iterative pointer-based solution is more memory-efficient.

### **90. How would you prove that K-group reversal preserves all nodes?**

Divide the list into complete groups:

\\[ G_1, G_2, \ldots, G_m \\]

For each complete group:

\\[ G_i \rightarrow reverse(G_i) \\]

The final incomplete group, if present, remains unchanged.

Since reversal only changes node links:

- Each node remains present.
- Each complete group retains exactly the same nodes.
- No node is duplicated or lost.
- The order inside each complete group is reversed.
- The order of the groups remains unchanged.

Therefore, the result contains exactly the original nodes.

# **Part 2: Palindrome Linked List (#234)**

### **91. How would you check whether a linked list is a palindrome?**

Use three steps:

1. Find the middle.
2. Reverse the second half.
3. Compare both halves.

```javascript
function isPalindrome(head) {
  if (!head || !head.next) return true;

  // Find the end of the first half.
  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Reverse the second half.
  let previous = null;
  let current = slow.next;

  while (current) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }

  // Compare both halves.
  let left = head;
  let right = previous;
  let result = true;

  while (right) {
    if (left.val !== right.val) {
      result = false;
      break;
    }

    left = left.next;
    right = right.next;
  }

  return result;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 2 → 1

Output:
true
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

This version reverses the second half and does not restore it. The next question covers preserving the original structure.

### **92. How would you check a palindrome without modifying the original list?**

Reverse the second half temporarily, compare the values, then restore the original links.

```javascript
function isPalindromeRestore(head) {
  if (!head || !head.next) return true;

  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  function reverse(node) {
    let previous = null;
    let current = node;

    while (current) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }

    return previous;
  }

  const secondHalf = reverse(slow.next);

  let left = head;
  let right = secondHalf;
  let result = true;

  while (right) {
    if (left.val !== right.val) {
      result = false;
      break;
    }

    left = left.next;
    right = right.next;
  }

  // Restore the original list.
  slow.next = reverse(secondHalf);

  return result;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

**Senior-level point:** Restore the list even when a mismatch is found. This matters when other code retains references to the same nodes.

### **93. How would you check a palindrome using a stack?**

Push the first half of the values onto a stack, then compare them with the second half.

```javascript
function isPalindromeStack(head) {
  const stack = [];

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    stack.push(slow.val);
    slow = slow.next;
    fast = fast.next.next;
  }

  // Skip the middle node for odd-length lists.
  if (fast) {
    slow = slow.next;
  }

  while (slow) {
    if (stack.pop() !== slow.val) {
      return false;
    }

    slow = slow.next;
  }

  return true;
}
```

Example:

```plaintext
Input:
1 → 2 → 3 → 2 → 1

Stack:
[1, 2]

Second half:
2 → 1

Output:
true
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N)

**Trade-off:** Easier to understand, but requires extra memory.

### **94. How would you check a palindrome recursively?**

Use recursion to compare nodes from opposite ends.

```javascript
function isPalindromeRecursive(head) {
  let left = head;

  function check(right) {
    if (!right) return true;

    const result = check(right.next);

    if (!result) return false;

    const matches = left.val === right.val;

    left = left.next;

    return matches;
  }

  return check(head);
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N) recursion stack.

**Trade-off:** Concise, but may overflow the JavaScript call stack for very long lists.

### **95. How would you handle an odd-length linked list?**

Skip the middle node because it does not need a matching partner.

Example:

```plaintext
1 → 2 → 3 → 2 → 1
        ↑
      Middle
```

The first half to compare is:

```plaintext
1 → 2
```

The second half to compare is:

```plaintext
2 → 1
```

In the stack implementation:

```javascript
if (fast) {
  slow = slow.next;
}
```

In the in-place reversal implementation, the comparison naturally stops when the reversed second half reaches `null`.

### **96. How would you handle an even-length linked list?**

For even-length lists, divide the list into two equal halves.

Example:

```plaintext
1 → 2 → 2 → 1
```

The two halves are:

```plaintext
First:  1 → 2
Second: 2 → 1
```

The slow/fast technique finds the end of the first half using:

```javascript
while (fast.next && fast.next.next) {
  slow = slow.next;
  fast = fast.next.next;
}
```

This condition works for both odd and even lengths.

### **97. How would you check a palindrome for a doubly linked list?**

Use two pointers:

- One at the head.
- One at the tail.

Compare values and move inward.

```javascript
function isPalindromeDLL(head, tail) {
  let left = head;
  let right = tail;

  while (left && right && left !== right && left.prev !== right) {
    if (left.val !== right.val) {
      return false;
    }

    left = left.next;
    right = right.prev;
  }

  if (left && right && left === right) {
    return true;
  }

  return left?.val === right?.val;
}
```

A simpler version can use the list length to determine exactly how many comparisons are required.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

### **98. How would you check a palindrome without using extra memory or modifying nodes?**

For a singly linked list, use the slow/fast pointer approach and reverse the second half in place.

To satisfy the requirement that the original list is unchanged, restore the second half after comparison.

This is the implementation from Question 92.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1)

There is an important distinction:

- No extra data structure: yes.
- No temporary modification whatsoever: not generally achievable with the same simple O(N), O(1) singly linked-list approach.

### **99. How would you handle case-insensitive string values in a palindrome linked list?**

Normalize values before comparing them.

For string values:

```javascript
function isPalindromeCaseInsensitive(head) {
  if (!head) return true;

  const values = [];

  for (let current = head; current; current = current.next) {
    values.push(String(current.val).toLocaleLowerCase());
  }

  let left = 0;
  let right = values.length - 1;

  while (left < right) {
    if (values[left] !== values[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}
```

Example:

```plaintext
Input:
"Madam" → "A" → "MADAM"

Output:
true
```

**Complexity:**

- Time: O(N + total string-processing cost)
- Auxiliary space: O(N)

For Unicode-sensitive comparisons, normalization may also be needed:

```javascript
value.normalize("NFC").toLocaleLowerCase();
```

### **100. How would you check whether a linked list is a palindrome when values are complex objects?**

Do not compare object references unless reference identity is the intended requirement.

Instead, provide a comparison function.

```javascript
function isPalindromeBy(head, equals) {
  const values = [];

  for (let current = head; current; current = current.next) {
    values.push(current.val);
  }

  let left = 0;
  let right = values.length - 1;

  while (left < right) {
    if (!equals(values[left], values[right])) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}
```

Example:

```javascript
const equals = (a, b) => a.id === b.id && a.name === b.name;

const result = isPalindromeBy(head, equals);
```

**Complexity:**

- Time: O(N) comparisons, plus the cost of each comparison.
- Auxiliary space: O(N).

## **Batch 5: Interview revision**

| Problem                | Approach                        | Time | Auxiliary space |
| ---------------------- | ------------------------------- | ---- | --------------- |
| #25 Reverse K groups   | Iterative pointer reversal      | O(N) | O(1)            |
| #25 Recursive reversal | Recursion                       | O(N) | O(N/K)          |
| #25 Alternate groups   | Iterative reversal and skipping | O(N) | O(1)            |
| #234 Palindrome        | Reverse second half             | O(N) | O(1)            |
| #234 Palindrome        | Stack                           | O(N) | O(N)            |
| #234 Palindrome        | Recursion                       | O(N) | O(N)            |
| #234 Restore original  | Reverse, compare, reverse back  | O(N) | O(1)            |

**Senior-level points to remember:**

1. Check that a complete K-sized group exists before reversing it.
2. Preserve the incomplete final group when required.
3. Distinguish reversing node references from swapping values.
4. Restore the second half of a palindrome list when callers expect the original structure.
5. Consider recursion stack limits in JavaScript.
6. For custom object values, use an explicit equality function.

**Next batch: Questions 101–120 — Add Two Numbers (#2) and Merge K Sorted Lists (#23).**

# **Batch 6: Questions 101–120**

## **#2 Add Two Numbers and #23 Merge K Sorted Lists**

# **Part 1: Add Two Numbers (#2)**

The numbers are represented as linked lists, with digits stored in reverse order.

Example:

```plaintext
Number 1: 2 → 4 → 3  (342)
Number 2: 5 → 6 → 4  (465)

Result:   7 → 0 → 8  (807)
```

### **101. How would you add two numbers represented by linked lists?**

Use a carry variable and process both lists digit by digit.

```javascript
function addTwoNumbers(l1, l2) {
  const dummy = { val: 0, next: null };

  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const x = l1 ? l1.val : 0;
    const y = l2 ? l2.val : 0;

    const sum = x + y + carry;

    carry = Math.floor(sum / 10);

    current.next = {
      val: sum % 10,
      next: null,
    };

    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
}
```

**Example:**

```plaintext
Input:
2 → 4 → 3
5 → 6 → 4

Calculation:
2 + 5 = 7
4 + 6 = 10  → digit 0, carry 1
3 + 4 + 1 = 8

Output:
7 → 0 → 8
```

**Complexity:**

- Time: O(max(N, M))
- Auxiliary space: O(1), excluding the output list.

### **102. How would you handle numbers with different lengths?**

Treat the missing digits as zero.

```javascript
function addDifferentLengths(l1, l2) {
  const dummy = { val: 0, next: null };

  let tail = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const a = l1 ? l1.val : 0;
    const b = l2 ? l2.val : 0;

    const sum = a + b + carry;

    carry = Math.floor(sum / 10);

    tail.next = {
      val: sum % 10,
      next: null,
    };

    tail = tail.next;

    l1 = l1 ? l1.next : null;
    l2 = l2 ? l2.next : null;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:
9 → 9 → 9
1

Calculation:
9 + 1 = 10
9 + 1 = 10
9 + 1 = 10

Output:
0 → 0 → 0 → 1
```

**Complexity:** O(max(N, M)) time, O(1) auxiliary space.

### **103. How would you handle a final carry?**

Continue the loop while `carry` is non-zero.

```javascript
while (l1 || l2 || carry) {
  // Addition logic
}
```

Example:

```plaintext
Input:
9 → 9
1

Calculation:
9 + 1 = 10
9 + 0 + 1 = 10

Output:
0 → 0 → 1
```

The final `1` is created as an additional node.

### **104. How would you add numbers without modifying the original lists?**

Create new nodes for the result.

The standard implementation in Question 101 already does this.

It reads the input nodes but only assigns new objects to the result:

```javascript
current.next = {
  val: sum % 10,
  next: null,
};
```

It never changes:

```javascript
l1.next;
l2.next;
l1.val;
l2.val;
```

**Complexity:**

- Time: O(max(N, M))
- Auxiliary space: O(1), excluding output storage.
- Output space: O(max(N, M) + 1).

### **105. How would you add numbers when digits are stored in forward order?**

For forward-order digits, the most significant digit comes first.

Example:

```plaintext
724 + 564 = 1288

Input:
7 → 2 → 4
5 → 6 → 4

Output:
1 → 2 → 8 → 8
```

Use stacks to process digits from right to left.

```javascript
function addForwardNumbers(l1, l2) {
  const stack1 = [];
  const stack2 = [];

  while (l1) {
    stack1.push(l1.val);
    l1 = l1.next;
  }

  while (l2) {
    stack2.push(l2.val);
    l2 = l2.next;
  }

  let carry = 0;
  let result = null;

  while (stack1.length || stack2.length || carry) {
    const a = stack1.length ? stack1.pop() : 0;
    const b = stack2.length ? stack2.pop() : 0;

    const sum = a + b + carry;

    carry = Math.floor(sum / 10);

    const node = {
      val: sum % 10,
      next: result,
    };

    result = node;
  }

  return result;
}
```

**Complexity:**

- Time: O(N + M)
- Auxiliary space: O(N + M) for the stacks.
- Output space: O(max(N, M) + 1).

### **106. How would you add numbers recursively?**

Recursively process each pair of digits and propagate the carry.

```javascript
function addTwoNumbersRecursive(l1, l2, carry = 0) {
  if (!l1 && !l2 && carry === 0) {
    return null;
  }

  const a = l1 ? l1.val : 0;
  const b = l2 ? l2.val : 0;

  const sum = a + b + carry;

  const node = {
    val: sum % 10,
    next: addTwoNumbersRecursive(
      l1 ? l1.next : null,
      l2 ? l2.next : null,
      Math.floor(sum / 10),
    ),
  };

  return node;
}
```

**Complexity:**

- Time: O(max(N, M))
- Auxiliary space: O(max(N, M)) recursion stack.

**Trade-off:** The recursive implementation is concise but can overflow the JavaScript call stack for very long lists.

### **107. How would you handle digits in a different base, such as binary?**

Replace the decimal base `10` with the required base.

For binary:

- Valid digits: 0 and 1.
- Base: 2.
- Carry: `Math.floor(sum / 2)`.

```javascript
function addBinaryLists(l1, l2) {
  const dummy = { val: 0, next: null };

  let tail = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const a = l1 ? l1.val : 0;
    const b = l2 ? l2.val : 0;

    const sum = a + b + carry;

    carry = Math.floor(sum / 2);

    tail.next = {
      val: sum % 2,
      next: null,
    };

    tail = tail.next;

    l1 = l1 ? l1.next : null;
    l2 = l2 ? l2.next : null;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:
1 → 1
1 → 0

Calculation:
1 + 1 = 10
1 + 0 + 1 = 10

Output:
0 → 0 → 1
```

**Complexity:** O(max(N, M)) time, O(1) auxiliary space.

### **108. How would you handle very large numbers that exceed JavaScript's safe integer range?**

Do not convert the entire linked list into a JavaScript `Number`.

JavaScript's maximum safe integer is:

\\[ 2^{53}-1 \\]

Instead, perform digit-by-digit arithmetic as in Question 101.

```javascript
function addVeryLargeNumbers(l1, l2) {
  const dummy = { val: 0, next: null };

  let tail = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const a = l1?.val ?? 0;
    const b = l2?.val ?? 0;

    const sum = a + b + carry;

    carry = Math.floor(sum / 10);

    tail.next = {
      val: sum % 10,
      next: null,
    };

    tail = tail.next;

    l1 = l1?.next ?? null;
    l2 = l2?.next ?? null;
  }

  return dummy.next;
}
```

Each operation handles only a few small integers, so the entire number never needs to fit into a JavaScript `Number`.

**Complexity:** O(max(N, M)) time, O(1) auxiliary space.

### **109. How would you subtract two numbers represented by linked lists?**

For reverse-order digits, use borrowing.

Assume the first number is greater than or equal to the second.

```javascript
function subtractNumbers(l1, l2) {
  const dummy = { val: 0, next: null };

  let tail = dummy;
  let borrow = 0;

  while (l1) {
    let a = l1.val - borrow;
    const b = l2 ? l2.val : 0;

    if (a < b) {
      a += 10;
      borrow = 1;
    } else {
      borrow = 0;
    }

    tail.next = {
      val: a - b,
      next: null,
    };

    tail = tail.next;

    l1 = l1.next;
    l2 = l2 ? l2.next : null;
  }

  // Remove leading zeroes in reverse-order representation.
  while (dummy.next && dummy.next.next) {
    let last = dummy.next;
    let previous = null;

    while (last.next) {
      previous = last;
      last = last.next;
    }

    if (last.val !== 0) break;

    previous.next = null;
  }

  return dummy.next;
}
```

Example:

```plaintext
Input:
5 → 0 → 3  (305)
2 → 1 → 1  (112)

Output:
3 → 9 → 1  (193)
```

**Complexity:** O(N + M) time for subtraction and up to O(N²) for the simple trailing-zero cleanup above.

**Optimization:** Track the last non-zero result node during subtraction, then truncate after it in O(N). This avoids the repeated traversal.

### **110. How would you add multiple numbers represented by linked lists?**

Repeatedly add two lists, or maintain a running result.

```javascript
function addMultipleNumbers(lists) {
  if (!lists.length) return null;

  let result = lists[0];

  for (let i = 1; i < lists.length; i++) {
    result = addTwoNumbers(result, lists[i]);
  }

  return result;
}
```

**Complexity:** Depends on the number and lengths of lists. For K lists of up to N digits each, this repeated approach can take O(K²N) in the worst case because the intermediate result is repeatedly traversed.

**Trade-off:** Simple, but a column-wise multi-list addition can be more efficient when many numbers have similar lengths.

# **Part 2: Merge K Sorted Lists (#23)**

### **111. How would you merge K sorted linked lists?**

Use a min-heap.

The heap always contains the smallest currently available node from each list.

```javascript
class MinHeap {
  constructor() {
    this.data = [];
  }

  size() {
    return this.data.length;
  }

  push(value) {
    this.data.push(value);

    let i = this.data.length - 1;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (this.data[parent].val <= this.data[i].val) break;

      [this.data[parent], this.data[i]] = [this.data[i], this.data[parent]];

      i = parent;
    }
  }

  pop() {
    if (!this.data.length) return null;

    const result = this.data[0];
    const last = this.data.pop();

    if (this.data.length) {
      this.data[0] = last;

      let i = 0;

      while (true) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        let smallest = i;

        if (
          left < this.data.length &&
          this.data[left].val < this.data[smallest].val
        ) {
          smallest = left;
        }

        if (
          right < this.data.length &&
          this.data[right].val < this.data[smallest].val
        ) {
          smallest = right;
        }

        if (smallest === i) break;

        [this.data[i], this.data[smallest]] = [
          this.data[smallest],
          this.data[i],
        ];

        i = smallest;
      }
    }

    return result;
  }
}

function mergeKLists(lists) {
  const heap = new MinHeap();

  for (const node of lists) {
    if (node) heap.push(node);
  }

  const dummy = { val: 0, next: null };
  let tail = dummy;

  while (heap.size()) {
    const node = heap.pop();

    const next = node.next;

    tail.next = node;
    tail = node;

    if (next) heap.push(next);
  }

  tail.next = null;

  return dummy.next;
}
```

**Complexity:**

Let:

- K = number of lists.
- N = total number of nodes.

Each node is inserted and removed from a heap of at most K nodes.

- Time: O(N log K)
- Auxiliary space: O(K)

This implementation reuses the original nodes.

### **112. How would you merge K lists using divide and conquer?**

Merge pairs of lists repeatedly.

```javascript
function mergeKListsDivideAndConquer(lists) {
  if (!lists.length) return null;

  function mergeTwoLists(a, b) {
    const dummy = { val: 0, next: null };
    let tail = dummy;

    while (a && b) {
      if (a.val <= b.val) {
        tail.next = a;
        a = a.next;
      } else {
        tail.next = b;
        b = b.next;
      }

      tail = tail.next;
    }

    tail.next = a || b;

    return dummy.next;
  }

  let interval = 1;

  while (interval < lists.length) {
    for (let i = 0; i + interval < lists.length; i += interval * 2) {
      lists[i] = mergeTwoLists(lists[i], lists[i + interval]);
    }

    interval *= 2;
  }

  return lists[0];
}
```

**Complexity:**

- Time: O(N log K)
- Auxiliary space: O(1) iterative merge overhead, excluding the input list array.

**Important:** This implementation modifies the `lists` array and reuses nodes. Clone the array first if the caller expects the original array to remain unchanged.

### **113. How would you merge K lists when some lists are empty?**

Skip empty lists when initializing the heap.

```javascript
for (const node of lists) {
  if (node) {
    heap.push(node);
  }
}
```

For divide and conquer, `mergeTwoLists` naturally handles `null`.

Example:

```plaintext
Input:
[
  null,
  1 → 4 → 7,
  null,
  2 → 5 → 8
]

Output:
1 → 2 → 4 → 5 → 7 → 8
```

**Complexity:** O(N log K) for heap merging, with K representing the number of lists considered.

### **114. How would you merge K lists without modifying the original lists?**

Allocate new nodes rather than reusing existing nodes.

```javascript
function mergeKListsCopy(lists) {
  const values = [];

  for (const head of lists) {
    let current = head;

    while (current) {
      values.push(current.val);
      current = current.next;
    }
  }

  values.sort((a, b) => a - b);

  const dummy = { val: 0, next: null };
  let tail = dummy;

  for (const value of values) {
    tail.next = {
      val: value,
      next: null,
    };

    tail = tail.next;
  }

  return dummy.next;
}
```

**Complexity:**

- Time: O(N log N)
- Auxiliary space: O(N), excluding output nodes.

**Trade-off:** Simple and preserves the input, but does not take full advantage of the fact that each list is already sorted.

### **115. How would you handle duplicate values while merging K lists?**

Duplicates should be preserved unless the problem explicitly asks for unique values.

Example:

```plaintext
List 1: 1 → 3 → 5
List 2: 1 → 3 → 6
List 3: 2 → 3 → 7

Output:
1 → 1 → 2 → 3 → 3 → 3 → 5 → 6 → 7
```

The min-heap implementation already preserves duplicate values.

For deterministic ordering between equal values, add a sequence number to each heap entry and use it as a tie-breaker.

### **116. How would you merge K lists using only O(1) auxiliary space?**

Use iterative divide-and-conquer merging.

Each pair is merged using a dummy node and a fixed number of pointers.

```javascript
function mergeKListsConstantSpace(lists) {
  function merge(a, b) {
    const dummy = { val: 0, next: null };
    let tail = dummy;

    while (a && b) {
      if (a.val <= b.val) {
        tail.next = a;
        a = a.next;
      } else {
        tail.next = b;
        b = b.next;
      }

      tail = tail.next;
    }

    tail.next = a || b;

    return dummy.next;
  }

  let interval = 1;

  while (interval < lists.length) {
    for (let i = 0; i + interval < lists.length; i += interval * 2) {
      lists[i] = merge(lists[i], lists[i + interval]);
    }

    interval *= 2;
  }

  return lists.length ? lists[0] : null;
}
```

**Complexity:**

- Time: O(N log K)
- Auxiliary space: O(1) for the iterative merging process.

The `lists` array itself is input storage and is modified.

### **117. How would you merge K lists when K is extremely large?**

Choose the algorithm based on the relationship between K and N.

**Min-heap:**

- O(N log K) time.
- O(K) heap space.
- Good when many lists are short.

**Divide and conquer:**

- O(N log K) time.
- O(1) iterative auxiliary space, excluding the list array.
- Good when memory is constrained.

**Pairwise sequential merging:**

\- Can become inefficient because repeatedly merging the growing result with another list may cost O(NK).

For very large K, also consider whether the list heads themselves can be processed in batches rather than loading all of them into memory.

### **118. How would you merge K lists with different sort orders?**

First normalize every list to ascending order, then merge.

For example, if a list is descending, reverse it:

```javascript
function reverseList(head) {
  let previous = null;
  let current = head;

  while (current) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }

  return previous;
}
```

Then pass the normalized lists to the standard merge algorithm.

**Complexity:**

- Normalizing all lists: O(N).
- Merging: O(N log K).
- Total: O(N log K).

**Important:** Reversing a list modifies it. Make copies first if input preservation is required.

### **119. How would you merge K lists when values are very large?**

Use a comparator that compares the actual values safely.

For JavaScript `Number` values, avoid subtracting values if they may exceed the safe integer range.

Instead of:

```javascript
a.val - b.val;
```

Use:

```javascript
function compare(a, b) {
  if (a.val < b.val) return -1;
  if (a.val > b.val) return 1;
  return 0;
}
```

If values are represented using `BigInt`, use comparisons directly:

```javascript
function compareBigInt(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
```

**Complexity:** The merge remains O(N log K), assuming comparisons take constant time. Very large arbitrary-precision comparisons can cost more.

### **120. How would you merge K sorted lists while preserving stable ordering?**

Stable merging means that equal-valued nodes retain their original relative order according to a defined input-list priority.

Add a sequence number to heap entries.

Conceptually, compare entries by:

1. Node value.
2. Original list index.
3. Position within that list, if needed.

A comparator can be written as:

```javascript
function compareEntries(a, b) {
  if (a.node.val < b.node.val) return -1;
  if (a.node.val > b.node.val) return 1;

  if (a.listIndex !== b.listIndex) {
    return a.listIndex - b.listIndex;
  }

  return a.sequence - b.sequence;
}
```

Each list is already sorted, so nodes from the same list naturally emerge in their original order.

**Complexity:** O(N log K) time, O(K) auxiliary heap space.

## **Batch 6: Interview revision**

| Problem                   | Approach                | Time        | Auxiliary space         |
| ------------------------- | ----------------------- | ----------- | ----------------------- |
| #2 Add two numbers        | Carry-based iteration   | O(max(N,M)) | O(1)                    |
| #2 Forward-order addition | Two stacks              | O(N + M)    | O(N + M)                |
| #2 Recursive addition     | Recursion               | O(max(N,M)) | O(max(N,M))             |
| #2 Very large numbers     | Digit-by-digit addition | O(max(N,M)) | O(1)                    |
| #23 Merge K lists         | Min-heap                | O(N log K)  | O(K)                    |
| #23 Merge K lists         | Divide and conquer      | O(N log K)  | O(1) iterative overhead |
| #23 Copy and merge        | Collect and sort        | O(N log N)  | O(N)                    |

**Senior-level points to remember:**

1. Never convert an arbitrarily large linked-list number into a JavaScript `Number`.
2. Carry must be processed even after both input lists are exhausted.
3. Forward-order addition requires stacks or recursion because digits arrive from most significant to least significant.
4. Heap merging is particularly useful when K is large.
5. Divide-and-conquer merging has the same asymptotic time complexity as heap merging.
6. Be explicit about whether the solution reuses nodes or creates new ones.
7. Define stable ordering when equal values come from different lists.

**Next batch: Questions 121–140 — Copy List with Random Pointer (#138) and LRU Cache (#146).**

# **Batch 7: Questions 121–140**

## **#138 Copy List with Random Pointer and #146 LRU Cache**

# **Part 1: Copy List with Random Pointer (#138)**

Each node contains two pointers:

- `next`: points to the next node.
- `random`: points to any node in the list or `null`.

Example:

```plaintext
Original:

A → B → C
↑   ↓   ↑
C   A   B

Each random pointer can point to any node.
```

The goal is to create a completely independent copy, including all random-pointer relationships.

### **121. How would you deep-copy a linked list with random pointers?**

Use a `Map` to associate each original node with its copied node.

**Step 1:** Create copies of all nodes.

**Step 2:** Connect their `next` and `random` references using the Map.

```javascript
function copyRandomList(head) {
  if (!head) return null;

  const map = new Map();

  let current = head;

  // First pass: create copied nodes.
  while (current) {
    map.set(current, {
      val: current.val,
      next: null,
      random: null,
    });

    current = current.next;
  }

  // Second pass: connect copied references.
  current = head;

  while (current) {
    const copy = map.get(current);

    copy.next = current.next ? map.get(current.next) : null;

    copy.random = current.random ? map.get(current.random) : null;

    current = current.next;
  }

  return map.get(head);
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N) for the Map.
- Output space: O(N) for copied nodes.

**Important:** The copied nodes must never point to original nodes.

### **122. How would you deep-copy the list without using a Map?**

Use the interleaving technique.

Insert each copied node immediately after its original node.

**Step 1: Interleave original and copied nodes.**

```plaintext
Original:
A → B → C

After interleaving:
A → A' → B → B' → C → C'
```

**Step 2: Assign random pointers.**

If an original node's random pointer points to X, its copied node's random pointer points to `X.next`.

**Step 3: Separate both lists.**

```javascript
function copyRandomList(head) {
  if (!head) return null;

  let current = head;

  // Step 1: Insert copied nodes.
  while (current) {
    const copy = {
      val: current.val,
      next: current.next,
      random: null,
    };

    current.next = copy;
    current = copy.next;
  }

  // Step 2: Assign random pointers.
  current = head;

  while (current) {
    const copy = current.next;

    copy.random = current.random ? current.random.next : null;

    current = copy.next;
  }

  // Step 3: Separate the two lists.
  const dummy = { val: 0, next: null };
  let copyTail = dummy;

  current = head;

  while (current) {
    const copy = current.next;
    const originalNext = copy.next;

    current.next = originalNext;

    copyTail.next = copy;
    copyTail = copy;

    current = originalNext;
  }

  return dummy.next;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1), excluding the copied nodes.

**Trade-off:** Saves the Map, but temporarily modifies the original list. The final step restores its original `next` structure.

### **123. How would you handle random pointers that point to themselves?**

Both approaches handle self-references.

Example:

```plaintext
Original:
A → B → C

A.random = A
B.random = B
C.random = C
```

With the Map approach:

```javascript
copy.random = map.get(current.random);
```

For a self-reference, `current.random === current`, so the copied node points to itself.

With interleaving:

```javascript
copy.random = current.random.next;
```

If `current.random === current`, then `current.random.next` is the copied node itself.

**Complexity:** O(N) time for either approach.

### **124. How would you handle random pointers that point outside the original list?**

First define the required behavior.

There are two possible contracts:

1. Random pointers are guaranteed to point inside the list or to `null` — the standard problem.
2. Random pointers may point to external nodes — the copy requirements must specify whether those external nodes should also be copied.

For the second contract, a Map-based graph traversal is appropriate.

```javascript
function deepCopyRandomGraph(head) {
  if (!head) return null;

  const map = new Map();
  const queue = [head];

  map.set(head, {
    val: head.val,
    next: null,
    random: null,
  });

  for (let i = 0; i < queue.length; i++) {
    const original = queue[i];
    const copy = map.get(original);

    for (const key of ["next", "random"]) {
      const neighbor = original[key];

      if (!neighbor) {
        copy[key] = null;
        continue;
      }

      if (!map.has(neighbor)) {
        map.set(neighbor, {
          val: neighbor.val,
          next: null,
          random: null,
        });

        queue.push(neighbor);
      }

      copy[key] = map.get(neighbor);
    }
  }

  return map.get(head);
}
```

This is a graph-copy algorithm, not merely a linked-list copy.

**Complexity:** O(V + E) time and O(V) auxiliary space, where V is the number of reachable nodes and E is the number of pointer references.

### **125. How would you handle a random pointer that points to&#x20;**`null`**?**

Assign `null` directly.

```javascript
copy.random = current.random ? map.get(current.random) : null;
```

The interleaving implementation uses:

```javascript
copy.random = current.random ? current.random.next : null;
```

Both correctly preserve null references.

### **126. How would you copy a list containing duplicate values?**

Use original node references as Map keys, not node values.

Example:

```plaintext
Original:
5 → 5 → 5

Three separate nodes have the same value.
```

This is correct:

```javascript
map.set(current, copy);
```

This is incorrect:

```javascript
map.set(current.val, copy);
```

Because duplicate values would overwrite previous entries.

**Interview principle:** When copying object graphs, use object identity to map originals to copies.

### **127. How would you copy a list without modifying the original list?**

Use the Map-based two-pass solution from Question 121.

It only reads the original references:

```javascript
copy.next = current.next ? map.get(current.next) : null;

copy.random = current.random ? map.get(current.random) : null;
```

It never changes the original nodes.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N).

### **128. How would you copy the list recursively?**

Use a Map to avoid repeatedly copying nodes and to handle random-pointer cycles.

```javascript
function copyRandomListRecursive(head) {
  const map = new Map();

  function clone(node) {
    if (!node) return null;

    if (map.has(node)) {
      return map.get(node);
    }

    const copy = {
      val: node.val,
      next: null,
      random: null,
    };

    map.set(node, copy);

    copy.next = clone(node.next);
    copy.random = clone(node.random);

    return copy;
  }

  return clone(head);
}
```

**Why is the Map important?**

Without it, a self-referencing random pointer or a cycle could cause infinite recursion.

**Complexity:**

- Time: O(N) for the reachable graph.
- Auxiliary space: O(N) for the Map and recursion stack.

For very large lists or graphs, prefer the iterative approach to avoid call-stack overflow.

### **129. How would you verify that the copied list is independent?**

Check these properties:

1. The copied head is not the original head.
2. Corresponding nodes are different objects.
3. Corresponding values are equal.
4. Corresponding `next` relationships are preserved.
5. Corresponding `random` relationships are preserved.
6. No copied pointer refers to an original node.

A simple structural verification:

```javascript
function verifyRandomListCopy(original, copy) {
  const map = new Map();

  let a = original;
  let b = copy;

  // Verify values and independent node identities.
  while (a && b) {
    if (a === b || a.val !== b.val) {
      return false;
    }

    map.set(a, b);

    a = a.next;
    b = b.next;
  }

  if (a || b) return false;

  // Verify next and random relationships.
  a = original;
  b = copy;

  while (a && b) {
    if (
      b.next !== (a.next ? map.get(a.next) : null) ||
      b.random !== (a.random ? map.get(a.random) : null)
    ) {
      return false;
    }

    a = a.next;
    b = b.next;
  }

  return true;
}
```

**Complexity:** O(N) time, O(N) auxiliary space.

### **130. How would you copy a random-pointer list with O(1) auxiliary space and restore the original list even if copying fails?**

Use interleaving, but perform the operation inside a `try/finally` structure.

The `finally` block restores the original list even if an error occurs during copying.

```javascript
function copyRandomListSafely(head) {
  if (!head) return null;

  let current = head;
  let interleaved = false;

  try {
    // Step 1: Interleave copied nodes.
    while (current) {
      const copy = {
        val: current.val,
        next: current.next,
        random: null,
      };

      current.next = copy;
      current = copy.next;
    }

    interleaved = true;

    // Step 2: Assign random references.
    current = head;

    while (current) {
      const copy = current.next;

      copy.random = current.random ? current.random.next : null;

      current = copy.next;
    }

    // Step 3: Build a separate copy chain.
    const dummy = { val: 0, next: null };
    let tail = dummy;

    current = head;

    while (current) {
      const copy = current.next;

      tail.next = copy;
      tail = copy;

      current = copy.next;
    }

    return dummy.next;
  } finally {
    if (interleaved) {
      // Restore original next references.
      current = head;

      while (current) {
        const copy = current.next;
        const nextOriginal = copy.next;

        current.next = nextOriginal;

        current = nextOriginal;
      }
    }
  }
}
```

**Important limitation:** This is a defensive pattern, but if memory allocation fails during the initial interleaving loop, some nodes may already have been modified before `interleaved` becomes true. A production-grade implementation should track the last successfully interleaved node and restore that partial prefix too.

**Complexity:** O(N) time, O(1) auxiliary space, excluding output nodes.

# **Part 2: LRU Cache (#146)**

LRU means **Least Recently Used**.

When the cache reaches capacity, remove the item that has not been accessed for the longest time.

The standard implementation combines:

- `Map` for O(1) key lookup.
- Doubly linked list for O(1) insertion, deletion, and reordering.

[When Memory is Limited: The Story of LRU vs LFU Cache | by Patilpriti | Mar, 2026 | Medium](https://images.openai.com/static-rsc-4/OMwdiWozCz1O48I2FPYvfJLid_dmXChAEVrWf7sUyvOKkethBC5U2qcNUCRnxGujam-754pvIUuUjUBfbpvD07QCtPCd8_GpRlYpJZoJoO4IBWpBevoGqXJsEuS17EdHSoQxXYAhp8INC1G0INJnFDZbPIvvgYK5q5wl5El3D4o?purpose=inline)

[medium.com](https://medium.com/%40patilpriti1930/when-memory-is-limited-the-story-of-lru-vs-lfu-cache-a9a526cc4f7d?utm_source=chatgpt.com)

The list maintains this order:

```plaintext
HEAD ⇄ Least Recently Used ⇄ ... ⇄ Most Recently Used ⇄ TAIL
```

### **131. How would you implement an LRU cache using a doubly linked list and a HashMap?**

```javascript
class LRUNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = Math.max(0, capacity);
    this.map = new Map();

    this.head = new LRUNode(null, null);
    this.tail = new LRUNode(null, null);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  insertAtTail(node) {
    const previous = this.tail.prev;

    previous.next = node;
    node.prev = previous;

    node.next = this.tail;
    this.tail.prev = node;
  }

  moveToMostRecent(node) {
    this.remove(node);
    this.insertAtTail(node);
  }

  get(key) {
    if (!this.map.has(key)) {
      return -1;
    }

    const node = this.map.get(key);

    this.moveToMostRecent(node);

    return node.value;
  }

  put(key, value) {
    if (this.capacity === 0) return;

    if (this.map.has(key)) {
      const node = this.map.get(key);

      node.value = value;
      this.moveToMostRecent(node);

      return;
    }

    const node = new LRUNode(key, value);

    this.map.set(key, node);
    this.insertAtTail(node);

    if (this.map.size > this.capacity) {
      const leastRecent = this.head.next;

      this.remove(leastRecent);
      this.map.delete(leastRecent.key);
    }
  }
}
```

**Usage:**

```javascript
const cache = new LRUCache(2);

cache.put(1, 10);
cache.put(2, 20);

console.log(cache.get(1)); // 10

cache.put(3, 30); // Evicts key 2

console.log(cache.get(2)); // -1
console.log(cache.get(3)); // 30
```

**Complexity:**

| Operation          | Time |
| ------------------ | ---- |
| `get()`            | O(1) |
| `put()`            | O(1) |
| Remove node        | O(1) |
| Move node          | O(1) |
| Evict least recent | O(1) |

Space complexity: O(C), where C is cache capacity.

### **132. How would you implement an LRU cache using only a Map?**

JavaScript `Map` preserves insertion order.

On access, delete and reinsert the key to make it the most recently used.

```javascript
class LRUCacheMap {
  constructor(capacity) {
    this.capacity = Math.max(0, capacity);
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) {
      return -1;
    }

    const value = this.map.get(key);

    this.map.delete(key);
    this.map.set(key, value);

    return value;
  }

  put(key, value) {
    if (this.capacity === 0) return;

    if (this.map.has(key)) {
      this.map.delete(key);
    }

    this.map.set(key, value);

    if (this.map.size > this.capacity) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
  }
}
```

**Complexity:** Expected O(1) for `get()` and `put()`, with O(C) space.

**Trade-off:** Very concise and useful in JavaScript interviews. The Map internally manages ordering, whereas the doubly linked list makes the ordering operations explicit and portable to languages without ordered maps.

### **133. How would you handle updating an existing key?**

Update the value and move the node to the most recently used position.

```javascript
put(key, value) {
  if (this.map.has(key)) {
    const node = this.map.get(key);

    node.value = value;
    this.moveToMostRecent(node);

    return;
  }

  // Insert new key...
}
```

Example:

```plaintext
Capacity = 2

put(1, 10)
put(2, 20)
put(1, 100)

Order:
2 → 1

Key 1 is now most recently used.
```

**Important:** Updating an existing key should not increase cache size.

### **134. How would you handle capacity zero?**

A zero-capacity cache cannot store any entries.

```javascript
put(key, value) {
  if (this.capacity === 0) return;

  // Normal insertion logic.
}
```

Example:

```javascript
const cache = new LRUCache(0);

cache.put(1, 10);

console.log(cache.get(1)); // -1
```

**Complexity:** O(1) per operation.

### **135. How would you handle cache expiration using TTL?**

Store an expiration timestamp with each entry.

On access, check whether the entry has expired.

Here is a Map-based implementation:

```javascript
class TTLCache {
  constructor(capacity, ttl) {
    this.capacity = Math.max(0, capacity);
    this.ttl = Math.max(0, ttl);
    this.map = new Map();
  }

  get(key) {
    const entry = this.map.get(key);

    if (!entry) return -1;

    if (Date.now() >= entry.expiresAt) {
      this.map.delete(key);
      return -1;
    }

    this.map.delete(key);

    this.map.set(key, entry);

    return entry.value;
  }

  put(key, value) {
    if (this.capacity === 0 || this.ttl === 0) return;

    this.map.delete(key);

    this.map.set(key, {
      value,
      expiresAt: Date.now() + this.ttl,
    });

    // Remove expired entries.
    for (const [currentKey, entry] of this.map) {
      if (Date.now() >= entry.expiresAt) {
        this.map.delete(currentKey);
      }
    }

    // Enforce capacity.
    while (this.map.size > this.capacity) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
  }
}
```

**Complexity:**

- `get()`: O(1) for the normal path.
- `put()`: O(C) in this implementation because it scans for expired entries.
- Space: O(C).

**Production consideration:** For high-volume caches, use a min-heap, timing wheel, or periodic cleanup rather than scanning the entire cache on every insertion.

### **136. How would you make an LRU cache thread-safe?**

JavaScript's ordinary single-threaded execution model does not automatically make a cache safe across multiple workers or processes.

For a shared cache, synchronization is required.

Possible approaches:

1. Use a single owner worker that handles all cache operations.
2. Use a lock or atomic coordination mechanism around shared state.
3. Use an external cache such as Redis when multiple application instances need shared cache state.
4. Ensure compound operations such as `get` plus promotion are atomic from the application's perspective.

**Example architecture:**

```plaintext
Worker A ─┐
Worker B ─┼──> Cache service ───> Map + Doubly Linked List
Worker C ─┘
```

The cache service serializes operations.

**Interview point:** Thread safety is not achieved simply by using a Map or doubly linked list. The synchronization boundary matters.

### **137. How would you implement an LRU cache with O(1) eviction and update?**

Use the standard combination:

```plaintext
HashMap:
key → node

Doubly linked list:
Least Recent ⇄ ... ⇄ Most Recent
```

The Map locates a node directly.

The doubly linked list allows:

- Removing a node in O(1).
- Moving a node in O(1).
- Adding a node at the most-recent position in O(1).
- Evicting the least-recent node in O(1).

This is the implementation from Question 131.

### **138. How would you implement an LFU cache instead of an LRU cache?**

LFU means **Least Frequently Used**.

Instead of evicting the least recently accessed entry, evict the entry with the lowest access frequency.

A common O(1)-average design uses:

- A Map from key to node.
- A Map from frequency to doubly linked list.
- A minimum-frequency tracker.

```javascript
class LFUNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.freq = 1;
    this.prev = null;
    this.next = null;
  }
}

class FrequencyList {
  constructor() {
    this.head = new LFUNode(null, null);
    this.tail = new LFUNode(null, null);

    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.size = 0;
  }

  add(node) {
    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;

    this.size++;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;

    this.size--;
  }

  removeLeastRecent() {
    if (this.size === 0) return null;

    const node = this.tail.prev;
    this.remove(node);

    return node;
  }
}

class LFUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.nodes = new Map();
    this.freqLists = new Map();
    this.minFreq = 0;
  }

  getList(freq) {
    if (!this.freqLists.has(freq)) {
      this.freqLists.set(freq, new FrequencyList());
    }

    return this.freqLists.get(freq);
  }

  promote(node) {
    const oldFreq = node.freq;
    const oldList = this.getList(oldFreq);

    oldList.remove(node);

    if (oldList.size === 0 && this.minFreq === oldFreq) {
      this.minFreq++;
    }

    node.freq++;

    this.getList(node.freq).add(node);
  }

  get(key) {
    if (!this.nodes.has(key)) return -1;

    const node = this.nodes.get(key);

    this.promote(node);

    return node.value;
  }

  put(key, value) {
    if (this.capacity <= 0) return;

    if (this.nodes.has(key)) {
      const node = this.nodes.get(key);

      node.value = value;
      this.promote(node);

      return;
    }

    if (this.nodes.size >= this.capacity) {
      const list = this.getList(this.minFreq);
      const evicted = list.removeLeastRecent();

      this.nodes.delete(evicted.key);
    }

    const node = new LFUNode(key, value);

    this.nodes.set(key, node);
    this.getList(1).add(node);

    this.minFreq = 1;
  }
}
```

**Complexity:**

- `get()`: O(1) expected.
- `put()`: O(1) expected.
- Space: O(C).

When two entries have the same frequency, this implementation evicts the least recently used among them.

### **139. How would you handle cache invalidation when an entry is updated externally?**

Introduce an invalidation method.

```javascript
invalidate(key) {
  const node = this.map.get(key);

  if (!node) return;

  this.remove(node);
  this.map.delete(key);
}
```

For the Map plus doubly linked list implementation, this removes both:

- The Map entry.
- The linked-list node.

If external updates can happen concurrently, use version numbers or invalidation messages to prevent stale entries from being reintroduced.

**Example architecture:**

```plaintext
Database update
      ↓
Invalidation event
      ↓
Cache service
      ↓
Remove affected key
```

### **140. How would you implement an LRU cache with a maximum memory limit instead of a maximum item count?**

Track the estimated size of each entry and evict least-recently-used entries until the cache is within its memory budget.

```javascript
class SizedLRUCache {
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.currentSize = 0;

    this.map = new Map();

    this.head = { next: null, prev: null };
    this.tail = { next: null, prev: null };

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  insertMostRecent(node) {
    const previous = this.tail.prev;

    previous.next = node;
    node.prev = previous;

    node.next = this.tail;
    this.tail.prev = node;
  }

  get(key) {
    const node = this.map.get(key);

    if (!node) return -1;

    this.remove(node);
    this.insertMostRecent(node);

    return node.value;
  }

  put(key, value, size) {
    if (size > this.maxSize || size < 0) return;

    if (this.map.has(key)) {
      const old = this.map.get(key);

      this.remove(old);
      this.currentSize -= old.size;

      this.map.delete(key);
    }

    const node = {
      key,
      value,
      size,
      prev: null,
      next: null,
    };

    this.map.set(key, node);
    this.insertMostRecent(node);

    this.currentSize += size;

    while (this.currentSize > this.maxSize) {
      const leastRecent = this.head.next;

      this.remove(leastRecent);
      this.map.delete(leastRecent.key);

      this.currentSize -= leastRecent.size;
    }
  }
}
```

**Complexity:**

- `get()`: O(1) expected.
- `put()`: O(E), where E is the number of entries evicted.
- Space: O(C), where C is the number of stored entries.

**Important:** JavaScript does not expose an exact, portable object-memory-size measurement. In production, `size` should be an application-defined estimate, such as serialized byte length or a known payload size.

## **Batch 7: Interview revision**

| Problem               | Technique                     | Time               | Auxiliary space |
| --------------------- | ----------------------------- | ------------------ | --------------- |
| #138 Copy random list | Map                           | O(N)               | O(N)            |
| #138 Copy random list | Interleaving                  | O(N)               | O(1)            |
| #138 Recursive copy   | Map + recursion               | O(N)               | O(N)            |
| #146 LRU cache        | Map + doubly linked list      | O(1) per operation | O(C)            |
| #146 LRU using Map    | Ordered Map                   | O(1) expected      | O(C)            |
| #146 TTL cache        | Expiration timestamps         | O(1) normal get    | O(C)            |
| #146 LFU cache        | Frequency maps + linked lists | O(1) expected      | O(C)            |
| #146 Size-based LRU   | Map + doubly linked list      | O(1) get           | O(C)            |

# **Complete Linked List Interview Set: 140 Questions**

Completed

&#x20;All seven batches have now been covered.

| Batch | Questions | Problems   |
| ----- | --------- | ---------- |
| 1     | 1–20      | #21, #141  |
| 2     | 21–40     | #876, #160 |
| 3     | 41–60     | #19, #24   |
| 4     | 61–80     | #92, #61   |
| 5     | 81–100    | #25, #234  |
| 6     | 101–120   | #2, #23    |
| 7     | 121–140   | #138, #146 |

**Recommended next step:** Turn these 140 follow-ups into a linked-list mock interview, with one question at a time, hints first, and a code review after each answer.
