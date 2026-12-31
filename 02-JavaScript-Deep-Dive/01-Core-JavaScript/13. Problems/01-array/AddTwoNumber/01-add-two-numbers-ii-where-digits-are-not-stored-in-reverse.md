# Problem Overview

### Problem Overview

In **LeetCode 445: Add Two Numbers II**, the digits are stored in **most significant to least significant** order (most significant digit first), and each node contains a single digit. Adding them directly from head to tail is tricky because carry flows from least significant to most significant (right to left).

**Constraints / Follow-up:** Solve it **without reversing** the input linked lists.

---

### Optimal Approach: Using Stacks (LIFO)

A **Stack** naturally reverses the access order. By pushing all node values onto two separate stacks, popping them off processes digits from least significant to most significant (right to left).

As each digit is computed, prepend the new node to the front of the result list (`head = new ListNode(sum % 10, head)`).

#### Complexity

* **Time Complexity:** $\mathcal{O}(M + N)$ — Traversing both lists once to populate the stacks, and then popping them until empty.
* **Space Complexity:** $\mathcal{O}(M + N)$ — To store the values inside the stacks.

---

### JavaScript Implementation

```javascript
/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */

var addTwoNumbers = function (l1, l2) {
  const stack1 = [];
  const stack2 = [];

  // Step 1: Push all digits onto stacks
  let curr1 = l1;
  while (curr1) {
    stack1.push(curr1.val);
    curr1 = curr1.next;
  }

  let curr2 = l2;
  while (curr2) {
    stack2.push(curr2.val);
    curr2 = curr2.next;
  }

  let head = null;
  let carry = 0;

  // Step 2: Pop and calculate sums from right to left
  while (stack1.length > 0 || stack2.length > 0 || carry > 0) {
    const val1 = stack1.length > 0 ? stack1.pop() : 0;
    const val2 = stack2.length > 0 ? stack2.pop() : 0;

    const total = val1 + val2 + carry;
    carry = Math.floor(total / 10);

    // Prepend node to the result list
    const newNode = new ListNode(total % 10);
    newNode.next = head;
    head = newNode;
  }

  return head;
};

```

---

### Alternative: Recursive Alignment (Zero Extra Data Structure Space)

If you cannot use stacks, you can align the two lists by calculating their lengths first, then recursing. The recursion call stack serves as the implicit stack:

```javascript
var addTwoNumbersRecursive = function (l1, l2) {
  const getLength = (node) => {
    let len = 0;
    while (node) {
      len++;
      node = node.next;
    }
    return len;
  };

  const len1 = getLength(l1);
  const len2 = getLength(l2);

  // Helper recurses down to the end and returns { node, carry }
  function addHelper(n1, n2, diff) {
    if (!n1 && !n2) return { node: null, carry: 0 };

    let sum = 0;
    let nextResult = null;

    if (diff > 0) {
      // n1 is longer: advance n1 only
      nextResult = addHelper(n1.next, n2, diff - 1);
      sum = n1.val + nextResult.carry;
    } else if (diff < 0) {
      // n2 is longer: advance n2 only
      nextResult = addHelper(n1, n2.next, diff + 1);
      sum = n2.val + nextResult.carry;
    } else {
      // Equal length: advance both
      nextResult = addHelper(n1.next, n2.next, 0);
      sum = n1.val + n2.val + nextResult.carry;
    }

    const newNode = new ListNode(sum % 10);
    newNode.next = nextResult.node;

    return {
      node: newNode,
      carry: Math.floor(sum / 10),
    };
  }

  const { node, carry } = addHelper(l1, l2, len1 - len2);

  if (carry > 0) {
    const head = new ListNode(carry);
    head.next = node;
    return head;
  }

  return node;
};

```

* **Stack vs. Recursive:** The explicit stack solution is significantly cleaner to read and avoids deep recursion stack overflow issues on very long lists, while the recursive solution illustrates how position alignment works without auxiliary storage arrays.
