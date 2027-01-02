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

var addTwoNumbers = function (firstListHead, secondListHead) {
  const firstDigitsStack = [];
  const secondDigitsStack = [];

  // Step 1: Push all digits onto stacks
  let firstCurrentNode = firstListHead;
  while (firstCurrentNode) {
    firstDigitsStack.push(firstCurrentNode.val);
    firstCurrentNode = firstCurrentNode.next;
  }

  let secondCurrentNode = secondListHead;
  while (secondCurrentNode) {
    secondDigitsStack.push(secondCurrentNode.val);
    secondCurrentNode = secondCurrentNode.next;
  }

  let resultHead = null;
  let carry = 0;

  // Step 2: Pop and calculate sums from right to left
  while (
    firstDigitsStack.length > 0 ||
    secondDigitsStack.length > 0 ||
    carry > 0
  ) {
    const firstDigit =
      firstDigitsStack.length > 0 ? firstDigitsStack.pop() : 0;
    const secondDigit =
      secondDigitsStack.length > 0 ? secondDigitsStack.pop() : 0;

    const digitSum = firstDigit + secondDigit + carry;
    carry = Math.floor(digitSum / 10);

    // Prepend node to the result list
    const sumNode = new ListNode(digitSum % 10);
    sumNode.next = resultHead;
    resultHead = sumNode;
  }

  return resultHead;
};

```

---

### Alternative: Recursive Alignment (Zero Extra Data Structure Space)

If you cannot use stacks, you can align the two lists by calculating their lengths first, then recursing. The recursion call stack serves as the implicit stack:

```javascript
var addTwoNumbersRecursive = function (firstListHead, secondListHead) {
  const getListLength = (headNode) => {
    let nodeCount = 0;
    let currentNode = headNode;
    while (currentNode) {
      nodeCount++;
      currentNode = currentNode.next;
    }
    return nodeCount;
  };

  const firstListLength = getListLength(firstListHead);
  const secondListLength = getListLength(secondListHead);

  // Helper recurses down to the end and returns { node, carry }
  function addAlignedLists(firstNode, secondNode, lengthDifference) {
    if (!firstNode && !secondNode) return { node: null, carry: 0 };

    let digitSum = 0;
    let remainingSumResult = null;

    if (lengthDifference > 0) {
      // firstNode is longer: advance firstNode only
      remainingSumResult = addAlignedLists(
        firstNode.next,
        secondNode,
        lengthDifference - 1
      );
      digitSum = firstNode.val + remainingSumResult.carry;
    } else if (lengthDifference < 0) {
      // secondNode is longer: advance secondNode only
      remainingSumResult = addAlignedLists(
        firstNode,
        secondNode.next,
        lengthDifference + 1
      );
      digitSum = secondNode.val + remainingSumResult.carry;
    } else {
      // Equal length: advance both
      remainingSumResult = addAlignedLists(firstNode.next, secondNode.next, 0);
      digitSum = firstNode.val + secondNode.val + remainingSumResult.carry;
    }

    const currentSumNode = new ListNode(digitSum % 10);
    currentSumNode.next = remainingSumResult.node;

    return {
      node: currentSumNode,
      carry: Math.floor(digitSum / 10),
    };
  }

  const { node: resultHeadNode, carry } = addAlignedLists(
    firstListHead,
    secondListHead,
    firstListLength - secondListLength
  );

  if (carry > 0) {
    const carryHeadNode = new ListNode(carry);
    carryHeadNode.next = resultHeadNode;
    return carryHeadNode;
  }

  return resultHeadNode;
};

```

* **Stack vs. Recursive:** The explicit stack solution is significantly cleaner to read and avoids deep recursion stack overflow issues on very long lists, while the recursive solution illustrates how position alignment works without auxiliary storage arrays.
